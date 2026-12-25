'use strict';

const FightMotion={
  swings:{
    unarmed:{shape:'jab',reach:86,color:'#ece0c4',load:-.05,hit:.075,drive:105},
    staff:{shape:'sweep',reach:115,color:'#f5d298',load:-.09,hit:.1,drive:125},
    trishul:{shape:'thrust',reach:174,color:'#a8e5ed',load:-.065,hit:.14,drive:165},
    parshu:{shape:'chop',reach:108,color:'#f1bb7c',load:-.16,hit:.2,drive:123},
    demonbane:{shape:'slice',reach:122,color:'#e0acff',load:-.12,hit:.13,drive:150}
  },
  swing(c){return this.swings[c.weaponId]||this.swings.unarmed},
  progress(c){
    const pre=smooth((c.elapsed||0)/Math.max(.02,c.release));
    const post=smooth(((c.elapsed||0)-c.release)/Math.max(.02,c.duration-c.release));
    return {pre,post};
  },
  actorPose(ctx,c){
    if(c.kind==='ward')return;
    const s=this.swing(c),{pre,post}=this.progress(c);
    const load=Math.sin(pre*Math.PI);
    const impact=smooth((pre-.48)/.52)*(1-post);
    if(c.kind==='cast'||c.kind==='chakraThrow'){
      ctx.translate(4*impact,0);
      ctx.rotate(-.035*load+.057*impact);
      return;
    }
    ctx.translate(-7*load+12*impact,0);
    ctx.rotate(load*s.load+impact*s.hit);
    ctx.scale(1+load*.034,1-load*.062+impact*.023);
  },
  trace(c){
    const s=this.swing(c),d=c.elapsed-c.release;
    if(d<-.035||d>.24)return;
    const t=clamp((d+.035)/.22,0,1), alpha=Math.sin(t*Math.PI);
    const reach=s.reach;
    g.save();g.globalAlpha=.84*alpha;
    g.strokeStyle=s.color;g.lineCap='round';
    g.lineWidth=4+alpha*3;
    g.beginPath();
    switch(s.shape){
      case 'thrust':{
        const tip=reach*(.57+.43*smooth(t));
        g.moveTo(tip-64,-95);g.lineTo(tip,-95);g.stroke();
        line([[tip-26,-105],[tip,-95],[tip-26,-85]],s.color,2);
        break;
      }
      case 'chop':
        g.moveTo(6,-162);g.quadraticCurveTo(reach+43,-131,reach-5,-42);
        g.stroke();break;
      case 'slice':
        g.moveTo(reach,-132);g.quadraticCurveTo(reach+31,-87,32,-45);
        g.stroke();
        line([[reach-15,-121],[72,-67],[44,-58]],'#f7dbff',2);break;
      case 'sweep':
        g.moveTo(30,-57);g.quadraticCurveTo(reach+55,-70,reach,-101);
        g.stroke();break;
      default:
        g.moveTo(33,-97);g.lineTo(reach,-94);g.stroke();
    }
    g.restore();
  },
  chakraWindup(c){
    if(c.elapsed>=c.release)return;
    const p=smooth(c.elapsed/c.release);
    g.save();g.globalAlpha=.24+.76*p;
    glow(43,-113,20+p*22,'#f5c45b77');
    Inventory.chakraArt(43,-113,8+p*12,time*14);
    g.restore();
  },
  castGlow(c){
    const d=c.elapsed-c.release;
    if(d<-.20||d>.17)return;
    const alpha=Math.sin(clamp((d+.2)/.37,0,1)*Math.PI);
    g.save();g.globalAlpha=alpha;
    glow(49,-96,25+alpha*17,'#8fefff88');
    ellipse(49,-96,3+alpha*5,3+alpha*5,'#dcfffb');
    g.restore();
  },
  // Use the pose under the same foot origin as collision. The body never changes
  // world position merely because the attack's visual phase changes.
  bossPose(boss){
    const attack=boss.encounter;
    const phase=boss.phase;
    const signature=attack?.signature?.kind;
    const move=signature==='reversal'?'charge':['tremor','kingfall'].includes(signature)?'pulse':signature?'rift':attack?.move||'charge';
    const result={x:0,y:0,angle:0,sx:1,sy:1,energy:0};
    if(phase==='windup'){
      const duration=attack?.tellDuration||1.05;
      const p=smooth(1-boss.timer/duration);
      result.y=2*p;
      result.x=(move==='charge'?11:5)*p;
      result.angle=(move==='charge'?.14:-.09)*p;
      result.sx=1+.09*p;
      result.sy=1-.13*p;
      result.energy=p;
    }else if(phase==='attack'){
      const t=attack?.elapsed||0;
      if(move==='charge'){
        result.angle=-.17;
        result.y=-Math.abs(Math.sin(t*23))*7;
        result.sx=1.06;result.sy=.98;
      }else{
        const wave=Math.sin(Math.PI*clamp(t/(attack?.attackDuration||.5),0,1));
        result.x=-12*wave;
        result.y=move==='pulse'?-44*Math.sin(Math.PI*clamp(t/(signature==='kingfall'?.61:signature==='tremor'?.34:.37),0,1)):-((boss.type==='asmodeus'?27:move==='rift'?20:9)*wave);
        const landing=signature==='kingfall'?.61:signature==='tremor'?.34:.37;
        if(move==='pulse'&&t>=landing)result.sy=.84+.16*smooth((t-landing)/.09);
        result.angle=-.145*wave;
        result.sy=1+.085*wave;
        result.energy=wave;
      }
    }else if(phase==='recover'){
      const p=clamp(boss.timer/(attack?.recoverDuration||1.55),0,1);
      result.angle=.095*p;
      result.sy=1-.10*p;
      result.y=2*p;
    }
    const source=phase==='attack'?attack?.releaseFrom:phase==='recover'?attack?.recoverFrom:null;
    if(source){
      const age=phase==='attack'?attack.elapsed:attack.recoverDuration-boss.timer;
      const blend=smooth(age/(phase==='attack'?.10:.19));
      for(const key of Object.keys(result))result[key]=lerp(source[key],result[key],blend);
    }
    return result;
  },
  bossArt(boss){
    const pose=this.bossPose(boss);
    const color=BossFight.profiles[boss.type]?.color||'#ebc79a';
    if(pose.energy>.05&&boss.encounter?.move!=='charge'){
      g.save();g.globalAlpha=pose.energy*.66;
      glow(-36,-100,27+pose.energy*27,color+'68');
      ellipse(-36,-100,pose.energy*8,pose.energy*8,color);
      g.restore();
    }
    g.translate(pose.x,pose.y);
    g.rotate(pose.angle);
    g.scale(pose.sx,pose.sy);
  },
  impact(boss){
    if(boss.encounter?.move==='charge'||boss.encounter?.move==='pulse'){
      burst(boss.x,GROUND-5,BossFight.profiles[boss.type].color,12);
      Mission.shake=Math.max(Mission.shake,.14);
    }
  }
};
