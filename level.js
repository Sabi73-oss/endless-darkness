'use strict';
/* ---------- Spielstand ---------- */
const SAVE0={cp:-1,hpMax:5,skill:false,heart:false,rune:false,gate:false,broken:[],met:0,time:0,deaths:0,boss:false,done:false,lflame:false,chap:1,cp2:-1,boss2:false,flame2:false,kette:false,cur:'sichel',heart2:false,rune2:false,done2:false,up1:'',up2:'',pro:0,pcp:-1,cp3:-1,done3:false,gleit:0,heart3:false,rune3:false,ar:[],turm:0,cp4:-1,done4:false,boss4:false,flame4:false,heart4:false,rune4:false,up4:'',hammer:false,cp5:-1,done5:false,mtor:0,heart5:false,rune5:false};
let SAVE={...SAVE0,...load('glutschal-save',{})};if(!Array.isArray(SAVE.broken))SAVE.broken=[];if(!Array.isArray(SAVE.ar))SAVE.ar=[];if(SAVE.bv!==2){SAVE.bv=2;SAVE.boss=false;SAVE.done=false}if(SAVE.boss&&!SAVE.lflame)SAVE.after=0;const saveNow=()=>{if(!SIM&&(STORY()||ROOM==='prolog'&&!PRAC))store('glutschal-save',{...SAVE,time:SAVE.time+time})};
/* ---------- Bau-Helfer ----------
 Der Zeiger X,Y wandert nach rechts. E = fester Boden, pier/branch = Plattform von unten durchspringbar */
