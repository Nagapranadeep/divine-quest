'use strict';
// Each limb has its own clipped texture. Independent articulated parts avoid
// stretching the empty space between a raised arm and the torso into a web.
Rig.parts=new Map();
// The menu uses the complete authored resting pose, rather than an action pose.
Rig.drawOriginal=function(ctx,who,height=166){const image=this.images[who];if(!image.complete||!image.naturalWidth)return false;const row=Math.max(0,Wardrobe.order.indexOf(CHAPTERS[level]?.outfit||'city')),r=height/224;ctx.drawImage(image,0,row*320,256,320,-128*r,-308*r,256*r,320*r);return true};
Rig.masks=[
 [[109,124],[149,124],[147,224],[107,224]],
 [[0,0],[256,0],[256,138],[0,138]],
 [[0,132],[114,132],[114,190],[0,190]],
 [[0,176],[113,176],[113,203],[107,203],[107,232],[0,232]],
 [[148,132],[256,132],[256,184],[148,184]],
 [[147,170],[256,170],[256,230],[147,230]],
 [[107,203],[133,203],[133,267],[0,267],[0,232],[107,232]],
 [[0,253],[133,253],[133,320],[0,320]],
 [[125,203],[147,203],[147,230],[256,230],[256,267],[125,267]],
 [[125,253],[256,253],[256,320],[125,320]]
];
// The final illustrations have wider shoulders than the early prototype.
// Calibrate the actual elbow/wrist pivots, rather than rotating sleeves about
// a point inside the chest. The same rest pose drives texture and joint motion.
Rig.restFor=function(who){const r={...this.rest};if(who===0)Object.assign(r,{ls:[108,143],le:[104,178],lh:[100,212],rs:[154,142],re:[161,175],rh:[156,210]});else Object.assign(r,{ls:[111,146],le:[108,182],lh:[104,214],rs:[155,145],re:[161,181],rh:[160,214]});return r};
Rig.getParts=function(who,row){
 const key=who+'-'+row;if(this.parts.has(key))return this.parts.get(key);
 const image=this.images[who],r=this.restFor(who),wide=[8,10,9,9,7,9,12,9][row],fore=[6,8,7,7,5.5,7,9,6.5][row],armMasks={};
 const maskCanvas=()=>{const c=document.createElement('canvas');c.width=256;c.height=320;return c};
 for(const [i,a,b,lower] of [[2,r.ls,r.le,false],[3,r.le,r.lh,true],[4,r.rs,r.re,false],[5,r.re,r.rh,true]]){
  const c=maskCanvas(),m=c.getContext('2d'),dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len;
  m.strokeStyle='#fff';m.fillStyle='#fff';m.lineCap='round';m.lineWidth=2*(lower?fore:wide);m.beginPath();m.moveTo(a[0]-ux*2,a[1]-uy*2);m.lineTo(b[0]+ux*(lower?5:2),b[1]+uy*(lower?5:2));m.stroke();
  if(lower){m.save();m.translate(b[0],b[1]);m.rotate(-Math.atan2(dx,dy));m.beginPath();m.ellipse(0,0,row===6?8:7,11,0,0,Math.PI*2);m.fill();m.restore()}
  armMasks[i]=c;
 }
 const shapes=this.masks.map(poly=>poly.map(p=>[...p]));
 shapes[0]=[[80,124],[190,124],[190,224],[80,224]];
 shapes[6]=[[0,203],[133,203],[133,267],[0,267]];
 shapes[8]=[[125,203],[256,203],[256,267],[125,267]];
 const parts=shapes.map((poly,i)=>{
  const c=maskCanvas(),b=c.getContext('2d');
  if(armMasks[i]){b.drawImage(armMasks[i],0,0);b.globalCompositeOperation='source-in';b.drawImage(image,0,row*320,256,320,0,0,256,320);b.globalCompositeOperation='source-over'}
  else{b.beginPath();poly.forEach((p,j)=>j?b.lineTo(...p):b.moveTo(...p));b.closePath();b.save();b.clip();b.drawImage(image,0,row*320,256,320,0,0,256,320);b.restore();if(i!==1){b.globalCompositeOperation='destination-out';for(const mask of Object.values(armMasks))b.drawImage(mask,0,0);b.globalCompositeOperation='source-over'}}
  const pixels=b.getImageData(0,0,256,320).data;let x0=256,y0=320,x1=0,y1=0;for(let y=0;y<320;y++)for(let x=0;x<256;x++)if(pixels[(y*256+x)*4+3]>0){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}
  if(x0>x1)return{canvas:c,x:0,y:0};const trimmed=document.createElement('canvas');trimmed.width=x1-x0+1;trimmed.height=y1-y0+1;trimmed.getContext('2d').drawImage(c,x0,y0,trimmed.width,trimmed.height,0,0,trimmed.width,trimmed.height);return{canvas:trimmed,x:x0,y:y0}
 });this.parts.set(key,parts);return parts;
};
Rig.draw=function(ctx,actor,who,height=166){const image=this.images[who];if(!image.complete||!image.naturalWidth)return false;this.ready=true;this.failed=false;this.renderer='articulated-canvas';const desired=this.pose(actor,who);if(actor.rigState){const delta=Math.max(.001,Math.min(.05,time-(actor.rigTime??time))),ease=1-Math.exp(-delta*18);for(const k of Object.keys(desired)){actor.rigState[k][0]+=(desired[k][0]-actor.rigState[k][0])*ease;actor.rigState[k][1]+=(desired[k][1]-actor.rigState[k][1])*ease}}else actor.rigState=desired;actor.rigTime=time;const target=actor.rigState,rest=this.bones(this.restFor(who)),bones=this.bones(target),row=Math.max(0,Wardrobe.order.indexOf(CHAPTERS[level]?.outfit||'city')),parts=this.getParts(who,row),ratio=height/224;ctx.save();ctx.scale(ratio,ratio);ctx.translate(-128,-308);for(const i of [2,3,6,7,8,9,0,1,4,5]){const [a,b]=rest[i],[A,B]=bones[i],dx=b[0]-a[0],dy=b[1]-a[1],ux=B[0]-A[0],uy=B[1]-A[1],len=dx*dx+dy*dy,c=(dx*ux+dy*uy)/len,s=(dx*uy-dy*ux)/len,p=parts[i];ctx.save();ctx.transform(c,s,-s,c,A[0]-a[0]*c+a[1]*s,A[1]-a[0]*s-a[1]*c);ctx.drawImage(p.canvas,p.x,p.y);ctx.restore()}ctx.restore();actor.rigHands={left:{x:(target.lh[0]-128)*ratio,y:(target.lh[1]-308)*ratio},right:{x:(target.rh[0]-128)*ratio,y:(target.rh[1]-308)*ratio}};actor.rigHand=actor.rigHands.right;actor.rigPose=target;return true};


