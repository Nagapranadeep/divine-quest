'use strict';
// The partner follows the route actually travelled, including its jump arc.
// It does not make a second, shorter physics jump and fall through the landing.
const Follower={route:[],distance:70,
 reset(){const floor=platforms.find(p=>player.x>p.x+16&&player.x<p.x+p.w-16&&Math.abs(player.y-p.y)<10),x=floor?clamp(player.x-player.face*60,floor.x+22,floor.x+floor.w-22):player.x;Object.assign(companion,{x,y:player.y,vx:0,vy:0,grounded:player.grounded,walk:0});this.route=[{x,y:player.y,grounded:player.grounded},{x:player.x,y:player.y,grounded:player.grounded}];this.distance=70},
 at(distance){let travelled=0;for(let i=this.route.length-1;i>0;i--){const a=this.route[i],b=this.route[i-1],len=Math.hypot(a.x-b.x,a.y-b.y);if(travelled+len>=distance&&len>.001){const t=(distance-travelled)/len;return{x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t),grounded:a.grounded&&b.grounded}}travelled+=len}return this.route[0]},
 update(dt){if(!this.route.length)this.reset();const last=this.route[this.route.length-1],d=Math.hypot(player.x-last.x,player.y-last.y);if(d>180){this.reset();return}if(d>.15)this.route.push({x:player.x,y:player.y,grounded:player.grounded});else last.grounded=player.grounded;while(this.route.length>650)this.route.shift();let target=this.at(this.distance);
 if(level===6&&Fieldcraft.state.rejoin){
   this.distance=Math.max(70,this.distance-dt*210);
   target=this.at(this.distance);
   if(this.distance===70)Fieldcraft.state.rejoin=false;
 }else if(player.grounded&&Math.abs(player.vx)<25&&!target.grounded){this.distance=Math.max(0,this.distance-dt*190);target=this.at(this.distance)}else if(Math.abs(player.vx)>30)this.distance=lerp(this.distance,70,1-Math.exp(-dt*4));const oldX=companion.x,oldY=companion.y;companion.x=target.x;companion.y=target.y;companion.vx=(companion.x-oldX)/dt;companion.vy=(companion.y-oldY)/dt;companion.grounded=target.grounded;companion.walk+=Math.abs(companion.vx)*dt*.035}
};
const Checkpoints={point:null,timer:0,groundTime:0,
 reset(){this.point={x:120,y:GROUND,level};this.timer=0;this.groundTime=0;Follower.reset()},
 set(x=player.x,y=player.y){const s=typeof Campaign!=='undefined'?Campaign.state:null;if(s&&!s.done&&((s.kind==='winch'&&x>790)||(['crate','crystal','generator'].includes(s.kind)&&x>1660)))return false;const candidates=platforms.filter(p=>x>p.x+18&&x<p.x+p.w-18&&p.y>=y-12).sort((a,b)=>a.y-b.y),floor=candidates[0];if(!floor)return false;this.point={x:clamp(x,floor.x+24,floor.x+floor.w-24),y:floor.y,level};checkpoint=this.point.x;this.timer=0;return true},
 update(dt){this.timer+=dt;this.groundTime=player.grounded?this.groundTime+dt:0;if(this.groundTime<.1||this.timer<.6||Math.abs(player.x-(this.point?.x??120))<90)return;if(Mission.enemies.some(e=>!e.dead&&!e.pacified&&Math.abs(e.x-player.x)<180))return;this.set()},
 respawn(full=false){const p=this.point?.level===level?this.point:{x:120,y:GROUND};if(full)health=5;Object.assign(player,{x:p.x,y:p.y,vx:0,vy:0,grounded:true,combat:null,attackT:0,dodgeT:0,hurtT:0,cleanDodge:false,counterT:0});Mission.attackBuffer=0;Mission.shots=[];for(const e of Mission.enemies)if(!e.dead){e.stun=Math.max(e.stun||0,.7);e.timer=Math.max(e.timer,.8)}invuln=2;jumpBuffer=0;coyote=.14;keys={};flash=.18;Follower.reset();cam=clamp(player.x-W*.36,0,WORLD-W);toast(full?'A second chance · returned to your latest safe point':'Back on safe ground · progress kept');updateHUD()},
 fall(){health=Math.max(0,health-1);this.respawn(health<=0)}
};
