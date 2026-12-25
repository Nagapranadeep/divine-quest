'use strict';

const HitResponse={
  apply(enemy,damage,dir){
    enemy.hurtSpd=dir;
    enemy.hurtDuration=enemy.boss?.24:damage>=36?.34:.24;
    enemy.hurt=enemy.hurtDuration;
    if(enemy.boss){enemy.kb=0;enemy.stun=0;return}
    enemy.vx=0;
    enemy.attacked=true;
    enemy.phase='hurt';
    enemy.timer=.28;
    enemy.stun=enemy.hurtDuration;
    enemy.kb=dir*(damage>=36?305:220);
  },
  tick(enemy,dt){
    if(!enemy.kb)return;
    const floor=platforms.find(p=>Math.abs(enemy.y-p.y)<8&&enemy.x>=p.x&&enemy.x<=p.x+p.w);
    if(!floor){enemy.kb=0;return}
    const left=Math.max(enemy.origin-340,floor.x+15);
    const right=Math.min(enemy.origin+340,floor.x+floor.w-15);
    if(left>right){enemy.kb=0;return}
    enemy.x=clamp(enemy.x+enemy.kb*dt,left,right);
    enemy.kb*=Math.exp(-dt*11);
    if(Math.abs(enemy.kb)<5)enemy.kb=0;
  },
  pose(enemy){
    if(!enemy.hurt||!enemy.hurtDuration)return;
    const t=clamp(1-enemy.hurt/enemy.hurtDuration,0,1);
    const impact=Math.sin(Math.PI*t)*Math.pow(1-t,.35);
    const direction=(enemy.hurtSpd||1)*-(enemy.dir||1);
    const factor=enemy.boss?.52:1;
    g.translate(direction*13*impact*factor,-4*impact);
    g.rotate(direction*.21*impact*factor);
    g.scale(1+.04*impact,1-.13*impact*factor);
  }
};
