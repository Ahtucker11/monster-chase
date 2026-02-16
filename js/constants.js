export const W = 800;
export const H = 450;
export const GROUND = 365;
export const GRAVITY = 0.5;
export const JUMP_VEL = -12;
export const DBL_JUMP_VEL = -10;
export const MON_W = 55;
export const MON_H = 65;
export const DUCK_H = 35;
export const MON_X = 130;
export const HBOX = 0.18;

export const LEVELS = [
  {name:'Enchanted Forest',theme:'forest',length:3800,speed:3,laserSpd:0.035,gap:380},
  {name:'Candy Land',theme:'candy',length:5200,speed:3.5,laserSpd:0.045,gap:340},
  {name:'Monster City',theme:'city',length:7000,speed:4,laserSpd:0.055,gap:310},
];

export const CUST = {
  body:[
    {id:'purple',color:'#8B5CF6',light:'#C4B5FD',dark:'#7C3AED',cost:0},
    {id:'blue',color:'#3B82F6',light:'#93C5FD',dark:'#2563EB',cost:5},
    {id:'green',color:'#22C55E',light:'#86EFAC',dark:'#16A34A',cost:5},
    {id:'pink',color:'#EC4899',light:'#F9A8D4',dark:'#DB2777',cost:5},
    {id:'orange',color:'#F97316',light:'#FDBA74',dark:'#EA580C',cost:8},
    {id:'red',color:'#EF4444',light:'#FCA5A5',dark:'#DC2626',cost:8},
    {id:'gold',color:'#EAB308',light:'#FDE68A',dark:'#CA8A04',cost:12},
    {id:'rainbow',color:'rainbow',light:'rainbow',dark:'rainbow',cost:15},
  ],
  eyes:[
    {id:'normal',name:'Normal',cost:0},
    {id:'big',name:'Big & Cute',cost:5},
    {id:'angry',name:'Silly Angry',cost:8},
    {id:'cyclops',name:'Cyclops',cost:10},
  ],
  mouth:[
    {id:'smile',name:'Goofy Smile',cost:0},
    {id:'tongue',name:'Tongue Out',cost:5},
    {id:'ooh',name:'Big O',cost:8},
    {id:'fangs',name:'Fangs',cost:10},
  ],
  hat:[
    {id:'horns',name:'Horns',cost:0},
    {id:'party',name:'Party Hat',cost:5},
    {id:'crown',name:'Crown',cost:8},
    {id:'cowboy',name:'Cowboy',cost:10},
    {id:'propeller',name:'Propeller',cost:12},
  ],
  shoes:[
    {id:'red',color:'#EF4444',cost:0},
    {id:'blue',color:'#3B82F6',cost:5},
    {id:'green2',color:'#22C55E',cost:5},
    {id:'gold',color:'#EAB308',cost:8},
    {id:'rainbow',color:'rainbow',cost:12},
  ],
};

export const TABS = ['body','eyes','mouth','hat','shoes'];
export const TAB_ICONS = ['Body','Eyes','Mouth','Hat','Shoes'];
