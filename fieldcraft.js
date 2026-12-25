'use strict';

const Fieldcraft={
  state:null,
  sluices:[{x:315,label:'Market sluice'},{x:1215,label:'Riverside sluice'}],
  drainSeconds:1.65,
  lever:{x:850,baseX:810},
  lamps:[{x:1080,label:'West watch lantern'},{x:1500,label:'East watch lantern'}],
  caches:{
    0:{x:420,y:438,title:'Rambabu’s first tape',speaker:'Rambabu',line:'If this survives the trip, remind us both how nervous we sounded before we left.'},
    1:{x:1455,y:428,title:'The lantern keeper’s promise',speaker:'Samanvitha',line:'The lantern keeper marked a plank bridge across the last washout. I can lower it for our walk back.'},
    4:{x:2295,y:438,title:'A quieter take',speaker:'Naga',line:'Leave the recorder running. I want to remember the way the forest sounded after the patrol left.'},
    14:{x:1770,y:455,title:'An envoy’s token',speaker:'Protective serpent',line:'The trapped envoys left this token to guide anyone brave enough to come looking.'}
  },
  setup(i){this.state={sluices:[false,false],drains:[null,null],lamps:[false,false],ignition:[null,null],braced:false,gateLift:0,leverPull:0,rejoin:false};if(i===1&&save.discoveries?.[1])this.openShortcut()},
  openShortcut(){
    const [left,right]=LevelRoute.plans[1].gaps[2];
    if(!platforms.some(p=>p.x===left&&p.y===GROUND&&p.w===right-left))platforms.push(LevelRoute.platform(left,GROUND,right-left,23));
  },
  gateClosed(){return level===6&&this.state.gateLift<.88&&!Mission.tasks[1]?.done},
  tick(dt){
    const s=this.state;
    if(level===1){
      for(const [i,drain] of s.drains.entries()){
        if(!drain)continue;
        drain.elapsed=Math.min(this.drainSeconds+.65,drain.elapsed+dt);
        if(drain.elapsed>=this.drainSeconds&&!s.sluices[i]){
          s.sluices[i]=true;
          const [left,right]=LevelRoute.plans[1].gaps[i];
          platforms.push(LevelRoute.platform(left,GROUND,right-left,23));
          burst((left+right)/2,GROUND,'#b3f3e8',15);
          toast(i?'River path exposed · reach the elder and lantern keeper':'Footbridge exposed · cross to the child');
        }
      }
    }
    if(level===4){
      if(player.performance==='lightLantern'&&(Math.abs(player.vx)>60||s.ignition.every(i=>!i||i.elapsed>.39)))player.performance='';
      for(const [index,ignition] of s.ignition.entries()){
        if(!ignition||s.lamps[index])continue;
        ignition.elapsed=Math.min(.85,ignition.elapsed+dt);
        if(ignition.elapsed>=.85){
          s.lamps[index]=true;
          const lamp=this.lamps[index];
          burst(lamp.x,GROUND-48,'#ffd99c',10);
          toast(lamp.label+' lit · patrol lane revealed');
        }
      }
    }
    if(level===6){
      s.leverPull=Math.max(0,Math.min(1,s.leverPull+dt*(s.braced?3.5:-3)));
      const opening=s.braced||Mission.tasks[1]?.done;
      s.gateLift=Math.max(0,Math.min(1,s.gateLift+dt*(opening?2.15:-3)));
    }
  },
  waterY(i){
    const drain=this.state.drains[i];
    const t=drain?Math.min(1,drain.elapsed/this.drainSeconds):0;
    return GROUND-25+smooth(t)*81;
  },
  cameraX(normal){
    if(level===6&&this.state.braced)return Math.min(normal,this.lever.baseX-130);
    if(level!==1)return normal;
    const index=this.state.drains.findIndex(d=>d&&d.elapsed<this.drainSeconds+.65);
    if(index<0)return normal;
    const d=this.state.drains[index],right=LevelRoute.plans[1].gaps[index][1];
    const weight=Math.min(1,d.elapsed/.24,(this.drainSeconds+.65-d.elapsed)/.4);
    return lerp(normal,Math.max(normal,right-W+75),smooth(weight));
  },
  holdPose(actor){
    actor.performance='leverHold';
    actor.face=1;
    actor.vx=actor.vy=0;
    actor.grounded=true;
  },
  stagePartner(dt){
    const s=this.state;
    if(level!==6||active!==1)return;
    if(s.braced){
      Object.assign(companion,{x:this.lever.baseX,y:GROUND});
      this.holdPose(companion);
    }
  },
  near(point,reach=92){return Math.abs(player.x-point.x)<reach&&Math.abs(player.y-(point.y??GROUND))<79},
  next(){
    const s=this.state;
    if(level===1){
      const falling=s.drains.findIndex((d,i)=>d&&!s.sluices[i]);
      if(falling>=0){
        const [left,right]=LevelRoute.plans[1].gaps[falling];
        return{x:(left+right)/2,label:'Watch the water drain',instruction:'The waterline is dropping. The crossing opens when the planks are clear.'};
      }
      if(!s.sluices[0])return {...this.sluices[0],label:'Open the market sluice · E',instruction:'Find the brass valve before the flooded steps. Press E to lower the water and open the footbridge.'};
      if(Mission.tasks[0]?.done&&!s.sluices[1])return {...this.sluices[1],label:'Open the riverside sluice · E',instruction:'Cross the exposed footbridge, then press E at the second brass valve to drain the path to the elder.'};
    }
    if(level===4&&Campaign.state.wood.every(Boolean)){
      const lighting=s.ignition.findIndex((item,i)=>item&&!s.lamps[i]);
      if(lighting>=0)return {...this.lamps[lighting],label:'Lantern is catching',instruction:'Watch the flame spread its light across the patrol lane.'};
      const index=s.lamps.indexOf(false);
      if(index>=0)return {...this.lamps[index],label:'Light the '+this.lamps[index].label.toLowerCase()+' · E',instruction:'Place a watch lantern with E. Its light marks where the next patrol can enter. Light both before feeding the campfire.'};
    }
    if(level===6&&Mission.tasks[0]?.done&&!Mission.tasks[1]?.done&&!s.braced)return{x:850,who:0,label:'Brace the sluice lever as Naga · Q, E',instruction:'Switch to Naga and press E at the lever. He will hold it while you switch to Samanvitha and activate Water on the right.'};
    return null;
  },
  taskAllowed(task){
    if(level===1&&!this.state.sluices[task.order===0?0:1]){toast('Open the marked sluice to lower the water before this rescue.');return false}
    if(level===6&&task.order===1&&!this.state.braced){toast('Naga must hold the marked lever before Samanvitha can activate Water.');return false}
    return true;
  },
  interact(){
    const s=this.state;
    if(level===1){
      const i=this.sluices.findIndex((point,j)=>!s.drains[j]&&this.near(point));
      if(i>=0){
        s.drains[i]={elapsed:0};
        Checkpoints.set();
        burst(player.x,GROUND-48,'#dabc87',8);
        toast('Sluice opened · watch the water drop');
        return true;
      }
    }
    if(level===4){
      const i=this.lamps.findIndex((point,j)=>!s.ignition[j]&&this.near(point,72));
      if(i>=0){
        s.ignition[i]={elapsed:0};
        player.performance='lightLantern';
        player.face=this.lamps[i].x>=player.x?1:-1;
        burst(this.lamps[i].x,GROUND-49,'#f5c783',5);
        toast('Lighting '+this.lamps[i].label.toLowerCase());
        return true;
      }
      if(!Campaign.state.lit&&Math.abs(player.x-1350)<100&&!s.lamps.every(Boolean)){toast('Light the west and east watch lanterns before feeding the campfire.');return true}
    }
    if(level===6&&this.near({x:850})&&!s.braced&&!Mission.tasks[1]?.done){
      if(active!==0){toast('Switch to Naga with Q to brace the lever.');return true}
      s.braced=true;player.x=this.lever.baseX;player.y=GROUND;this.holdPose(player);keys={};toast('Naga is holding the lever. Switch to Samanvitha and follow the Water seal.');return true;
    }
    const cache=this.caches[level];
    if(cache&&!save.discoveries?.[level]&&this.near(cache,53)){
      save.discoveries??={};save.discoveries[level]=true;persist();
      if(level===1)this.openShortcut();
      showDialogue([[cache.speaker,cache.line]],null,{phase:'event',type:'home'});return true;
    }
    return false;
  },
  rows(){
    const s=this.state;
    if(!s)return [];
    if(level===1)return this.sluices.map((point,i)=>({label:'Drain at '+point.label+' · E',done:s.sluices[i]}));
    if(level===4)return this.lamps.map((point,i)=>({label:'Light '+point.label+' · E',done:s.lamps[i]}));
    if(level===6)return[{label:'Naga braces the lever for Samanvitha · Q, E',done:s.braced||!!Mission.tasks[1]?.done}];
    return [];
  },
  currents:[[800,1410,32],[1610,2290,-29]],
  current(x){
    if(level!==3)return 0;
    for(const [left,right,speed] of this.currents){
      if(x>left&&x<right)return speed*smooth(Math.min(1,(x-left)/95,(right-x)/95));
    }
    return 0;
  },
  drawCurrent(){
    for(const [left,right,speed] of this.currents){
      const dir=Math.sign(speed),width=right-left;
      for(let i=0;i<14;i++){
        const phase=((time*dir*.18+i/14)%1+1)%1;
        const x=left+phase*width-cam;
        const y=347+(i%4)*29+Math.sin(time*2+i)*3;
        const opacity=Math.min(1,phase*9,(1-phase)*9);
        if(x< -45||x>W+45)continue;
        g.save();g.globalAlpha=.65*opacity;
        line([[x,y],[x+dir*24,y],[x+dir*15,y-6]],'#93d9e3',1.8);
        ellipse(x-dir*12,y+3,1.7,1.7,'#c4f4f3');g.restore();
      }
    }
  },
  swimWake(actor){
    const speed=this.current(actor.x);
    const movement=Math.min(1,(Math.abs(actor.vx||0)+Math.abs(actor.vy||0)+Math.abs(speed))/165);
    if(movement<.12)return;
    const dir=Math.sign(actor.vx||speed||actor.face||1);
    for(let i=0;i<6;i++){
      const phase=(time*1.45+i/6)%1;
      g.save();g.globalAlpha=(1-phase)*movement*.58;
      ellipse(actor.x-cam-dir*(18+phase*62),actor.y-55-phase*31+Math.sin(i)*8,2+phase*2,2+phase*2,'#a9eced');g.restore();
    }
  },
  floodDrag(x){return level===1&&x>710&&x<823&&!this.state.sluices[0] ? .86 :1},
  drawPost(point,active,kind){
    const x=point.x-cam;
    if(x< -70||x>W+70)return;
    if(kind==='valve'){
      line([[x,GROUND],[x,GROUND-46]],'#62513c',10);
      g.strokeStyle=active?'#a9d5ab':'#e2ba83';g.lineWidth=4;g.beginPath();g.arc(x,GROUND-48,17,0,Math.PI*2);g.stroke();
      g.save();g.translate(x,GROUND-48);g.rotate(point.turn||0);
      line([[-15,0],[15,0]],'#e5c497',3);
      line([[0,-14],[0,14]],'#e5c497',3);g.restore();
    }else{
      line([[x,GROUND],[x,GROUND-43]],'#837458',6);
      glow(x,GROUND-48,active?80:22,active?'#ffd17b65':'#8c8e7660');ellipse(x,GROUND-48,7,9,active?'#ffdc95':'#716f60');
    }
    label(x,GROUND-82,point.label+(active?' ✓':''));
  },
  draw(){
    const s=this.state;
    if(level===1)this.sluices.forEach((point,i)=>{
      const [left,right]=LevelRoute.plans[1].gaps[i];
      const y=this.waterY(i);
      if(!s.sluices[i]){
        // Draw the submerged deck before water so it gradually emerges.
        rect(left-cam,GROUND,right-left,15,'#7d633f');
        for(let plank=left+12;plank<right;plank+=19)line([[plank-cam,GROUND],[plank-cam-2,GROUND+14]],'#302920',2);
      }
      if(s.drains[i]&&!s.sluices[i]){
        for(let bubble=0;bubble<7;bubble++){
          const phase=(time*2+bubble*.14)%1;
          const x=left+8+(right-left-15)*phase-cam;
          ellipse(x,y+2+Math.sin(bubble+time*8)*2,2.5,1.2,'#d4f8efbb');
        }
      }
      rect(left-cam,y,right-left,H-y,'#61999aa0');
      for(let lineNo=0;lineNo<3;lineNo++)
        line([[left-cam,y+lineNo*10],[right-cam,y+lineNo*10+Math.sin(time*3+lineNo)*4]],'#acdce185',1);
      this.drawPost({...point,turn:smooth((s.drains[i]?.elapsed||0)/.6)*Math.PI*.85},!!s.drains[i],'valve');
    });
    if(level===3){this.drawCurrent();this.swimWake(player);this.swimWake(companion)}
    if(level===4)this.lamps.forEach((point,i)=>this.drawLantern(point,s.ignition[i],s.lamps[i]));
    if(level===6){
      this.drawLever(s);
      const x=916-cam;
      const top=GROUND-135-95*smooth(s.gateLift);
      line([[x-22,GROUND],[x-22,GROUND-238],[x+22,GROUND-238],[x+22,GROUND]],'#9e8b64',6);
      for(let i=-12;i<=12;i+=8)line([[x+i,top],[x+i,top+135]],'#789c9c',4);
    }
    const cache=this.caches[level];
    if(cache&&!save.discoveries?.[level]){
      const x=cache.x-cam;
      glow(x,cache.y-23,24,'#dfbd7b55');
      ellipse(x,cache.y-18,10,7,'#ceab77');
      if(this.near(cache,140))label(x,cache.y-49,'OPTIONAL · '+cache.title+' · E');
    }
  },
  drawLantern(point,ignition,lit){
    const x=point.x-cam;
    if(x< -135||x>W+135)return;
    this.drawPost(point,lit,'lamp');
    if(!ignition)return;
    const power=smooth(ignition.elapsed/.85);
    const spread=power*(lit?.94+.06*Math.sin(time*7):1);
    glow(x,GROUND-48,20+spread*121,'#ffd58a'+Math.round(spread*110).toString(16).padStart(2,'0'));
    ellipse(x,GROUND-4,spread*84,spread*8,'#f7ca6930');
    Elements.fire(x,GROUND-42,time,.13+spread*.27);
    if(!lit)for(let i=0;i<4;i++){
      const age=(ignition.elapsed*2.5+i/4)%1;
      ellipse(x+Math.sin(i*5+age*3)*9,GROUND-49-age*22,1.7,1.7,'#ffe5ad');
    }
  },
  drawLever(s){
    const x=this.lever.x-cam, y=GROUND;
    const pull=smooth(s.leverPull);
    // The endpoint aligns with the palm of Naga's whole-body frame.
    const gripX=x-7+7*pull,gripY=y-103-12*pull;
    line([[x,y],[x,y-72]],'#76634a',9);
    ellipse(x,y-72,9,8,'#c0a276');
    line([[x,y-72],[gripX,gripY]],'#d5b473',6);
    ellipse(gripX,gripY,6,5,'#f3d897');
    if(!Mission.tasks[1]?.done)label(x,y-152,s.braced?'NAGA · HOLDING':'WATER GATE LEVER · E');
  },
  journal(){
    const list=Object.entries(this.caches).filter(([i])=>save.discoveries?.[i]).map(([,cache])=>'<p><strong>'+cache.title+'</strong> — '+cache.line+'</p>');
    return list.length?'<h3>Optional discoveries</h3>'+list.join(''):'';
  }
};

