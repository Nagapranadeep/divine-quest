'use strict';
// Performances are continuous joint actions on the same gameplay character rig.
const Acting={
 apply(scene,dt){const n=scene.cast[0],s=scene.cast[1],t=scene.elapsed,l=scene.lineTime,end=scene.phase==='end',speaking=scene.speaker==='Naga'?0:scene.speaker==='Samanvitha'?1:-1;for(const a of scene.cast){a.performance=a.who===speaking?'talk':'';a.performanceTime=t;a.gesture=a.who===speaking?'talk':'';a.scale=1.42}const move=(a,x,dir=1)=>{const old=a.x;a.x=x;a.face=dir;a.vx=(x-old)/Math.max(.001,dt);a.vx=Math.max(-165,Math.min(165,a.vx))};const p=smooth(Math.min(1,l/2));
 switch(scene.type){
 case'arrival':if(t>2){n.performance='read';s.performance='point'}break;
 case'umbrella':n.performance='umbrella';s.performance=speaking===1?'talk':'';n.face=1;if(t>2.4)s.face=-1;break;
 case'bridge':if(scene.phase==='intro'){n.performance='kneel';s.performance='read';n.x=W*.36;s.x=W*.49}else{n.performance='reach';s.performance=s.grounded?'talk':''}break;
 case'camp':n.performance=s.performance='sit';n.gesture=speaking===0?'talk':'';s.gesture=speaking===1?'talk':'';break;
 case'archive':n.performance='read';s.performance=l<1.3?'point':'reach';s.face=1;break;
 case'forge':n.performance=end?'offer':'read';s.performance='point';n.face=s.face=1;break;
 case'door':case'elements':n.performance=s.performance='reach';n.face=s.face=1;break;
 case'rebuild':n.performance=l<1.5?'kneel':'offer';s.performance='reach';if(end&&l>2){n.performance=s.performance='';move(n,W*(.39+.10*smooth((l-2)/2)));move(s,n.x+W*.13)}break;
 case'dive':n.performance=s.performance='swim';break;
 case'guardian':n.performance=s.performance=end||l>1?'bow':'heart';n.face=s.face=1;break;
 case'grief':n.performance='kneel';s.performance='protect';n.x=W*.45;s.x=W*.53;n.face=1;s.face=-1;break;
 case'home':n.performance=l<1.5?'read':'heart';s.performance=speaking===1?'talk':'heart';if(end&&l>2.1){n.performance=s.performance='';move(n,W*(.43+.10*smooth((l-2.1)/2)));move(s,n.x+W*.12)}break;
 case'rescue':if(end){n.performance='kneel';s.performance='reach';s.face=1}else if(t>2.6){n.performance='point';s.performance='protect'}break;
 case'summit':if(t>2.8){n.performance='offer';s.performance='read'}break;
 case'alliance':if(t>2.8){n.performance='bow';s.performance='talk'}break;
 case'rewind':n.performance='protect';s.performance='reach';if(scene.phase==='event'){move(n,W*(.31-.09*Math.sin(Math.min(1,l/2)*Math.PI)),1);move(s,W*(.48-.08*Math.sin(Math.min(1,l/2)*Math.PI)),1)}break;
 case'charge':n.performance='protect';s.performance='reach';if(!end&&l>.8&&l<1.7){n.dodgeT=s.dodgeT=.2;move(n,W*.31-22*Math.sin((l-.8)/.9*Math.PI));move(s,W*.48-22*Math.sin((l-.8)/.9*Math.PI))}else n.dodgeT=s.dodgeT=0;break;
 case'collapse':if(end&&scene.text.includes('Run')){n.performance=s.performance=''}else{n.performance='protect';s.performance='reach'}break;
 case'confront':case'abyss':case'mirror':case'illusion':n.performance=end?'heart':speaking===0?'talk':'protect';s.performance=end?'heart':speaking===1?'talk':'reach';n.face=s.face=1;break;
 }
 // A gesture changes the arms while seated without replacing the seated base.
 if(scene.type!=='camp')for(const a of scene.cast)a.gesture='';
 },
 hand(a,side='right'){const h=a.rigHands?.[side]||a.rigHand||{x:28,y:-88};return{x:a.x+h.x*a.scale*a.face,y:a.y+h.y*a.scale}},
 scenery(scene){if(scene.type==='camp')for(const a of scene.cast){const x=a.x;line([[x-28,GROUND-55],[x+28,GROUND-55]],'#79644d',8);line([[x-21,GROUND-53],[x+21,GROUND]],'#62503d',5);line([[x+21,GROUND-53],[x-21,GROUND]],'#62503d',5)}},
 props(scene){const t=scene.elapsed,n=scene.cast[0],s=scene.cast[1];for(const a of scene.cast){const h=this.hand(a);if(a.performance==='read'){const left=this.hand(a,'left'),right=this.hand(a,'right'),cx=(left.x+right.x)/2,cy=(left.y+right.y)/2,span=Math.hypot(right.x-left.x,right.y-left.y);g.save();g.translate(cx,cy);let angle=Math.atan2(right.y-left.y,right.x-left.x);if(a.face<0)angle+=Math.PI;g.rotate(angle);rect(-span/2,-17,span,24,'#d4bd8c');line([[-span*.4,-8],[span*.4,-8]],'#7c8062',1);line([[-span*.15,-15],[-span*.05,5]],'#9d9574',1);g.restore()}if(['offer','reach'].includes(a.performance)&&['forge','door','elements','archive','summit'].includes(scene.type)){glow(h.x,h.y,32,'#83e8de44');ellipse(h.x,h.y,5+Math.sin(t*3)*1.2,5,'#baf7df')}}
 if(scene.type==='camp'){for(const a of scene.cast){const h=this.hand(a);line([[h.x,h.y],[h.x+a.face*28,h.y+6]],'#c6b897',2)}}
 }
};

