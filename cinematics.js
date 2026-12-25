'use strict';
// In-engine scenes: choreographed actors, camera moves, props, weather and timed captions.
// Gameplay state is frozen throughout; scenes never secretly complete an objective.
const Cinematic={autoPlay:false,running:false,elapsed:0,shot:0,lineTime:0,lineDuration:3,phase:'event',type:'arrival',camera:{x:0,zoom:1},speaker:'',
 plans:['arrival','umbrella','bridge','dive','camp','archive','door','confront','guardian','summit','collapse','home','grief','elements','alliance','abyss','forge','mirror','rebuild','confront','rescue','charge','illusion','charge','rewind','home'],
 start(lines,options={}){this.running=true;this.elapsed=0;this.shot=0;this.lineTime=0;this.phase=options.phase||'event';this.type=options.type||this.plans[level]||'arrival';this.camera={x:W/2,zoom:1.08};this.cast=[this.actor(0,W*.38),this.actor(1,W*.62)];document.body.classList.add('cutscene');$('skipScene').hidden=false;$('autoScene').hidden=false;$('nextBtn').textContent='Next shot ↵';keys={}},
 actor(who,x){return{x,y:GROUND,vx:0,vy:0,grounded:true,face:who?-1:1,anim:{speed:0,air:0,land:0,phase:0},who,scale:1.42}},
 caption(speaker,text){this.speaker=speaker;this.text=text;this.shot++;this.lineTime=0;this.lineDuration=clamp(1.7+text.length/48,2.8,5);this.camera.target=speaker==='Naga'?W*.43:speaker==='Samanvitha'?W*.57:W/2},
 finish(){this.running=false;document.body.classList.remove('cutscene');$('skipScene').hidden=true;$('autoScene').hidden=true;keys={}},
 skip(){if(!this.running)return;dialogueQueue=[];nextDialogue()},
 advance(){if(this.running)nextDialogue()},
 update(dt){if(!this.running||paused||$('modal').open||choicePending)return;this.elapsed+=dt;this.lineTime+=dt;const t=this.elapsed,n=this.cast[0],s=this.cast[1],end=this.phase==='end',progress=smooth(t/2.8);this.camera.x=lerp(this.camera.x,this.camera.target||W/2,1-Math.exp(-dt*2));this.camera.zoom=lerp(this.camera.zoom,this.shot%3===1?1.16:1.32,1-Math.exp(-dt*.8));
 n.x=W*.43;s.x=W*.57;n.y=s.y=GROUND;n.vx=s.vx=0;n.vy=s.vy=0;n.grounded=s.grounded=true;n.actingPose=s.actingPose=undefined;n.face=1;s.face=-1;
 if(['arrival','umbrella','summit','alliance','rescue','charge'].includes(this.type)&&!end&&t<2.8){n.x=lerp(W*.14,W*.43,progress);s.x=lerp(W*.32,W*.61,progress);n.vx=s.vx=100;s.face=1}
 if(level===0&&['Naga’s mother','The editor'].includes(this.speaker)){n.x=W*.4;s.x=W*.59;n.vx=s.vx=0;n.actingPose=0;s.actingPose=4}
 if(this.type==='umbrella'){n.x=W*.46;s.x=W*.55;n.actingPose=0;s.actingPose=4;if(t<2.5){n.x-=110*(1-progress);s.x-=110*(1-progress);n.vx=s.vx=70;s.face=1}}
 if(this.type==='bridge'){n.x=W*.36;s.x=W*.46;if(end||this.phase==='mid'){const p=smooth(clamp((t-.7)/2.2,0,1));s.x=lerp(W*.38,W*.64,p);s.y=GROUND-Math.sin(p*Math.PI)*94;s.vy=p<.5?-240:240;s.grounded=p===0||p===1;s.vx=p<1?110:0;s.face=1;n.actingPose=1;if(t>3.1){n.x=lerp(W*.36,W*.57,smooth((t-3.1)/1.5));n.vx=100}}else{n.actingPose=0;s.actingPose=4}}
 if(this.type==='camp'){n.x=W*.39;s.x=W*.61;n.actingPose=2;s.actingPose=6;n.y=s.y=GROUND-2;this.camera.target=W/2}
 if(['archive','forge','elements','door','rebuild'].includes(this.type)){n.actingPose=this.speaker==='Naga'?1:0;s.actingPose=this.speaker==='Samanvitha'?5:4;if(this.type==='rebuild'){n.actingPose=3;s.actingPose=7}}
 if(this.type==='dive'){n.y=GROUND-68+Math.sin(t*1.5)*10;s.y=GROUND-55+Math.sin(t*1.5+1)*10;n.actingPose=8;s.actingPose=9;n.face=s.face=1;n.x=W*.35;s.x=W*.62;n.grounded=s.grounded=false;n.vy=s.vy=0}
 if(this.type==='guardian'){n.x=W*.31;s.x=W*.45;n.actingPose=end?3:10;s.actingPose=end?7:11;if(end){n.y+=3;s.y+=3}}
 if(this.type==='rescue'&&end){n.x=W*.39;s.x=W*.55;n.actingPose=3;s.actingPose=5}
 if(['home','grief'].includes(this.type)){n.actingPose=this.type==='grief'?10:1;s.actingPose=this.type==='grief'?11:5;n.x=W*.44;s.x=W*.56;if(this.type==='home'&&end&&t>1.8){n.x=W*.46;s.x=W*.54}}
 if(['confront','abyss','mirror','illusion','rewind','collapse','charge'].includes(this.type)){n.x=W*.31;s.x=W*.48;n.face=s.face=1;n.actingPose=0;s.actingPose=4;if(this.phase==='end'){n.actingPose=10;s.actingPose=11}if(this.type==='collapse'&&end&&this.text.includes('Run')){n.actingPose=s.actingPose=undefined;n.face=s.face=1;n.x=lerp(W*.30,W*.74,smooth(this.lineTime/4));s.x=n.x+W*.12;n.vx=s.vx=160}}
 Acting.apply(this,dt);if(this.type==='bossArrival'||this.type==='bossResolution')BossScenes.actors(this,dt);for(const a of this.cast)animateActor(a,dt);
 if(this.autoPlay&&this.lineTime>=this.lineDuration)nextDialogue();
 },
 draw(){if(!this.running)return;const oldCam=cam;cam=0;g.save();background();const t=this.elapsed,end=this.phase==='end';g.fillStyle='#071e2435';g.fillRect(0,0,W,H);g.save();g.translate(W/2,H*.55);g.scale(this.camera.zoom,this.camera.zoom);g.translate(-this.camera.x,-H*.55-55);
 // Physical staging remains visible behind the caption strip.
 rect(0,GROUND+1,W,120,({mountain:'#70868b',ocean:'#355e67',village:'#405352',city:'#746e5d',home:'#77715b',camp:'#554d35',outpost:'#343d44',abyss:'#332b3b',sanctum:'#344d58'}[Locations.name()]||'#435544'));line([[0,GROUND],[W,GROUND]],'#9cae8877',3);
 if(this.type==='bridge'){rect(W*.47,GROUND,W*.18,120,'#154f5b');const complete=end||this.phase==='mid';for(let i=0;i<9;i++){const x=W*.46+i*W*.024;if(complete||i<2)rect(x,GROUND-3,W*.020,7,'#8b7c58')}line([[W*.44,GROUND-45],[W*.55,GROUND-25],[W*.69,GROUND-45]],'#c5b58e',3)}
 if(this.type==='camp'){const x=W/2;for(let i=0;i<5;i++)line([[x-25,GROUND-3-i],[x+25,GROUND-13+i]],'#65513c',4);for(let i=0;i<7;i++)ellipse(x+Math.sin(t*4+i)*10,GROUND-22+Math.sin(t*5+i)*8,5,20,'#f1b565b0');glow(x,GROUND-35,150,'#edac4b33');for(let i=0;i<12;i++)ellipse(x+Math.sin(i+t)*20,GROUND-20-(t*23+i*11)%120,1.4,1.4,'#ffce83')}
 if(['archive','door','forge','elements','abyss'].includes(this.type)){const x=W*.71;temple(x,GROUND,1.05,'#4c6556');glow(x,GROUND-95,100,end?'#9cffe87a':'#7bd9e62c');for(let i=0;i<(this.type==='door'?6:3);i++){const px=x-47+i*18;ellipse(px,GROUND-154,5,5,end?'#b6f5cd':'#a1916a')}if(this.type==='forge'){g.save();g.translate(x,GROUND-88);g.rotate(t*.7);g.strokeStyle='#f2d489';g.lineWidth=4;g.beginPath();g.arc(0,0,23,0,Math.PI*2);g.stroke();g.restore()}}
 if(this.type==='dive'){for(let i=0;i<24;i++)ellipse((i*71+t*10)%W,GROUND-(t*35+i*17)%450,2.5,2.5,'#bbf5ff66');const x=W*.72;rect(x-35,GROUND-26,70,27,'#3b6662');line([[x,GROUND-25],[x,GROUND-94]],'#d7d6ad',4);if(end)glow(x,GROUND-85,100,'#b9fff866')}
 if(this.type==='rebuild'){for(const x of [W*.2,W*.79]){rect(x-45,GROUND-90,90,90,end?'#8d916b':'#566b5d');g.fillStyle=end?'#947857':'#584c3c';g.beginPath();g.moveTo(x-55,GROUND-90);g.lineTo(x,GROUND-140);g.lineTo(x+55,GROUND-90);g.fill();rect(x-10,GROUND-45,20,45,'#213d37')}}
 if(this.type==='rescue'&&end){const px=lerp(W*.73,W*.65,smooth(t/2));const bob=Math.sin(t*5)*1.5;ellipse(px,GROUND-97+bob,10,12,'#bd9772');line([[px,GROUND-80+bob],[px,GROUND-35]],'#bdab80',19);line([[px-6,GROUND-33],[px-10+Math.sin(t*5)*5,GROUND]],'#5c796d',8);line([[px+6,GROUND-33],[px+10-Math.sin(t*5)*5,GROUND]],'#5c796d',8);line([[px-4,GROUND-70],[px-28,GROUND-65]],'#b88e6c',6)}
 if(this.type==='guardian'&&ActorArt.enemies.complete&&ActorArt.enemies.naturalWidth){const x=W*.73;glow(x,GROUND-65,130,'#99d9b233');g.drawImage(ActorArt.enemies,(end?3:0)*256,2*256,256,256,x-105,GROUND-210,210,210)}
 const villain=['confront','abyss','mirror','illusion','rewind','charge','collapse'].includes(this.type);if(villain){const x=W*.76;if(this.type==='mirror'){const a=this.actor(0,x);a.actingPose=end?3:8;a.face=-1;character(x,GROUND,0,0,0,-1,1.5,a)}else if(Mission.boss&&!end){Mission.drawEnemy({...Mission.boss,x,dead:false,pacified:false,phase:'windup',timer:1,hurt:0})}else if(!end&&ActorArt.enemies.complete&&ActorArt.enemies.naturalWidth)g.drawImage(ActorArt.enemies,0,3*256,256,256,x-95,GROUND-190,190,190);if(this.type==='illusion'&&ActorArt.bosses.complete&&ActorArt.bosses.naturalWidth)for(const dx of [-65,65]){g.globalAlpha=.15;g.drawImage(ActorArt.bosses,2*256,0,256,256,x-70+dx,GROUND-170,140,170);g.globalAlpha=1}if(Mission.config.type==='conduits'&&!Mission.tasks.every(t=>t.done)){g.strokeStyle='#9cbeee77';g.lineWidth=3;g.beginPath();g.ellipse(x,GROUND-90,69+Math.sin(t*3)*3,107,0,0,Math.PI*2);g.stroke()}}
 if(this.type==='bossArrival'||this.type==='bossResolution')BossScenes.draw(this);
 Elements.cinematic(this);Acting.scenery(this);for(const a of this.cast)character(a.x,a.y,a.who,0,a.vx,a.face,a.scale,a);Acting.props(this);
 if(this.type==='umbrella'){const held=Acting.hand(this.cast[0]),x=held.x,y=held.y-104;g.save();g.translate(x,y);g.rotate(Math.sin(t)*.015);g.fillStyle='#405c59';g.beginPath();g.moveTo(-105,0);g.bezierCurveTo(-85,-97,85,-97,105,0);g.quadraticCurveTo(76,-15,52,0);g.quadraticCurveTo(25,-15,0,0);g.quadraticCurveTo(-25,-15,-52,0);g.quadraticCurveTo(-76,-15,-105,0);g.fill();line([[0,-73],[0,0],[0,100],[10,106],[17,99]],'#bfae82',3);for(const dx of [-52,52])line([[0,-73],[dx,-12]],'#8fa49c',1);g.restore()}
 if(this.type==='collapse'&&end&&this.text.includes('Run')){for(let i=0;i<16;i++){const x=(i*137)%W,y=(this.lineTime*130+i*90)%GROUND;rect(x,y,8+hash(i)*12,7+hash(i)*13,'#8a9d7a');glow(W*.73,GROUND-75,120,'#9ffff144')}}
 if(this.type==='rewind'){g.save();g.globalAlpha=.2+.12*Math.sin(t*4);for(let i=0;i<6;i++){g.strokeStyle='#b2c9fa';g.beginPath();g.arc(W/2,GROUND-80,55+i*25+(t*20)%25,0,Math.PI*2);g.stroke()}g.restore()}
 g.restore();rect(0,0,W,37,'#031114');rect(0,H-45,W,45,'#031114');g.font='10px sans-serif';g.fillStyle='#d5c194';g.fillText(CHAPTERS[level].title.toUpperCase(),22,23);g.fillStyle='#a5b6ab';g.textAlign='right';g.fillText('ANIMATED SCENE · ENTER NEXT · ESC SKIP',W-20,23);g.textAlign='left';const fade=1-smooth(this.elapsed/.35);if(fade>0){g.globalAlpha=fade;rect(0,0,W,H,'#071719');g.globalAlpha=1}g.restore();cam=oldCam;
 }
};