let X=0,Y=400,LV=null;const BOT=1500;
const blank=()=>({backs:[],solids:[],ows:[],spikes:[],waters:[],wisps:[],foes:[],decor:[],ents:[],areas:[],hints:[],tufts:[],x0:0,x1:1000,fall:900,start:[80,360]});
const sol=(x,y,w,h,k='e',o={})=>{const s={x,y,w,h,k,...o};LV.solids.push(s);return s};
function E(w,k='e'){const l=LV.solids[LV.solids.length-1];if(l&&l.run&&l.x+l.w===X&&l.y===Y&&l.k===k)l.w+=w;else sol(X,Y,w,BOT-Y,k,{run:true});X+=w}
const plat=(x,y,w,k='plank',o={})=>{const s={x,y,w,h:18,k,rope:/plank|roof|ledge/.test(k),...o};LV.ows.push(s);return s};
function pier(w,k='plank'){plat(X,Y,w,k,{rope:false});if(k==='plank')for(let x=X+26;x<X+w-20;x+=150)LV.decor.push(['post',x,Y+142,150,0,'b']);X+=w}
const skip=w=>{X+=w},up=d=>{Y-=d},down=d=>{Y+=d};
function crumble(w,k='cplank'){plat(X,Y,w,k,{t:0,sh:0});X+=w}
function thornPit(w,d=98,k='e'){LV.backs.push({x:X-1,y:Y+(k==='s'?12:24),w:w+2,h:d,e:k!=='s'});sol(X,Y+d,w,BOT-Y-d,k);LV.spikes.push(R(X+4,Y+d-16,w-8,16));X+=w}
const foe=(k,x,y,o={})=>LV.foes.push({k,x,y,...o}),dec=(n,x,y,h,f=0,z='b')=>LV.decor.push([n,x,y,h,f,z]),ent=(t,x,y,o={})=>{const e={t,x,y,...o};LV.ents.push(e);return e};
const shrine=(x,y)=>ent('shrine',x,y,{i:LV.ents.filter(e=>e.t==='shrine').length});
/* ---------- Level 1: Das Moor ---------- */
function buildLevel(){LV=blank();X=0;Y=400;sol(-600,-900,600,2400);
 /* --- Moorrand --- */
 LV.areas.push({x:-600,n:'Moorrand',amb:[176,160,184],bg:0});
 dec('birch',60,400,330);dec('hut',330,400,215,0,'h');dec('lantern',560,400,120);dec('reeds',700,400,80,0,'f');
 
 E(420);up(48);E(150);down(48);E(190);thornPit(120);
 dec('graves',X+120,Y,64);dec('birch',X+330,Y,290,1);E(400);foe('crawler',X-180,Y);
 up(80);E(260);dec('lantern',X-60,Y,116,1);up(80);E(240);foe('crawler',X-80,Y,{zl:50});dec('face',X-190,Y,300);
 {const wx=X;skip(170);LV.waters.push(R(wx,Y+110,170,900));sol(wx,Y+240,170,BOT-Y-240)}
 
 dec('hut',X+300,Y,220,1,'h');dec('reeds',X+130,Y,76,0,'f');foe('drowned',X+470,Y,{sleep:1,f:-1});E(560);
 /* Geheimnis 1: Hoehle in der Grubenwand */
 LV.backs.push({x:X,y:Y+100,w:340,h:150,e:1});
 {const slab=340;dec('lantern',X+60,Y,118);shrine(X+190,Y);sol(X,Y,slab,120);sol(X,Y+240,slab+140,BOT-Y-240);const px=X+slab;ent('boards',px-24,Y+120,{w:24,h:120,id:'b1'});ent('heart',px-230,Y+240);LV.decor.push(['graves',px-120,Y+240,56,0,'b']);sol(X-60,Y+119,60,122,'e',{nt:1});X=px+140}
 E(320);dec('birch',X-130,Y,300);down(90);E(560);foe('drowned',X-330,Y);foe('crawler',X-120,Y);dec('graves',X-430,Y,66,1);dec('reeds',X-90,Y,84,0,'f');
 up(95);E(150);up(95);E(230);dec('lantern',X-50,Y,116,1);thornPit(200);
 E(300);foe('crawler',X-130,Y);dec('birch',X-190,Y,320,1);thornPit(150);up(70);E(170);skip(0);thornPit(190);sol(X-126,Y-40,60,138);down(70);E(520);foe('drowned',X-240,Y);dec('hut',X-330,Y,215,0,'h');dec('reeds',X-90,Y,82,0,'f');
 {const wx=X;skip(90);plat(X,Y-30,110,'plank');skip(200);plat(X,Y-70,110,'plank');skip(200);LV.waters.push(R(wx,Y+100,X-wx,900));sol(wx,Y+230,X-wx,BOT-Y-230)}
 foe('drowned',X+250,Y);foe('drowned',X+560,Y,{sleep:1,f:-1});dec('face',X+420,Y,310,1);dec('fence',X+120,Y,110);dec('reeds',X+640,Y,84,0,'f');E(720);
 /* --- Versunkenes Dorf --- */
 LV.areas.push({x:X-40,n:'Versunkenes Dorf',amb:[158,158,184],bg:0});
 E(340);ent('npc',X-120,Y,{id:0,f:0});dec('lantern',X-250,Y,118);dec('boat',X+120,Y+128,78);
 const w0=X;dec('house',X+700,Y,150,0,'h');dec('house',X+1500,Y,170,1,'h');dec('house',X+2500,Y,150,0,'h');dec('house',X+3300,Y,165,1,'h');pier(360);dec('house',X-6,Y+112,190);skip(120);pier(230);foe('crawler',X-70,Y,{zl:55});skip(130);crumble(92);skip(62);crumble(92);skip(76);
 dec('house',X+105,Y+96,200,1);up(66);pier(210,'roof');down(66);skip(96);pier(480);foe('witch',X-150,Y);dec('lantern',X-440,Y,110);dec('house',X+20,Y+118,180);skip(116);
 /* Insel mit Feuerschale und verschlossenem Tor */
 const ix0=X;E(600);LV.waters.push(R(w0,Y+96,ix0-w0,900));foe('drowned',X-430,Y,{zr:70});shrine(X-190,Y);dec('hut',X-440,Y,205,0,'h');dec('lantern',X-250,Y,116,1);
 ent('gate',X-63,Y-146,{w:92,h:146,id:'gate'});sol(X-63,Y-222,92,76,'pal',{slick:1});sol(X-109,Y-326,138,106,'pal',{slick:1});
 plat(X-430,Y-112,130,'plank');plat(X-250,Y-218,130,'plank');plat(X-120,Y-330,154,'roof');
 {const u=X,yu=Y-330;plat(u+110,yu+10,90,'cplank',{t:0,sh:0});plat(u+270,yu-20,90,'cplank',{t:0,sh:0});plat(u+440,yu,230,'roof');foe('crawler',u+570,yu);plat(u+760,yu+80,120,'plank');foe('witch',u+640,yu-20);dec('house',u+300,Y+112,190);dec('house',u+560,Y+104,230,1)}
 const ix1=X;pier(1010);foe('drowned',ix1+330,Y);foe('drowned',ix1+660,Y);ent('lever',X-70,Y,{id:'gate'});dec('lantern',X-210,Y,112);skip(140);pier(260);foe('crawler',X-80,Y,{zl:70});
 /* die Faehre treibt von allein */
 plat(X+34,Y+79,150,'boat',{mv:{a:X+34,b:X+606,w:.56}});dec('house',X+330,Y+168,190,1);dec('post',X+190,Y+170,130);dec('post',X+520,Y+176,120);dec('reeds',X+440,Y+118,70);skip(790);pier(340);foe('drowned',X-150,Y);dec('house',X-250,Y+116,190);dec('lantern',X-310,Y,112);skip(120);crumble(92);skip(80);
 LV.waters.push(R(ix1,Y+96,X-ix1,900));
 /* --- Alte Birken --- */
 LV.areas.push({x:X-20,n:'Alte Birken',amb:[182,166,182],bg:0});
 dec('birch',X+90,Y,340);dec('face',X+390,Y,330);dec('birch',X+640,Y,350,1);dec('reeds',X+30,Y,84,0,'f');
 E(440);foe('drowned',X-170,Y);const gx=X;E(700);dec('birch',gx+130,Y,360,1);dec('birch',gx+430,Y,400);foe('crawler',gx+300,Y);
 
 plat(gx+180,Y-118,150,'branch');plat(gx+375,Y-228,150,'branch');plat(gx+588,Y-330,112,'branch');sol(gx+520,Y-650,44,250,'trunk');
 /* Geheimnis 2: der Glutwirbel, ueber zwei Irrlichter nach links */
 LV.wisps.push([gx+404,Y-740],[gx+206,Y-815]);plat(gx-70,Y-806,190,'branch');ent('skill',gx+10,Y-806);dec('lantern',gx+90,Y-806,96,1);
 up(560);E(560);shrine(X-330,Y);dec('birch',X-460,Y,320);dec('lantern',X-250,Y,116);dec('face',X-90,Y,330,1);
 const c0=X,yP=Y;skip(300);pier(230,'branch');foe('crawler',X-70,Y,{zl:60});skip(130);crumble(96,'cbranch');skip(84);crumble(96,'cbranch');skip(96);pier(260,'branch');foe('witch',X-110,Y);
 LV.wisps.push([X+150,Y-100],[X+330,Y-120],[X+505,Y-95]);skip(640);LV.waters.push(R(c0,Y+330,X-c0,900));
 for(let i=0;i<7;i++)dec(i%2?'birch':'face',c0+160+i*260,Y+360,560+i%3*40,i%2,'m');
 E(380);dec('birch',X-120,Y,310);dec('graves',X-250,Y,70);
 /* --- Friedhof --- */
 LV.areas.push({x:X-10,n:'Vergessener Friedhof',amb:[166,154,178],bg:1});
 down(110);E(250,'s');dec('fence',X-110,Y,112);down(110);E(300,'s');foe('drowned',X-120,Y);dec('graves',X-220,Y,72);down(110);
 dec('angel',X+190,Y,180);dec('crypt',X+400,Y,190);dec('angel',X+800,Y,180,1);dec('lantern',X+60,Y,118);foe('guard',X+640,Y,{sleep:1,f:-1});E(960,'s');
 {const px=X;thornPit(480,100,'s');sol(px+128,Y,64,100,'s');sol(px+290,Y-62,64,162,'s')}
 foe('witch',X+330,Y);foe('crawler',X+230,Y,{zl:60});dec('fence',X+130,Y,116);dec('graves',X+340,Y,74,1);E(470,'s');up(92);E(240,'s');dec('angel',X-90,Y,165);up(92);E(330,'s');foe('drowned',X-150,Y);dec('lantern',X-40,Y,116,1);
 E(120,'s');{const h=X,D=350,L=2050;sol(h+130,Y-560,240,560+130,'s',{slick:1});sol(h+370,Y,L-370,130,'s');sol(h,Y+D,L+150,BOT-Y-D,'s',{run:false});LV.backs.push({x:h,y:Y+2,w:L+150,h:D});dec('lantern',h-46,Y,112);
  LV.areas.push({x:h-6,x1:h+L+150,y:Y+60,n:'Die Gruft',amb:[126,112,144],bg:1});const F=Y+D;dec('lantern',h+75,F,104);foe('drowned',h+470,F,{sleep:1,f:-1});dec('graves',h+330,F,60);dec('graves',h+560,F,64,1);
  LV.spikes.push(R(h+690,F-16,120,16));dec('angel',h+930,F,165);foe('crawler',h+1010,F);foe('drowned',h+1130,F);sol(h+1240,F-74,90,74,'s');LV.spikes.push(R(h+1334,F-16,150,16));sol(h+1484,F-74,90,74,'s');LV.spikes.push(Object.assign(R(h+1330,Y+130,160,14),{down:1}));
  foe('guard',h+1800,F,{sleep:1,f:-1});dec('crypt',h+1690,F,175);dec('skulls',h+1890,F,48);dec('lantern',h+1590,F,100);dec('lantern',h+L+20,F,104,1);X=h+L+150}
 E(330,'s');shrine(X-170,Y);dec('crypt',X-260,Y,180);
 /* der Hof: die schwere Stelle */
 down(70);const hof=X;E(1000,'s');foe('drowned',hof+300,Y);foe('guard',hof+590,Y);foe('drowned',hof+820,Y,{sleep:1,f:-1});dec('fence',hof+170,Y,120);dec('fence',hof+390,Y,120,1);dec('angel',hof+560,Y,185);dec('graves',hof+720,Y,74);dec('lantern',hof+860,Y,118,1);
 plat(X-190,Y-112,110,'ledge');plat(X-330,Y-216,110,'ledge');
 /* Geheimnis 3: Kammer in der Kapellenwand */
 LV.backs.push({x:X+10,y:Y-112,w:250,h:112});sol(X,Y-330,270,220,'s');ent('boards',X,Y-110,{w:24,h:110,id:'b3'});ent('rune',X+150,Y);sol(X+194,Y-110,76,110,'s',{nt:1});sol(X,Y,270,BOT-Y,'s');X+=270;
 E(480,'s');foe('witch',X-330,Y);foe('drowned',X-230,Y);dec('crypt',X-280,Y,185,1);dec('graves',X-80,Y,70);
 {const px=X;thornPit(270,100,'s');sol(px+30,Y-330,210,170,'s');LV.spikes.push(Object.assign(R(px+36,Y-160,198,14),{down:1}))}
 E(260,'s');dec('fence',X-120,Y,115,1);
 /* --- Lichtung --- */
 LV.areas.push({x:X-20,n:'Stille Lichtung',amb:[186,172,186],bg:0});
 dec('lantern',X+80,Y,118);dec('birch',X+420,Y,330);dec('reeds',X+560,Y,80,0,'f');E(760);ent('npc',X-470,Y,{id:1,f:1});shrine(X-210,Y);
 const bx=X;E(1240);LV.boss={x0:bx+60,x1:bx+1200,y:Y,at:bx+770,trig:bx+330};
 dec('birch',bx+120,Y,360,0,'m');dec('face',bx+620,Y,390,1,'m');dec('birch',bx+1130,Y,370,1,'m');
 E(620);dec('lantern',X-520,Y,118);ent('door',X-240,Y);dec('birch',X-90,Y,320);sol(X,Y-900,500,2400);
 scatter();LV.x0=0;LV.x1=X;LV.fall=1100;return LV}
