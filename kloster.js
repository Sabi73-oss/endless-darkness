'use strict';
/* ---------- Kapitel 5: Das Mondkloster ----------
 Hier wurde zu ihm gebetet. Oeffnet er die Augen, faellt sein Licht schraeg herab: Es zehrt an der Flamme, die Nonnen erstarren
 darin zu Stein, und die Mondblumen gehen auf. Schatten gibt alles, was zwischen dir und ihm steht. Auch eine Nonne. */
const KW=/*GEO5*/{"FL": [[0, 3300, 300, "e"], [3300, 4320, -420, "e"], [4320, 4560, -300, "t"], [4560, 5300, -560, "e"], [5720, 7340, -480, "e"], [7340, 8900, -480, "h"], [8900, 10000, -480, "h"], [10000, 11700, -2300, "e"], [11915, 12344, -2300, "p"], [12850, 13243, -2420, "p"], [13703, 14103, -2440, "p"], [14472, 14714, -2520, "p"], [15313, 15900, -2440, "e"]], "TF": [[5300, 5720, 120], [11700, 15320, -1720]], "DA": [[700, 300, 200], [1180, 300, 180], [1780, 300, 200], [2560, 300, 190], [3420, -420, 180], [5760, -480, 170], [6250, -480, 170], [6800, -480, 170], [12090, -2300, 180], [13830, -2440, 180], [15400, -2440, 180]], "ST": [[1490, 300], [2160, 300], [4180, -420], [4900, -560], [12990, -2420], [14512, -2520]], "BL": [[3130, 165, 110], [3000, 40, 110], [3180, -210, 110], [3060, -335, 110], [5400, -600, 110], [5560, -640, 110], [12440, -2390, 110], [12660, -2450, 110], [14200, -2530, 110]], "TB": [[9240, -620, 120], [9450, -745, 120], [9660, -865, 120], [9610, -1085, 120], [9390, -1205, 120], [9230, -1425, 120], [9450, -1555, 120], [9660, -1675, 120], [9600, -1915, 120], [9370, -2035, 120], [9230, -2265, 120], [9460, -2340, 120], [9690, -2420, 120]], "LE": [[2960, -90, 190], [9850, -960, 150], [9000, -1310, 150], [9850, -1790, 150], [9000, -2145, 150], [8090, -650, 130], [8470, -650, 120], [8620, -800, 170]], "SC": [1270, 2655, 3510, 4775, 5845, 7560, 9120, 10180, 13920], "CB": [[13290, -2430, 90], [13430, -2465, 90], [13570, -2490, 90], [14770, -2510, 96], [14950, -2550, 96], [15130, -2510, 96]]}/*ENDE5*/,NEIG=.577;/* Licht kommt von links oben: je Einheit Hoehe so weit nach links */
function buildKloster(){LV=blank();LV.k=5;LV.mond=1;LV.x0=0;LV.x1=15900;LV.rr=44;LV.fall=1500;LV.start=[90,258];
 sol(-600,-1800,600,3600,'e',{slick:1});sol(15900,-4200,400,4200,'e',{slick:1,nt:1});
 for(const[a,b,y,k]of KW.FL){if(k==='p'){sol(a,y,b-a,50,'e');continue}sol(a,y,b-a,a===10000?3000:2600,'e',{slick:a===3300||a>=10000?1:0});if(k==='t')LV.spikes.push(R(a+6,y-14,b-a-12,18))}
 for(const[a,b,y]of KW.TF){const w=R(a,y,b-a,3000);w.tief=1;LV.waters.push(w)}
 /* Halle und Turm */
 sol(7340,-3400,100,2760,'mauer',{nt:1,slick:1});sol(7440,-3400,1460,2390,'mauer',{nt:1,slick:1});sol(8900,-3400,100,2760,'mauer',{nt:1,slick:1});
 LV.mtor=sol(8872,-640,28,160,'mtor',{door:1,slick:1});sol(9000,-3400,1100,640,'mauer',{nt:1});sol(10000,-3000,60,420,'mauer',{nt:1,slick:1});
 for(const[x,y,w]of KW.LE)plat(x,y,w,x===2960?'balkon':x>=9000?'balkon':'sims');
 for(const[x,y,w]of KW.DA)plat(x,y-168,w,'dach',{hh:168});
 for(const[x,y,w]of[[3600,-655,665],[4540,-795,755]])plat(x,y,w,'arkade');
 for(const[x,y]of KW.ST)sol(x-26,y-126,52,130,'statue');
 for(const[x,y,w]of KW.BL)plat(x,y,w,'blume',{bl:{k:0,a:0},off:true});for(const[x,y,w]of KW.TB)plat(x,y,w,'blume',{bl:{k:0,a:0,s:1},off:true});
 for(const[x,y,w]of KW.CB)plat(x,y,w,'cstein',{t:0,sh:0});
 LV.blk={p:0,t:0,k:0,an:0};LV.strahl=[];LV.innen=(x,y)=>x>7340&&x<10010&&y>-2700;
 for(const x of KW.SC){const f=KW.FL.find(q=>q[0]<=x&&q[1]>x);shrine(x,f[2])}
 ent('spiegel',7773,-480,{z:0,n:3,id:0});ent('spiegel',8330,-480,{z:0,n:3,id:1});ent('knospe',8330,-770,{o:0});ent('rune',8700,-800,{id:5});
 ent('npc',11000,-2300,{id:5,f:1});ent('door',15680,-2440,{plain:1});
 LV.arena=[{x0:5940,x1:7180,y:-480,id:'k',wellen:[[['moench',.35],['moench',.85]],[['falter',.2],['falter',.8],['moench',.6]],[['moench',.15],['guard',.85],['falter',.5]]]}];
 for(const a of LV.arena)a.h=[sol(a.x0-30,a.y-330,30,330,'gitter',{door:1,slick:1,off:true}),sol(a.x1,a.y-330,30,330,'gitter',{door:1,slick:1,off:true})];
 foe('falter',1080,300);foe('moench',1640,300);foe('falter',2230,300);foe('moench',2360,300);
 foe('moench',4060,-420);foe('falter',4880,-560);foe('moench',5140,-560);
 foe('moench',8080,-480);foe('moench',8560,-480);
 foe('moench',14020,-2440);foe('falter',13020,-2420);foe('falter',14600,-2520);foe('falter',15460,-2440);
 foe('falter',9500,-480);foe('falter',9550,-480,{hoch:1});
 LV.areas=[{x:-600,n:'Der weiße Garten',amb:[212,210,228]},{x:3310,n:'Kreuzgang',amb:[206,204,224]},{x:5730,n:'Hof der Schweigenden',amb:[208,206,226]},{x:7400,n:'Saal ohne Sonne',amb:[182,180,206]},{x:9000,n:'Sternwarte',amb:[174,174,204]},{x:10060,n:'Ganz oben',amb:[214,214,230]},{x:11760,n:'Die lange Brücke',amb:[206,204,226]}].map(a=>({...a,fix:1,bg:0}));
 LV.glut=[];LV.pools=[];LV.lamps=[];LV.decor=[];LV.backs=[];LV.haken=[];LV.deep=[];
 LV.rufe=[[260,'Er blinzelt.'],[1500,'Mach dich klein.'],[3460,'Sie haben zu ihm gebetet.'],[7560,'Auch sein Licht muss gehorchen.'],[10130,'Sieh ihn nicht an.'],[11740,'Lauf.'],[15360,'Jetzt weiß er, wo wir sind.']].map(([x,l])=>({x,l}));voice={l:'',t:0,q:[]};return LV}
