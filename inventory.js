'use strict';
const Inventory={defs:{staff:{name:'Field staff',chapter:0,power:28},fragment:{name:'Trishul fragment',chapter:3,power:0},trishul:{name:'Trishul',chapter:6,power:34},parshu:{name:'Parshu axe',chapter:9,power:40},demonbane:{name:'Demonbane sword',chapter:15,power:46},chakra:{name:'Sudarshana Chakra',chapter:16,power:0}},
 has(id){return(save.weapons||[]).includes(id)},
 sync(){if(Array.isArray(save.weapons))return;save.weapons=[];const notes=save.notes||[];if(save.chapter>0||notes.includes(0))save.weapons.push('staff');for(const [id,d] of Object.entries(this.defs))if(id!=='staff'&&notes.includes(d.chapter))save.weapons.push(id);persist()},
 style(id=this.equipped()){
  return ({
   staff:{range:134,duration:.42,release:.18,desc:'Quick strikes interrupt ordinary enemies.'},
   trishul:{range:210,duration:.58,release:.25,desc:'Long reach. Strike from the edge of a gap.'},
   parshu:{range:142,duration:.68,release:.31,desc:'Heavy strikes deal bonus damage to armored enemies.'},
   demonbane:{range:154,duration:.56,release:.25,desc:'Deals bonus damage to demons and shadow bosses.'}
  })[id]||{range:125,duration:.47,release:.21};
 },
 equipped(){
  const selected=save.equippedMelee;
  if(this.has(selected)&&this.defs[selected]?.power>0)return selected;
  return['demonbane','parshu','trishul','staff'].find(id=>this.has(id))||'unarmed'},name(){return this.defs[this.equipped()]?.name||'Unarmed'},power(){return this.defs[this.equipped()]?.power||18},
 specialName(){return this.special() === 'chakra'?'Sudarshana Chakra':'Nandi assist'},
 special(){return this.has('chakra')&&save.equippedSpecial!=='nandi'?'chakra':'nandi'},
 equip(id){
  if(id==='nandi'&&Math.max(level,save.unlocked)>=9)save.equippedSpecial=id;
  else if(this.has(id)&&id==='chakra')save.equippedSpecial=id;
  else if(this.has(id)&&this.defs[id]?.power>0)save.equippedMelee=id;
  else return false;
  persist();
  if(state==='play')updateHUD();
  return true;
 },
 open(){openModal('<h2>Weapons</h2>'+this.journalHTML())},
 controls(id,d){
  if(!this.has(id))return '';
  if(id==='fragment')return '<small>Quest material · used to restore the Trishul</small>';
  const selected=id==='chakra'?this.special()==='chakra':this.equipped()===id;
  return '<button class="equip-btn" data-equip="'+id+'" '+(selected?'disabled':'')+'>'+
   (selected?(id==='chakra'?'Equipped · R':'Equipped · F'):(id==='chakra'?'Equip special · R':'Equip · F'))+'</button>';
 },
 chakraArt(x,y,r,angle){
  g.save();g.translate(x,y);g.rotate(angle);
  const rim=g.createRadialGradient(-r*.2,-r*.26,r*.12,0,0,r);
  rim.addColorStop(0,'#fff7b6');rim.addColorStop(.43,'#f7c764');
  rim.addColorStop(.7,'#a4501c');rim.addColorStop(.84,'#ffdd71');rim.addColorStop(1,'#cc6b29');
  g.fillStyle=rim;g.strokeStyle='#fff1af';g.lineWidth=Math.max(1,r*.043);
  g.beginPath();
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8;
   g.lineTo(Math.cos(a)*r*.86,Math.sin(a)*r*.86);
   g.lineTo(Math.cos(a+.12)*r,Math.sin(a+.12)*r);
   g.lineTo(Math.cos(a+.21)*r*.79,Math.sin(a+.21)*r*.79);
  }
  g.closePath();g.fill();g.stroke();
  for(const ring of [.28,.53,.69]){
   g.beginPath();g.arc(0,0,r*ring,0,Math.PI*2);g.stroke();
  }
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4;
   line([[Math.cos(a)*r*.29,Math.sin(a)*r*.29],[Math.cos(a+.2)*r*.53,Math.sin(a+.2)*r*.53]],'#fff5bd',Math.max(1,r*.06));
  }
  ellipse(0,0,r*.17,r*.17,'#fff6b1');g.restore();
 },
 collect(id){if(this.has(id))return;save.weapons.push(id);persist();burst(player.x,player.y-65,'#e8d49a',26);toast('Collected · '+this.defs[id].name+' · recorded in your inventory');tone(660,.3,.06);Checkpoints.set();updateHUD()},
 pickup(){const id={0:'staff',6:'trishul',9:'parshu',15:'demonbane',16:'chakra'}[level];if(!id||this.has(id))return null;return{id,x:level===0?1170:3150,y:GROUND,enabled:(level===0||Mission.tasks.every(t=>t.done)&&(!Mission.boss||Mission.boss.dead||Mission.boss.pacified))&&(typeof Campaign==='undefined'||Campaign.weaponReady(id))}},
 draw(){const p=this.pickup();if(!p)return;const x=p.x-cam,y=p.y;if(x< -70||x>W+70)return;if(!p.enabled){if(p.id!=='staff'){ellipse(x,y-5,25,6,'#74634f');line([[x-15,y-6],[x-12,y-32],[x+12,y-32],[x+15,y-6]],'#9c8661',4);label(x,y-57,this.defs[p.id].name+' · SEALED')}return}glow(x,y-45,60,'#e8d49a33');rect(x-20,y-12,40,12,'#6f735a');const c='#e6d3a4';if(p.id==='chakra'){this.chakraArt(x,y-47,25,time*.7)}else{line([[x-4,y-17],[x+5,y-65]],c,4);if(p.id==='trishul')line([[x-8,y-67],[x-6,y-53],[x+5,y-48],[x+17,y-57],[x+19,y-71]],'#d7ece0',3);if(p.id==='parshu'){g.fillStyle='#c6d8d1';g.beginPath();g.moveTo(x+5,y-63);g.bezierCurveTo(x+34,y-77,x+36,y-41,x+7,y-46);g.fill()}if(p.id==='demonbane'){line([[x+1,y-42],[x+8,y-77]],'#cde9e9',7);line([[x-9,y-43],[x+17,y-39]],c,3)}}label(x,y-91,this.defs[p.id].name);if(Math.abs(player.x-p.x)<115)label(x,y-112,p.id!=='staff'&&!save.clues['grant_'+p.id]?'E · INSPECT THE RELIC':'E · COLLECT WEAPON')},
 journalHTML(){const requirements={staff:'Read Rambabu’s note, then push the market crate onto the plate.',fragment:'Decode the far sea inscription before opening the first cache.',trishul:'Bring the sea fragment and archive pattern; restore all six elemental seals.',parshu:'Read the sage’s verse and restore courage, wisdom, and compassion. Carry the Trishul.',demonbane:'Read the captive’s testimony; break three wards and defeat Asmodeus.',chakra:'Read the forge plan, bring Demonbane, then align creation, craft, preservation.'};return'<h3>Recovered weapons</h3><div class="cast-grid">'+Object.entries(this.defs).map(([id,d])=>'<article><strong>'+d.name+'</strong><p>'+(this.has(id)?'Collected'+(this.equipped()===id?' · equipped':''):'Find in chapter '+(d.chapter+1))+'</p>'+this.controls(id,d)+(this.style(id).desc?'<p>'+this.style(id).desc+'</p>':'')+'<p>'+requirements[id]+'</p></article>').join('')+'</div>'+((this.has('chakra')&&Math.max(level,save.unlocked)>=9)?'<p><button class="equip-btn" data-equip="nandi" '+(this.special()==='nandi'?'disabled':'')+'>Use Nandi assist · R</button></p>':'')}
};
const inventoryReset=Mission.reset.bind(Mission),inventoryInteract=Mission.interact.bind(Mission),inventoryReady=Mission.ready.bind(Mission),inventoryDraw=Mission.draw.bind(Mission),inventoryHUD=Mission.hud.bind(Mission),inventoryNext=Quest.next.bind(Quest);
Mission.reset=function(i){Inventory.sync();inventoryReset(i)};
Mission.interact=function(){const p=Inventory.pickup();if(p&&Math.abs(player.x-p.x)<115&&Math.abs(player.y-p.y)<125){if(!p.enabled){toast('Still sealed · '+QuestGuide.target().label);return true}if(p.id!=='staff'&&!save.clues['grant_'+p.id]){Campaign.grant(p.id);return true}Inventory.collect(p.id);return true}const result=inventoryInteract();if(level===3&&this.tasks[0]?.done&&!Inventory.has('fragment'))Inventory.collect('fragment');return result};
Mission.ready=function(){return inventoryReady()&&!Inventory.pickup()};
Mission.draw=function(){inventoryDraw();Inventory.draw()};
Mission.hud=function(){inventoryHUD();const el=$('combatStatus');if(el)el.textContent+=' · '+['staff','trishul','parshu','demonbane','chakra'].filter(id=>Inventory.has(id)).length+'/5 weapons · J inventory';const p=Inventory.pickup();if(p?.enabled&&inventoryReady())$('objective').textContent='Collect '+Inventory.defs[p.id].name+' with E, then reach the exit.'};
Quest.next=function(){const p=Inventory.pickup();return p?.enabled?{x:p.x,label:'Collect '+Inventory.defs[p.id].name+' · E'}:inventoryNext()};
Mission.special=function(){if(state!=='play'||paused||!$('dialogue').hidden||$('modal').open)return;if(level<9){toast('Earn Nandi’s trust before calling for assistance.');return}if(this.specialCooldown>0||this.stamina<35)return;const chakra=Inventory.special()==='chakra';if(chakra&&player.combat)return;this.stamina-=35;this.specialCooldown=5;if(chakra){player.combat={kind:'chakraThrow',who:active,direction:player.face,elapsed:0,release:.24,duration:.49,released:false};player.attackT=.49;this.hud();return}this.shots.push({x:player.x-player.face*80,y:player.y-50,vx:player.face*700,vy:0,life:1.3,friendly:true,r:25,damage:chakra?90:65,kind:chakra?'chakra':'nandi'});tone(440,.5,.1);this.hud()};
