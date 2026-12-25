'use strict';

const BossScenes={
  pending:null,
  scripts:{
    8:{effect:'peace',intro:[
      ['Nandi','Lay down your weapons. The three peace seals will tell me whether you come as protectors.'],
      ['Samanvitha','We’ll light them together. Naga, keep clear of his charge.']
    ],end:[
      ['Nandi','Patience, humility, and compassion. You chose all three when you could have fought.'],
      ['Naga','May we pass with your blessing?']
    ]},
    10:{effect:'conduit',intro:[
      ['Rishi','The shield holds as long as my three conduits stand. You won’t reach the Linga.'],
      ['Samanvitha','Then we take out the conduits before we strike.']
    ],end:[
      ['Rishi','Cortex could have controlled everything in this chamber.'],
      ['Naga','The Linga stays where it belongs. We’re leaving it here.']
    ]},
    15:{effect:'flame',intro:[
      ['Asmodeus','Three wards bind Demonbane to this abyss. Come closer, and the floor will burn beneath you.'],
      ['Samanvitha','His fire stays low. Use the raised ledges when the ground lights up.']
    ],end:[
      ['Asmodeus','The flames no longer answer me.'],
      ['Samanvitha','The last fire is out. Demonbane’s pedestal is free. Go to it, Naga.']
    ]},
    17:{effect:'mirror',intro:[
      ['Rama','The mirror seals are turning my own strength against me. I can’t break them from inside!'],
      ['Naga','Hold on, Rama. We’ll break the seals and get you out.']
    ],end:[
      ['Rama','The voice is gone. My hands are my own again.'],
      ['Samanvitha','You can stand down now. You’re with us.']
    ]},
    19:{effect:'shadow',intro:[
      ['Andhaka','You crossed my gate. Now stand in its shadow.'],
      ['Naga','Watch where the orbs gather. Move when you see their lines.']
    ],end:[
      ['Andhaka','The stronghold falls with me.'],
      ['Samanvitha','The shadows are lifting. There’s a clear way through the gate.']
    ]},
    21:{effect:'dust',intro:[
      ['Akshay','I can turn before you have time to catch your breath. Watch where you land.'],
      ['Samanvitha','If he stops at the far end, wait for the return charge before you counter.']
    ],end:[
      ['Akshay','I thought I could keep this realm afraid forever.'],
      ['Naga','Your charge is over. Let the people here go.']
    ]},
    22:{effect:'reflections',intro:[
      ['Indrajit','Which of these faces will you strike when the mirrors all fire at once?'],
      ['Samanvitha','The reflections are dangerous. The real caster is the one whose health bar moves.']
    ],end:[
      ['Indrajit','Look at the glass. Even my reflection is gone.'],
      ['Samanvitha','There’s only one path left. We can trust it now.']
    ]},
    23:{effect:'shock',intro:[
      ['Ravana','You have come through the trials of my sons. Now hear what happens when their king lands.'],
      ['Naga','Watch his feet. Jump the first wave and prepare to dodge the next.']
    ],end:[
      ['Ravana','I feel the ground growing still.'],
      ['Samanvitha','The shockwaves have stopped. We can leave this realm in peace.']
    ]},
    24:{effect:'time',intro:[
      ['Rishi','Every time the rift turns, you’ll have to find your footing again. Rama will stay under my control.'],
      ['Samanvitha','The glowing ledges show where it’s about to shift. We just need one clear chance.']
    ],end:[
      ['Rishi','The rift won’t turn again.'],
      ['Naga','Rama, look at me. The seals are gone. You don’t have to listen to him anymore.']
    ]}
  },
  waiting(){return this.pending!==null},
  arrive(boss){
    const script=this.scripts[level];
    if(!script||boss.arrivalPlayed)return;
    boss.arrivalPlayed=true;
    if(![8,10,17,24].includes(level))midSeen=true;
    showDialogue(script.intro,null,{phase:'intro',type:'bossArrival'});
  },
  resolve(boss,wait=.82){
    if(!this.scripts[level]||boss.resolutionPlayed||this.pending)return;
    if(boss.dead)midSeen=true;
    Mission.shots=Mission.shots.filter(s=>s.friendly);
    this.pending={boss,wait};
  },
  tick(dt){
    const scene=this.pending;
    if(!scene||Cinematic.running)return;
    scene.wait-=dt;
    if(scene.wait>0)return;
    const boss=scene.boss;
    boss.resolutionPlayed=true;
    showDialogue(this.scripts[level].end,()=>{this.pending=null;}, {phase:'end',type:'bossResolution'});
  },
  actors(scene,dt){
    const t=scene.elapsed,end=scene.type==='bossResolution',effect=this.scripts[level]?.effect;
    const [n,s]=scene.cast;
    const center=end?.35:.28;
    const pace=smooth(t/(end?1.6:1.2));
    n.x=W*(center-.065*(1-pace));
    s.x=n.x+Math.min(W*.17,174);
    n.y=s.y=GROUND;
    n.face=s.face=1;
    n.scale=s.scale=W<900?1.13:1.32;
    n.vx=s.vx=t<(end?1.2:1)?83:0;
    if(end){
      n.performance=effect==='peace'?'bow':effect==='mirror'||effect==='time'?'reach':t>1.2?'talk':'';
      s.performance=effect==='peace'?'bow':effect==='flame'?'point':scene.speaker==='Samanvitha'?'talk':'protect';
    }else{
      n.performance=t<1?'':'protect';
      s.performance=t<1?'':scene.speaker==='Samanvitha'?'point':'protect';
    }
    scene.camera.x=W*.51;
    scene.camera.zoom=lerp(scene.camera.zoom,W<900?1.04:1.12,1-Math.exp(-dt*3));
  },
  draw(scene){
    const e=Mission.boss,script=this.scripts[level];
    if(!e||!script)return;
    const t=scene.elapsed,end=scene.type==='bossResolution';
    const color=BossFight.profiles[e.type].color;
    const approach=smooth(t/1.08);
    const x=W*(.74+.11*(1-approach)*(end?0:1));
    const effect=script.effect;
    const power=end?Math.max(.16,1-smooth(t/2.2)):approach;
    const body={...e,x,y:GROUND,dir:-1,hurt:0,defeat:null,dead:false,pacified:end,phase:'patrol'};
    if(!end){
      body.phase=t>.65&&t<1.36?'windup':'patrol';
      body.timer=1-clamp(t-.65,0,1);
      body.vx=t<1?80:0;
      body.walk=t*7;
    }
    g.save();
    if(end&&effect==='peace'){
      // A bow, using the guardian's lowered whole-body pose.
      body.bowing=true;
      g.translate(0,GROUND);g.scale(1,1-.09*approach);g.translate(0,-GROUND);
    }else if(end&&effect==='mirror'){
      body.phase=t<.78?'recover':'patrol';
    }else if(end){
      const elapsed=clamp(t/1.7,0,1);
      body.phase='defeated';
      body.defeat={elapsed,duration:1,direction:1,spirit:['flame','shadow','reflections','time'].includes(effect)};
      g.globalAlpha=1-smooth((elapsed-.32)/.68);
    }
    Mission.drawEnemy(body);
    g.restore();

    if(effect==='peace'){
      glow(x,GROUND-55,130,color+'39');
      for(let i=0;i<3;i++)ellipse(x-75+i*55,GROUND-6,11,3,color+'cc');
      if(end)Elements.effect('blessing',x,GROUND-38,t,1.4);
    }else if(effect==='flame'){
      for(const dx of [-70,0,70])if(power>.28)Elements.fire(x+dx,GROUND,t,.7*power);
    }else if(effect==='reflections'||effect==='mirror'){
      for(const dx of [-54,54]){
        g.save();g.globalAlpha=power*(end?.32:.42);
        Mission.drawEnemy({...body,x:x+dx,defeat:null,phase:'patrol',pacified:true});
        g.restore();
      }
    }else if(effect==='time'||effect==='conduit'){
      g.save();g.globalAlpha=power*.66;
      g.strokeStyle=color;g.lineWidth=2;
      for(let i=0;i<3;i++){
        const r=35+i*22+(t*19)%18;
        g.beginPath();g.ellipse(x,GROUND-86,r,r*1.12,0,0,Math.PI*2);g.stroke();
      }
      g.restore();
    }else if(effect==='shock'||effect==='dust'){
      const radius=28+(t*80)%118;
      g.save();g.globalAlpha=power*.62;g.strokeStyle=color;g.lineWidth=3;
      g.beginPath();g.ellipse(x,GROUND-4,radius,8+radius*.055,0,0,Math.PI*2);g.stroke();g.restore();
    }else{
      for(let i=0;i<5;i++){
        const a=i*1.257+t;
        glow(x+Math.sin(a)*81,GROUND-91+Math.cos(a)*33,22*power,color+'46');
      }
    }
  }
};
const resetBossScenes=Mission.reset.bind(Mission);
Mission.reset=function(i){BossScenes.pending=null;resetBossScenes(i)};
const updateBossScenes=Mission.update.bind(Mission);
Mission.update=function(dt){updateBossScenes(dt);BossScenes.tick(dt)};
const interactBossScenes=Mission.interact.bind(Mission);
Mission.interact=function(){
 if(BossScenes.waiting()){toast('Let the boss scene finish first.');return true}
 return interactBossScenes();
};
const readyBossScenes=Mission.ready.bind(Mission);
Mission.ready=function(){return !BossScenes.waiting()&&readyBossScenes()};
