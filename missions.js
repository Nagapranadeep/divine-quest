'use strict';
const Mission={
 enemies:[],shots:[],tasks:[],effects:[],cooldown:0,dodgeCooldown:0,specialCooldown:0,stamina:100,oxygen:60,wave:0,waveWait:0,shake:0,kills:0,sequence:0,finished:false,hitStop:0,
 reset(i){this.enemies=[];this.shots=[];this.tasks=[];this.effects=[];this.cooldown=0;this.dodgeCooldown=0;this.stamina=100;this.oxygen=60;this.wave=0;this.waveWait=0;this.kills=0;this.sequence=0;this.finished=false;this.shake=0;this.hitStop=0;hazards=[];player.attackT=0;player.dodgeT=0;
 const c=MISSION_CONFIG[i];this.config=c;this.specialCooldown=0;this.boss=null;this.tasks=c.nodes.map((n,j)=>({x:n[0],y:n[1]||GROUND,label:n[2],done:false,order:j,who:n[3]}));
 for(const spawn of c.enemies||[])this.spawn(spawn[0],spawn[1],spawn[2]);
 if(c.boss)this.boss=this.spawn(c.boss,3100,GROUND,true);if(c.type==='illusion'){this.spawn('illusion',2920);this.spawn('illusion',3260)}
 $('objective').textContent=c.goal;this.hud();
 },
 spawn(type,x,y=GROUND,boss=false){const e={type,x,y,vx:0,vy:0,hp:boss?(level>=15?360:240):type==='wisp'?35:60,max:boss?(level>=15?360:240):type==='wisp'?35:60,boss,phase:'patrol',timer:.8,dir:-1,origin:x,walk:0,hurt:0,dead:false,stun:0,charge:0,attacked:false};if(type==='nandi'){e.hp=e.max=150}this.enemies.push(e);return e},
 ready(){const c=this.config;if(!c)return false;return this.tasks.every(t=>t.done)&&(!(c.type==='conduits'&&!c.boss)||!this.enemies.some(e=>!e.dead))&&(!c.boss||this.boss?.dead||this.boss?.pacified)&&(c.type!=='defense'||this.wave>=3&&!this.enemies.some(e=>!e.dead))},
 hud(){if(!this.config)return;const done=this.tasks.filter(t=>t.done).length;let value=this.config.type==='defense'?'WAVE '+Math.min(this.wave,3)+'/3':done+' / '+this.tasks.length;if(this.boss&&!this.boss.dead&&!this.boss.pacified)value+=' · BOSS';$('sigils').textContent=value;const combat=$('combatStatus');if(combat){combat.textContent=(active?'✧ Crystal pulse':'⚔ '+weaponName())+' · '+Math.ceil(this.stamina)+' energy'+(level>=9?' · R '+(this.specialCooldown>0?Math.ceil(this.specialCooldown)+'s':Inventory.has('chakra')?'Chakra':'Nandi assist'):'')+(this.config.type==='dive'?' · '+Math.ceil(this.oxygen)+'s air':'');}if(this.ready())$('objective').textContent='Objective complete. Reach the blue exit and press E.'},
 special(){if(state!=='play'||paused||!$('dialogue').hidden||$('modal').open)return;if(level<9){toast('Nandi’s assistance unlocks after you earn his trust in chapter 9.');return}if(this.specialCooldown>0||this.stamina<35)return;this.stamina-=35;this.specialCooldown=5;this.shots.push({x:player.x-player.face*80,y:player.y-50,vx:player.face*700,vy:0,life:1.3,friendly:true,r:25,damage:65,kind:level>=16?'chakra':'nandi'});tone(440,.5,.1);this.hud()},
 attack(){if(state!=='play'||paused||!$('dialogue').hidden||$('modal').open||this.cooldown>0)return;if(this.stamina<14){toast('Catch your breath—energy is recovering.');return}this.stamina-=14;this.cooldown=active?.5:.36;player.attackT=.32;player.strikePending=.09;tone(active?640:210,.16,.09,active?'sine':'triangle');this.hud()},
 dodge(){if(state!=='play'||paused||!$('dialogue').hidden||$('modal').open||this.dodgeCooldown>0||this.stamina<22)return;this.stamina-=22;player.dodgeT=.25;this.dodgeCooldown=.85;invuln=Math.max(invuln,.3);burst(player.x,player.y-30,'#c7edc8',10);tone(130,.12,.04);this.hud()},
 strike(){if(active===1){this.shots.push({x:player.x+player.face*25,y:player.y-75,vx:player.face*650,vy:0,life:1.25,friendly:true,r:11,damage:30});return}let hit=false;for(const e of this.enemies){if(e.dead||e.pacified)continue;const dx=e.x-player.x;if(Math.abs(dx)<150&&Math.abs(e.y-player.y)<100&&dx*player.face> -30){this.hit(e,28);hit=true}}if(hit){this.shake=.12;this.hitStop=.035}},
 hit(e,power){if(e.dead||e.pacified)return;if(e.boss&&this.config.type==='conduits'&&!this.tasks.every(t=>t.done)){glow(e.x-cam,e.y-75,100,'#809ff444');toast('Rishi’s shield is linked to the three conduits. Disable them with E.');return}if(e.type==='illusion'&&this.config.type==='illusion'&&e!==this.boss){e.dead=true;burst(e.x,e.y-70,'#b69cf3');return}e.hp-=power;e.hurt=.18;e.stun=.28;e.x=clamp(e.x+player.face*(e.boss?9:25),70,WORLD-80);burst(e.x,e.y-70,'#f0d092',12);tone(120,.1,.06,'triangle');
 if(e.type==='nandi'){e.hp=Math.max(25,e.hp);toast('Nandi is staggered. Activate a nearby seal with E.');return}
 if(e.hp<=0){e.dead=true;this.kills++;burst(e.x,e.y-70,e.boss?'#d1a5ff':'#a1e6d7',35);this.stamina=Math.min(100,this.stamina+18);if(e.boss){toast(e.type==='rama'?'The corruption breaks. Rama lowers his weapon.':'✧ '+this.config.bossName+' defeated');this.shake=.25}}
 this.hud()},
 interact(){if(!this.config)return false;const t=this.tasks.find(t=>!t.done&&Math.abs(player.x-t.x)<110&&Math.abs(player.y-t.y)<125);
 if(t){if(t.who!==undefined&&active!==t.who){toast('Switch to '+(t.who?'Samanvitha':'Naga')+' with Q to activate this seal.');return true}
 if(this.config.type==='runes'&&t.order!==this.sequence){toast(level===16?'Align creation, craft, then preservation.':'Read the inscription: water, moon, serpent.');return true}
 t.done=true;this.sequence++;this.stamina=Math.min(100,this.stamina+20);burst(t.x,t.y-50,'#9af5d5',24);tone(560,.35,.07);toast(this.config.action+' · '+t.label);
 if(this.config.type==='bridge'){const gap=[[820,145],[1730,150],[2620,160]][t.order];platforms.push({x:gap[0],y:GROUND,w:gap[1],h:23})}
 if(this.config.type==='nandi'&&this.tasks.every(t=>t.done)){this.boss.pacified=true;this.boss.phase='rest';toast('Nandi bows. The guardian’s trust is earned.');showDialogue([['Nandi','You chose patience over possession. Pass with my blessing.']],null,{phase:'end',type:'guardian'})}
 if(this.config.type==='moments'){const partner=active?'Naga':'Samanvitha';showDialogue([[partner,this.config.moments?.[t.order]||'Whatever the next path holds, we walk it together.']])}
 this.hud();return true}
 if(Math.abs(player.x-3350)<150){if(this.ready())finishLevel();else toast('Still required: '+QuestGuide.target().label+'. Open Tasks & clues for directions.');return true}
 return false},
 update(dt){if(!this.config)return;this.cooldown=Math.max(0,this.cooldown-dt);this.specialCooldown=Math.max(0,this.specialCooldown-dt);this.dodgeCooldown=Math.max(0,this.dodgeCooldown-dt);this.stamina=Math.min(100,this.stamina+dt*17);this.shake=Math.max(0,this.shake-dt);this.hitStop=Math.max(0,this.hitStop-dt);player.attackT=Math.max(0,(player.attackT||0)-dt);player.dodgeT=Math.max(0,(player.dodgeT||0)-dt);
 if(keys.KeyF&&this.cooldown<=0&&this.stamina>=14)this.attack();
 if(player.strikePending>0){player.strikePending-=dt;if(player.strikePending<=0)this.strike()}
 if(this.config.type==='dive'){this.oxygen-=dt;for(const x of [400,1000,1950,2800])if(Math.abs(player.x-x)<65)this.oxygen=Math.min(60,this.oxygen+dt*15);if(this.oxygen<=0){damage();this.oxygen=35;toast('Air is low. Swim to a bubble stream.')}}
 if(this.config.type==='wind')player.x=clamp(player.x+Math.sin(time*.8)*dt*35,24,WORLD-35);
 if(this.config.type==='defense'&&Campaign.campLit()&&player.x>1030&&this.wave<3&&!this.enemies.some(e=>!e.dead)){this.waveWait+=dt;if(this.waveWait>1){this.wave++;this.waveWait=0;this.spawn('sentinel',1100);this.spawn('sentinel',1630);if(this.wave===3)this.spawn('sentinel',1430);toast('Camp defense · wave '+this.wave+' of 3')}}
 if(this.config.type==='defense'&&this.wave>0&&(this.wave<3||this.enemies.some(e=>!e.dead)))player.x=clamp(player.x,1000,1690);
 for(const e of this.enemies){if(e.dead||e.pacified)continue;e.hurt=Math.max(0,e.hurt-dt);e.stun=Math.max(0,e.stun-dt);if(e.stun>0)continue;const dx=player.x-e.x,dy=player.y-e.y;e.dir=dx<0?-1:1;e.timer-=dt;
 if(e.phase==='windup'){if(e.timer<=0){e.phase='attack';e.timer=e.type==='nandi'?.65:.28;e.attacked=false;e.chargeDir=e.dir}}
 else if(e.phase==='attack'){
 if(e.type==='nandi'||e.type==='akshay'||e.type==='ravana'){e.x+=e.chargeDir*dt*(e.type==='nandi'?620:e.type==='ravana'&&e.hp<e.max/2?620:430);if(Math.abs(dx)<90&&Math.abs(dy)<100)damage()}
 else if(['rishi','indrajit','asmodeus','andhaka'].includes(e.type)){if(!e.attacked){e.attacked=true;const aim=Math.atan2(player.y-60-(e.y-75),player.x-e.x);for(let a=-1;a<=1;a++){const angle=aim+a*.16;this.shots.push({x:e.x,y:e.y-75,vx:Math.cos(angle)*270,vy:Math.sin(angle)*270,life:2.8,friendly:false,r:8})}}}
 else if(Math.abs(dx)<110&&Math.abs(dy)<95&&!e.attacked){damage();e.attacked=true}
 if(e.timer<=0){e.phase='recover';e.timer=e.type==='ravana'&&e.hp<e.max/2?.5:e.boss?.9:.65}}
 else if(e.phase==='recover'){if(e.timer<=0){e.phase='patrol';e.timer=.2}}
 else{const ranged=['rishi','indrajit','asmodeus','andhaka'].includes(e.type);const range=ranged?460:e.type==='nandi'?360:100;if(Math.abs(dx)<range&&Math.abs(dy)<140&&e.timer<=0){e.phase='windup';e.timer=e.boss?.75:.55;tone(150,.07,.025)}else if(Math.abs(dx)<650){e.vx=e.dir*(e.boss?85:105);e.x+=e.vx*dt;e.walk+=dt*9;const support=platforms.find(p=>e.x>p.x+18&&e.x<p.x+p.w-18&&Math.abs(e.y-p.y)<8);if(!support)e.x-=e.vx*dt}else e.vx=0}
 e.x=clamp(e.x,e.boss?2785:Math.max(35,e.origin-340),e.boss?3310:Math.min(3270,e.origin+340));
 }
 for(const s of this.shots){s.x+=s.vx*dt;s.y+=(s.vy||0)*dt;s.life-=dt;if(s.friendly){for(const e of this.enemies)if(!e.dead&&!e.pacified&&Math.abs(s.x-e.x)<42&&Math.abs(s.y-(e.y-70))<70){this.hit(e,s.damage||30);s.life=0;break}}else if(Math.hypot(s.x-player.x,s.y-(player.y-65))<34){damage();s.life=0}}
 this.shots=this.shots.filter(s=>s.life>0);this.hud();
 },
 draw(){if(!this.config)return;for(const t of this.tasks){const x=t.x-cam;if(x< -100||x>W+100)continue;const color=t.done?'#9fd2ac':'#e8c689';glow(x,t.y-43,50,t.done?'#90d9b122':'#e8c68922');
 if(this.config.type==='rescue'){ellipse(x,t.y-53,7,8,'#ba9470');line([[x,t.y-43],[x,t.y-16]],'#bca782',12);line([[x-5,t.y-16],[x-9,t.y]],'#586b5a',6);line([[x+5,t.y-16],[x+9,t.y]],'#586b5a',6)}else{Quest.drawTask(t,x,color)}
 if(!t.done){label(x,t.y-68,t.label);if(Math.abs(player.x-t.x)<110&&Math.abs(player.y-t.y)<125)label(x,t.y-92,'E · '+(t.who!==undefined?(t.who?'SAMANVITHA':'NAGA'):this.config.action).toUpperCase())}}
 if(this.config.type==='dive')for(const x of [400,1000,1950,2800])for(let i=0;i<7;i++)ellipse(x-cam+Math.sin(time+i)*8,GROUND-(time*70+i*28)%330,3,3,'#a2eaf688');
 if(this.config.type==='defense'&&this.wave>0&&(this.wave<3||this.enemies.some(e=>!e.dead)))for(const x of [995,1700]){glow(x-cam,420,90,'#ffb76b22');line([[x-cam,300],[x-cam,520]],'#f2b86c88',4)}
 for(const e of this.enemies){if(e.dead)continue;this.drawEnemy(e);if(e.boss&&!e.pacified){const width=Math.min(330,W*.48),x=(W-width)/2;rect(x,49,width,5,'#102329cc');rect(x,49,width*e.hp/e.max,5,e.phase==='windup'?'#efb572':'#c48f9e');label(W/2,38,this.config.bossName||e.type.toUpperCase())}}
 for(const s of this.shots){const x=s.x-cam;glow(x,s.y,s.kind?65:30,s.friendly?'#68e5f066':'#e485c166');if(s.kind==='chakra'){g.save();g.translate(x,s.y);g.rotate(time*15);g.strokeStyle='#f6d684';g.lineWidth=4;g.beginPath();g.arc(0,0,23,0,Math.PI*2);g.stroke();for(let j=0;j<8;j++){g.rotate(Math.PI/4);line([[19,-2],[28,0],[19,3]],'#fff3be',2)}g.restore()}else if(s.kind==='nandi'&&ActorArt.enemies.complete&&ActorArt.enemies.naturalWidth){g.save();g.globalAlpha=.8;g.translate(x,s.y+47);g.scale(s.vx>0?-1:1,1);g.drawImage(ActorArt.enemies,3*256,2*256,256,256,-70,-140,140,140);g.restore()}else{ellipse(x,s.y,s.r,s.r,s.friendly?'#c7fcf3':'#f3b5e1');line([[x,s.y],[x-s.vx*.04,s.y-(s.vy||0)*.04]],s.friendly?'#90e8f3':'#d585bf',3)}}
 
 },
 drawEnemy(e){const x=e.x-cam;if(x< -150||x>W+150)return;const im=ActorArt.enemies,available=im.complete&&im.naturalWidth;g.save();if(e.type==='illusion')g.globalAlpha=.32;g.translate(x,e.y);ellipse(0,2,e.type==='nandi'?48:24,5,'#00171b77');g.scale(-e.dir,1);if(e.phase==='windup')glow(0,-65,95,'#f4b85d33');
 if(e.type==='spider'){for(let j=0;j<4;j++){const step=Math.sin(time*9+j)*6;line([[-7,-25],[-30-j*5,-44+j*5+step],[-46-j*3,0]],'#777d70',3);line([[7,-25],[30+j*5,-44+j*5-step],[46+j*3,0]],'#777d70',3)}ellipse(0,-28,23,17,'#253537');ellipse(-18,-26,12,11,'#364443');ellipse(-23,-29,3,3,'#e4a66b');ellipse(-15,-31,3,3,'#e4a66b')}
 else if(e.type==='wolf'){const step=Math.sin(time*10)*.4;for(const j of [-1,1]){limb(j*17,-27,step*j,26,7,'#566e70');limb(j*23,-27,-step*j,26,7,'#82938c')}ellipse(0,-42,40,19,'#637e7c');ellipse(-32,-58,17,19,'#7c9389');g.fillStyle='#667f79';g.beginPath();g.moveTo(-44,-66);g.lineTo(-43,-88);g.lineTo(-28,-69);g.fill();line([[-38,-51],[-57,-49]],'#7f978d',12);ellipse(-45,-63,3,2,'#e3dba4');line([[33,-44],[53,-63],[63,-55]],'#647b74',9)}
 else if(e.type==='wisp'){glow(0,-65,45,'#72d7cf66');ellipse(0,-65,18+Math.sin(time*3)*2,23,'#638d88');line([[-8,-68],[-3,-66]],'#edecb8',3);line([[6,-68],[11,-66]],'#edecb8',3)}
 else if(e.type==='shark'){g.save();g.scale(-1,1);ellipse(0,-65,42,14,'#84a9ad');g.fillStyle='#678e94';g.beginPath();g.moveTo(-32,-65);g.lineTo(-60,-85);g.lineTo(-58,-47);g.closePath();g.fill();g.beginPath();g.moveTo(-8,-77);g.lineTo(5,-101);g.lineTo(16,-75);g.fill();ellipse(27,-68,3,3,'#071e2d');g.restore()}
 else if(e.type==='rama'){const art=ActorArt.heroes[0];g.scale(-1,1);g.translate(0,Math.sin(time*2)*.5);drawActorFrame(art,e.phase==='windup'||e.phase==='attack'?9:Math.abs(e.vx)>0?Math.floor(e.walk)%8:8,1,158)}
 else if(({andhaka:0,akshay:1,indrajit:2,ravana:3,asmodeus:4}[e.type])!==undefined&&ActorArt.bosses.complete&&ActorArt.bosses.naturalWidth){const id={andhaka:0,akshay:1,indrajit:2,ravana:3,asmodeus:4}[e.type],size=e.type==='ravana'||e.type==='asmodeus'?198:176;g.translate(0,Math.sin(time*2+id)*1.2);g.rotate(e.phase==='attack'?-.08:e.phase==='windup'?.035:0);g.drawImage(ActorArt.bosses,id%4*256,Math.floor(id/4)*256,256,256,-size/2,-size*248/256,size,size)}
 else if(available){const row=e.type==='guard'?0:e.type==='nandi'?2:['sentinel','demon','andhaka','akshay','ravana','asmodeus'].includes(e.type)?1:3;let f=e.phase==='attack'||e.phase==='windup'?3:e.phase==='recover'?0:Math.floor(e.walk)%3;if(row===3)f=e.phase==='windup'||e.phase==='attack'?2:e.hurt>0?3:Math.floor(e.walk)%2;const size=e.type==='nandi'?190:e.boss?165:137;if(e.hurt>0)g.globalAlpha=.65;g.drawImage(im,f*256,row*256,256,256,-size*.5,-size,size,size)}
 else{glow(0,-70,50,'#8a759466');line([[0,-100],[0,-35]],'#7d7087',28);ellipse(0,-117,15,18,'#a5a18a');line([[-10,-35],[-18,0]],'#514959',13);line([[10,-35],[18,0]],'#514959',13)}
 if(e.phase==='windup'){g.fillStyle='#f5c287';g.font='bold 27px sans-serif';g.fillText('!',-5,-175)}if(e.phase==='attack'){line([[-12,-70],[-60,-83],[-95,-60]],'#ffd9aa99',4)}g.restore();
 if(!e.boss&&!e.pacified){rect(x-22,e.y-155,44,3,'#0e2526');rect(x-22,e.y-155,44*e.hp/e.max,3,'#e4b288')}
 }
};
const MISSION_CONFIG=[
 {type:'evidence',goal:'Inspect the three expedition records with E. F attacks; Shift dodges.',action:'Record recovered',nodes:[[500,520,'Last photograph'],[1495,350,'Six symbols'],[2415,350,'Blue-stone trace']],enemies:[['wisp',1200],['wisp',2200]]},
 {type:'rescue',goal:'Rescue three stranded villagers with E. Fight or dodge the Cortex scouts.',action:'Villager sheltered',nodes:[[500,520,'Lost child'],[1450,520,'Village elder'],[2380,520,'Lantern keeper']],enemies:[['wisp',1250],['wisp',2220],['wisp',2940]]},
 {type:'bridge',goal:'Repair three rope anchors with E to rebuild the crossing.',action:'Bridge repaired',nodes:[[500,520,'First anchor'],[1450,520,'River anchor'],[2400,520,'Far-bank anchor']],enemies:[['wisp',1250],['wisp',2200]]},
 {type:'dive',goal:'Swim with jump, refill air at bubbles, and retrieve three sunken relics with E.',action:'Relic recovered',nodes:[[735,355,'Trishul fragment'],[1495,350,'Serpent box'],[2415,350,'Sea inscription']],enemies:[['shark',1250],['shark',2200]]},
 {type:'defense',goal:'Defend the camp through three waves. F attacks; Q switches to ranged crystal pulses.',action:'Camp defended',nodes:[],enemies:[]},
 {type:'runes',goal:'Open the serpent archive: activate water, moon, then serpent with E.',action:'Rune aligned',symbols:['≋','☾','⋈'],nodes:[[2180,520,'Water'],[2370,520,'Moon'],[2550,520,'Serpent']],enemies:[['sentinel',1250],['wisp',2100]]},
 {type:'seals',goal:'Activate all six elemental seals. Each hero can read three of them; switch with Q.',action:'Seal restored',symbols:['△','≋','◇','〰','✧','♉'],nodes:[[500,520,'Fire',0],[1100,520,'Water',1],[1450,520,'Earth',1],[2050,520,'Air',0],[2400,520,'Sky',1],[2980,520,'Bull',0]],enemies:[['sentinel',1250],['sentinel',2200]]},
 {type:'conduits',goal:'Disable the three Cortex transmitters with E and defeat the outpost guards.',action:'Transmitter disabled',nodes:[[600,520,'Uplink A'],[1495,350,'Uplink B'],[2415,350,'Uplink C']],enemies:[['guard',1250],['guard',2200],['guard',2920]]},
 {type:'nandi',goal:'Dodge Nandi’s charge, stagger him with F, and activate the three peace seals with E.',action:'Peace seal lit',nodes:[[2820,520,'Patience'],[3020,520,'Humility'],[3250,520,'Compassion']],boss:'nandi',bossName:'NANDI · THE GUARDIAN'},
 {type:'wind',goal:'Recover the three mountain offerings while avoiding Cortex patrols and resisting the wind.',action:'Offering restored',nodes:[[735,355,'Courage'],[1495,350,'Wisdom'],[2415,350,'Compassion']],enemies:[['sentinel',1250],['sentinel',2200],['sentinel',2940]]},
 {type:'conduits',goal:'Disable all three shield conduits with E, then defeat Rishi with F.',action:'Shield conduit broken',nodes:[[2810,520,'Left conduit'],[3030,520,'Heart conduit'],[3280,520,'Right conduit']],enemies:[['guard',1250],['guard',2200]],boss:'rishi',bossName:'RISHI · CORTEX DIRECTOR'},
 {type:'moments',goal:'Meet your friends at the three riverside stops. Press E to share a moment.',action:'Memory shared',nodes:[[500,520,'A promise kept'],[1450,520,'A quiet afternoon'],[2400,520,'The next map']],moments:['No traps. No secret doors. Just a moment for us.','You remembered the ice cream. I am impressed.','There is another chapter waiting. We face it together.'],enemies:[]}
];



