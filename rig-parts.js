'use strict';
// Each limb has its own clipped texture. Independent articulated parts avoid
// stretching the empty space between a raised arm and the torso into a web.
Rig.parts=new Map();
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
Rig.getParts=function(who,row){const key=who+'-'+row;if(this.parts.has(key))return this.parts.get(key);const image=this.images[who],masks=this.masks.map(poly=>poly.map(p=>[...p]));const leftElbow=who?182:178,rightElbow=who?181:175;for(const i of [2,3])for(const p of masks[i])if(i===2&&p[1]===190)p[1]=leftElbow+3;else if(i===3&&p[1]===176)p[1]=leftElbow-3;for(const p of masks[4])if(p[1]===184)p[1]=rightElbow+3;for(const p of masks[5])if(p[1]===170)p[1]=rightElbow-3;const parts=masks.map(poly=>{const x=Math.floor(Math.min(...poly.map(p=>p[0]))),y=Math.floor(Math.min(...poly.map(p=>p[1]))),w=Math.ceil(Math.max(...poly.map(p=>p[0])))-x,h=Math.ceil(Math.max(...poly.map(p=>p[1])))-y,c=document.createElement('canvas');c.width=w;c.height=h;const b=c.getContext('2d');b.translate(-x,-y);b.beginPath();poly.forEach((p,i)=>i?b.lineTo(...p):b.moveTo(...p));b.closePath();b.clip();b.drawImage(image,0,row*320,256,320,0,0,256,320);return{canvas:c,x,y}});this.parts.set(key,parts);return parts};
Rig.draw=function(ctx,actor,who,height=166){const image=this.images[who];if(!image.complete||!image.naturalWidth)return false;this.ready=true;this.failed=false;this.renderer='articulated-canvas';const desired=this.pose(actor,who);if(actor.rigState){const delta=Math.max(.001,Math.min(.05,time-(actor.rigTime??time))),ease=1-Math.exp(-delta*18);for(const k of Object.keys(desired)){actor.rigState[k][0]+=(desired[k][0]-actor.rigState[k][0])*ease;actor.rigState[k][1]+=(desired[k][1]-actor.rigState[k][1])*ease}}else actor.rigState=desired;actor.rigTime=time;const target=actor.rigState,rest=this.bones(this.restFor(who)),bones=this.bones(target),row=Math.max(0,Wardrobe.order.indexOf(CHAPTERS[level]?.outfit||'city')),parts=this.getParts(who,row),ratio=height/224;ctx.save();ctx.scale(ratio,ratio);ctx.translate(-128,-308);for(const i of [2,3,6,7,8,9,0,1,4,5]){const [a,b]=rest[i],[A,B]=bones[i],dx=b[0]-a[0],dy=b[1]-a[1],ux=B[0]-A[0],uy=B[1]-A[1],len=dx*dx+dy*dy,c=(dx*ux+dy*uy)/len,s=(dx*uy-dy*ux)/len,p=parts[i];ctx.save();ctx.transform(c,s,-s,c,A[0]-a[0]*c+a[1]*s,A[1]-a[0]*s-a[1]*c);ctx.drawImage(p.canvas,p.x,p.y);ctx.restore()}ctx.restore();actor.rigHands={left:{x:(target.lh[0]-128)*ratio,y:(target.lh[1]-308)*ratio},right:{x:(target.rh[0]-128)*ratio,y:(target.rh[1]-308)*ratio}};actor.rigHand=actor.rigHands.right;actor.rigPose=target;return true};


