'use strict';
// Damage is released on the swing/cast contact frame, not on button-down.
const Combat={last:-10,combo:0,effects:[],
 tick(dt){for(const e of Mission.enemies){if(e.kb){e.x=clamp(e.x+e.kb*dt,35,WORLD-50);e.kb*=Math.exp(-dt*12)}e.deathT=Math.max(0,(e.deathT||0)-dt)}this.effects=this.effects.filter(e=>(e.life-=dt)>0);
 const c=player.combat;if(!c)return;c.elapsed+=dt;if(c.elapsed>=c.release&&!c.released){c.released=true;Mission.strike()}if(c.kind==='melee'&&Math.abs(c.elapsed-c.release)<.085)player.x=clamp(player.x+c.direction*FightMotion.swing(c).drive*Math.cos((c.elapsed-c.release)/.17*Math.PI)*dt,25,WORLD-35);if(c.elapsed>=c.duration){player.combat=null;player.attackT=0}},
 draw(){for(const e of this.effects){g.save();g.globalAlpha=clamp(e.life/.18,0,1);g.fillStyle=e.color;g.font='bold 14px sans-serif';g.textAlign='center';g.fillText(e.text,e.x-cam,e.y-(.65-e.life)*40);g.restore()}},
};
const baseMissionUpdate=Mission.update.bind(Mission),baseHit=Mission.hit.bind(Mission),baseDodge=Mission.dodge.bind(Mission),baseDraw=Mission.draw.bind(Mission),baseReady=Mission.ready.bind(Mission),baseReset=Mission.reset.bind(Mission);
const baseInteract=Mission.interact.bind(Mission);
Mission.interact=function(){const before=this.tasks.find(t=>!t.done&&Math.abs(player.x-t.x)<110&&Math.abs(player.y-t.y)<125);const result=baseInteract();if(before?.done){before.resolvedAt=time;Checkpoints.set(player.x,player.y);health=Math.min(5,health+1);updateHUD();if(this.config.type==='rescue'){showDialogue([[active?'Samanvitha':'Naga','You are safe now. Come with us—we will get you to shelter.']],null,{phase:'end',type:'rescue'})}else if(this.config.type==='rebuild'){showDialogue([['Samanvitha',before.label+' is restored. A place to live matters more than another treasure.']],null,{phase:Mission.ready()?'end':'event',type:'rebuild'})}}return result};
Mission.reset=function(i){baseReset(i);player.combat=null;player.hurtT=0;this.attackBuffer=0;Combat.combo=0;Combat.effects=[];this.rewound=false;this.rewindPreview=0;this.rewindSettle=0;this.history=[];this.historyClock=0};
Mission.attack=function(){if(state!=='play'||paused||!$('dialogue').hidden||$('modal').open )return;if(this.cooldown>0||player.combat){this.attackBuffer=.18;return}this.attackBuffer=0;if(this.stamina<14){toast('Catch your breath—energy is recovering.');return}this.stamina-=14;Combat.combo=time-Combat.last<1?Combat.combo%3+1:1;Combat.last=time;const peaceful=this.config.type==='nandi',weapon=Inventory.equipped(),style=Inventory.style(weapon),duration=peaceful?.5:active?.64:style.duration;player.combat={elapsed:0,duration,release:active?.30:style.release,weaponId:weapon,released:false,kind:peaceful?'ward':active?'cast':'melee',who:active,direction:player.face,combo:Combat.combo,weapon:weaponName()};player.attackT=duration;player.strikePending=0;this.cooldown=duration;tone(active?430:170,.12,.05,active?'sine':'triangle');this.hud()};
Mission.strike=function(){const c=player.combat;if(!c)return;if(c.kind==='chakraThrow'){this.shots.push({x:player.x+c.direction*47,y:player.y-112,vx:c.direction*700,vy:0,life:1.3,friendly:true,r:25,damage:90,kind:'chakra'});tone(610,.26,.075);return}if(c.kind==='ward'){invuln=Math.max(invuln,.24);burst(player.x,player.y-65,'#a6f6dd',14);toast('Keep your weapons lowered. Dodge and light the peace seals.');return}if(c.who===1){const close=this.enemies.find(e=>!e.dead&&!e.pacified&&Math.abs(e.x-player.x)<65&&Math.abs(e.y-player.y)<100&&(e.x-player.x)*c.direction> -28);if(close){this.hit(close,30);burst(close.x,close.y-75,'#9bdff4',10);return}this.shots.push({x:player.x+c.direction*(player.spriteHand?.x??39),y:player.y+(player.spriteHand?.y??-81),vx:c.direction*670,vy:0,life:1.25,friendly:true,caster:1,r:10,damage:30});tone(720,.2,.07);return}const style=Inventory.style(c.weaponId);let hit=false;
 for(const e of this.enemies){
  if(e.dead||e.pacified)continue;
  const dx=e.x-player.x;
  if(Math.abs(dx)>=style.range||Math.abs(e.y-player.y)>=100||dx*c.direction<=-24)continue;
  const armored=['guard','sentinel','akshay','ravana'].includes(e.type);
  const shadow=['wisp','demon','illusion','asmodeus','andhaka','indrajit'].includes(e.type);
  const bonus=c.weaponId==='parshu'&&armored?16:c.weaponId==='demonbane'&&shadow?9:0;
  const before=e.hp;this.hit(e,(Inventory.defs[c.weaponId]?.power||18)+(c.combo===3?12:0)+bonus);
  if(c.weaponId==='staff'&&!e.boss&&e.hp<before){e.phase='recover';e.timer=.65}
  hit=true;
 }if(hit){this.shake=.10;this.hitStop=.035}else tone(220,.07,.035,'triangle')};