/* Luecken in der Landschaft fuellen: feste Verteilung, passend zum Gebiet */
const SCAT={Moorrand:['shrooms','log','graves','birch','shrooms','log'],'Versunkenes Dorf':['rack','shrooms','well'],'Alte Birken':['log','shrooms','birch','shrooms'],'Vergessener Friedhof':['skulls','coffin','column','graves','fence'],'Die Gruft':['skulls','column','coffin','skulls'],'Stille Lichtung':['shrooms','log','shrooms']},SH={shrooms:62,log:60,rack:104,well:138,skulls:46,coffin:68,column:190,graves:68,birch:300,fence:112};
function scatter(){const wide={birch:150,fence:130,coffin:100,log:100,column:60,well:80,rack:90,skulls:80,shrooms:80,graves:80};let n=0;for(const s of LV.solids){if(!['e','s'].includes(s.k)||s.w<150||s.slick||s.y<-880||s.x<0||s.k==='s'&&s.w<240||LV.waters.some(w=>s.x+s.w/2>w.x&&s.x+s.w/2<w.x+w.w&&s.y>w.y))continue;const crypt=s.y>0&&LV.areas.some(a=>a.x1&&s.x>=a.x-20&&s.x<a.x1);if(LV.solids.some(o=>o!==s&&o.y+o.h===s.y))continue;
  const ar=crypt?'Die Gruft':[...LV.areas].filter(a=>!a.x1&&a.x<=s.x+30).pop().n,L=SCAT[ar];for(let x=s.x+60;x<s.x+s.w-60;x+=70){const k=L[n%L.length],r=wide[k]/2+60;if(x-wide[k]/2<s.x+12||x+wide[k]/2>s.x+s.w-12)continue;if(LV.decor.some(d=>Math.abs(d[1]-x)<r+30&&Math.abs(d[2]-s.y)<40)||LV.ents.some(e=>Math.abs(e.x-x)<r+20&&Math.abs(e.y-s.y)<40)||LV.spikes.some(q=>q.x<x+r&&q.x+q.w>x-r&&Math.abs(q.y+16-s.y)<20))continue;if(LV.solids.some(o=>o!==s&&o.x<x+50&&o.x+o.w>x-50&&o.y<s.y-4&&o.y+o.h>s.y-60))continue;if(LV.foes.some(f=>Math.abs(f.x-x)<120&&Math.abs(f.y-s.y)<30))continue;dec(k,x,s.y,SH[k]*(.9+((n*37)%5)*.05),n%3===0);n++}}}
