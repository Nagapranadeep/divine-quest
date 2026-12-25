'use strict';

// Each signature attack stores its warning positions before it can deal damage.
const BossSignatures={
  nandi:{name:'Guardian’s double tremor',kind:'tremor',duration:1.42,tip:'Jump over both waves'},
  rishi:{name:'Time echo barrage',kind:'echo',duration:1.16,tip:'Dodge the first shot and its echo'},
  rama:{name:'Mirror pincer',kind:'pincer',duration:1.05,tip:'Jump over the mirrored rush'},
  asmodeus:{name:'Black-flame procession',kind:'inferno',duration:1.51,tip:'Climb a ledge or leave each marked lane'},
  andhaka:{name:'Shadow orbs',kind:'orbs',duration:1.15,tip:'Move between the three lines of fire'},
  akshay:{name:'Reversal charge',kind:'reversal',duration:1.6,tip:'Jump the charge, then its return'},
  indrajit:{name:'Prism crossfire',kind:'prism',duration:1.20,tip:'Watch both reflections and dodge'},
  ravana:{name:'Kingfall',kind:'kingfall',duration:1.35,tip:'Jump, then dodge the high wave'},
  prepare(boss){
    const move=this[boss.type],f=boss.encounter;
    f.signature=move;
    f.kind=move.kind;
    f.name=move.name;
    f.events=[];
    f.lanes=[];
    f.markers=[];
    f.sent=0;
    const x=clamp(player.x,BossFight.left+55,BossFight.right-55);
    const y=clamp(player.y-65,GROUND-175,GROUND-44);
    const left=BossFight.left+48,right=BossFight.right-48;
    const add=(at,shots)=>f.events.push({at,shots});
    const lineShot=(fromX,fromY,toX,toY,speed=350)=>({x:fromX,y:fromY,toX,toY,speed});
    const wave=(fromX,dir,speed=400,height=37)=>({x:fromX,y:GROUND-height,toX:fromX+dir*100,toY:GROUND-height,speed,wave:true});
    if(move.kind==='tremor'){
      add(.34,[wave(boss.x,-1),wave(boss.x,1)]);
      add(.93,[wave(boss.x,-1,490),wave(boss.x,1,490)]);
      f.markers.push({x:boss.x,y:GROUND-10});
    }else if(move.kind==='echo'){
      const shadow=x-150<BossFight.left?right:left;
      const shots=[lineShot(boss.x,boss.y-92,x,y,425),lineShot(shadow,GROUND-105,x,y,395)];
      add(.20,[shots[0]]);add(.65,[shots[1]]);
    }else if(move.kind==='pincer'){
      add(.25,[wave(left,1,440),wave(right,-1,440)]);
      f.markers.push({x:left,y:GROUND-95,ghost:true},{x:right,y:GROUND-95,ghost:true});
    }else if(move.kind==='inferno'){
      f.lanes=[{x:2900,on:.18,off:.61},{x:3110,on:.59,off:1.02},{x:3370,on:1,off:1.42}];
      if(f.dir<0)f.lanes.reverse().forEach((lane,i)=>{lane.on=.18+.41*i;lane.off=.61+.41*i});
    }else if(move.kind==='orbs'){
      const orbs=[{x:left+60,y:GROUND-160},{x:(left+right)/2,y:GROUND-222},{x:right-55,y:GROUND-154}];
      orbs.forEach((orb,i)=>{f.markers.push(orb);add(.23+i*.18,[lineShot(orb.x,orb.y,x,y,375)])});
    }else if(move.kind==='reversal'){
      f.turn=clamp(boss.x+f.dir*255,left,right);
      if(Math.abs(f.turn-boss.x)<80)f.turn=clamp(boss.x-f.dir*255,left,right);
      f.out=clamp(boss.x, left,right);
      f.markers.push({x:f.turn,y:GROUND-22});
    }else if(move.kind==='prism'){
      const first=[lineShot(left,GROUND-141,x+90,GROUND-50),lineShot(right,GROUND-132,x-90,GROUND-50)];
      const second=[lineShot(left,GROUND-75,x+40,y,415),lineShot(right,GROUND-75,x-40,y,415)];
      add(.23,first);add(.70,second);
      f.markers.push({x:left,y:GROUND-95,ghost:true},{x:right,y:GROUND-95,ghost:true});
    }else if(move.kind==='kingfall'){
      add(.61,[wave(boss.x,-1,510),wave(boss.x,1,510)]);
      add(.93,[wave(boss.x,-1,360,86),wave(boss.x,1,360,86)]);
      f.markers.push({x:boss.x,y:GROUND-10});
    }
  },
  tick(boss,profile){
    const f=boss.encounter, t=f.elapsed;
    while(f.sent<f.events.length&&t>=f.events[f.sent].at){
      const event=f.events[f.sent++];
      for(const shot of event.shots){
        const angle=Math.atan2(shot.toY-shot.y,shot.toX-shot.x);
        BossFight.projectile(shot.x,shot.y,angle,profile,{speed:shot.speed,kind:shot.wave?'boss-wave':'boss-bolt',radius:shot.wave?20:10});
        burst(shot.x,shot.y,profile.color,6);
      }
      if(f.kind==='kingfall'&&f.sent===1)Mission.shake=Math.max(Mission.shake,.22);
    }
    if(f.kind==='inferno'&&player.y>GROUND-89&&f.lanes.some(l=>t>=l.on&&t<l.off&&Math.abs(player.x-l.x)<78))damage(true);
    if(f.kind==='reversal'){
      if(t<.59){
        boss.x=lerp(f.out,f.turn,smooth(t/.55));
        boss.dir=f.turn>f.out?1:-1;
      }else if(t>.91){
        boss.x=lerp(f.turn,f.out,smooth((t-.91)/.54));
        boss.dir=f.turn>f.out?-1:1;
      }
      if((t<.59||t>.91)&&Math.abs(player.x-boss.x)<61&&player.y>GROUND-83)damage(true);
    }
  },
  draw(boss,profile){
    const f=boss.encounter,color=profile.color,t=f.elapsed;
    const warning=boss.phase==='windup';
    const origin=boss.x-cam;
    if(warning){
      for(const event of f.events){
        for(const shot of event.shots){
          if(shot.wave||f.kind==='orbs'&&event.at>.3)continue;
          const endX=lerp(shot.x,shot.toX,.88);
          const endY=lerp(shot.y,shot.toY,.88);
          line([[shot.x-cam,shot.y],[endX-cam,endY]],color+'92',2);
        }
      }
      for(const lane of f.lanes)ellipse(lane.x-cam,GROUND-5,78,9,'#fa91595b');
      if(['pincer','reversal','tremor','kingfall'].includes(f.kind)){
        const a=f.kind==='reversal'?Math.min(f.out,f.turn):BossFight.left;
        const b=f.kind==='reversal'?Math.max(f.out,f.turn):BossFight.right;
        line([[a-cam,GROUND-7],[b-cam,GROUND-7]],color+'88',5);
      }
      label(clamp(origin,150,W-150),87,f.name.toUpperCase()+' · '+f.signature.tip.toUpperCase());
    }
    for(const marker of f.markers){
      const x=marker.x-cam;
      if(marker.ghost&&(warning||t<.8)){
        const flip=marker.x>boss.x?-1:1;
        g.save();g.globalAlpha=warning?.52:.32;
        if(boss.type==='indrajit'&&ActorArt.bosses.naturalWidth){
          g.translate(x,GROUND);g.scale(flip,1);g.drawImage(ActorArt.bosses,512,0,256,256,-76,-146,152,152);
        }else if(boss.type==='rama'){
          g.translate(x,GROUND);g.scale(flip,1);SpriteMotion.draw(g,{grounded:true,performance:'protect'},0,145);
        }
        g.restore();
      }else if(warning||f.kind==='orbs'&&t<.66){
        glow(x,marker.y,34,color+'50');ellipse(x,marker.y,6+Math.sin(time*9)*2,6,color);
      }
    }
    if(boss.phase==='attack'){
      for(const lane of f.lanes){
        const x=lane.x-cam;
        if(t<lane.on)ellipse(x,GROUND-5,78,10,'#ffa06170');
        else if(t<lane.off){
          rect(x-78,GROUND-15,156,15,'#f05c3799');
          for(const offset of [-51,0,51])Elements.fire(x+offset,GROUND,t,.73);
        }
      }
      if(f.kind==='reversal'&&t>.55&&t<.91){
        glow(f.turn-cam,GROUND-58,75,color+'66');
        label(clamp(f.turn-cam,115,W-115),GROUND-161,'RETURN CHARGE · JUMP');
      }
    }
  }
};
