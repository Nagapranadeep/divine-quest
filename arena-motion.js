'use strict';

// Move the collision platform and its artwork from the same world coordinates.
const ArenaMotion={
  job:null,
  reset(){this.job=null},
  start(kind,duration,tracks,finish){
    this.job={
      kind,duration,elapsed:0,finish,
      tracks:tracks.map(({body,x,y})=>({
        body,startX:body.x,startY:body.y,endX:x,endY:y
      }))
    };
  },
  advance(dt){
    const job=this.job;
    if(!job)return;
    job.elapsed=Math.min(job.duration,job.elapsed+dt);
    const progress=smooth(job.elapsed/job.duration);
    for(const track of job.tracks){
      const {body}=track;
      const x=lerp(track.startX,track.endX,progress);
      const y=lerp(track.startY,track.endY,progress);
      if(!body.boss&&player.grounded&&Math.abs(player.y-body.y)<3&&
         player.x+12>body.x&&player.x-12<body.x+body.w){
        player.x+=x-body.x; player.y+=y-body.y;
      }
      body.x=x;body.y=y;
    }
    if(job.elapsed>=job.duration){this.job=null;job.finish?.()}
  },
  busy(kind){return this.job?.kind===kind},
  draw(){
    const job=this.job;
    if(!job)return;
    const t=job.elapsed/job.duration,alpha=Math.sin(t*Math.PI);
    for(const {body,startX,startY} of job.tracks){
      const x=body.x-cam,y=body.y;
      if(x< -220||x>W+220)continue;
      g.save();g.globalAlpha=alpha*.7;
      if(job.kind==='rewind'){
        const width=body.boss?58:body.w;
        const prev=startX-cam;
        line([[prev,startY],[x,y],[x+width,y]],'#b0ebf7',2);
        for(let i=0;i<5;i++){
          const f=(t+i*.2)%1;
          ellipse(lerp(prev,x,f)+width*.5,lerp(startY,y,f)-8-Math.sin(f*Math.PI)*16,3,3,'#d9f7ff');
        }
      }else{
        glow(x+body.w*.5,y+12,76,'#ff9b5866');
        for(let i=0;i<6;i++)ellipse(x+body.w*(i+1)/7,y+14+Math.sin(time*12+i)*6,3,4,'#f9a16a');
      }
      g.restore();
    }
  }
};