/* ---------- Uebungsraeume ---------- */
/* ---------- Raum betreten ---------- */
let cpNow=-1,area=null,areaT=0,amb=[246,248,244],arenaWave=0,arenaPause=0,ended=0,embers=0;
const shrines=()=>LV.ents.filter(e=>e.t==='shrine');
/* Gemaltes Level: Zeichenhilfen, die das Bild schon enthaelt, weglassen und Kanten ans Bild anpassen */
function wcPrep(){if(LV.x0<1){LV.solids[0].k='hedge';LV.solids[0].x=-34;LV.solids[0].y=-220;LV.solids[0].w=34;LV.solids[0].h=620;LV.solids[0].slick=1;LV.solids.push({x:-634,y:-900,w:600,h:2400,k:'e'})}
 LV.decor=[];LV.backs=[];LV.lamps=FR.lamps;LV.pools=[[134,326,466],[1036,1186,466],[1786,1944,352],[2104,2316,320],[3446,3686,403],[5404,5586,208],[5790,6260,242],[6476,6646,216],[6836,6986,208],[7340,9386,238],[10000,12816,238],[13086,13246,216],[13566,13726,216],[14550,16440,-88],[24906,25036,-130],[26896,27026,-130]];
 for(const h of LV.hints)if(h[0]<3600)h[1]+=34;for(const a of LV.areas)a.amb=a.n==='Die Gruft'?[214,222,210]:[246,248,244];
 for(const s of LV.solids)if(s.y<-1000&&s.x>27000){s.x+=30;s.w-=30}const e=LV.solids.find(s=>s.x<26000&&s.x+s.w>27400&&s.k==='e');if(e)e.w+=30;for(const o of LV.ows)if(Math.abs(o.x-14826)<2){o.x-=34;o.w+=34}}
