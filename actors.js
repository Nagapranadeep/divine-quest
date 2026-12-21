'use strict';
const actorImage=name=>{const im=new Image();im.src='assets/'+name+'.webp';return im};
const ActorArt={heroes:['naga-motion','samanvitha-motion'].map(actorImage),combat:['naga-combat','samanvitha-combat'].map(actorImage),acting:actorImage('acting'),enemies:actorImage('enemies-motion'),bosses:actorImage('bosses')};
const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)},mixPose=(list,t)=>{const f=clamp(t,0,.9999)*(list.length-1),i=Math.floor(f),a=smooth(f-i);return[[list[i],1-a],[list[Math.min(i+1,list.length-1)],a]]};
function animateActor(a,dt){a.anim??={speed:0,air:0,land:0,grounded:true,phase:0};const m=a.anim;m.speed=lerp(m.speed,clamp(Math.abs(a.vx||0)/245,0,1),1-Math.exp(-dt*13));m.air=lerp(m.air,a.grounded?0:1,1-Math.exp(-dt*18));if(a.grounded&&!m.grounded)m.land=.2;m.land=Math.max(0,m.land-dt);m.grounded=a.grounded;if(m.speed>.02)m.phase+=Math.abs(a.vx||0)/115*dt*Math.PI*2;a.hurtT=Math.max(0,(a.hurtT||0)-dt)}
function drawActorFrame(image,index,alpha,height=142){const who=ActorArt.heroes.indexOf(image);if(who>=0){drawHeroLayers(g,[{image,key:who?'samanvitha-motion':'naga-motion',index,weight:alpha}],who,height);return}if(!image?.complete||!image.naturalWidth)return;const r=height/224;g.save();g.globalAlpha*=alpha;g.drawImage(image,index%4*192,Math.floor(index/4)*256,192,256,-96*r,-244*r,192*r,256*r);g.restore()}
function character(x,y,who,walk=0,vx=0,face=1,scale=1,actor=player){const art=ActorArt.heroes[who];if(!art.complete||!art.naturalWidth)return;const m=actor.anim||{speed:0,air:0,land:0,phase:0},air=m.air||0,combat=actor.combat,layers=[],key=who?'samanvitha':'naga';
 const add=(image,key,index,weight)=>{if(weight>.002)layers.push({image,key,index,weight})};g.save();g.translate(x-cam,y);g.scale(scale,scale);ellipse(0,2,22*(1-air*.25),4,'#00141966');g.scale(face,1);
 let lean=clamp(vx/320,-1,1)*.025;if(actor.hurtT>0)lean-=Math.sin(actor.hurtT/.3*Math.PI)*.08;
 if(combat){const p=clamp(combat.elapsed/combat.duration,0,1);lean+=Math.sin(p*Math.PI*2)*(who?.025:.045);g.scale(1+Math.sin(p*Math.PI)*.025,1-Math.sin(p*Math.PI)*.025)}g.rotate(lean);g.translate(0,Math.abs(vx)>20?Math.sin(m.phase*2)*.6:Math.sin(time*2)*.6);
 if(actor.actingPose!==undefined){const pose=actor.actingPose,weight=actor.actingBlend??1;add(ActorArt.acting,'acting',pose,weight);add(art,key+'-motion',8,1-weight)}
 else if(actor.hurtT>0&&ActorArt.combat[who].complete)add(ActorArt.combat[who],key+'-combat',10,1);
 else if((actor.dodgeT||0)>0){const p=1-actor.dodgeT/.3;for(const [index,weight] of mixPose([0,8,8,9,0],p))add(ActorArt.combat[who],key+'-combat',index,weight)}
 else if(combat?.kind==='ward')add(ActorArt.combat[who],key+'-combat',11,1);
 else if(combat){const p=combat.elapsed/combat.duration,poses=combat.combo===2?[0,1,6,7,4,5]:[0,1,2,3,4,5];for(const [index,weight] of mixPose(poses,p))add(ActorArt.combat[who],key+'-combat',index,weight)}
 else{const f=(m.phase%(Math.PI*2)+Math.PI*2)%(Math.PI*2)/(Math.PI*2)*8,idx=Math.floor(f),a=smooth(f%1),landing=m.land>0?Math.sin(m.land/.2*Math.PI)*.6:0;add(art,key+'-motion',8,(1-air)*(1-m.speed)*(1-landing));add(art,key+'-motion',idx,(1-air)*m.speed*(1-a)*(1-landing));add(art,key+'-motion',(idx+1)%8,(1-air)*m.speed*a*(1-landing));add(art,key+'-motion',11,(1-air)*landing);add(art,key+'-motion',actor.vy< -160?9:actor.vy>220?11:10,air)}
 if(!Rig.draw(g,actor,who,166))drawHeroLayers(g,layers,who,166);
 if((actor.dodgeT||0)>0){const opacity=Math.sin((1-actor.dodgeT/.3)*Math.PI);g.globalAlpha=opacity;line([[-20,-85],[-63,-85]],'#a7f4e6aa',2);line([[-16,-64],[-50,-64]],'#a7f4e666',1);g.globalAlpha=1}
 if(combat?.kind==='ward'){glow(0,-80,65,'#9df5d844')}else if(combat){const p=clamp(combat.elapsed/combat.duration,0,1),charge=smooth(p/.42),release=smooth((p-.33)/.32),recover=smooth((p-.76)/.24);if(who===0){g.save();g.translate(actor.rigHand?.x??lerp(9,42,Math.sin(p*Math.PI)),actor.rigHand?.y??(-83-9*Math.sin(p*Math.PI)));g.rotate(lerp(-1.6,1.45,release)-recover*.7);line([[0,20],[0,-65]],'#c8af78',3);const weapon=combat.weapon||weaponName();if(weapon==='Parshu'){g.fillStyle='#e4e9da';g.beginPath();g.moveTo(0,-66);g.bezierCurveTo(32,-81,38,-39,0,-46);g.fill();line([[0,-65],[21,-65]],'#b1c8c0',1)}else if(weapon==='Trishul'){line([[-10,-75],[-10,-65],[0,-55],[10,-65],[10,-75]],'#effbd4',2);line([[0,-55],[0,-79]],'#effbd4',2)}g.restore();if(p>.3&&p<.77){g.save();g.globalAlpha=Math.sin((p-.3)/.47*Math.PI)*.8;for(let j=0;j<3;j++){g.strokeStyle=j?'#96dbcc66':'#e4ffe0';g.lineWidth=4-j;g.beginPath();g.ellipse(21,-77,67-j*5,48-j*4,0,-1.8+release*1.3,.2+release*1.9);g.stroke()}g.restore()}}else{const hx=actor.rigHand?.x??26+release*18,hy=actor.rigHand?.y??-85;glow(hx,hy,18+charge*30,'#80e9f455');ellipse(hx,hy,3+charge*4,3+charge*4,'#e0ffff')}}
 g.restore();
}
function drawHeroLayers(ctx,layers,who,height){if(Wardrobe.layers(ctx,layers,who,height))return;const r=height/224;for(const l of layers){const d=IDENTITY_DATA[l.key];if(!d||!l.image.complete||!l.image.naturalWidth)continue;ctx.save();ctx.globalAlpha*=l.weight;ctx.drawImage(l.image,l.index%4*d.cw,Math.floor(l.index/4)*d.ch,d.cw,d.ch,-d.cw*r/2,-d.feet*r,d.cw*r,d.ch*r);ctx.restore()}}





