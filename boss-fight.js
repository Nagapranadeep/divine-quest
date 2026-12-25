'use strict';

const BossFight={
  left:2800,right:3480,
  profiles:{
    nandi:{color:'#83e4d2',moves:['charge','pulse'],names:['Guardian charge','Temple tremor']},
    rishi:{color:'#83caff',moves:['volley','rift'],names:['Cortex barrage','Rift strike']},
    rama:{color:'#a7bcf5',moves:['charge','rift'],names:['Mirror rush','Corruption seal']},
    asmodeus:{color:'#ff9a57',moves:['rift','volley'],names:['Black flame','Abyss barrage']},
    andhaka:{color:'#cfadff',moves:['volley','pulse'],names:['Shadow spread','Dark-fire wave']},
    akshay:{color:'#f0bd75',moves:['charge','charge'],names:['Prince’s charge','Turning charge']},
    indrajit:{color:'#d3a7ff',moves:['mirror','volley'],names:['Mirror volley','Illusion spread']},
    ravana:{color:'#ff986d',moves:['charge','pulse'],names:['Royal charge','Realm shockwave']}
  },
  step(boss,dt){
    const profile=this.profiles[boss.type];
    if(!profile)return;
    if(!boss.encounter){
      if(player.x<this.left-12)return;
      boss.encounter={round:0,move:null,elapsed:0,targets:[],phaseTwo:false};
      boss.phase='intro';boss.timer=1.05;this.setupTerrain(boss);
      Checkpoints.set(this.left+20,GROUND);
      BossScenes.arrive(boss);
      return;
    }
    const fight=boss.encounter;
    if(boss.type==='rishi'&&level===24&&ArenaMotion.busy('rewind'))return;
    player.x=clamp(player.x,this.left,this.right);
    boss.hurt=Math.max(0,boss.hurt-dt);
    boss.timer-=dt;
    if(boss.phase==='intro'||boss.phase==='recover'){
      if(boss.timer>0)return;
      this.prepare(boss,profile);
      return;
    }
    if(boss.phase==='windup'){
      if(boss.timer<=0)this.release(boss,profile);
      return;
    }
    if(boss.phase!=='attack')return;
    fight.elapsed+=dt;
    if(fight.move==='signature'){
      BossSignatures.tick(boss,profile);
    }else if(fight.move==='charge'){
      boss.x=clamp(boss.x+fight.dir*dt*(fight.phaseTwo?550:440),this.left+28,this.right-28);
      if(Math.abs(player.x-boss.x)<63&&player.y>GROUND-87)damage(true);
      if(Math.floor(fight.elapsed*15)!==Math.floor((fight.elapsed-dt)*15)){
        burst(boss.x-fight.dir*32,GROUND-3,profile.color,3);
      }
      if(boss.x===this.left+28||boss.x===this.right-28)boss.timer=0;
    }else if(fight.move==='pulse'&&!fight.landed&&fight.elapsed>=.37){
      fight.landed=true;
      FightMotion.impact(boss);
      for(const dir of [-1,1])this.projectile(boss.x,GROUND-36,dir<0?Math.PI:0,profile,{speed:fight.phaseTwo?520:405,kind:'boss-wave',radius:20});
    }else if(fight.move==='rift'&&fight.elapsed<(boss.type==='asmodeus'?.65:.27)){
      const radius=boss.type==='asmodeus'?fight.radius*smooth(fight.elapsed/.19):fight.radius;
      if(player.y>GROUND-85&&fight.targets.some(x=>Math.abs(x-player.x)<radius))damage(true);
    }
    if(boss.timer<=0){
      fight.recoverFrom=FightMotion.bossPose(boss);
      boss.phase='recover';boss.timer=boss.type==='nandi'?1.55:fight.phaseTwo?1.38:1.8;fight.recoverDuration=boss.timer;
      boss.vx=0;
    }
  },
  setupTerrain(boss){
    if(boss.type==='asmodeus'){
      const tracks=[2825,3080,3310].map(x=>{
        const body={x,y:GROUND,w:112,h:23};
        platforms.push(body);
        return{body,x,y:GROUND-95};
      });
      ArenaMotion.start('rise',1,tracks);
    }else if(level===24){
      for(const [x,y] of [[2840,430],[3060,410],[3290,430]]){
        platforms.push({x,y,w:105,h:23,rewindX:Math.min(3370,x+60),rewindY:y+30});
      }
    }
  },
  reverseTerrain(boss,destination,finish){
    const tracks=platforms.filter(p=>p.rewindX!==undefined)
      .map(body=>({body,x:body.rewindX,y:body.rewindY}));
    if(destination)tracks.push({
      body:boss,x:clamp(destination.bx,this.left+28,this.right-28),y:GROUND
    });
    ArenaMotion.start('rewind',1.05,tracks,finish);
  },
  prepare(boss,profile){
    const fight=boss.encounter;
    const late=fight.phaseTwo||(boss.type==='nandi'
      ?Mission.tasks.filter(t=>t.done).length>=2
      :boss.hp<=boss.max*.5);
    const entered=late&&!fight.phaseTwo;
    if(entered){
      toast('Phase two · '+BossSignatures[boss.type].name);
      burst(boss.x,boss.y-90,profile.color,26);
    }
    fight.phaseTwo=late;
    const i=fight.round++%profile.moves.length;
    fight.signature=null;
    fight.move=profile.moves[i];fight.name=profile.names[i];
    fight.dir=player.x<boss.x?-1:1;boss.dir=fight.dir;
    fight.aim=Math.atan2(player.y-65-(boss.y-87),player.x-boss.x);
    fight.radius=boss.type==='asmodeus'&&late?84:late?48:55;
    const marked=clamp(player.x,this.left+35,this.right-35);
    fight.targets=(boss.type==='asmodeus'&&late?[2880,3100,3340]:late?[marked-106,marked,marked+106]:[marked]).filter(x=>x>=this.left&&x<=this.right);
    fight.elapsed=0;
    boss.phase='windup';boss.timer=late?.77:1.05;fight.tellDuration=boss.timer;
    if(late&&(entered||fight.round%2===0)){
      fight.move='signature';
      BossSignatures.prepare(boss);
      boss.timer=1.10;
      fight.tellDuration=boss.timer;
    }
    if(fight.move==='mirror')fight.reflection=clamp(2*player.x-boss.x,this.left+40,this.right-40);
    tone(150,.1,.045);
  },
  projectile(x,y,angle,profile,{speed=390,kind='boss-bolt',radius=10}={}){
    Mission.shots.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,
      life:2.3,friendly:false,r:radius,kind,tint:profile.color});
  },
  release(boss,profile){
    const fight=boss.encounter;
    fight.releaseFrom=FightMotion.bossPose(boss);
    boss.phase='attack';boss.timer=fight.signature?fight.signature.duration:fight.move==='charge'?1.22:boss.type==='asmodeus'&&fight.move==='rift'?.8:.46;fight.elapsed=0;fight.attackDuration=boss.timer;fight.landed=false;if(fight.move==='charge')FightMotion.impact(boss);
    if(fight.move==='charge'||fight.move==='signature')return;
    if(fight.move==='rift'){
      for(const x of fight.targets)burst(x,GROUND-22,profile.color,18);
      return;
    }
    if(fight.move==='pulse')return;
    const angles=fight.phaseTwo?[-.24,-.12,0,.12,.24]:[-.16,0,.16];
    for(const offset of angles)this.projectile(boss.x,boss.y-87,fight.aim+offset,profile);
    if(fight.move==='mirror'){
      const reflection=fight.reflection;
      this.projectile(reflection,GROUND-87,Math.atan2(player.y-65-(GROUND-87),player.x-reflection),profile);
    }
  },
  tryCounter(){
    const boss=Mission.boss;
    if(!player.cleanDodge||player.dodgeT<.14||!boss?.encounter||boss.dead||boss.pacified||boss.type==='nandi')return;
    player.cleanDodge=false;
    player.counterT=2.6;
    burst(player.x,player.y-60,'#edd5a1',14);
    toast('Clean dodge · counter on the next opening');
  },
  damageScale(boss){
    if(!boss.encounter)return player.x>=this.left-12?1:0;
    if(boss.phase==='intro')return 0;
    return boss.phase==='recover'?1:.28;
  },
  draw(){
    const boss=Mission.boss,f=boss?.encounter;
    if(!f||boss.dead||boss.pacified)return;
    if(Mission.rewindPreview>0){for(const p of platforms)if(p.rewindX!==undefined){rect(p.rewindX-cam,p.rewindY,p.w,p.h,'#8ed3f078');line([[p.rewindX-cam,p.rewindY],[p.rewindX-cam+p.w,p.rewindY]],'#d0f4fd',3)}}
    const profile=this.profiles[boss.type], x=boss.x-cam;
    const color=profile.color;
    if(f.signature&&(boss.phase==='windup'||boss.phase==='attack')){
      BossSignatures.draw(boss,profile);
      return;
    }
    if(boss.phase==='windup'){
      if(f.move==='charge'){
        const end=(f.dir<0?this.left:this.right)-cam;
        rect(Math.min(x,end),GROUND-9,Math.abs(end-x),7,'#f1a35c88');
        for(let n=Math.min(x,end)+20;n<Math.max(x,end);n+=56){
          line([[n-f.dir*9,GROUND-23],[n,GROUND-16],[n-f.dir*9,GROUND-9]],color,2);
        }
      }else if(f.move==='rift'){
        for(const target of f.targets){
          ellipse(target-cam,GROUND-4,f.radius,9,'#fe984958');
          line([[target-cam,GROUND-6],[target-cam,GROUND-100]],color,1.5);
        }
      }else if(f.move==='pulse'){
        ellipse(x,GROUND-5,53+Math.sin(time*17)*8,10,color);
      }else{
        line([[x,GROUND-87],[x+Math.cos(f.aim)*250,GROUND-87+Math.sin(f.aim)*250]],color+'88',2);
        if(f.move==='mirror'&&ActorArt.bosses.complete&&ActorArt.bosses.naturalWidth){
          g.save();g.globalAlpha=.52;
          g.drawImage(ActorArt.bosses,512,0,256,256,f.reflection-cam-78,GROUND-151,156,156);
          g.restore();
        }
      }
      label(clamp(x,90,W-90),87,f.name.toUpperCase()+' · '+(f.move==='charge'||f.move==='pulse'?'JUMP OR DODGE':'DODGE'));
    }else if(boss.phase==='attack'&&f.move==='rift'){
      for(const target of f.targets){if(boss.type==='asmodeus'){const spread=smooth(f.elapsed/.19);rect(target-cam-f.radius*spread,GROUND-15,f.radius*spread*2,15,'#ed754899');}Elements.effect(boss.type==='asmodeus'?'fire':'spark',target-cam,GROUND,f.elapsed,1.3)}
    }else if(boss.phase==='recover'){
      glow(x,GROUND-80,73,color+'42');
      label(clamp(x,105,W-105),87,boss.type==='nandi'?'LIGHT A PEACE SEAL · E':player.counterT>0?'BONUS COUNTER · F':'OPEN TO COUNTER · F');
    }
  }
};