/* Uebungsraeume sind Ausschnitte des gemalten Levels */
function wcRoom(x0,x1,y0,y1,n){buildLevel();const H_=(x,y)=>sol(x,y-620,34,620,'hedge',{slick:1});LV.foes=[];LV.hints=[];LV.areas=[{x:-999,n,amb:[246,248,244],bg:0}];LV.boss=null;LV.x0=x0;LV.x1=x1;H_(x0-34,y0);H_(x1,y1);LV.start=[x0+100,y0-40]}
function buildArena(){wcRoom(6290,7250,140,140,'Kampfplatz');LV.ents=[];LV.gy=140}
function buildBossRoom(){wcRoom(25478,26860,-204,-204,'Laternenmann');LV.ents=[];const bx=25558;LV.boss={x0:bx+60,x1:bx+1200,y:-204,at:bx+770,trig:bx+330}}
function buildParcours(){wcRoom(12834,16830,140,-420,'Parcours');const y=-420;LV.ents=LV.ents.filter(e=>e.t==='shrine'&&e.x>12834&&e.x<16830);LV.ents.unshift({t:'shrine',x:13010,y:140});LV.ents.push({t:'shrine',x:15760,y});LV.ents.forEach((e,i)=>e.i=i);ent('door',16700,y)}
function enter(room,fresh){ROOM=room;({level:buildLevel,arena:buildArena,parcours:buildParcours,boss:buildBossRoom,prolog:buildProlog,wald:buildWald,boss2:buildBoss2,glocken:buildGlocken,berg:buildBerg,boss4:buildBoss4,kloster:buildKloster})[room]();BARE=room==='prolog';const wd=room==='wald'||room==='boss2';if(!BARE&&!wd&&!LV.k)wcPrep();const alt_=ART.tl;ART.tl=BARE?ART.tp:wd?ART.tv:LV.k?ART['t'+LV.k]||[]:ART.tw;if(alt_!==ART.tl&&g.isGL){g.flush();for(const k of alt_)if(k.i){const z=g.texs.get(k.i);if(z){g.gl.deleteTexture(z.t);g.texs.delete(k.i)}k.i=null;k.s=0;k.dec=0}g.cur=null}wellen=[];ART.by=undefined;
 for(const s of LV.solids){s.nl=LV.solids.some(o=>o!==s&&o.x+o.w>=s.x-1&&o.x<s.x&&Math.abs(o.y-s.y)<3);s.nr=LV.solids.some(o=>o!==s&&o.x<=s.x+s.w+1&&o.x+o.w>s.x+s.w&&Math.abs(o.y-s.y)<3)}
 {const big=o=>!['gate','boards','hedge','pal','trunk'].includes(o.k),cut=(a,b,L)=>{let r=[[a,b]];for(const[c,d]of L)r=r.flatMap(([p,q])=>d<=p||c>=q?[[p,q]]:[[p,c],[d,q]].filter(z=>z[1]-z[0]>3));return r};
  for(const s of LV.solids){const O=LV.solids.filter(o=>o!==s&&big(o));s.in=big(s)&&O.some(o=>o.k===s.k&&o.x<=s.x&&o.x+o.w>=s.x+s.w&&o.y<=s.y&&o.y+o.h>=s.y+s.h);const y=[s.y,s.y+s.h],S=(x)=>cut(...y,O.filter(o=>o.x<x&&o.x+o.w>x).map(o=>[o.y,o.y+o.h]));const hi=x=>O.some(o=>o.x<x&&o.x+o.w>x&&o.y<s.y-20&&o.y+o.h>s.y+60);s.dL=hi(s.x-2);s.dR=hi(s.x+s.w+2);s.eL=S(s.x-2);s.eR=S(s.x+s.w+2);s.eB=cut(s.x,s.x+s.w,O.filter(o=>o.y<=s.y+s.h+2&&o.y+o.h>s.y+s.h+2).map(o=>[o.x,o.x+o.w]))}}
 for(const s of LV.solids)s.wet=LV.waters.some(w=>s.x+s.w/2>w.x&&s.x+s.w/2<w.x+w.w&&s.y>w.y);
 ART.forget();if(g.isGL)for(const n in IMG)g.tex(IMG[n]);
 solids=LV.solids;ows=LV.ows;spikes=LV.spikes;waters=LV.waters;FALL=LV.fall;dummies=LV.wisps.map(([x,y])=>({x,y,r:17,dead:0})).concat((LV.haken||[]).map(([x,y])=>({x,y,r:14,dead:0,hook:1})));flecken=[];parts=[];ghosts=[];cuts=[];floaters=[];boss=null;ended=0;area=null;areaT=0;talk.on=false;frozen=false;
 for(const e of LV.ents){if(e.t==='ranke')e.s=sol(e.x,e.y,e.w,e.h,'ranke',{door:1,slick:1,nt:1});if(e.t==='waffe'&&SAVE.kette&&room==='wald')e.gone=1;if(e.t==='heart2'&&SAVE.heart2||e.t==='heart3'&&SAVE.heart3||e.t==='heart4'&&SAVE.heart4||e.t==='webstuhl'&&SAVE.gleit)e.gone=1;if(e.t==='gate'||e.t==='boards'){e.s=sol(e.x,e.y,e.w,e.h,e.t,{door:1,slick:e.t==='gate'?1:0});e.hp=1;if(room==='level'&&(e.t==='gate'?SAVE.gate:SAVE.broken.includes(e.id))){e.s.off=true;e.gone=1}}if(room==='level'&&((e.t==='heart'&&SAVE.heart)||(e.t==='skill'&&SAVE.skill)))e.gone=1;if(e.t==='lever'&&SAVE.gate)e.on=1}
 spukInit();gloom=0;cpNow=room==='level'&&!fresh?Math.min(SAVE.cp,shrines().length-1):CPK[room]&&!fresh?Math.min(SAVE[CPK[room]]??-1,shrines().length-1):BARE&&!fresh&&!PRAC?Math.min(SAVE.pcp??-1,shrines().length-1):-1;P.face=1;const c=shrines()[cpNow];for(const s of shrines())if(s.i<=cpNow)s.lit=1;const[x,y]=c?[c.x+34,c.y-P.h]:LV.start;const hier=!fresh&&SAVE.pos?.r===room&&!imBecken(SAVE.pos.x,SAVE.pos.y+40)?SAVE.pos:null,place_=hier||{x,y};SAVE.pos=undefined;place(place_.x,place_.y);P.sit=c&&!hier?1.1:0;reset();schonT=c||hier?1.7:0;cam.x=P.x+60;cam.y=camY=P.y-20;look=60;if(room==='level'&&SAVE.boss||room==='wald'&&SAVE.boss2||room==='berg'&&SAVE.boss4)LV.bossGone=1;if(room==='berg'&&SAVE.boss4&&!SAVE.hammer)ent('hammer',15090,-2400);if(room==='wald'){for(const e of LV.ents)if((cpNow>=0||hier)&&e.x<place_.x-60){if(e.t==='ranke'){e.gone=1;e.burn=9;e.s.off=true}if(e.t==='baum'){e.burn=9;e.a=1.571;e.liegt=1;stamm(e)}if(e.t==='meiler'){e.lit=1;e.t0=9}}}if(room==='boss2'){SAVE.kette||(P.leih=1)}}
