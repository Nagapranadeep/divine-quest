'use strict';

// Entries describe the gaps, optional ledges, and patrol posts for each chapter.
// Coordinates are world positions. Required elevated stops get their own approach.
const LevelRoute = {
  plans: [
    {gaps:[[840,965],[1820,1920]], ledges:[[350,438,190],[850,461,90],[2330,451,170]], patrol:[1260,1980], stops:[485,1525,2450]}, // market
    {gaps:[[710,835],[1720,1850],[2630,2755]], ledges:[[700,466,100],[1380,428,180],[2645,471,85]], patrol:[1020,2010,2840], stops:[510,1520,2480]}, // flood
    {gaps:[[820,965],[1730,1880],[2620,2780]], ledges:[[390,436,145],[1130,466,123],[2080,438,160]], patrol:[1270,2290]}, // rope bridge
    {gaps:[[865,1015],[1845,2010],[2705,2815]], ledges:[[940,463,145],[1700,452,170],[2690,459,130]], patrol:[1270,2310], stops:[770,1500,2500]}, // submerged terraces
    {gaps:[[920,1020],[1785,1935]], ledges:[[406,434,187],[650,355,180],[2230,438,180]], patrol:[]}, // campsite
    {gaps:[[730,840],[1935,2060],[2745,2845]], ledges:[[1070,456,135],[1735,429,155],[2620,437,125]], patrol:[1185,2110]}, // archive
    {gaps:[[930,1030],[1780,1910],[2650,2765]], ledges:[[550,442,160],[1750,464,112],[2535,428,170]], patrol:[1275,2165]}, // six seals
    {gaps:[[870,970],[1735,1900],[2670,2775]], ledges:[[640,439,145],[1750,458,112],[2610,456,112]], patrol:[1135,2135,3020]}, // outpost
    {gaps:[[725,850],[1530,1670],[2520,2665]], ledges:[[1010,441,200],[2190,424,200]], patrol:[]}, // guardian
    {gaps:[[875,990],[1700,1830],[2640,2775]], ledges:[[890,461,100],[1700,464,135],[2680,456,104]], patrol:[1090,2290,3010]}, // mountain gifts
    {gaps:[[840,985],[1970,2110],[2600,2740]], ledges:[[610,442,145],[1610,436,150],[2480,448,165]], patrol:[1150,2320]}, // Rishi's sanctum
    {gaps:[], ledges:[[770,442,165],[1840,454,130],[2780,445,145]], patrol:[], stops:[590,1580,2600]}, // home safe walk
    {gaps:[[845,980],[1705,1835],[2640,2750]], ledges:[[900,458,96],[1725,458,116],[2665,450,90]], patrol:[1090,2260]}, // Kailash
    {gaps:[[795,930],[1885,2000],[2660,2760]], ledges:[[875,461,112],[1340,432,155],[1950,450,110]], patrol:[1200,2155]}, // elements
    {gaps:[[830,950],[1740,1875],[2650,2770]], ledges:[[872,463,111],[1720,455,128],[2675,464,123]], patrol:[1170,2280]}, // envoys
    {gaps:[[740,875],[1810,1940],[2635,2760]], ledges:[[767,461,100],[1470,450,155],[2480,440,125]], patrol:[1005,2125]}, // wards
    {gaps:[[890,1005],[1795,1910],[2700,2780]], ledges:[[920,458,100],[1770,452,125],[2670,452,125]], patrol:[1255]}, // forge
    {gaps:[[655,760],[1470,1610],[2370,2495]], ledges:[[690,450,120],[1495,451,140],[2410,422,155]], patrol:[]}, // mirror approach
    {gaps:[], ledges:[[880,452,115],[1750,440,156],[2740,453,150]], patrol:[1100,2200], stops:[455,1525,2450]}, // rebuilding
    {gaps:[[800,950],[1680,1795],[2580,2715]], ledges:[[819,462,105],[1730,450,120],[2510,448,125]], patrol:[1235]}, // Andhaka
    {gaps:[[845,960],[1710,1835],[2665,2780]], ledges:[[856,453,130],[1740,451,115],[2700,452,130]], patrol:[1120,2110,2990]}, // prison
    {gaps:[[660,810],[1580,1705],[2430,2570]], ledges:[[672,451,150],[1600,459,115],[2460,452,120]], patrol:[1265]}, // Akshay
    {gaps:[[900,1015],[1810,1950],[2590,2750]], ledges:[[922,443,112],[1865,442,100],[2650,446,131]], patrol:[1235]}, // Indrajit
    {gaps:[[745,865],[1640,1780],[2490,2635]], ledges:[[756,450,139],[1640,457,125],[2565,453,128]], patrol:[1155,2255]}, // Ravana
    {gaps:[[815,950],[1760,1885],[2590,2750]], ledges:[[832,454,138],[1800,442,125],[2630,451,148]], patrol:[1090,2215]}, // final rift
    {gaps:[], ledges:[[355,445,185],[1695,445,135],[2615,435,160]], patrol:[]} // epilogue
  ],
  clueLandmarks:{
    0:'Market lamp',9:'Sage’s trail cairn',15:'Captive’s stone shelter',16:'Forge entrance'
  },
  checkpoint(chapter){
    const pads=platforms.filter(p=>p.y===GROUND&&p.w>=70);
    const nearest=pads.find(p=>p.x<=1960&&1960<p.x+p.w)||
      pads.reduce((best,p)=>Math.abs(p.x+p.w/2-1960)<Math.abs(best.x+best.w/2-1960)?p:best,pads[0]);
    return clamp(1960,nearest.x+35,nearest.x+nearest.w-35);
  },
  wood:[{x:500,y:520},{x:735,y:355}],
  platform(x,y,w,h=23){return{x,y,w,h}},
  build(chapter){
    const plan=this.plans[chapter],ground=[];
    let left=0;
    for(const [from,to] of plan.gaps){
      ground.push(this.platform(left,GROUND,from-left,130));
      left=to;
    }
    ground.push(this.platform(left,GROUND,WORLD-left,130));
    const ledges=plan.ledges.map(([x,y,w])=>this.platform(x,y,w));
    for(const [order,node] of MISSION_CONFIG[chapter].nodes.entries()){
      if(!node[1]||node[1]>=GROUND)continue;
      const x=plan.stops?.[order]??node[0];
      const step=this.platform(x-324,GROUND-83,190);
      const stop=this.platform(x-81,node[1],190);
      ledges.push(step,stop);
    }
    return [...ground,...ledges];
  },
  task(chapter,node,order){
    return{x:this.plans[chapter].stops?.[order]??node[0],y:node[1]||GROUND,label:node[2],who:node[3],order,done:false};
  },
  danger(chapter){
    const locations={1:[985,1990],6:[1565],7:[2275],13:[1190,2230],19:[2110],23:[2100]};
    return (locations[chapter]||[]).map(x=>({x,y:GROUND-13,r:19,base:x}));
  }
};