Mission.hit=function(e,power){if(e.type==='nandi'){e.stun=.18;burst(e.x,e.y-65,'#a7f6e1',8);return}if(e.boss&&this.config.type==='conduits'&&!this.tasks.every(t=>t.done)){toast(e.type==='rama'?'Break the mirror seals around Rama first.':'Disable the three shield conduits first.');return}if(e.boss){const scale=BossFight.damageScale(e);if(!scale)return;power=Math.max(1,Math.round(power*scale));if(e.phase==='recover'&&player.counterT>0){player.counterT=0;power=Math.round(power*1.55);toast('Counter strike!');burst(e.x,e.y-80,'#f9dc9a',18)}}const x=e.x,hp=e.hp;baseHit(e,power);if(e.hp<hp){e.x=x;if(e.boss&&e.phase!=='recover')e.stun=0;e.kb=(player.combat?.direction||player.face)*(e.boss?0:220);e.hurt=.3;this.hitStop=.03;Combat.effects.push({text:String(hp-e.hp),x:e.x,y:e.y-145,life:.65,color:'#f3dfaf'});if(e.dead)e.deathT=.32}};
Mission.dodge=function(){const before=this.dodgeCooldown;baseDodge();if(this.dodgeCooldown>before){player.combat=null;this.attackBuffer=0;player.attackT=0;player.strikePending=0;player.dodgeT=.3;
 const move=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0);
 player.dodgeDir=move||player.face;
 player.face=player.dodgeDir;
 player.cleanDodge=true;
 this.cooldown=Math.max(this.cooldown,.18)}};
Mission.ready=function(){return baseReady()&&(!this.config?.clearEnemies||!this.enemies.some(e=>!e.dead&&!e.pacified))};
Mission.update=function(dt){
 Combat.tick(dt);
 baseMissionUpdate(dt);
 if(this.attackBuffer>0){
   this.attackBuffer=Math.max(0,this.attackBuffer-dt);
   if(!player.combat&&this.cooldown<=0)this.attack();
 }
 const boss=this.boss;
 if(level!==24||!boss||boss.dead)return;
 this.historyClock+=dt;
 if(this.historyClock>.08){
   this.historyClock=0;this.history.push({bx:boss.x});
   if(this.history.length>24)this.history.shift();
 }
 if(!this.rewound&&!this.rewindPreview&&boss.hp<boss.max*.5){
   this.rewindPreview=1.35;this.rewindTarget=this.history[0];
   toast('Time rift forming · glowing ledges mark where the arena will shift');
 }
 if(this.rewindPreview>0){
   this.rewindPreview=Math.max(0,this.rewindPreview-dt);
   if(this.rewindPreview===0){
     this.rewound=true;this.shots=[];
     BossFight.reverseTerrain(boss,this.rewindTarget,()=>{
       if(boss.dead)return;
       boss.hp=Math.min(boss.max,boss.hp+45);
       this.rewindSettle=.28;
     });
   }
 }
 if(this.rewindSettle>0){
   this.rewindSettle=Math.max(0,this.rewindSettle-dt);
   if(this.rewindSettle===0)showDialogue([
    ['Rishi','You have felt it now. The battlefield turns back.'],
    ['Samanvitha','The rift can only do that once. Keep fighting!']
   ],null,{phase:'event',type:'rewind'});
 }
};
Mission.draw=function(){baseDraw();for(const e of this.enemies)if(e.dead&&e.deathT>0){g.save();g.globalAlpha=e.deathT/.32;g.translate(0,(.32-e.deathT)*15);this.drawEnemy({...e,dead:false,hurt:.3,phase:'recover'});g.restore()}Combat.draw();Quest.drawRebuild()};