/* ---------- Schatten ----------
 Vom Punkt schraeg nach links oben: steht etwas im Weg? */
const wirft=()=>{const L=LV.wurf_||(LV.wurf_=[...LV.solids.filter(s=>!s.door&&s.k!=='mauer'),...LV.ows.filter(o=>o.k==='dach'||o.k==='balkon'||o.k==='arkade').map(o=>({x:o.x,y:o.y,w:o.w,h:14}))]);return L};
function imSchatten(x,y,ich){const T=s=>{const u=s.y+s.h,o=s.y;if(o>=y)return false;const a=x-(y-o)*NEIG,b=x-(y-Math.min(u,y))*NEIG;return b>s.x&&a<s.x+s.w};for(const s of wirft())if(s.x<x+60&&s.x>x-1500&&T(s))return true;
 for(const e of foes)if(e!==ich&&e.st==='stein'&&T({x:e.x-20,y:e.y-88,w:40,h:88}))return true;return false}
/* ---------- Der Blick ---------- */
const BLT1=[5.2,1.15,3.3,.55],BLT2=[2.4,1,3.9,.45];/* zu, Lider gehen auf, offen, Lider gehen zu */
function blickStep(dt){const b=LV.blk,oben=P.x>10040&&P.x<11740&&P.y<-2250,wut=P.x>=11740,BLT=P.x>15330?BLT1:wut?BLT2:BLT1;b.wut=lim((b.wut||0)+(wut?dt*.7:-dt),0,1);b.nah=lim((b.nah||0)+(oben?dt*.35:-dt*.6),0,1);
 if(!P.dead){if(wut&&!b.mu){b.mu=1;musicMode('boss')}if(b.mu===1&&P.x<11600){b.mu=0;musicMode('calm')}if(b.mu===1&&P.x>15330&&P.ground){b.mu=2;musicMode('sieg')}}
 if(!b.an){if(P.x>430&&!P.dead)b.an=1,b.t=BLT[0]-1.4;else return}
 if(oben||P.dead){b.k=Math.max(0,b.k-dt*2);b.p=0;b.t=0;return}
 b.t+=dt;if(b.t>=BLT[b.p]){b.t=0;b.p=(b.p+1)%4;if(b.p===1){b.nr=(b.nr||0)+1;ton('mondauf',b.nr<4?.42:.26)};if(b.p===3)ton('mondzu',.3)}
 const u=b.t/BLT[b.p];b.k=b.p===0?0:b.p===1?ease(u)*.5:b.p===2?Math.min(1,.5+b.t*4):1-ease(u)}
