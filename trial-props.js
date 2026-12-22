'use strict';

const TrialProps = {
  draw(task, x, type) {
    const icons = {
      Courage:'flame', Wisdom:'scroll', Compassion:'lotus',
      Fire:'flame', Water:type==='runes'?'water-rune':'basin', Earth:'earth',
      Air:'wind', Sky:'star', Bull:'bull', Balance:'balance',
      Moon:'moon', Serpent:'serpent', Patience:'lotus', Humility:'lamp',
      Preservation:'lotus', Creation:'star', Craft:'hammer',
      'Trishul sanctuary':'trident', 'Parshu sanctuary':'axe', 'Chakra sanctuary':'sun'
    };
    const kind = icons[task.label] || (type==='runes'||type==='seals'?'star':null);
    if (!kind) return false;
    g.save();
    g.translate(x,task.y);
    const metal=task.done?'#b0d7b0':'#dfb46e';
    ellipse(0,-2,24,5,'#071c1dcc');
    if (type==='runes') {
      g.fillStyle='#465653';
      g.beginPath();
      g.moveTo(-19,0);g.lineTo(-16,-42);g.quadraticCurveTo(0,-67,16,-42);
      g.lineTo(19,0);g.closePath();g.fill();
      g.strokeStyle=metal;g.lineWidth=2;g.stroke();
    } else {
      ellipse(0,-5,18,4,'#604d3d');
      line([[0,-6],[0,-22]],'#604d3d',8);
      ellipse(0,-24,17,5,metal);
    }
    g.translate(0,-40);
    const glyphs={scroll:'▤',lotus:'❀',earth:'◆',wind:'≋',star:'✦',bull:'♉',balance:'⚖',moon:'☾',serpent:'∿','water-rune':'≋',lamp:'✦',hammer:'⚒',trident:'♆',axe:'⚒',sun:'☀'};
    if (kind==='flame') {
      Elements.fire(0,17,time,task.done?.67:.55);
    } else if (kind==='basin') {
      ellipse(0,8,16,5,'#68d5e3');
      for(let i=0;i<3;i++){
        const lift=(time*21+i*8)%26;
        ellipse((i-1)*5,8-lift,2,3,'#b6eff2');
      }
      line([[-16,10],[-10,15],[10,15],[16,10]],metal,2);
     } else if (kind==='lotus') {
      ellipse(0,14,15,4,'#587e63');
      for (const angle of [-.95,-.46,0,.46,.95]) {
        g.save();g.translate(0,11);g.rotate(angle);
        ellipse(0,-8,4.5,10,task.done?'#c7e3ba':'#e9a5b2');
        g.restore();
      }
      ellipse(0,9,4,3,'#eec273');
    } else if (kind==='earth') {
      g.fillStyle=task.done?'#afd5a7':'#91a87c';
      g.beginPath();g.moveTo(-15,14);g.lineTo(-11,-3);g.lineTo(0,-14);
      g.lineTo(14,1);g.lineTo(15,14);g.closePath();g.fill();
      line([[0,-14],[2,6],[15,14]],'#d5deaa',1.5);
    } else if(kind==='scroll'){
      line([[-14,7],[-14,-11],[13,-11],[13,7]],'#d8c08a',4);
      rect(-12,-11,24,20,'#cbb47d');
      for(let y=-6;y<7;y+=5)line([[-8,y],[8,y]],'#775b46',1.5);
    } else {
      g.fillStyle=metal;g.font='bold 27px Georgia';g.textAlign='center';
      g.shadowColor=metal;g.shadowBlur=task.done?10:2;
      g.fillText(glyphs[kind],0,7);
    }
    g.restore();
    return true;
  }
};