const resetFieldcraft=Mission.reset.bind(Mission);
Mission.reset=function(i){Fieldcraft.setup(i);resetFieldcraft(i)};
const interactFieldcraft=Mission.interact.bind(Mission);
Mission.interact=function(){
  if(Fieldcraft.interact())return true;
  const task=this.tasks.find(t=>!t.done&&Math.abs(player.x-t.x)<110&&Math.abs(player.y-t.y)<125);
  if(task&&!Fieldcraft.taskAllowed(task))return true;
  const result=interactFieldcraft();
  if(level===6&&task?.order===1&&task.done){
    Fieldcraft.state.braced=false;
    Fieldcraft.state.rejoin=true;
    companion.performance='';
    Follower.distance=Math.max(70,Follower.route.reduce((d,point,i,path)=>i?d+Math.hypot(point.x-path[i-1].x,point.y-path[i-1].y):0,0));
    showDialogue([['Samanvitha','Water is flowing through the seal. You can release the lever, Naga.'],['Naga','Two parts of the same lock. Let’s finish the remaining seals together.']],null,{phase:'event',type:'elements'});
  }
  return result;
};
const targetFieldcraft=QuestGuide.target.bind(QuestGuide);
QuestGuide.target=function(){return Fieldcraft.next()||targetFieldcraft()};
const stepsFieldcraft=QuestGuide.steps.bind(QuestGuide);
QuestGuide.steps=function(){return [...Fieldcraft.rows(),...stepsFieldcraft()]};

CHAPTERS[1].intro.push(['Village chief','Turn both brass sluice valves to lower the flood. The first exposes the footbridge to the child. The second drains the path to the others.']);
CHAPTERS[3].intro.push(['Samanvitha','Follow the current arrows, and refill at bubble streams. The middle channel pushes back toward the entrance.']);
CHAPTERS[4].intro.push(['Rambabu','After gathering wood, light both watch lanterns. We need to see which way the patrol comes before we feed the fire.']);
CHAPTERS[6].intro.push(['Samanvitha','After the Fire seal, Naga must brace the lever. I can activate Water while he holds it open.']);