/* Der Strahl im Turm schwenkt von Wand zu Wand, auf deiner Hoehe immer gleich breit */
const TQ={x:9500,y:-2770};const turmA=(y,t)=>{const d=Math.max(180,y-TQ.y);return{x:TQ.x+455*Math.sin(t*6.283/5.2)*1,d}};
function strahlStep(dt){const b=LV.blk;LV.strahl=[];b.hot=0;const px=P.x+11,py=P.y+18;
 /* Halle: Loch, Spiegel eins, Spiegel zwei */
 if(P.x>7000&&P.x<9000&&b.k>.3){const[a,c]=LV.ents.filter(e=>e.t==='spiegel'),S=LV.strahl;const blockt=(x0,y0,x1,y1)=>{/* achsenparallel */const X=Math.min(x0,x1)-5,Y=Math.min(y0,y1)-5,w=Math.abs(x1-x0)+10,h=Math.abs(y1-y0)+10;let best=null;const pr=(q,ich)=>{if(over(R(X,Y,w,h),q)){const d=x0===x1?Math.abs((y1>y0?q.y:q.y+q.h)-y0):Math.abs((x1>x0?q.x:q.x+q.w)-x0);if(!best||d<best.d)best={d,ich}}};pr({x:P.x+3,y:P.y+2,w:16,h:36},1);for(const e of foes)if(e.st!=='die'&&e.k==='moench')pr(R(e.x-12,e.y-84,24,84),e);
    if(best){if(best.ich===1)b.hot=1;else best.ich.licht=.2;const f=best.d;return x0===x1?[x0,y0,x0,y0+Math.sign(y1-y0)*f,1]:[x0,y0,x0+Math.sign(x1-x0)*f,y0,1]}return[x0,y0,x1,y1,0]};
   const H=-536;let q=blockt(7773,-1060,7773,H);S.push(q);if(!q[4]){q=a.z?blockt(7773,H,a.z===1?8330:7442,H):blockt(7773,H,7773,-481);S.push(q);if(a.z===1&&!q[4]){q=c.z===0?blockt(8330,H,8330,-481):c.z===1?blockt(8330,H,8872,H):blockt(8330,H,8330,-770);S.push(q);
     if(!q[4]&&b.k>.6){if(c.z===1&&!SAVE.mtor){LV.torT=(LV.torT||0)+dt;if(LV.torT>.55){SAVE.mtor=1;saveNow();ton('tor',.45);addTrauma(.3);buzz(20)}}if(c.z===2){const k=LV.ents.find(e=>e.t==='knospe');if(!k.o){k.o=.01;ton('blume',.4)}}}}}}
 if(LV.mtor){const z=SAVE.mtor?1:0;LV.torK=(LV.torK??z)+((z-(LV.torK??z))>0?dt*.8:0);if(LV.torK>.5&&!LV.mtor.off){LV.mtor.off=true;nearT=0}if(!z&&LV.mtor.off){LV.mtor.off=false;nearT=0}}
 /* Turm */
 b.turm=P.x>8990&&P.x<10020&&P.y<-300&&P.y>-2740;if(b.turm){const o=turmA(py,time),bx=o.x;b.tx=bx;b.ty=py;const an=(bx-TQ.x)/(py-TQ.y);b.an_=an;b.st_=Math.min(1,(b.st_||0)+dt);if(Math.abs(px-bx)<34&&!P.dead)b.hot=1;
   for(const f of ows)if(f.bl?.s){const X=TQ.x+an*(f.y-TQ.y);if(Math.abs(X-f.x-f.w/2)<58&&Math.abs(f.y-py)<460){if(f.bl.a<=0)ton('blume',.16,1+Math.random()*.2,0,f.x);f.bl.a=2.35}}}else b.st_=0}
function blumenStep(dt){const b=LV.blk;for(const o of ows)if(o.bl){const q=o.bl;let z;if(q.s){q.a-=dt;z=q.a>.35?1:0}else z=b.p===1&&b.t>.45||b.p===2||b.p===3&&b.t<.2?1:0;const v=q.k;q.k=lim(q.k+(z?dt*5:-dt*3.4),0,1);const off=q.k<.45;if(off!==!!o.off){o.off=off;if(!off&&!q.s&&Math.abs(o.x-P.x)<600)ton('blume',.22,.9+Math.random()*.25,0,o.x)}}}
/* ---------- Was das Licht mit dir macht ---------- */
function lichtStep(dt){const b=LV.blk,px=P.x+11,py=P.y+16,drin=LV.innen(px,py);P.sch=P.sch||0;const aussen=!drin&&b.k>.86&&b.p===2&&!(P.x>10040&&P.x<11740&&P.y<-2250);
 P.lit=aussen&&!imSchatten(px,py)||!!b.hot;if(P.lit&&!P.dead&&!P.gone&&!frozen&&!(schonT>0)){if(P.sch<=0||P.zT<time){P.zT=time+.7;ton('docht',.2+.2*P.sch,1.5)}P.sch+=dt/(b.hot?.42:b.wut>.5?2.1:1.45);if(Math.random()<.5)parts.push({x:px+(Math.random()-.5)*20,y:P.y+Math.random()*34,vx:20+Math.random()*50,vy:-20-Math.random()*50,l:.5,m:.5,c:Math.random()<.5?'#e8f0e4':'#a9b8b4',s:2,g:-30});if(P.sch>=1){P.sch=.3;if(hurt(1,px-40))ton('versteint',.4)}}else P.sch=Math.max(0,P.sch-dt*1.3)}
