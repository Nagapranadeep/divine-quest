'use strict';

const DefeatMotion={
  begin(enemy,direction){
    const spirit=['illusion','wisp','demon','sentinel'].includes(enemy.type);
    enemy.defeat={elapsed:0,duration:enemy.boss?1.12:spirit?.65:.89,direction:direction||1,spirit};
    enemy.kb=0;
    enemy.vx=0;
  },
  tick(enemy,dt){
    if(enemy.defeat)enemy.defeat.elapsed=Math.min(enemy.defeat.duration,enemy.defeat.elapsed+dt);
  },
  pose(enemy){
    const action=enemy.defeat;
    if(!action)return;
    const p=clamp(action.elapsed/action.duration,0,1);
    const dir=action.direction*-(enemy.dir||1);
    if(action.spirit){
      g.translate(dir*11*smooth(p),-26*smooth(p));
      g.rotate(dir*.17*p);
      g.scale(1-.23*p,1+.1*p);
      return;
    }
    const recoil=Math.sin(Math.PI*clamp(p/.32,0,1));
    const fall=smooth((p-.18)/.53);
    g.translate(dir*(8*recoil+31*fall),10*fall);
    g.rotate(dir*(.18*recoil+1.25*fall));
    g.scale(1+.11*fall,1-.18*fall);
  },
  draw(enemy){
    const action=enemy.defeat;
    if(!action||action.elapsed>=action.duration)return;
    const p=action.elapsed/action.duration,x=enemy.x-cam;
    if(x< -160||x>W+160)return;
    g.save();
    g.globalAlpha=1-smooth((p-(action.spirit?.25:.6))/(action.spirit?.75:.4));
    Mission.drawEnemy({...enemy,hurt:0,phase:'defeated',dead:true,pacified:true});
    g.restore();
    const color=enemy.boss?BossFight.profiles[enemy.type]?.color||'#d3b1ee':action.spirit?'#9fdcdc':'#dbbf9a';
    g.save();
    g.globalAlpha=(1-p)*.72;
    const count=action.spirit?10:6;
    for(let i=0;i<count;i++){
      const lift=action.spirit?30+((i*19)%80):9+i*3;
      ellipse(x+Math.sin(i*5.7)*p*64,enemy.y-(action.spirit?57:5)-lift*p,1.4+(i%3)*.5,2,color);
    }
    g.restore();
  }
};
