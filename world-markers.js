'use strict';

function drawExitMarker(x,y,ready){
  if(x < -125 || x > W+125)return;
  const place=Locations.name();
  const rocky=['temple','sanctum','cave','abyss','ocean','mountain'].includes(place);
  const post=rocky?'#807969':place==='outpost'?'#5c777a':'#846548';
  const light=ready?'#8df7da':'#ad956d';
  g.save();
  g.translate(x,y);
  ellipse(0,-1,53,9,'#071b2299');
  glow(0,-57,78,ready?'#63d7cb70':'#d2b17a19');
  if(rocky){
    line([[-44,-5],[-39,-71],[-21,-104],[0,-115],[22,-103],[41,-71],[45,-5]],post,14);
    line([[-44,-5],[-39,-71],[-21,-104],[0,-115],[22,-103],[41,-71],[45,-5]],light+'88',2);
  }else{
    line([[-42,-2],[-39,-91],[39,-91],[42,-2]],post,9);
    line([[-53,-91],[53,-91]],post,7);
    for(const side of [-1,1])line([[side*40,-70],[side*20,-91]],post,5);
  }
  const pane=g.createRadialGradient(0,-54,4,0,-54,68);
  pane.addColorStop(0,light+(ready?'99':'29'));
  pane.addColorStop(1,light+'00');
  g.fillStyle=pane;
  g.beginPath();
  g.ellipse(0,-52,26,48,0,0,Math.PI*2);
  g.fill();
  g.strokeStyle=light;
  g.lineWidth=2;
  g.beginPath();g.ellipse(0,-52,19+Math.sin(time*2)*2,36,0,0,Math.PI*2);g.stroke();
  for(let i=0;i<5;i++){
    const a=time*.7+i*2.4;
    ellipse(Math.sin(a)*23,-25-(time*21+i*17)%66,1.8,1.8,light);
  }
  g.restore();
  if(Math.abs(player.x-3350)<150)label(x,y-137,ready?'E · CONTINUE THE STORY':'EXIT SEALED · FINISH THE OBJECTIVES');
}

function drawLedgeTrim(x,p,place){
  const wood=['city','jungle','camp','village','home'].includes(place);
  for(let offset=15;offset<p.w-12;offset+=27){
    const sx=x+offset;
    if(wood){
      line([[sx,p.y+1],[sx-3,p.y+20]],'#3e3429ab',1.5);
      ellipse(sx-9,p.y+9,1.6,1.6,'#d4b88f');
    }else{
      line([[sx,p.y+7],[sx+6,p.y+13],[sx+2,p.y+20]],'#172b33aa',1);
      line([[sx-11,p.y+8],[sx-5,p.y+8]],'#c2ccb24d',1);
    }
  }
  if(wood){
    line([[x+6,p.y+22],[x+p.w-6,p.y+22]],'#5f4b36',3);
  }
}
