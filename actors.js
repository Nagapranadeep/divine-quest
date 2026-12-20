'use strict';
// Feet-aligned, padded animation atlases. Each hero has eight gait poses and four action poses.
const ActorArt={heroes:['naga','samanvitha'].map(name=>{const im=new Image();im.src='assets/'+name+'-motion.webp';return im}),enemies:new Image()};
ActorArt.enemies.src='assets/enemies-motion.webp';
ActorArt.bosses=new Image();ActorArt.bosses.src='assets/bosses.webp';
function animateActor(a,dt){a.anim??={speed:0,air:0,land:0,grounded:true,pose:8,phase:0};const m=a.anim;
 m.speed=lerp(m.speed,clamp(Math.abs(a.vx||0)/240,0,1),1-Math.exp(-dt*14));m.air=lerp(m.air,a.grounded?0:1,1-Math.exp(-dt*20));
 if(a.grounded&&!m.grounded)m.land=.18;m.land=Math.max(0,m.land-dt);m.grounded=a.grounded;
 if(m.speed>.03)m.phase+=(Math.abs(a.vx||0)/150)*dt*Math.PI*2;
}
function drawActorFrame(image,index,alpha,height=142){if(alpha<=.005)return;const r=height/224;g.save();g.globalAlpha*=alpha;g.drawImage(image,index%4*192,Math.floor(index/4)*256,192,256,-96*r,-244*r,192*r,256*r);g.restore()}
function character(x,y,who,walk=0,vx=0,face=1,scale=1,actor=player){const art=ActorArt.heroes[who];if(!art.complete||!art.naturalWidth)return;const m=actor.anim||{speed:0,air:0,land:0,phase:0},moving=m.speed>.06,air=m.air,attack=actor.attackT||0;
 g.save();g.translate(x-cam,y);g.scale(scale,scale);ellipse(0,2,22*(1-air*.25),4,'#00141966');g.scale(face,1);
 // Blending a short part of each transition keeps footfalls crisp without snapping poses.
 const phase=(m.phase%(Math.PI*2)+Math.PI*2)%(Math.PI*2),f=phase/(Math.PI*2)*8,frame=Math.floor(f),blend=clamp((f%1-.7)/.3,0,1);
 const landing=m.land>0?Math.sin(m.land/.18*Math.PI)*.7:0;const breath=moving||air>.1?0:Math.sin(time*2)*.5;
 g.translate(0,breath);g.rotate((actor.dodgeT||0)>0?-.12:clamp(vx/320,-1,1)*.018);
 let pose=actor.vy< -160?9:actor.vy>220?11:10;
 if(attack>0)pose=who===0?9:10;
 const airWeight=attack>0?Math.max(air,.85):air;
 const groundWeight=1-airWeight;
 drawActorFrame(art,8,groundWeight*(1-m.speed)*(1-landing));
 drawActorFrame(art,frame,groundWeight*m.speed*(1-landing)*(1-blend));
 drawActorFrame(art,(frame+1)%8,groundWeight*m.speed*(1-landing)*blend);
 drawActorFrame(art,11,groundWeight*landing);drawActorFrame(art,pose,airWeight);
 const outfit=CHAPTERS[level].outfit;
 // Equipment follows the same silhouette rather than substituting a different face or body.
 if(outfit==='winter'||outfit==='rain'){g.save();g.globalAlpha=.32;g.fillStyle=outfit==='winter'?'#b9d5df':'#c7ac77';g.beginPath();g.moveTo(-14,-116);g.quadraticCurveTo(-32,-94,-24,-62);g.lineTo(-6,-65);g.lineTo(8,-105);g.closePath();g.fill();g.restore()}
 if(outfit==='dive'){g.save();line([[-7,-129],[8,-130]],'#82d9e0',3);line([[8,-128],[13,-136],[12,-144]],'#315f68',2);ellipse(2,-119,3,2,'#224d58');g.restore()}
 if(outfit==='ritual'){g.save();g.globalAlpha=.75;line([[-11,-115],[-16,-99],[-22,-78]],who?'#a87545':'#bda67b',4);g.restore()}
 if((actor.dodgeT||0)>0){line([[-18,-82],[-47,-82]],'#a7f4e6aa',2);line([[-14,-66],[-38,-66]],'#a7f4e666',1)}
 if(attack>0){const t=1-attack/.32;if(who===0){const angle=-1.5+t*2.8;g.save();g.translate(10,-82);g.rotate(angle);line([[0,24],[0,-58]],'#c4ad73',3);if(weaponName()==='Parshu'){g.fillStyle='#d3ddd2';g.beginPath();g.moveTo(0,-59);g.quadraticCurveTo(27,-75,28,-41);g.lineTo(0,-45);g.fill()}else if(weaponName()==='Trishul'){line([[-9,-65],[-9,-55],[0,-47],[9,-55],[9,-65]],'#effbd4',2);line([[0,-47],[0,-69]],'#effbd4',2)}g.restore();g.strokeStyle='#c6ffe399';g.lineWidth=5;g.beginPath();g.arc(0,-75,67,-1.2+t*1.6,.2+t*1.6);g.stroke()}else glow(30,-85,40,'#80e9f488')}
 g.restore();
}
