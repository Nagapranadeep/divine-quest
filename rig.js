'use strict';
// Continuous skinning of the approved complete illustrations. Faces and clothes
// stay in the original texture; no head replacements or frame cross-fades.
const Rig={images:['naga','samanvitha'].map(n=>{const im=new Image();im.src='assets/'+n+'-rig.webp';return im}),ready:false,failed:false,
 rotate(p,o,a){const c=Math.cos(a),s=Math.sin(a),x=p[0]-o[0],y=p[1]-o[1];return[o[0]+x*c-y*s,o[1]+x*s+y*c]},
 distance(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)},
 rest:{hip:[128,211],neck:[132,133],head:[134,109],ls:[108,145],le:[101,182],lh:[104,218],rs:[145,145],re:[151,181],rh:[153,215],ll:[117,212],lk:[109,260],lf:[101,304],rl:[137,212],rk:[142,260],rf:[147,304]},
 bones(p){return[[p.hip,p.neck],[p.neck,p.head],[p.ls,p.le],[p.le,p.lh],[p.rs,p.re],[p.re,p.rh],[p.ll,p.lk],[p.lk,p.lf],[p.rl,p.rk],[p.rk,p.rf]]},
 ik(hip,foot,l1,l2){const dx=foot[0]-hip[0],dy=foot[1]-hip[1],raw=Math.hypot(dx,dy),d=Math.max(1,Math.min(l1+l2-.2,raw)),along=(l1*l1-l2*l2+d*d)/(2*d),side=Math.sqrt(Math.max(0,l1*l1-along*along)),ux=dx/(raw||1),uy=dy/(raw||1);return[hip[0]+ux*along+uy*side,hip[1]+uy*along-ux*side]},
 pose(actor,who){const r=this.restFor?this.restFor(who):this.rest,p=Object.fromEntries(Object.entries(r).map(([k,v])=>[k,[...v]])),m=actor.anim||{},phase=m.phase||0,speed=Math.min(1,m.speed||0),air=m.air||0,land=(m.land||0)/.2,act=actor.performance||'',t=actor.performanceTime??time;let body=0,rootY=Math.sin(phase*2)*1.8*speed,rootX=0,la=Math.sin(phase)*.37*speed,ra=-la,lb=-.10-Math.max(0,Math.sin(phase))*.13*speed,rb=-.10-Math.max(0,-Math.sin(phase))*.13*speed,head=Math.sin(t*1.6)*.012;
 let lfx=r.lf[0]+Math.cos(phase)*32*speed,lfy=304-Math.max(0,Math.sin(phase))*18*speed,rfx=r.rf[0]-Math.cos(phase)*32*speed,rfy=304-Math.max(0,-Math.sin(phase))*18*speed;
 if(air>.15){const tuck=actor.vy< -130?.75:actor.vy>220?.3:1;lfx+=18*air;lfy-=26*tuck*air;rfx+=20*air;rfy-=38*tuck*air;la-=.5*air;ra-=.8*air;lb-=.4*air;rb-=.3*air;body=.04*air}
 rootY+=Math.sin(Math.min(1,land)*Math.PI)*9;
 if(act==='talk'){ra=-.48+Math.sin(t*3)*.09;rb=-.85;head=Math.sin(t*3)*.025}
 if(act==='point'||act==='reach'){ra=-1.04+Math.sin(t*2)*.035;rb=-.25;if(act==='reach'){la=-.8;lb=-.4}body=.025}
 if(act==='read'||act==='offer'){la=-.5;lb=-1.3;ra=-.65;rb=-1.1;head=.08}
 if(act==='sit'){rootY+=36;lfx+=28;rfx+=30;la=-.3;ra=-.3;lb=-1.1;rb=-1.1;body=.06}
 if(act==='kneel'){rootY+=38;lfx+=10;rfx+=32;ra=-.8;rb=-.7;la=-.25;lb=-.5;head=.06}
 if(act==='bow'){body=.15;rootY+=6;la=-.2;lb=-1.4;ra=-.3;rb=-1.2;head=.12}
 if(act==='protect'){body=.07;ra=-.85;rb=-1.0;la=.2;lb=-.7;rootY+=5}
 if(act==='swim'){body=.20;la=-.8-Math.sin(t*2)*.35;ra=-.8+Math.sin(t*2)*.35;lb=rb=-.3;lfy-=20+Math.sin(t*2)*12;rfy-=20-Math.sin(t*2)*12}
 if(act==='umbrella'){ra=-.65;rb=-1.35;la=.1;lb=-.1}
 if(act==='heart'){ra=-.3;rb=-1.7;head=.03}
 if(actor.gesture==='talk'){ra-=.25+Math.sin(t*3)*.1;rb-=.6;head+=Math.sin(t*3)*.025}if(actor.dodgeT>0){rootY+=25;body=.18;la=.6;ra=-.8;lb=-.4;rb=-1.1;lfx-=12;rfx+=20}
 if(actor.hurtT>0){body=-.10*Math.sin(actor.hurtT/.3*Math.PI);la=.3;ra=.2}
 const combat=actor.combat;if(combat){const v=Math.max(0,Math.min(1,combat.elapsed/combat.duration)),wind=smooth(v/.34),hit=smooth((v-.25)/.30),recover=smooth((v-.70)/.30),power=Math.sin(v*Math.PI);body=(-.08*wind+.22*hit)*(1-recover);rootY+=power*4;lfx-=power*7;rfx+=power*12;ra=(.35*wind-1.55*hit)*(1-recover);rb=(-1.45*wind+.85*hit)*(1-recover);la=(.2-.6*hit)*(1-recover);lb=-.6*power;if(who===1||combat.kind==='ward'){ra=(-.85*wind)*(1-recover);rb=(-.4*wind)*(1-recover);la=-.35*power;lb=-.8*power}}
 const torso=q=>{const a=this.rotate(q,r.hip,body);return[a[0]+rootX,a[1]+rootY]};for(const k of ['hip','neck','head','ls','rs','ll','rl'])p[k]=torso(r[k]);p.head=this.rotate(p.head,p.neck,head);for(const [shoulder,elbow,hand,a,b] of [['ls','le','lh',la,lb],['rs','re','rh',ra,rb]]){const first=this.rotate(r[elbow],r[shoulder],a),second=this.rotate([first[0]+r[hand][0]-r[elbow][0],first[1]+r[hand][1]-r[elbow][1]],first,a+b);p[elbow]=[first[0]+p[shoulder][0]-r[shoulder][0],first[1]+p[shoulder][1]-r[shoulder][1]];p[hand]=[second[0]+p[shoulder][0]-r[shoulder][0],second[1]+p[shoulder][1]-r[shoulder][1]]}if(act==='read'){const reach=(shoulder,elbow,hand,dx,dy,side)=>{const goal=torso([dx,dy]),a=p[shoulder],l1=Math.hypot(r[elbow][0]-r[shoulder][0],r[elbow][1]-r[shoulder][1]),l2=Math.hypot(r[hand][0]-r[elbow][0],r[hand][1]-r[elbow][1]),bend=this.ik(a,goal,l1,l2);if(side<0){const mx=(a[0]+goal[0])/2,my=(a[1]+goal[1])/2;bend[0]=2*mx-bend[0];bend[1]=2*my-bend[1]}p[elbow]=bend;p[hand]=goal};reach('ls','le','lh',122,185,-1);reach('rs','re','rh',155,181,1)}p.lf=[lfx,lfy];p.rf=[rfx,rfy];p.lk=this.ik(p.ll,p.lf,49,45);p.rk=this.ik(p.rl,p.rf,49,45);return p},
};

