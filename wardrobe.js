'use strict';
// Complete illustrated bodies retain their original head/neck anatomy.
const Wardrobe={order:['city','rain','field','camp','dive','stealth','winter','ritual'],images:['naga','samanvitha'].map(name=>{const im=new Image();im.src='assets/'+name+'-wardrobe.webp';return im}),
 pose(layer){const i=layer.index;if(layer.key==='acting')return[0,3,0,3,0,3,0,3,3,3,0,0][i];if(layer.key.endsWith('-combat'))return[0,3,3,3,3,0,3,3,3,3,3,3][i];return i<8?[1,1,0,2,2,2,0,1][i]:i===8?0:3},
 layers(ctx,layers,who,height=142){const im=this.images[who];if(!im.complete||!im.naturalWidth)return false;const row=Math.max(0,this.order.indexOf(CHAPTERS[level]?.outfit||'field')),weights=[0,0,0,0];for(const l of layers)weights[this.pose(l)]+=l.weight;this.scratch??=document.createElement('canvas');this.scratch.width=320;this.scratch.height=350;const b=this.scratch.getContext('2d');b.globalCompositeOperation='lighter';for(let i=0;i<4;i++)if(weights[i]>.002){b.globalAlpha=weights[i];b.drawImage(im,i*256,row*320,256,320,32,20,256,320)}b.globalAlpha=1;b.globalCompositeOperation='source-over';const r=height/224;ctx.drawImage(this.scratch,-160*r,-328*r,320*r,350*r);return true}
};