/* Gegner neu aufstellen, Leben voll */
function reset(){P.atemW=0;if(ROOM==='prolog'&&BARE)for(const e of LV.ents)if(e.t==='altar')e.gone=0;arenaReset();klosterReset();LV.falle4=0;if(LV.meer){for(const b of LV.becken)beckenZurueck(b.x0+9);turmReset()}for(const a of LV.areas)if(a.n!=='Die Gruft'&&!a.fix)a.amb=[246,248,244];P.hp=P.max=STORY()?SAVE.hpMax:ROOM==='boss2'?6:5;flecken=[];if(LV.schilde)LV.schilde=[];P.inv=.6;embers=0;shots=[];waves=[];foes=[];boss=null;fires=[];nameT=0;bflame=null;if(ROOM==='level'&&SAVE.boss&&!SAVE.lflame)flameAt(26250,-262);if(ROOM==='wald'&&SAVE.boss2&&!SAVE.flame2)flameAt(21220,-262);if(ROOM==='berg'&&SAVE.boss4&&!SAVE.flame4)flameAt(14860,-2512);for(const f of LV.foes)spawnFoe(f);for(const o of ows)if(o.k[0]==='c'){o.t=0;o.off=false;o.sh=0}for(const s of solids)if(s.hedge)s.off=true;arenaWave=0;arenaPause=.8;fxReset();if(LV.boss&&!LV.bossGone&&!(ROOM==='level'&&SAVE.boss)&&!(ROOM==='wald'&&SAVE.boss2)&&!(ROOM==='berg'&&SAVE.boss4))ROOM==='wald'||ROOM==='boss2'?kInit():LV.berg?rInit():bossInit();musicMode('calm')}
function onDeath(){if(STORY()||ROOM==='prolog'&&!PRAC)SAVE.deaths++;if(LV.r2&&(!boss||boss.st==='dead')){LV.r2=0;rRaum(0);LV.bz=null;if(!SAVE.hammer&&!LV.ents.some(e=>e.t==='hammer'))ent('hammer',15090,-2400)}const c=LV.r2&&!LV.bossGone?null:shrines()[cpNow];const[x,y]=LV.r2&&!LV.bossGone?[R2.x-11,R2.y-40]:c?[c.x+34,c.y-P.h]:LV.start;P.face=1;const w=arenaWave;place(x,y);P.dead=0;reset();schonT=c?1.7:0;if(ROOM==='arena')arenaWave=Math.max(0,w-1);talk.on=frozen=false;P.sit=c?.9:0;cam.x=P.x+60;cam.y=camY=P.y-20;saveNow()}
/* ---------- Gespraeche ---------- */
const talk={on:false,l:[],i:0,who:'',t:0,after:null};
const say=(who,l,after)=>{Object.assign(talk,{on:true,who,l,i:0,t:0,after,pic:null,pt:0});frozen=true;letGo();P.vx=0;voxTalk()};
const voxTalk=()=>{if(talk.who==='Die Flamme')vox(talk.l[talk.i])};
function talkNext(){if(talk.t<.25||!window.__manual&&performance.now()-(talk.v||0)<220)return;if(talk.t*46<talk.l[talk.i].length){talk.t=99;talk.v=performance.now();return}talk.i++;talk.t=0;voxStop();if(talk.i<talk.l.length)voxTalk();ton('blatt',.16);if(talk.i>=talk.l.length){talk.on=false;frozen=false;const a=talk.after;talk.after=null;if(a)a()}}
const LINES=[[
 ['Ein Lebender. Dich hätte ich fast mitgenommen.','Ich habe ein Boot. Aber das andere Ufer sehe ich nicht mehr.'],
 ['Das Tor ist zu? Dann nimm die Dächer.','Und schau nicht zu lange hinauf. Er schaut zurück.'],
 ['Dein Schal zieht nach rechts.','Hier geht aber gar kein Wind.']],[
 ['Du bist weit gekommen. Oder sie hat dich weit gebracht.','Dort drüben wartet der Laternenmann. Er erträgt kein anderes Licht mehr.'],
 ['Er wird die Laternen ausblasen. Aber du trägst ja Feuer.','Hass ihn nicht. Er wollte nur, dass alle nach Hause finden.'],
 ['Frag deine Flamme, warum der Mond das getan hat.','Und achte darauf, wie lange sie braucht, um zu antworten.']],[
 ['Du riechst nach Rauch. Alle, die hier ankommen, riechen nach Rauch.','Sie wollte es den Kindern nur warm machen.'],
 ['Eine Flamme hat zu ihr gesprochen. Mehr Holz, hat sie gesagt.','Immer nur ein bisschen mehr.'],
 ['Und deine?','Hat sie schon um etwas gebeten?']],[
 ['Bis hierher rudere ich nicht. Hier unten läuten sie noch.','Wer dreimal hinhört, geht hinein.'],
 ['Die große im Turm hat keinen Klöppel mehr.','Einer vom Berg hat ihn mitgenommen. Damit sie Ruhe gibt.'],
 ['Dein Schal ist länger geworden.','Oder du kürzer.']],[],[
 ['Du musst die Binde nicht abnehmen. Ich weiß, wie hell du bist.','Wir haben uns die Augen verbunden. Nicht seinetwegen.'],
 ['Als er sie verschluckt hat, war es zum ersten Mal kühl.','Da haben wir gekniet. Und geweint. Beides.'],
 ['Er schaut dich an, weil sonst niemand mehr da ist.','Geh. Sie wird ungeduldig.']]];
function nearest(t,d){let b=null;for(const e of LV.ents)if(e.t===t&&!e.gone&&Math.abs(e.x+(e.w||0)/2-P.x-11)<d&&Math.abs(e.y-P.y-P.h)<70)b=e;return b}
let canTalk=null;
function interact(){if(!canTalk||foes.some(f=>f.st!=='die'&&Math.abs(f.x-P.x)<150&&Math.abs(f.y-P.y)<90))return false;const e=canTalk;P.face=e.x>P.x?1:-1;
 if(e.t==='npc'){const seen=e.said?1:0;e.said=1;e.n_=(e.n_??-1)+1;say(e.id===5?'Äbtissin':'Fährfrau',LINES[e.id][Math.min(e.n_,2)]);return true}
 if(e.t==='rune'){if(!e.read){e.read=1;SAVE['rune'+(e.id||'')]=true;saveNow();ton('rune',.4)}say('Runenstein',e.id===5?['Am Anfang war es nicht dunkel.','Am Anfang war es zu hell.']:e.id===4?['Sie haben die Welt getragen. Dann hat jemand gesungen.','Weck sie nicht. Sie haben noch die Hände voll.']:e.id===3?['Wir haben für ihn geläutet.','Er hat gedacht, wir rufen das Meer.']:e.id===2?['Siebzehn Namen. Darunter siebzehn Schals.','Unter dem letzten ist noch Platz.']:['Hier hat jemand die größte Flamme versteckt.','Nicht vor dem Mond.']);talk.pic='run'+(e.id||1);return true}
 if(e.t==='altar'){takeScarf(e);return true}return false}