function klosterReset(){if(!LV.mond)return;const b=LV.blk;b.p=0;b.t=0;b.k=0;b.hot=0;b.mu=0;b.wut=0;P.sch=0;LV.torT=0;for(const o of ows)if(o.bl){o.bl.a=0;o.bl.k=0;o.off=true}for(let i=ows.length;i--;)if(ows[i].k==='stein')ows.splice(i,1)}
function klosterTargets(){const o=[];for(const e of LV.ents){if(Math.abs(e.x-P.x)>260)continue;if(e.t==='spiegel')o.push({x:e.x-22,y:e.y-92,w:44,h:74,o:e,hit(){if(!(e.cd>0)){e.cd=.4;e.z=(e.z+1)%e.n;e.dreh=1;ton('spiegel',.4,1+e.z*.08,0,e.x);addTrauma(.1);buzz(10)}return'soft'}})}return o}
function klosterStep(dt){if(!LV.mond)return;blickStep(dt);strahlStep(dt);blumenStep(dt);lichtStep(dt);
 for(const e of LV.ents){if(e.cd>0)e.cd-=dt;if(e.dreh>0)e.dreh=Math.max(0,e.dreh-dt*3);
  if(e.t==='knospe'){if(e.o>0)e.o=Math.min(1,e.o+dt*1.6);if(SAVE.heart5&&!e.weg){e.o=1;e.weg=1}if(e.o>=1&&!e.weg&&Math.hypot(e.x-P.x-11,e.y+6-P.y-18)<46&&!P.dead){e.weg=1;SAVE.heart5=true;SAVE.hpMax=Math.min(10,SAVE.hpMax+1);P.max=SAVE.hpMax;P.hp=P.max;hitStop(.1);dust(e.x,e.y,40,'#ffb347',220,1.1,-80);ton('fund',.44);say('Herzkohle',['Sie blüht nur, wenn er hinsieht.']);saveNow()}}}
 /* versteinerte Nonnen sind fester Boden */
 for(let i=ows.length;i--;)if(ows[i].k==='stein'&&!foes.some(e=>e.pl===ows[i])){ows.splice(i,1);nearT=0}
 for(const e of foes)if(e.k==='moench'){const st=e.st==='stein';if(st&&!e.pl){e.pl={x:e.x-19,y:e.y-90,w:38,h:18,k:'stein',off:false};ows.push(e.pl);nearT=0}if(e.pl){e.pl.x=e.x-19;e.pl.y=e.y-90;if(!st||e.st==='die'){ows.splice(ows.indexOf(e.pl),1);if(P.on===e.pl)P.on=null;e.pl=null;nearT=0}}}}
/* ---------- Gegner ----------
 Nonne: weite Hiebe mit der Mondsense, der zweite kommt nur, wenn du nah bleibst. Im Licht erstarrt sie.
 Falter: will an die Flamme. Sieht der Mond her, zieht es ihn hinauf. */
Object.assign(KIND,{moench:{hp:11,w:32,h:84,speed:74,range:112,wind:.62,hit:.17,rest:1.05,dmg:1,see:380,ki:moenchKI},falter:{hp:2,w:34,h:30,speed:150,range:300,wind:.5,hit:.6,rest:1,dmg:1,see:400,ki:falterKI,zange:0}});
Object.assign(WALDCOL,{moench:'#c9c8bc',falter:'#b9b09c'});Object.assign(WALDPUSH,{moench:70,falter:240});Object.assign(WALDDROP,{moench:2,falter:1});
VOICE.moench=()=>ton('v_moench',.3);VOICE.falter=()=>ton('v_falter',.24);
const imMond=e=>{const b=LV.blk;if(!LV.mond)return false;if(e.licht>0)return true;return b.k>.6&&b.p!==3&&!LV.innen(e.x,e.y-40)&&!imSchatten(e.x,e.y-50,e)};
function moenchKI(e,dt,px,py){const K=e.K,dx=px-e.x,ad=Math.abs(dx),dir=dx>=0?1:-1,see=siehtB(e,px,py);if(e.licht>0)e.licht-=dt;
 if(e.st!=='stein'&&e.st!=='die'&&e.st!=='rise'&&imMond(e)){e.st='stein';e.sk=0;e.hitDone=true;ton('versteint',.26,1,0,e.x);dust(e.x,e.y-40,8,'#d8d8cc',90,.5);return 0}
 if(e.dr>0){e.dr-=dt;if(e.dr<=0)e.face=dir}
 switch(e.st){
 case'stein':e.sk=Math.min(1,(e.sk||0)+dt*5);if(!imMond(e)){e.st='alert';e.t=.42;ton('versteint',.2,1.3,0,e.x);for(let i=0;i<10;i++)parts.push({x:e.x+(Math.random()-.5)*30,y:e.y-Math.random()*80,vx:(Math.random()-.5)*120,vy:-40-Math.random()*60,l:.6,m:.6,c:'#cfcfc4',s:2+Math.random()*2.5,g:520})}return 0;
 case'idle':case'sleep':if(see&&ad<330){e.st='alert';e.t=.5;e.awake=true;VOICE.moench()}return 0;
 case'alert':if(e.t<=0){e.st='walk';e.cd=.3;e.face=dir}return 0;
 case'flinch':if(e.t<=0)e.st='walk';return 0;
 case'walk':if(!see){e.lost=(e.lost||0)+dt;if(e.lost>1.8||P.dead){e.lost=0;e.st='idle';e.awake=false}return 0}e.lost=0;if(dir!==e.face){if(!(e.dr>0))e.dr=.2}else e.dr=0;
  if(e.cd<=0&&tokenT<=0&&dir===e.face&&Math.abs(py+20-e.y)<96){if(ad<K.range){e.zg=0;e.st='wind';e.t=e.tm=K.wind;tokenT=1;ton('v_moench',.22,1.1);return 0}if(ad<250&&!(e.stT>e.age)){e.zg=1;e.stT=e.age+3.4;e.st='wind';e.t=e.tm=.66;tokenT=1.1;ton('v_moench',.26,.9);return 0}}
  return ad>K.range-22?e.face*K.speed:ad<52?-e.face*K.speed*.7:0;
 case'wind':if(e.t<=0){e.st='hit';e.t=e.ht=e.zg===1?.3:K.hit;e.hitDone=false;ton('schlagG',.3,e.zg===2?1.25:1.05)}return 0;
 case'hit':{const L=e.zg===1?92:108,b=R(e.face>0?e.x-6:e.x+6-L,e.y-74,L,56);if(!e.hitDone&&over({x:P.x+3,y:P.y+3,w:P.w-6,h:P.h-6},b)){if(parFoe(e))return 0;if(hurt(1,e.x))e.hitDone=true}
   if(e.t<=0){if(e.zg===0&&ad<128&&!P.dead){e.zg=2;e.st='wind';e.t=e.tm=.38;e.face=dir;return 0}e.st='rest';e.t=e.zg===1?1.25:K.rest}return e.face*(e.zg===1?430:e.zg===2?150:190)}
 case'rest':if(e.t<=0){e.st='walk';e.cd=.35}return 0}return 0}
