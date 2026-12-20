'use strict';
// Canonical painted heads based on the reference couple, never photo cutouts.
// Every body pose uses the same illustrated character design.
const Identity={photos:['naga','samanvitha'].map(name=>{const im=new Image();im.src='assets/'+name+'-illustrated-head.webp';return im}),cache:new Map(),
 masked(image,key){if(this.cache.has(key))return this.cache.get(key);const spec=IDENTITY_DATA[key];if(!spec||!image.complete||!image.naturalWidth)return null;const c=document.createElement('canvas');c.width=image.naturalWidth;c.height=image.naturalHeight;const ctx=c.getContext('2d');ctx.drawImage(image,0,0);ctx.globalCompositeOperation='destination-out';for(let i=0;i<spec.frames.length;i++){const f=spec.frames[i];ctx.beginPath();ctx.ellipse(i%4*spec.cw+f.x,Math.floor(i/4)*spec.ch+f.y-f.h*.30,f.w*.76,f.h*.80,0,0,Math.PI*2);ctx.fill()}this.cache.set(key,c);return c},
 layers(ctx,layers,who,height=142){const r=height/224;let weight=0,cx=0,cy=0,fw=0,fh=0;if(!this.scratch){this.scratch=document.createElement('canvas');this.scratch.width=384;this.scratch.height=400}const blend=this.scratch.getContext('2d');blend.clearRect(0,0,384,400);blend.globalCompositeOperation='lighter';
 for(const layer of layers){if(layer.weight<.002||!layer.image?.complete||!layer.image.naturalWidth)continue;const spec=IDENTITY_DATA[layer.key];if(!spec)continue;const i=layer.index,masked=this.masked(layer.image,layer.key)||layer.image,f=spec.frames[i];blend.globalAlpha=layer.weight;blend.drawImage(masked,i%4*spec.cw,Math.floor(i/4)*spec.ch,spec.cw,spec.ch,192-spec.cw/2,360-spec.feet,spec.cw,spec.ch);weight+=layer.weight;cx+=(f.x-spec.cw/2)*r*layer.weight;cy+=(f.y-spec.feet)*r*layer.weight;fw+=f.w*r*layer.weight;fh+=f.h*r*layer.weight}blend.globalAlpha=1;blend.globalCompositeOperation='source-over';ctx.drawImage(this.scratch,-192*r,-360*r,384*r,400*r);
 const photo=this.photos[who];if(weight<.002||!photo?.complete||!photo.naturalWidth)return;cx/=weight;cy/=weight;fw/=weight;fh/=weight;ctx.save();ctx.globalAlpha*=Math.min(1,weight);ctx.drawImage(photo,cx-fw*.80,cy-fh*.77,fw*1.33,fh*1.38);ctx.restore();
 }
};