function finish(){if(ended)return;ended=.01;frozen=true;if(ROOM==='level')SAVE.done=true;if(ROOM==='wald')SAVE.done2=true;if(ROOM==='glocken')SAVE.done3=true;if(ROOM==='berg')SAVE.done4=true;if(ROOM==='kloster')SAVE.done5=true;saveNow();ton('weiter',.42)}
/* ---------- Gegenstaende und Umgebung ---------- */
let floaters=[],pick=null;
const secrets=()=>+SAVE.heart+ +SAVE.skill+ +SAVE.rune;
function targets(){const l=foeTargets();if(LV.lifts)l.push(...waldTargets());if(LV.meer)l.push(...meerTargets());if(LV.mond)l.push(...klosterTargets());if(LV.spuk)l.push(...spukTargets());if(boss)l.push(...(boss.kind==='r'?rTargets():bossTargets()));for(const e of LV.ents)if(e.t==='boards'&&!e.gone)l.push({x:e.x-6,y:e.y,w:e.w+12,h:e.h,o:e,hit(){smash(e);return'soft'}});
 for(const q of shots)if(!q.back)l.push({x:q.x-13,y:q.y-13,w:26,h:26,o:q,hit(){q.back=true;q.l=3;if(q.coal&&boss){const a=boss.x-q.x,b=boss.y-boss.hip-(boss.kind?110:90)-q.y,l=Math.hypot(a,b)||1;q.g=0;q.vx=a/l*520;q.vy=b/l*520}else{q.vx=-q.vx*2;q.vy=-q.vy*2}ton('abwehr',.4);hitStop(.05);addTrauma(.15);dust(q.x,q.y,12,'#e3c2ff',200,.4);return'soft'}});return l}