function falterKI(e,dt,px,py){const K=e.K,dx=px-e.x,ad=Math.abs(dx),dir=dx>=0?1:-1;if(!e.los){e.los=1;e.hy=e.o.hoch?760:120;e.b=e.o.hoch?760:120;e.z0=e.x-420;e.z1=e.x+420;e.ph=Math.random()*6;if(e.o.hoch)e.fern=1}
 const see=!P.dead&&!P.gone&&!(schonT>0)&&(e.jagd||!ruheort()&&ad<K.see&&Math.abs(py-(e.y-e.hy))<330),h0=e.y-(py-64);const auf=(z,v)=>{e.hy+=lim(z-e.hy,-v*dt,v*dt)};
 const L=LV.mond&&LV.blk.k>.5&&!LV.innen(e.x,e.y-e.hy);
 if(L&&e.st!=='die'&&e.st!=='rise'&&e.st!=='hit'){e.st='licht';e.t=.5}
 switch(e.st){
 case'licht':auf(lim(e.y-(cam.y-VH*.42),190,900),150);if(Math.random()<.2)parts.push({x:e.x,y:e.y-e.hy,vx:0,vy:20,l:.7,m:.7,c:'#d8d4c4',s:1.6,g:20});if(!L&&e.t<=0){e.st='walk';e.cd=.8+Math.random()*.8}return-26+Math.sin(e.age*3+e.ph)*40;
 case'idle':case'sleep':auf(e.b+Math.sin(e.age*1.6+e.ph)*16,60);if(see){e.st='alert';e.t=.35;e.awake=true;VOICE.falter()}return Math.sin(e.age*.9+e.ph)*34;
 case'alert':if(e.t<=0){e.st='walk';e.cd=.5+Math.random()*.7}return 0;
 case'flinch':if(e.t<=0)e.st='walk';return 0;
 case'walk':{if(!see){e.st='idle';e.awake=false;e.b=lim(e.hy,90,e.fern?900:200);return 0}e.face=dir;const zx=px+Math.sin(e.age*1.3+e.ph)*120,zh=Math.max(46,h0+66+Math.sin(e.age*2.3+e.ph)*20);auf(zh,170);
   if(e.cd<=0&&tokenT<=0&&ad>40&&ad<200&&Math.abs(e.hy-zh)<50){e.st='wind';e.t=e.tm=K.wind;tokenT=.7;ton('v_falter',.24,1.25);return 0}return lim((zx-e.x)*2,-K.speed,K.speed)}
 case'wind':auf(e.hy+30,60);e.face=dir;if(e.t<=0){e.st='hit';e.t=e.ht=K.hit;e.hitDone=false;const y0=e.y-e.hy,l=Math.hypot(dx,py+12-y0)||1;e.dvx=dx/l*430;e.dvy=(py+12-y0)/l*430;e.face=dir;ton('sprung',.22,1.7)}return-e.face*50;
 case'hit':{e.hy-=e.dvy*dt;if(!e.hitDone&&over({x:P.x+3,y:P.y+3,w:P.w-6,h:P.h-6},R(e.x-14,e.y-e.hy-28,28,26))){if(parFoe(e)){if(e.st!=='die'){e.st='rest';e.t=1.3}return 0}if(hurt(1,e.x))e.hitDone=true}if(e.hy<=2){e.hy=0;e.st='rest';e.t=K.rest;dust(e.x,e.y,5,'#b9b8ac',90,.4);return 0}if(e.t<=0){e.st='walk';e.cd=1.1}return e.dvx}
 case'rest':auf(0,300);if(e.t<=0){e.st='walk';e.cd=.9}return 0}return 0}
