'use strict';
const Army={image:(()=>{const im=new Image();im.src='assets/army.webp';return im})(),
 role(e){return e.type==='shark'?2:['sentinel','demon'].includes(e.type)?1:['wolf','spider','illusion'].includes(e.type)?3:0},
 draw(e){const im=this.image;if(!im.complete||!im.naturalWidth||e.boss)return false;const x=e.x-cam;if(x< -170||x>W+170)return true;const row=this.role(e),moving=Math.abs(e.vx||0)>20&&e.phase==='patrol',frame=e.phase==='attack'?3:moving?[0,1,0,2][Math.floor(e.walk)%4]:0,size=row===1?187:180;g.save();g.translate(x,e.y);ellipse(0,2,25,5,'#00151c66');g.scale(-e.dir,1);if(e.defeat)DefeatMotion.pose(e);else HitResponse.pose(e);g.translate(0,moving?Math.sin(e.walk*Math.PI)*1.2:Math.sin(time*1.7)*.35);g.rotate(e.phase==='attack'?-.025:e.phase==='windup'?.025:0);g.drawImage(im,frame*256,row*256,256,256,-size/2,-size*248/256,size,size);if(e.phase==='windup'){glow(-22,-103,48,'#e7b86b22');line([[-32,-102],[-75,-102]],'#efd3a477',1.5);g.font='bold 16px sans-serif';g.fillStyle='#f6c98b';g.fillText('!',-5,-172)}g.restore();if(!e.pacified){rect(x-20,e.y-169,40,3,'#17242bcc');rect(x-20,e.y-169,40*e.hp/e.max,3,'#cfb47f')}return true}
};
const originalEnemyDraw=Mission.drawEnemy.bind(Mission);
Mission.drawEnemy=function(e){if(!e.boss&&Army.draw(e))return;originalEnemyDraw(e)};