const hurtBoxes=()=>targets().filter(t=>!['boards','ranke','baum','meiler','glocke','grosse'].includes(t.o.t));
const smash=e=>{if(e.gone)return;ton('holzbruch',.46);addTrauma(.25);e.gone=1;e.s.off=true;nearT=0;zonenNeu();for(const k of[.25,.5,.8])dust(e.x+12,e.y+e.h*k,11,'#8a6a4a',240,.8);hitStop(.06);if(ROOM==='level'){SAVE.broken.push(e.id);saveNow()}};
/* Boot: wartet am Steg, rudert hinueber, wartet, kommt zurueck. Jeder Ruderschlag schiebt */
const BOOTT=6.2,BOOTW=1.5;
function bootU(tm){const z=2*(BOOTT+BOOTW),q=((tm%z)+z)%z,h=q<z/2?0:1,u=lim((q-h*z/2-BOOTW)/BOOTT,0,1),s=u*u*u*(u*(u*6-15)+10),st=u>0&&u<1?1:0;return{x:h?1-s:s,d:h?-1:1,st,u,v:st?30*u*u*(1-u)*(1-u)/1.875:0}}
const bootX=(m,tm)=>m.a+(m.b-m.a)*bootU(tm).x;
function worldStep(dt){
 /* Wahl nachholen, falls sie noch offen ist (alter Spielstand, App geschlossen) */
 if(STORY()&&!wahlAn&&!frozen&&!talk.on&&!bflame&&!P.dead&&P.ground&&time>1.2&&(!boss||boss.done)){if(SAVE.lflame&&!SAVE.up1)wahl(1,()=>{});else if(SAVE.flame2&&!SAVE.up2)wahl(2,()=>{});else if(SAVE.flame4&&!SAVE.up4)wahl(4,()=>{})}
 /* Die Flamme meldet sich zu Beginn und nach dem Laternenmann */
 if(ROOM==='level'&&!window.__manual&&!talk.on&&!P.dead&&P.ground){if(!SAVE.intro&&P.x<400&&time>.9&&!frozen){SAVE.intro=1;saveNow();say('Die Flamme',['Er hat die Sonne verschluckt.','Aber nicht alles von ihr.','Finde den Rest. Bring ihn mir.'])}
  else if(SAVE.lflame&&!SAVE.after&&!bflame&&!frozen&&(!boss||boss.done)){SAVE.after=1;saveNow();say('Die Flamme',['So warm waren wir lange nicht.','Schau nicht hinauf.','Weiter. Es gibt noch mehr.'])}}
 if(!(voice.t>.3&&areaT>3.3))areaT-=dt;let a=LV.areas[0];for(const q of LV.areas)if(P.x>=q.x&&(!q.x1||P.x<q.x1&&P.y>q.y))a=q;if(a!==area){area=a;if(!a.seen){a.seen=1;areaT=ROOM==='prolog'?0:3.4;if(STORY()||ROOM==='prolog')ton('ort',.2)}}
 for(let i=0;i<3;i++)amb[i]+=(a.amb[i]*(1-.34*gloom)-amb[i])*Math.min(1,dt*(1.2+gloom));
 if(P.sit>0){P.sit-=dt;if(I.x||I.jumpP||I.dashP||I.atkP)P.sit=0}
 /* treibende Boote */
 for(const o of ows)if(o.mv){const m=o.mv,nx=bootX(m,time),d=nx-o.x;o.x=nx;if(P.on===o&&P.ground&&!P.dead){P.x+=d;P.ox+=d}}
 /* morsche Planken */
 for(const o of ows)if(o.k[0]==='c'){if(!o.off&&!o.t&&P.on===o&&P.ground){o.t=.55;if(o.k==='cbrand')ton('docht',.3,.7);else if(o.k==='cstein')ton('versteint',.2,1.3);else{ton('knarz',.24)}}if(o.t>0){o.t-=dt;if(!o.off){o.sh=1;if(Math.random()<.2)dust(o.x+Math.random()*o.w,o.y+12,1,'#8a6a4a',50,.5)}if(o.t<=0){if(!o.off){o.off=true;o.t=2.6;dust(o.x+o.w/2,o.y+8,14,'#6a4e38',150,.8);ton(o.k==='cstein'?'versteint':'brett',.3,1,0,o.x+o.w/2)}else{o.off=false;o.t=0;o.sh=0}nearT=0}}}
 canTalk=nearest('npc',64)||(BARE&&nearest('altar',66))||nearest('rune',50);doorStep(dt);
 for(const e of LV.ents){if(e.sh>0)e.sh-=dt;const d=Math.abs(e.x-P.x-11),dy=Math.abs(e.y-P.y-P.h);
  if(e.t==='shrine'&&P.ground&&!P.dead&&d<46&&dy<30){if(!e.lit||cpNow!==e.i){if(e.i>cpNow){cpNow=e.i;if(CPK[ROOM])SAVE[CPK[ROOM]]=e.i;if(ROOM==='prolog'&&!PRAC)SAVE.pcp=e.i;e.lit=1;P.hp=P.max;P.atemW=0;embers=0;P.safe={x:P.x,y:P.y};dust(e.x,e.y-52,30,'#ffb347',160,1,-120);if(ROOM==='prolog')ton('tief',.22);else{ton('schale',.4)}buzz(15);saveNow()}}else if((P.hp<P.max||P.atemW)&&!foes.some(f=>f.awake&&Math.abs(f.x-e.x)<300)){P.hp=P.max;P.atemW=0;dust(e.x,e.y-52,16,'#ffb347',120,.8,-120);ton('heil',.3)}}
  if((e.t==='heart'||e.t==='skill')&&!e.gone&&!P.dead&&d<34&&dy<60){e.gone=1;hitStop(.1);addTrauma(.3);dust(e.x,e.y-40,40,'#ffb347',220,1.1,-80);ton('fund',.44);buzz(30);
   if(e.t==='heart'){SAVE.heart=true;SAVE.hpMax=6;P.max=6;P.hp=6;say('Herzkohle',['Sie schlägt noch.'])}else{SAVE.skill=true;P.charge=1;say('Glutwirbel',['Halt ihn fest. Dann lass los.'])}saveNow()}
  if(e.t==='lever'&&!e.on&&d<50&&dy<60&&(P.atk>0||d<20)){e.on=1;SAVE.gate=true;saveNow();ton('hebel',.4);ton('tor',.36,1,.25);addTrauma(.3);for(const q of LV.ents)if(q.t==='gate'){q.open=.01}}
  if(e.t==='boards'&&!e.gone&&P.y+P.h>e.y&&P.y<e.y+e.h&&!P.dead){const q=P.x+22<=e.x+2?1:P.x>=e.x+e.w-2?-1:0;if(q&&(q>0?e.x-P.x-22:P.x-e.x-e.w)<5){if(P.dash>0&&P.face===q)smash(e);else if(I.x===q&&!(e.sh>0)){e.sh=.22;e.k_=(e.k_||0)+1;if(e.k_%3===1){ton('brett',.2,1.1)}dust(e.x+12-q*14,P.y+8+Math.random()*20,3,'#8a6a4a',60,.5)}}}
  if(e.t==='gate'&&e.open&&!e.gone){e.open+=dt*.9;if(e.open>=1){e.gone=1;e.s.off=true;nearT=0;zonenNeu()}}}
 for(const f of floaters){f.t+=dt;const dx=P.x+11-f.x,dy=P.y+18-f.y,d=Math.hypot(dx,dy)||1,v=f.t<.35?0:Math.min(620,260+f.t*420);f.vx*=.95;f.vy*=.95;f.x+=(f.vx+dx/d*v)*dt;f.y+=(f.vy+dy/d*v)*dt;if(f.t>.35&&d<16){f.dead=1;embers++;ton('glut',.2,1+embers*.06);if(embers>=5){embers=0;if(P.hp<P.max){P.hp++;dust(P.x+11,P.y+16,14,'#ffb347',120,.6,-100);ton('heil',.34)}}}}
 floaters=floaters.filter(f=>!f.dead&&f.t<8);

 /* leiser Hinweis: aus der Grube steigen Funken, solange die Kohle noch dort liegt */
 if(ROOM==='level'&&!SAVE.heart&&Math.abs(P.x-2790)<620&&Math.random()<dt*7){const x=2700+Math.random()*70,u=Math.random();parts.push({x,y:440-u*150,vx:14+Math.random()*16,vy:-46-Math.random()*40,l:2.2,m:2.2,c:u<.5?'#ffb347':'#ff7a2a',s:2+Math.random()*2,g:-14})}
 foesStep(dt);if(boss)bossStep(dt);flameStep(dt);firesStep(dt);spukStep(dt);proStep(dt);waldStep(dt);meerStep(dt);bergStep(dt);klosterStep(dt);if(LV.k)rufStep(dt);if(LV.lifts){fleckenStep(dt);schildStep(dt)}else if(flecken.length)fleckenStep(dt);spurStep();if(wpnT>0)wpnT-=dt;
 if(ROOM==='arena'&&!P.dead&&!foes.length){arenaPause-=dt;if(arenaPause<=0){const C_=SAVE.chap||1,W_=[...WAVES,...(SAVE.lflame?WAVES2:[]),...(C_>3?[['nix','drowned'],['glockner'],['nix','nix','kraehe']]:[]),...(C_>4?[['wicht','wicht','wicht'],['widder','wicht'],['widder','guard']]:[]),...(SAVE.done5?[['falter','moench'],['moench','moench'],['moench','glockner','falter']]:[])],w=W_[arenaWave%W_.length];arenaPause=1.2;const r=P.x<LV.x0+480;w.forEach((k,i)=>spawnFoe({k,x:LV.x0+(r?860-i*120:100+i*120),y:LV.gy,f:r?-1:1,rise:1}));arenaWave++}}
 if(ended){ended+=dt;if(ended>torEnde()&&ended<90){const o=outE;ended=99;ROOM==='prolog'?proDone():ROOM==='level'?levelDone():ROOM==='wald'?waldDone():ROOM==='glocken'?glockenDone():ROOM==='berg'?bergDone():showEnd()}}}
const WAVES2=[['knecht'],['kroete'],['knecht','witch'],['kroete','drowned'],['knecht','knecht'],['guard','kroete']];
const WAVES=[['drowned'],['crawler','crawler'],['drowned','drowned'],['witch'],['guard'],['witch','drowned'],['guard','drowned'],['guard','witch']];