/* ---------- Zeichnen ---------- */
const KLOSTERART={
 kp(n,x,y,o={}){const m=FR.kprops?.[n],im=IMG.kprops;if(!im||!m)return;const w=o.w||o.h*m[2]/m[3],h=o.hh||(o.h||o.w*m[3]/m[2]);g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);if(o.fl)g.scale(-1,1);g.globalAlpha*=o.a??1;g.drawImage(im,m[0],m[1],m[2],m[3],-w*(o.px??.5),-h*(o.py??1),w,h);g.restore()},
 klosterMitte(t){if(!LV.mond)return;if(!this.tl.length||window.ROH)this.roh();const l=cam.x-VW/2-60,r=cam.x+VW/2+60,b=LV.blk;
  for(const e of LV.ents)if(e.t==='spiegel'&&e.x>l&&e.x<r){const y=e.y+8,d=ease(e.dreh||0);gi('dark',e.x,y-2,30,6,.5);this.kp('spiegel',e.x,y,{h:104});const W=[[-.785,0],[.785,0],[e.id&&e.z===1?1.5708:0,0]],Z3=e.id?[2,2,1]:[2,0,1],z=Z3[e.z],z0=Z3[(e.z+2)%3],ro=W[z][0]+(W[z0][0]-W[z][0])*d;g.save();g.translate(e.x,y-64);g.rotate(ro);g.scale(.34,1);this.kp('glas',0,0,{h:76,py:.5});g.restore();light(e.x,e.y-56,90,.5,'pale')}
   else if(e.t==='knospe'&&e.x>l&&e.x<r){const k=e.o||0;for(let y=e.y-28;y>-1010;y-=10){g.fillStyle='#14131a';g.fillRect(e.x-2.4+Math.sin(y*.05)*3,y-10,4.8,10.6)}if(k<.5)this.kp('knospe',e.x,e.y-34,{h:74,py:0,rot:Math.PI,px:.5});else this.kp('kelch',e.x,e.y-34,{h:74,py:0,rot:0});if(k>.5&&!e.weg){const p=.5+.5*Math.sin(t*2.4);light(e.x,e.y,190,1);g.globalCompositeOperation='lighter';gi('warm',e.x,e.y+4,40,38,.4+.3*p);g.globalCompositeOperation='source-over';this.prop('coal',e.x,e.y+20,36)}}
  for(const o of ows){if(o.x>r||o.x+o.w<l)continue;if(o.k==='dach'){gi('dark',o.x+20,o.y+o.hh+7,20,5,.5);gi('dark',o.x+o.w-20,o.y+o.hh+7,20,5,.5);this.kp('dach',o.x+o.w/2,o.y+o.hh+9,{w:o.w+18,hh:o.hh+15})}
   else if(o.bl){const q=o.bl,k=q.k,x=o.x+o.w/2;if(k<.5)this.kp('knospe',x,o.y+34,{h:46+10*k});else{const z=ease((k-.5)*2);this.kp('blume',x,o.y-6,{w:(o.w+16)*(.55+.45*z),py:0});light(x,o.y,120,.5*z,'pale');if(q.s&&q.a<.9&&q.a>0){const w=Math.sin(t*50)*1.4;this.kp('blume',x+w,o.y-6,{w:(o.w+16),py:0,a:.35})}}}
   else if(o.k==='cstein'){if(o.off)continue;const j=o.t>0?Math.sin(t*70)*1.6:0;this.kp('sims',o.x+o.w/2+j,o.y-5,{w:o.w+10,py:0})}
   else if((o.k==='sims'||o.k==='balkon')&&o.x<9000)this.kp('sims',o.x+o.w/2,o.y-6,{w:o.w+12,py:0})}
  for(const s of solids){if(s.x>r||s.x+s.w<l)continue;if(s.k==='statue'){gi('dark',s.x+26,s.y+s.h+4,40,7,.5);this.kp('statue',s.x+s.w/2,s.y+s.h+5,{h:s.h+16})}else if(s.k==='mtor'){const k=ease(lim(LV.torK||0,0,1));if(k<1)this.kp('tor',s.x+14,s.y+s.h+4-k*165,{hh:166,w:44})}}
  for(const a of LV.arena||[])for(const h of a.h)if(!h.off&&h.x>l&&h.x<r){const k=ease(h.t||0);g.save();g.beginPath();g.rect(h.x-60,h.y-80,150,h.h+90);g.clip();this.mp('gitter',h.x+15,h.y+h.h+8+(1-k)*270,{hh:270,w:86});g.restore()}},
 /* Licht und Schatten, nach den Figuren */
 klosterVorn(t){if(!LV.mond)return;const b=LV.blk,k=b.k,l=cam.x-VW/2-10,r=cam.x+VW/2+10,o=cam.y-VH*.62,u=cam.y+VH*.5;
  if(k>.02){const zone=[[Math.max(l,-900),Math.min(r,7340)],...(cam.y<-1900?[[Math.max(l,10060),r]]:[])];for(const[a,c]of zone){if(c<=a)continue;g.globalCompositeOperation='lighter';g.fillStyle='#a9bcc0';g.globalAlpha=.24*k;const cw=a<7340?Math.min(c,7220):c;if(cw>a)g.fillRect(a,o,cw-a,u-o);for(let i=0;i<12&&a<7340&&7220+i*10<c;i++){if(7230+i*10<a)continue;g.globalAlpha=.24*k*(1-(i+.5)/12);g.fillRect(7220+i*10,o,10,u-o)}
    for(let i=0;i<7;i++){const w=34+i*37%60,x=((i*263+t*5)%(VW+500))-250+l,q=u-o;g.globalAlpha=(.05+.03*Math.sin(t*.7+i*2))*k;const X=Math.min(c-q*NEIG-w,Math.max(a>10000&&l<10060?a:a-q*NEIG,x));g.beginPath();g.moveTo(X,o);g.lineTo(X+w,o);g.lineTo(X+w+q*NEIG,u);g.lineTo(X+q*NEIG,u);g.fill()}g.globalCompositeOperation='source-over'}
   /* Schatten: schraege Bahnen hinter allem, was im Licht steht */
   g.fillStyle='#070a12';const S=(x,y,w,h,m=1)=>{if(x>r||x+w+h*NEIG<l||x>7340&&x<10000)return;for(const[z,al]of[[0,.26],[5,.2],[10,.18]]){if(w<=z*2)continue;g.globalAlpha=al*k*m;g.beginPath();g.moveTo(x+z,y);g.lineTo(x+w-z,y);g.lineTo(x+w-z+h*NEIG,y+h);g.lineTo(x+z+h*NEIG,y+h);g.fill()}};
   /* wo der Boden vor dem Schatten endet, faellt der Schatten in die Tiefe weiter, bis zur naechsten Wand */
   for(const d of ows)if(d.k==='dach'||d.k==='arkade'){const h=d.k==='dach'?d.hh:236,f=d.y+h;let e=d.weit;if(e===undefined){const b=solids.filter(q=>!q.nt&&Math.abs(q.y-f)<14&&q.x<d.x+d.w&&q.x+q.w>d.x).sort((p,q)=>q.x+q.w-p.x-p.w)[0],x=b?b.x+b.w:1e9,n=solids.filter(q=>!q.nt&&q.w>60&&q.x>=x-1&&q.x<x+900&&q.y<f+20&&q.y+q.h>f).sort((p,q)=>p.x-q.x)[0];let bt=1e9;for(const q of solids)if(!q.nt&&q.w>60&&q.y>f+20&&q.y<f+400&&q.x<x+120&&q.x+q.w>x+10)bt=Math.min(bt,q.y);e=d.weit=x<d.x+d.w+h*NEIG+240?[x,n?n.x:x+1200,bt]:0}
    if(e&&e[2]>1e8){/* ins Leere: verliert sich */if(u>f)for(let i=0;i<12;i++)S(d.x+(h-12+i*16)*NEIG,f+i*16,d.w,16,1-(i+.5)/12)}
    else if(e&&e[0]<r&&u>f){const y1=Math.min(u,e[2]);if(y1>f){g.save();g.beginPath();g.rect(e[0],f,Math.min(e[1],r+20)-e[0],y1-f);g.clip();S(d.x,d.y+12,d.w,y1-d.y-12);g.restore();g.fillStyle='#070a12'}}}
   for(const d of ows)if(d.k==='dach')S(d.x,d.y+12,d.w,d.hh-8);else if(d.k==='balkon'&&d.x<9000)S(d.x,d.y+16,d.w,374);else if(d.k==='arkade')S(d.x,d.y+10,d.w,d.x<4000?226:226);for(const s of solids)if(s.k==='statue')S(s.x+s.w*.5,s.y+8,s.w*.5,s.h-10),S(s.x+s.w,s.y+20,6,s.h-22);for(const e of foes)if(e.st==='stein')S(e.x-8,e.y-84,22,86);g.globalAlpha=1}
  /* tief unter dem Pflaster bleibt es dunkel, dort kommt kein Mond hin */
  if(k>.02){g.fillStyle='#16141e';const Tf=this.tief5||(this.tief5=[[-100,1660,508],...Array.from({length:14},(_,i)=>[1660+i*16,1676+i*16,508-84*ease((i+.5)/14)]),[1884,3658,424],...(FR.deep5||[]).filter(q=>q[0]>3000)]);for(const[a,c,y]of Tf){const x0=Math.max(l,a),w=Math.min(r,c)-x0;if(w<=0||u<y-120||a>=7340&&a<10000)continue;for(let i=0;i<10;i++){g.globalAlpha=(i+.5)/10*k*.9;g.fillRect(x0,y-120+i*12,w,12)}g.globalAlpha=.9*k;if(u>y)g.fillRect(x0,y,w,u-y)}g.globalAlpha=1}
  /* Strahl in der Halle */
  const B=(x0,y0,x1,y1,al)=>{g.globalCompositeOperation='lighter';for(const[w,a,c]of[[26,.1,'#a9c4c8'],[13,.22,'#c8dcd8'],[5,.6,'#f2f8ea']]){g.globalAlpha=a*al;g.fillStyle=c;if(Math.abs(x0-x1)<1)g.fillRect(x0-w/2,Math.min(y0,y1),w,Math.abs(y1-y0));else g.fillRect(Math.min(x0,x1),y0-w/2,Math.abs(x1-x0),w)}gi('pale',x1,y1,34,34,.5*al);g.globalCompositeOperation='source-over';g.globalAlpha=1};
  for(const q of LV.strahl)B(q[0],q[1],q[2],q[3],lim((k-.3)*2,0,1));if(l<7840&&r>7700&&LV.innen(cam.x,cam.y)){g.globalCompositeOperation='lighter';gi('pale',7773,-1092,70,70,.25+.5*k);g.globalCompositeOperation='source-over'}
  if(b.turm){const L=u-TQ.y+40,an=b.an_,y0=Math.max(TQ.y,o),y1=u,X=y=>TQ.x+an*(y-TQ.y),W=y=>10+34*lim((y-TQ.y)/Math.max(180,b.ty-TQ.y),0,1.4);g.globalCompositeOperation='lighter';for(const[f,a,c]of[[1.5,.07,'#a9c4c8'],[1,.14,'#c8dcd8'],[.45,.2,'#eef6ea']]){g.fillStyle=c;g.globalAlpha=a*(b.st_||0);const w0=W(y0)*f,w1=W(y1)*f;g.beginPath();g.moveTo(X(y0)-w0,y0);g.lineTo(X(y0)+w0,y0);g.lineTo(X(y1)+w1,y1);g.lineTo(X(y1)-w1,y1);g.fill()}g.globalCompositeOperation='source-over';g.globalAlpha=1}
  /* die Flamme leidet */if(P.sch>.05&&!P.dead){g.globalCompositeOperation='lighter';gi('pale',P.x+11,P.y+18,34,44,.55*P.sch);g.globalCompositeOperation='source-over'}
  for(const w of waters)if(w.tief&&w.x<r&&w.x+w.w>l&&w.y<u+60)for(let i=0;i<5;i++)gi('fog',w.x+((i*377+t*(12+i*4))%w.w),w.y+20+i%3*22,320,60,.3);
  /* Bluetenstaub */for(let i=0;i<26;i++){const s=.4+i%5*.2,px=((i*97.3+t*(6+i%6*3)-cam.x*(.3+s*.7))%(VW+80)+VW+80)%(VW+80)-40+Math.sin(t*.6+i)*14,py=((i*61.7-t*(5+i%7*2)-cam.y*(.3+s*.7))%(VH+40)+VH+40)%(VH+40)-20;g.globalAlpha=(.12+.3*k)*(.6+.4*Math.sin(t*1.3+i*2));g.fillStyle='#e8ead8';const q=1+s;g.fillRect(px+cam.x-VW/2,py+cam.y-VH*.58,q,q)}g.globalAlpha=1},
 kfoe(e,t){const A='kfoe',K=e.K,W=e.st==='wind'?1-Math.max(0,e.t)/(e.tm||K.wind):0,die=e.st==='die',q=.75-e.t,a=die?lim(e.t*2.6,0,1):1,y=e.y+FOOT,go=e.st==='walk'&&e.still<=.12;let f,rot=0,oy=0,x=e.x,n='m',H=100,sk=e.st==='stein'?e.sk||0:0;
  if(e.k==='moench'){f=die||e.st==='flinch'?7:e.st==='wind'?3:e.st==='hit'?4:e.st==='rest'?5:e.st==='stein'?(e.sf??(e.sf=[0,3,5,6][Math.floor(Math.random()*4)])):e.st==='idle'||e.st==='sleep'?6:go?1+Math.floor(e.walk/26)%2:0;if(e.st!=='stein')e.sf=undefined;if(e.st==='wind'){x-=e.face*7*ease(W);if(W>.6)x+=Math.sin(t*80)}if(e.st==='alert'&&e.t>.1)x+=Math.sin(t*90)*1.6}
  else{n='f';H=54;f=die||e.st==='flinch'?7:e.st==='wind'?3:e.st==='hit'?4:e.st==='rest'?5:e.st==='licht'&&LV.blk?.k>.5?[6,0][Math.floor(t*8+e.x)%2]:[0,1,2,1][Math.floor(t*11+e.x*.1)%4];oy=-e.hy-(e.st==='rest'?0:Math.sin(t*9+e.x)*3);if(e.st==='wind')x+=Math.sin(t*70)*1.5}
  if(die){rot=-Math.min(1.3,q*q*8);oy+=-10*Math.min(1,q*q*7)}if(e.st==='rise')oy=Math.max(0,e.t)*70;
  gi('rauch',x,y+oy-H*.5,H*.9,H*.92,(n==='m'?.62:.5)*a);light(x,y+oy-H*.5,H*1.4+20,.5*a);gi('dark',x,y-1,K.w*.95*(e.hy?.7:1),6,(e.hy>200?.1:.45)*a);g.save();if(e.st==='rise'){g.beginPath();g.rect(x-110,y-190,220,190);g.clip()}g.globalAlpha=a;g.translate(x,y+oy);g.scale(e.face,1);if(rot)g.rotate(rot);
  if(IMG[A]){spr(A,n+f);{g.globalAlpha=a*(n==='m'?.34*(1-sk):.36);g.globalCompositeOperation='lighter';spr(A,n+f);g.globalCompositeOperation='source-over'}if(e.flash>0){g.globalAlpha=a*(OPT.calm?.35:.85);spr(A,n+f,TINT[A])}}else{g.fillStyle=sk>0?'#dde':'#99a';g.fillRect(-K.w/2,-K.h,K.w,K.h)}g.restore();g.globalAlpha=1;if(n==='m'&&!die&&sk<=0&&e.st!=='rise'){/* unter der Binde glimmt es */const q=f===5?[10,-66]:f===6?[13,-58]:f===3?[12,-76]:f===4?[16,-78]:[8,-82],w=e.st==='wind'?1.5:1;g.globalCompositeOperation='lighter';gi('pale',x+e.face*q[0],y+oy+q[1],13*w,8*w,.75*a);g.globalCompositeOperation='source-over'}}};
