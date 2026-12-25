'use strict';
const actorImage=name=>{const im=new Image();im.src='assets/'+name+'.webp';return im};
const ActorArt={heroes:['naga-motion','samanvitha-motion'].map(actorImage),enemies:actorImage('enemies-cutout'),bosses:actorImage('bosses-cutout')};
const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
function animateActor(a,dt){a.anim??={speed:0,air:0,land:0,grounded:true,phase:0,runHold:0};const m=a.anim;m.speed=lerp(m.speed,clamp(Math.abs(a.vx||0)/245,0,1),1-Math.exp(-dt*13));m.air=lerp(m.air,a.grounded?0:1,1-Math.exp(-dt*18));if(a.grounded&&!m.grounded){
  m.land=.18;
  if(a===player&&(m.lastVy||0)>245&&Mission.config.type!=='dive'){
    burst(a.x,a.y,'#c6b595',Math.min(8,Math.round(m.lastVy/90)));
  }
 }
 m.lastVy=a.vy||0;m.land=Math.max(0,m.land-dt);m.grounded=a.grounded;if(Math.abs(a.vx||0)>25)m.runHold=.08;else m.runHold=Math.max(0,(m.runHold||0)-dt);if(m.speed>.02)m.phase+=Math.abs(a.vx||0)/170*dt*Math.PI*2;a.hurtT=Math.max(0,(a.hurtT||0)-dt)}
function drawActorFrame(image,index,alpha,height=166){const who=ActorArt.heroes.indexOf(image);if(who<0)return;g.save();g.globalAlpha*=alpha;SpriteMotion.draw(g,{grounded:true,performance:index===9?'protect':'',anim:{speed:index<8?1:0,phase:index/8*Math.PI*2,air:0}},who,height);g.restore()}
function character(x,y,who,walk=0,vx=0,face=1,scale=1,actor=player){g.save();g.translate(x-cam,y);g.scale(scale,scale);if(actor.grounded!==false&&CHAPTERS[level].outfit!=='dive')ellipse(0,2,22,4,'#00141955');g.scale(face,1);
 if(actor===player||actor===companion){
   const motion=actor.anim||{};
   const land=Math.min(1,(motion.land||0)/.18);
   const swimming=level===3&&actor.grounded===false;
   const inAir=actor.grounded===false&&!swimming;
   const velocity=motion.lastVy||0;
   const airborneStretch=inAir?clamp(-velocity/900,-.025,.045):0;
   const dash=Math.max(0,(actor.dodgeT||0)/.3);
   const compression=land*.057+dash*.036;
   const lean=(actor.combat?0:Math.min(1,Math.abs(vx)/320)*.022)+dash*.095;
   const swimAngle=swimming
     ?clamp((actor.vy||0)/2700,-.12,.12)+Math.sin(time*5)*.021
     :0;
   if(swimming)g.translate(0,Math.sin(time*5)*1.4);
   g.rotate(lean+swimAngle);
   g.scale(1+compression*.55,1-compression+airborneStretch);
 }
 if(actor.combat)FightMotion.actorPose(g,actor.combat);
 SpriteMotion.draw(g,actor,who,166);
 if(actor.combat?.kind==='melee')FightMotion.trace(actor.combat);
 if(actor.combat?.kind==='cast')FightMotion.castGlow(actor.combat);
 if(actor.combat?.kind==='chakraThrow')FightMotion.chakraWindup(actor.combat);if((actor.dodgeT||0)>0){g.save();g.globalAlpha=Math.sin((1-actor.dodgeT/.3)*Math.PI)*.6;line([[-25,-78],[-60,-78]],'#a7f4e699',2);g.restore()}g.restore()}
