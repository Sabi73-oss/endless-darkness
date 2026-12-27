'use strict';
/* ---------- Level 2: Der Aschewald ----------
 Dein Feuer veraendert den Weg: Ranken brennen weg, verkohlte Baeume stuerzen als Bruecke,
 Kohlenmeiler tragen dich mit heisser Luft, trockene Bretter fangen Feuer. */
const AW={"FL":[[0,520,300,"e"],[520,760,250,"e"],[760,1050,300,"e"],[1050,1190,400,"t"],[1190,1520,300,"e"],[1520,1700,230,"e"],[1700,1980,150,"e"],[1980,2500,330,"t"],[2500,3050,150,"e"],[3050,3492,320,"t"],[3492,3900,150,"e"],[3900,4700,220,"e"],[4700,5350,-260,"e"],[5350,5560,-60,"t"],[5560,5680,-190,"e"],[5680,5900,-60,"t"],[5900,6500,-260,"e"],[6500,6800,-170,"e"],[6800,7440,-80,"e"],[7440,8000,-80,"e"],[8000,8250,0,"e"],[8250,8900,60,"e"],[8900,9176,0,"e"],[9176,9700,-330,"e"],[9700,10260,40,"t"],[10260,10400,-330,"e"],[10400,11000,40,"t"],[11000,11300,-330,"e"],[11300,12900,40,"t"],[12900,13200,-330,"e"],[13200,13520,-250,"e"],[13520,13960,40,"t"],[13960,14080,-250,"e"],[14080,14400,40,"t"],[14400,15200,-250,"e"],[15200,15560,-560,"e"],[15560,16126,-820,"e"],[16126,16900,-700,"e"],[16900,17400,-480,"e"],[17400,18120,-700,"e"],[18120,18300,-520,"e"],[18300,18480,-330,"e"],[18480,18880,-330,"e"],[18880,19380,-240,"e"],[19380,22260,-150,"e"]],"CE":[[7440,8000,-300],[8000,8940,-250]],"LE":[[5960,-640,166],[19760,-420,240]],"H":[17400,18060,-620,-480]};
const CPK={level:'cp',wald:'cp2',glocken:'cp3',berg:'cp4',kloster:'cp5'},STORY=()=>ROOM in CPK,VOICED=()=>ROOM==='prolog'||ROOM!=='level'&&STORY();
function buildWald(){LV=blank();LV.x0=0;LV.x1=22220;LV.rr=34;LV.fall=1200;LV.start=[90,258];sol(-600,-1400,600,2900,'e',{slick:1});sol(22280,-1400,500,2900,'e',{slick:1});const[H0,H1,HD,HB]=AW.H;
 for(const[a,b,y,k]of AW.FL){const wand=[4700,9176,15200,15560].includes(a)?{slick:1}:{};if(a===H0){sol(a,y,b-a,HD-y,'e',{slick:1});sol(H1,HD,b-H1,1600-HD,'e');sol(a,HB,H1-a,1600-HB,'e');continue}sol(a,y,b-a,1600-y,'e',wand);if(k==='t')LV.spikes.push(R(a+4,y-12,b-a-8,16))}
 for(const[a,b,y]of AW.CE)sol(a,-1500,b-a,1500+y,'e',{nt:1,slick:1});sol(7404,-1500,40,1200,'e',{nt:1,slick:1});
 for(const[x,y,w]of AW.LE)plat(x,y,w,'ledge');
 LV.areas=[{x:-600,n:'Aschewald',amb:[226,218,208]},{x:3900,n:'Bei den Meilern',amb:[222,210,198]},{x:7430,x1:9170,y:-420,n:'Die hohle Eiche',amb:[112,104,102]},{x:9170,n:'Glutschlucht',amb:[214,200,190]},{x:13210,n:'Rauchtal',amb:[204,194,190]},{x:H0+10,x1:H1+40,y:-640,n:'Die anderen',amb:[92,90,96]},{x:18500,n:'Köhlerdorf',amb:[206,196,190]},{x:20380,n:'Die letzte Feuerstelle',amb:[212,200,190]}].map(a=>({...a,fix:1,bg:0}));
 for(const[x,y]of[[3700,150],[6030,-260],[8340,60],[9430,-330],[11170,-330],[13060,-330],[14600,-250],[16260,-700],[17520,-700],[20300,-150]])shrine(x,y);
 for(const[x,y,h]of[[880,300,250],[6448,-260,250],[7960,-80,222],[12600,-330,250],[15800,-820,250],[H0+16,HB,HB-HD]])ent('ranke',x,y-h,{w:52,h,by:y});
 ent('baum',2984,150,{h:600,s:1.03});ent('baum',16836,-700,{h:634,s:1.1,morsch:1});
 for(const[x,y,top,v]of[[4530,220,-330],[5620,-190,-720,1],[15030,-250,-640],[15452,-560,-900,1],[17240,-480,-790,1],[14070+5580,-150,-500]])ent('meiler',x,y,{top,v:v?'schlot':'meiler'});
 LV.lifts=LV.ents.filter(e=>e.t==='meiler');
 for(let i=0;i<4;i++)plat(2000+i*125,150-(i===1||i===2?14:0),92,'cbrand',{t:0,sh:0,bo:330});
 for(const[x,y]of[[13552,-250],[13684,-268],[13822,-250],[14110,-254],[14250,-276]])plat(x,y,96,'cbrand',{t:0,sh:0,bo:46});
 LV.br={a:11300,b:12900,f:null,p:[]};for(const[a,n]of[[11300,6],[12300,6]])for(let i=0;i<n;i++)LV.br.p.push(plat(a+i*100,-330,100,'brand',{b:0}));
 ent('waffe',8560,60);ent('heart2',6070,-640);ent('rune',18010,HB,{id:2});ent('kind',14300+5580,-420);ent('npc',13640+5580,-240,{id:2,f:0});ent('door',16470+5580,-150);
 LV.balken=[9048,-186];LV.haken=[[9060,-180],[9880,-480],[10110,-480],[10570,-500],[10810,-480],[12100,-500]];
 foe('kraehe',1376,-28);foe('kroete',2790,150);foe('knecht',4260,220);foe('kraehe',4980,-556);foe('kroete',5240,-260);
 foe('knecht',6370,-260,{zl:30});foe('kraehe',6640,-466);foe('kroete',6990,-80);foe('knecht',7260,-80);
 foe('kraehe',12460,-520);
 foe('knecht',13470,-250,{zl:20});foe('kroete',14030,-250);foe('kraehe',14150,-470);foe('knecht',15000,-250,{zl:50});foe('kroete',15330,-560);foe('knecht',15880,-820);foe('kraehe',15660,-1108);foe('kroete',16750,-700);
 foe('knecht',17060,-480);foe('knecht',17330,-480,{zl:40});foe('knecht',17950,-700,{zl:40});foe('kraehe',18200,-818);
 foe('knecht',13500+5580,-240);foe('kroete',14200+5580,-150);foe('knecht',13980+5580,-150);foe('knecht',14300+5580,-150);
 LV.boss={x0:20450,x1:21770,y:-150,at:21220,trig:20700};
 LV.glut=AW.FL.filter(q=>q[3]==='t').map(q=>[q[0],q[1],q[2]]);LV.pools=[];LV.lamps=[];LV.decor=[];LV.backs=[];LV.rufe=[[260,'Hier war ich schon einmal.'],[8300,'Nimm ihn.'],[11210,'Lauf.'],[13530,'Nicht stehen bleiben.'],[17470,'Das sind nur die anderen.',1],[20140,'Sie lässt mich nicht los.']].map(([x,l,u])=>({x,l,u}));voice={l:'',t:0,q:[]};return LV}
/* ---------- Brennbares ---------- */
function burnRanke(e){if(e.burn)return;e.burn=.01;ton('brand',.36);addTrauma(.12);dust(e.x+26,e.by-60,16,'#ffb347',150,.8,-120)}
function fellBaum(e){if(e.burn)return;e.burn=.01;ton('brand',.34);dust(e.x,e.y-30,18,'#ffb347',140,.8,-120);addTrauma(.15)}
function lightMeiler(e){if(e.lit)return;e.lit=1;e.t0=0;ton('glutan',.46);addTrauma(.25);buzz(14);dust(e.x,e.y-80,34,'#ffb347',190,1,-160)}
function waldTargets(){const o=[];for(const e of LV.ents){if(e.t==='ranke'&&!e.gone&&!e.burn)o.push({x:e.x-8,y:e.y,w:e.w+16,h:e.h,o:e,hit(){burnRanke(e);return'soft'}});
  else if(e.t==='baum'&&!e.burn)o.push({x:e.x-20,y:e.y-120,w:44,h:120,o:e,hit(){fellBaum(e);return'soft'}});
  else if(e.t==='meiler'&&!e.lit)o.push({x:e.x-44,y:e.y-84,w:88,h:84,o:e,hit(){lightMeiler(e);return'soft'}})}return o}
const inLift=()=>{for(const e of LV.lifts||[])if(e.lit&&Math.abs(P.x+11-e.x)<48&&P.y+P.h<=e.y+2&&P.y+40>e.top-10)return e;return null};
function liftStep(dt){const e=inLift();P.lift=0;if(!e||P.slam||P.dead||P.homing||P.dash>0)return;if(P.ground&&!P.jumping&&P.vy>=0)return;const d=P.y+40-e.top,v=d>70?-470:-470*lim(d/70,-.2,1);P.vy+=(v-P.vy)*Math.min(1,dt*8);P.lift=1;P.jumping=false;P.hasDbl=true;P.fly=false}
/* Flammen am Boden: von der Koehlerin (tun weh) und deine Feuerspur (tut den anderen weh) */
let flecken=[];
function fleck(x,y,l,own,o={}){flecken.push({x,y,l,m:l,own,h:own?own:null,...o})}
function fleckenStep(dt){for(const f of flecken){f.l-=dt;if(f.vy){f.y+=f.vy*dt}if(Math.random()<.12)parts.push({x:f.x+(Math.random()-.5)*20,y:f.y-14,vx:0,vy:-40-Math.random()*40,l:.5,m:.5,c:Math.random()<.5?'#ffb347':'#ff6a1a',s:2.6,g:-30});
  if(f.own){for(const t of targets())if(!f.h.has(t.o)&&over(R(f.x-16,f.y-34,32,38),t)){f.h.add(t.o);t.hit(2,f.x,'side')}}
  else if(f.l>.12&&f.m-f.l>.1&&P.dash<=0&&over({x:P.x+5,y:P.y+6,w:P.w-10,h:P.h-6},R(f.x-12,f.y-26,24,26)))hurt(1,f.x)}
 flecken=flecken.filter(f=>f.l>0);if(flecken.length>70)flecken.splice(0,flecken.length-70)}
let spurSet=null;
function spurStep(){if(SAVE.up2!=='spur'||BARE)return;if(P.dash>0){if(!P.trail){P.trail=1;spurSet=new Set();P.trx=P.x-P.face*30}if(Math.abs(P.x-P.trx)>24){P.trx=P.x;fleck(P.x+11,P.y+P.h,.75,spurSet)}}}
function stamm(e){const x=e.x+16,w=e.h-30;if(e.morsch)plat(x,e.y-10,w,'stamm',{e});else sol(x,e.y-10,w,30,'stamm');nearT=0}
function stammBruch(o){const e=o.e;if(!e||P.x+11<e.x+40)return;o.off=true;e.weg=1;P.ground=false;P.on=null;P.stuck=P.lock=0;nearT=0;ton('baumfall',.48);addTrauma(.6);buzz(35);
 for(let i=0;i<46;i++)parts.push({x:e.x+20+Math.random()*(e.h-40),y:e.y-8+Math.random()*16,vx:(Math.random()-.5)*190,vy:-60-Math.random()*190,l:1.1+Math.random()*.5,m:1.5,c:['#2a211c','#3b2f27','#574639','#ff8a3a'][Math.random()*4|0],s:3+Math.random()*7,g:620})}
function slamLand(){if(SAVE.up2!=='sturz'||BARE)return;for(const d of[-1,1])fires.push({x:P.x+11+d*20,y:P.y+22,d,l:.55,h:new Set(),boden:1});ton('welle',.42);addTrauma(.2)}
/* Brennende Bruecke: das Feuer jagt dich von hinten */
function bruecke(dt){const b=LV.br;if(!b)return;if(b.f===null){if(P.ground&&P.on?.k==='brand'&&P.x>b.a+110){b.f=b.a-170;ton('brand',.38);addTrauma(.3);ton('stamm',.3)}return}
 if((P.gone||P.dead)&&!b.rs)b.rs=1;if(b.rs&&!P.gone&&!P.dead){b.rs=0;if(P.x<b.a+60){b.f=null;for(const q of b.p){q.b=0;q.off=false;q.fall=0}nearT=0;return}}
 if(!b.rs&&b.f<b.b+200)b.f+=dt*(P.x-b.f>520?330:238);
 for(const q of b.p){if(!q.b&&q.x+30<b.f){q.b=.01;ton('docht',.24,.75)}if(q.b){q.b+=dt;if(Math.random()<.2)parts.push({x:q.x+Math.random()*q.w,y:q.y,vx:(Math.random()-.5)*20,vy:-60-Math.random()*50,l:.7,m:.7,c:Math.random()<.5?'#ffb347':'#ff6a1a',s:3,g:-40});if(q.b>.75&&!q.off){q.off=true;nearT=0;q.fall=.01;dust(q.x+50,q.y+8,12,'#4a3a30',140,.8);ton('brett',.3)}if(q.fall)q.fall+=dt}}}
/* Die Kerzen der Sitzenden: jede geht an, wenn man an ihr vorbeikommt */
const DOCHT=[[17457,-484],[17524.4,-485],[17592.3,-487],[17656,-487],[17722.5,-484],[17788.8,-486],[17853.8,-482],[17920.5,-479]];
function docht(dt){const D=LV.docht||(LV.docht=DOCHT.map(([x,y],i)=>({x,y,i,a:0}))),px=P.x+11;if(px<17100||px>18200)return;
 const drin=!P.dead&&!P.gone&&P.y>-625&&P.y<-420,vx=LV.dochtX??px;for(const k of D){if(!k.on&&drin&&k.x>Math.min(vx,px)-15&&k.x<Math.max(vx,px)+15){k.on=1;ton('docht',.3,.92+k.i*.035);for(let i=0;i<5;i++)parts.push({x:k.x,y:k.y,vx:(Math.random()-.5)*50,vy:-20-Math.random()*70,l:.5,m:.5,c:i%2?'#ffb347':'#fff0c4',s:1.4+Math.random(),g:60})}
  if(k.on)k.a=Math.min(1,k.a+dt*2.2);if(k.on&&Math.random()<dt*.5)parts.push({x:k.x,y:k.y-7,vx:(Math.random()-.5)*8,vy:-22,l:.7,m:.7,c:'#ffb347',s:1.3,g:-8})}LV.dochtX=drin?px:undefined}
function waldStep(dt){if(LV.lifts&&Math.random()<dt*2.6)noise(.018+Math.random()*.03,1700+Math.random()*1800,.012+Math.random()*.03,'bandpass');if(ROOM!=='wald')return;bruecke(dt);docht(dt);sinceV+=dt;
 for(const v of LV.rufe)if(!v.s&&P.x>v.x&&(!v.u||P.y>-640)&&!P.dead&&!frozen&&!talk.on){if(P.x>v.x+700)v.s=1;else if(sinceV>5){v.s=1;sinceV=0;voice.q.push(v.l)}}
 if(voice.t>0)voice.t-=dt;else if(voice.q.length&&!talk.on&&areaT<=.4){voice.l=voice.q.shift();voice.m=voice.t=2.7+voice.l.length*.06;vox(voice.l)}
 for(const e of LV.ents){const d=Math.abs(e.x-P.x-11);if(d>1100)continue;
  if(e.t==='ranke'&&!e.gone){if(!e.burn&&P.dash>0&&over({x:P.x-10,y:P.y,w:P.w+20,h:P.h},{x:e.x,y:e.y,w:e.w,h:e.h}))burnRanke(e);
   if(e.burn){e.burn+=dt;if(Math.random()<.8)parts.push({x:e.x+Math.random()*e.w,y:e.by-Math.random()*e.h*.9,vx:(Math.random()-.5)*40,vy:-70-Math.random()*90,l:.8,m:.8,c:['#ffd27a','#ffb347','#ff6a1a','#6a605a'][Math.random()*4|0],s:3+Math.random()*2,g:-50});if(e.burn>.55&&!e.s.off){e.s.off=true;nearT=0;zonenNeu()}if(e.burn>1.25){e.gone=1;for(let i=0;i<20;i++)parts.push({x:e.x+Math.random()*e.w,y:e.by-Math.random()*e.h*.6,vx:(Math.random()-.5)*50,vy:-10-Math.random()*30,l:1.6,m:1.6,c:'#8a827c',s:2.6,g:26})}}}
  if(e.t==='baum'&&e.burn&&!e.liegt){e.burn+=dt;if(e.burn<1&&Math.random()<.7)parts.push({x:e.x+(Math.random()-.5)*26,y:e.y-66-Math.random()*36,vx:(Math.random()-.5)*30,vy:-60-Math.random()*60,l:.7,m:.7,c:Math.random()<.5?'#ffb347':'#ff6a1a',s:3.4,g:-40});
   if(e.burn>.8){if(!e.kn){e.kn=1;ton('stamm',.44)}e.v=(e.v||.12)+dt*(1.3+3.1*Math.sin(e.a||0));e.a=(e.a||0)+e.v*dt;if(e.a>=1.571){e.a=1.571;e.liegt=1;ton('baumfall',.55);addTrauma(.75);buzz(40);stamm(e);for(let i=0;i<5;i++)dust(e.x+60+i*110,e.y-6,10,'#b8b0a8',190,.9);for(const f of foes)if(f.x>e.x&&f.x<e.x+e.h&&Math.abs(f.y-e.y)<60)hitFoe(f,6,e.x,'slam');if(P.x>e.x&&P.x<e.x+e.h&&P.y+P.h>e.y-12&&P.y<e.y)P.y=e.y-10-P.h}}}
  if(e.t==='meiler'&&e.lit){e.t0+=dt;if(Math.random()<.55){const u=Math.random();parts.push({x:e.x+(u-.5)*74,y:e.y-70-Math.random()*60,vx:(Math.random()-.5)*16,vy:-240-Math.random()*160,l:1.5,m:1.5,c:u<.4?'#ffd9a0':u<.7?'#ff9a4a':'#b9aca0',s:1.8+Math.random()*1.6,g:0})}}
  if(e.t==='waffe'&&!e.gone&&d<30&&Math.abs(e.y-P.y-P.h)<60&&P.ground&&!P.dead){e.gone=1;SAVE.kette=true;SAVE.cur='kette';saveNow();hitStop(.12);addTrauma(.4);buzz(30);ton('eisen',.36,.8);ton('fund',.44,.9,.08);dust(e.x,e.y-44,34,'#ffb347',210,1,-60);LV.wT=6;
    say('Schürhaken',['Am Griff sind schon Rillen. Von anderen Fingern.'],()=>{LV.falle=.6})}
  if(e.t==='kind'&&!e.gone){if(!e.weg&&d<150&&Math.abs(e.y-P.y-P.h)<90&&!P.dead){e.weg=.01;ton('geist',.26)}if(e.weg){e.weg+=dt;if(e.weg>1.5&&!e.gab){e.gab=1;for(let i=0;i<10;i++)floaters.push({x:e.x,y:e.y-24,vx:(Math.random()-.5)*260,vy:-60-Math.random()*150,t:-i*.09})}if(e.weg>2.6)e.gone=1}}
  if(e.t==='heart2'&&!e.gone&&d<34&&Math.abs(e.y-P.y-P.h)<60&&!P.dead){e.gone=1;SAVE.heart2=true;SAVE.hpMax=Math.min(7,SAVE.hpMax+1);P.max=SAVE.hpMax;P.hp=P.max;hitStop(.1);dust(e.x,e.y-40,40,'#ffb347',220,1.1,-80);ton('fund',.44);say('Herzkohle',['Noch warm.']);saveNow()}}
 if(LV.wT>0)LV.wT-=dt;
 /* nach dem Fund stehen zwei Knechte aus der Asche auf: das Eisen will probiert werden */
 if(LV.falle>0){LV.falle-=dt;if(LV.falle<=0){LV.falle=0;for(const[x,f]of[[8780,-1],[8400,1]])spawnFoe({k:'knecht',x,y:60,f,rise:1});ton('v_knecht',.32);addTrauma(.2)}}}
/* ---------- Gegner im Aschewald ----------
 Knecht: haelt einen Rindenschild vor sich. Von hinten, von oben, oder der schwere Hieb mit dem Schuerhaken schlaegt ihm den Schild weg.
 Kroete: blaeht sich auf und spuckt Glut im Bogen. Kraehe: hockt im Baum, kreist, stoesst herab. */
Object.assign(KIND,{knecht:{hp:10,w:30,h:66,speed:58,range:84,wind:.66,hit:.15,rest:1.05,dmg:1,see:340},
 kroete:{hp:5,w:42,h:32,speed:0,range:400,wind:.72,hit:.18,rest:1.25,dmg:1,see:400},
 kraehe:{hp:3,w:34,h:26,speed:150,range:330,wind:.55,hit:.7,rest:1.15,dmg:1,see:360}});
const WALDCOL={knecht:'#6a5a4c',kroete:'#7a6a58',kraehe:'#3a3436'},WALDPUSH={knecht:95,kroete:60,kraehe:220},WALDDROP={knecht:2,kroete:1,kraehe:1};
VOICE.knecht=()=>{ton('v_knecht',.28)};VOICE.kroete=()=>{ton('v_kroete',.28)};VOICE.kraehe=()=>{for(let i=0;i<2;i++){if(!i)ton('v_kraehe',.26)}};
const schildWeg=e=>{e.ohne=1;ton('holzbruch',.44);LV.schilde=LV.schilde||[];LV.schilde.push({x:e.x+e.face*22,y:e.y-34,vx:(P.x+11-e.x)*1.1,vy:-330,r:0,l:3,g:e.y})};
/* Schild: gibt true zurueck, wenn der Schlag abprallt */
function schild(e,fx,how){if(e.k!=='knecht'||e.ohne||how!=='side'||e.st==='rest'||e.st==='rise'||e.st==='flinch')return false;const vorn=(fx-e.x)*e.face>0;if(!vorn)return false;
 if(kette()&&P.combo===3||ham()){if(e.st!=='sprung'){e.st='flinch';e.t=.55;e.stg=1.2}e.flash=.08;hitStop(.08);addTrauma(.3);buzz(18);schildWeg(e);return true}
 e.schildT=.16;e.awake=true;if(e.st==='sleep'||e.st==='idle')e.st='alert',e.t=.3;hitStop(.03);addTrauma(.12);ton('schild',.42);for(let i=0;i<6;i++)parts.push({x:e.x+e.face*24,y:e.y-38,vx:e.face*(60+Math.random()*160),vy:-60-Math.random()*120,l:.35,m:.35,c:i%2?'#c9a878':'#ffc27a',s:2.4,g:500});P.vx=-P.face*210;P.lock=Math.max(P.lock,.1);return true}
function waldFoe(e,dt,px,py,see0){const K=e.K,dx=px-e.x,ad=Math.abs(dx),dir=dx>=0?1:-1;
 if(e.k==='kroete'){const see=!P.dead&&!P.gone&&!(schonT>0)&&ad<K.see&&Math.abs(py-e.y)<260;
  if(e.st==='flinch'){if(e.t<=0){e.st='walk';e.cd=Math.max(e.cd,.35)}}
  else if(e.st==='wind'&&e.hop){if(e.t>.12)e.face=dir;if(e.t<=0){e.st='hit';e.t=e.ht=.5;ton('sprung',.28,.75)}}
  else if(e.st==='hit'&&e.hop){const q=1-e.t/e.ht;e.hy=Math.sin(Math.min(1,q)*3.14)*50;if(e.t<=0){e.hy=0;e.hop=0;e.hopL=e.age+.3;e.st='rest';e.t=1.15;thud(.6);addTrauma(.18);dust(e.x,e.y,9,'#b8b0a8',130,.45);wave(e.x+24,e.y,1,200,.42,24);wave(e.x-24,e.y,-1,200,.42,24);return 0}return e.face*250}
  else if(e.st==='wind'){e.face=dir;if(e.t<=0){e.st='hit';e.t=K.hit;const n=1,x=e.x+e.face*18,y=e.y-26,T=lim(ad/330,.62,1.05),G=640;shots.push({x,y,vx:lim(dx/T,-420,420),vy:lim((py-14-y-.5*G*T*T)/T,-640,120),g:G,coal:1,l:3,e});ton('kohle',.3,1.15)}}
  else if(e.st==='hit'){if(e.t<=0){if(!e.zwei&&see){e.zwei=1;e.st='wind';e.t=.4}else{e.zwei=0;e.st='rest';e.t=K.rest}}}
  else if(e.st==='rest'){if(e.t<=0){e.st='walk';e.cd=.5}}
  else{e.st='walk';if(see){e.face=dir;if(e.cd<=0&&tokenT<=0&&ad<104&&Math.abs(py+20-e.y)<70){e.hop=1;wind(e);e.t=.5}else if(e.cd<=0&&tokenT<=0&&ad>46&&Math.abs(e.x-cam.x)<VW/2+10)wind(e)}}return 0}
 /* Kraehe */
 if(e.hx0===undefined){e.hx0=e.x;e.hy0=e.y;e.wx=0;e.wy=0}
 const near_=!P.dead&&!P.gone&&!(schonT>0)&&Math.hypot(dx,py-e.y+20)<K.see+(e.awake?170:0);let tx=e.x,ty=e.y,sp=0;
 if(e.st==='flinch'){if(e.t<=0)e.st='walk'}
 else if(e.st==='idle'||e.st==='sleep'){if(near_){e.st='alert';e.t=.4;e.awake=true;e.face=dir;VOICE.kraehe()}}
 else if(e.st==='alert'){if(e.t<=0){e.st='walk';e.cd=.7;for(let i=0;i<5;i++)dust(e.x,e.y-10,1,'#2c2628',70,.7)}}
 else if(e.st==='walk'){const s=e.side||(e.side=dx>0?-1:1);tx=px+s*150+Math.sin(e.age*1.7)*30;ty=P.y-86+Math.sin(e.age*2.6)*16;sp=2.6;e.face=dir;if(!near_&&Math.hypot(e.x-e.hx0,e.y-e.hy0)>520||P.dead){tx=e.hx0;ty=e.hy0;if(Math.hypot(tx-e.x,ty-e.y)<14){e.st='idle';e.awake=false}}
  else if(e.cd<=0&&tokenT<=0&&ad<240&&ad>70&&Math.abs(e.x-cam.x)<VW/2-20){wind(e);e.bx=e.x-dir*26;e.by=e.y-24}}
 else if(e.st==='wind'){e.face=dir;tx=e.bx;ty=e.by;sp=5;if(e.t<=0){e.st='hit';e.t=K.hit;const l=Math.hypot(dx,py+14-e.y)||1,T=Math.max(.2,l/470);e.wx=dx/T;e.wy=lim((py+14-e.y)/T+280*T,-200,660);ton('schlagG',.24,1.3)}}
 else if(e.st==='hit'){e.wy-=560*dt;e.x+=e.wx*dt;e.y+=e.wy*dt;const f=near.find(s=>!s.off&&e.x>s.x&&e.x<s.x+s.w&&e.y>s.y-6&&e.y<s.y+60);if(f){e.y=f.y-6;e.wy=Math.min(e.wy,-120)}if(Math.random()<.4)parts.push({x:e.x,y:e.y-10,vx:0,vy:-20,l:.5,m:.5,c:Math.random()<.5?'#ff8a3a':'#4a4044',s:2.6,g:0});if(e.t<=0){e.st='rest';e.t=K.rest;e.side=e.x<px?-1:1}}
 else if(e.st==='rest'){tx=e.x+e.face*30;ty=P.y-10+Math.sin(e.age*5)*6;sp=1.2;if(e.t<=0){e.st='walk';e.cd=1.1}}
 if(sp){e.x+=(tx-e.x)*Math.min(1,dt*sp);e.y+=(ty-e.y)*Math.min(1,dt*sp)}return 0}
/* ---------- Die Koehlerin ----------
 Harke fegen (springen), Harke schmettern (weg), Glut werfen (zurueckschlagen), Feueratem (hinter sie oder in die Luft),
 Ausbruch (Glut regnet). Nach dem Feueratem ist ihr Meiler leer: dann gehoert sie dir. */
function kInit(){const A=LV.boss;if(!A.h)A.h=[sol(A.x0-40,A.y-620,34,620,'hedge',{hedge:1,off:true,slick:1}),sol(A.x1+6,A.y-620,34,620,'hedge',{hedge:1,off:true,slick:1})];for(const h of A.h)h.off=true;
 hiebe=[];boss={kind:'k',pt:0,x:A.at,y:A.y,f:-1,hip:-20,st:'sleep',t:0,tm:0,hp:126,max:126,flash:0,shake:0,ph:1,done:false,A,age:0,walk:0,cd:.7,last:'',poke:0,al:1,sq:1,fr:'kn',glow:.15,combo:0,lamps:[],eruptCd:6,breathCd:5,jet:0,n:0}}
const K_OPEN=['spent','rest'];
function kHit(d,fx,how){const b=boss,hinten=(fx-b.x)*b.f<0,open=b.st==='spent'||b.st==='breath'&&hinten;if(open)d=d>1?3:2;else if(b.st==='rest')d=2;else if(how==='side'||how==='slam')d=1;if(!K_OPEN.includes(b.st))b.poke++;b.hp-=d;b.flash=.1;b.shake=.14;hitStop(d>1?.07:.045);addTrauma(d>1?.3:.16);buzz(d>1?16:9);cutSound(d>1);const x=lim(P.x+11+P.face*(kette()?66:40),b.x-34,b.x+34),y=how==='up'?b.y-70:lim(P.y+14,b.y-130,b.y-20);
 cuts.push({x,y,a:how==='up'?-1.4:how==='side'?(P.combo===2?-.45:.5):1.5,l:.14,m:.14,b:d>1});for(let i=0;i<9;i++)parts.push({x,y,vx:(Math.random()-.5)*300,vy:-60-Math.random()*190,l:.6,m:.6,c:i%3?'#5a4438':'#ffb347',s:2+Math.random()*3,g:560});
 if(b.hp<=0&&b.st!=='dead'){b.st='dead';b.t=0;b.n=0;b.jet=0;waves=[];shots=[];flecken=[];if(ROOM==='wald'){SAVE.boss2=true;saveNow()}addTrauma(.8);hitStop(.18);buzz(60);groan(96,1.9,.13);musicMode('sieg')}return'boss'}
const kBox=()=>R(boss.x-40,boss.y-150,80,150);
function kAct(c,q=1){const b=boss,k=(b.ph===3?.85:b.ph===2?.93:1)*q;b.last=c;if(c==='sweep'){bossAct('sweepW',.78*k);ton('knurr',.3)}else if(c==='smash'){bossAct('smashW',.86*k);groan(84,.6,.1)}else if(c==='coal'){bossAct('coalW',.8*k);ton('docht',.3,.65)}
 else if(c==='breath'){b.breathCd=8.5;bossAct('breathW',1.05);groan(64,1,.1);ton('zug',.34,.8)}else if(c==='erupt'){b.eruptCd=11;bossAct('eruptW',.95);groan(58,1.1,.13)}}
/* gemalte Treffer und Fegespuren */
let hiebe=[];function hieb_(k,x,y,f,h){hiebe.push({k,x,y,f,h,t:0})}
function kStep(dt){boss.pt-=dt;for(const q of hiebe)q.t+=dt;hiebe=hiebe.filter(q=>q.t<.5);const b=boss,A=b.A,px=P.x+11,dx=px-b.x,ad=Math.abs(dx),dir=dx>=0?1:-1,y=b.y;b.t-=dt;b.cd-=dt;b.flash-=dt;b.shake-=dt;b.eruptCd-=dt;b.breathCd-=dt;b.age+=dt;b.sq+=(1-b.sq)*Math.min(1,dt*13);const k=b.tm?1-Math.max(0,b.t)/b.tm:1,fr=n=>{if(b.fr!==n){b.pf=b.fr;b.pt=.08;b.fr=n;b.sq=.95}},mv=v=>{const o=b.x;b.x=lim(b.x+v*dt,A.x0+80,A.x1-80);return Math.abs(b.x-o)};
 const G=(v,s=4)=>b.glow+=(v-b.glow)*Math.min(1,dt*s);
 if(Math.random()<.16+b.glow*.4)parts.push({x:b.x-b.f*42,y:y-168,vx:-b.f*8+(Math.random()-.5)*14,vy:-40-Math.random()*40,l:1.5,m:1.5,c:b.glow>.6&&Math.random()<.6?'#ff9a4a':'#7d7672',s:3+Math.random()*3,g:-10});
 if(b.st==='sleep'){fr('kn');b.glow=.15+.05*Math.sin(b.age*2);if(P.x>A.trig&&!P.dead&&P.ground){for(const h of A.h)h.off=false;nearT=0;bossAct('wake',2.3);nameT=3.4;musicMode('boss');groan(70,1.7,.12);buzz(30)}return}
 if(b.st==='wake'){b.f=dir;fr(k<.45?'kn':'idle');G(k>.4?.7:.2,3);if(k>.45&&!b.n){b.n=1;thud(1);addTrauma(.3);ton('glutan',.34)}if(b.t<=0){bossAct('walk',.2);b.cd=.3}return}
 if(b.st==='dead'){if(talk.on)return;b.t+=2*dt;const q=b.t;fr(q<.5?'br':'kn');G(0,1.5);
  if(q>1.9&&!b.said){b.said=1;if(!P.dead)say('Köhlerin',['Ich habe doch nur nachgelegt.','Damit die Kleinen nicht frieren.']);return}
  if(q>2.6&&!b.gave){b.gave=1;flameAt(b.x-b.f*38,y-80,y-112);bflame.st='rise';addTrauma(.25);ton('schale',.42);dust(b.x-b.f*38,y-120,30,'#ffd27a',200,1.1,-90)}
  if(q>3.4){b.al=Math.max(0,1-(q-3.4)/2.2);if(b.al>0&&Math.random()<.9)parts.push({x:b.x+(Math.random()-.5)*80,y:y-Math.random()*130,vx:30+Math.random()*40,vy:-14-Math.random()*30,l:2.4,m:2.4,c:Math.random()<.35?'#ffb36a':'#a59c95',s:2.4+Math.random()*2.6,g:-6})}
  if(b.done&&ROOM==='boss2'&&!P.dead&&(b.fin-=dt)<=0)finish();return}
 const ph=b.hp<=b.max*.36?3:b.hp<=b.max*.7?2:1;b.ph=Math.max(b.ph,ph);
 const rest=(t,f)=>{if(b.combo>0&&!P.dead){b.combo--;b.f=dir;const o=(ad<190?['sweep','smash']:['coal','smash']).filter(q=>q!==b.last);kAct(o[Math.floor(Math.random()*o.length)],.74);return}bossAct('rest',t);b.rf=f};
 switch(b.st){
 case'walk':{G(.35);if(P.dead){fr('idle');return}if(dir!==b.f&&ad>18){bossAct('turn',.24);return}
  const want=ad>150?1:ad<78?-1:0,sp=(b.ph===3?96:b.ph===2?82:68)*(want<0?.8:1);if(want){b.walk+=mv(b.f*want*sp);fr(Math.floor(b.walk/34)%2?'w1':'w0')}else fr('w0');
  if(b.cd>0)return;
  if(b.poke>3){b.poke=0;b.combo=0;if(ad<150){bossAct('back',.34);ton('knurr',.3)}else kAct(b.breathCd<=0?'breath':'coal',.8);return}
  if(b.ph>1&&b.eruptCd<=0){b.combo=0;kAct('erupt');return}if(b.breathCd<=0&&ad>90&&ad<440){b.combo=0;kAct('breath');return}
  const L=ad<160?['sweep','smash','sweep']:ad<320?['sweep','coal','smash']:['coal','coal'];const Q=L.filter(q=>q!==b.last),c=Q.length?Q[Math.floor(Math.random()*Q.length)]:L[0];b.combo=c==='coal'?0:b.ph===3?(Math.random()<.65?2:1):b.ph===2&&Math.random()<.6?1:0;kAct(c);return}
 case'turn':fr('w1');if(b.t<=0){b.f=dir;bossAct('walk',.1)}return;
 case'back':fr('h0');mv(-b.f*560*Math.min(1,b.t/.16));if(Math.random()<.5)dust(b.x,y,1,'#b8b0a8',90,.4);if(b.t<=0){b.f=dir;kAct('smash',.7)}return;
 case'sweepW':fr(k<.16?'w0':'s0');G(.5);if(b.t>.24)b.f=dir;if(ad>120)mv(b.f*165);if(b.t<=0){bossAct('sweep',.19);hieb_('feg',b.x+b.f*72,y,b.f,78);ton('schlagG',.44,.8);ton('feuer',.2,.9)}return;
 case'sweep':fr(k<.34?'s1':'s2');mv(b.f*250);bhit(-30,150,40,0);if(Math.random()<.9)dust(b.x+b.f*(60+Math.random()*110),y,1,'#c4bcb2',150,.5);if(b.t<=0){if(b.ph>1)wave(b.x+b.f*150,y,b.f,300,1.1,32);rest(.85,'s')}return;
 case'smashW':fr(k<.14?'w0':'m0');G(.5);if(b.t>.22)b.f=dir;if(b.t>.2&&ad>110)mv(b.f*165);if(b.t<=0){bossAct('smash',.12);ton('schlagG',.44,.7)}return;
 case'smash':fr(k<.42?'m1':'m2');if(k>.3)bhit(30,158,168,0);if(b.t<=0){thud(1.3);addTrauma(.6);buzz(24);const x=b.x+b.f*122;dust(x,y,9,'#b8b0a8',230,.7);hieb_('imp',x,y,b.f,b.ph===3?128:112);wave(x+b.f*18,y,b.f,b.ph===3?345:300,1.5,36);if(b.ph===3)wave(b.x-b.f*50,y,-b.f,270,1.3,32);rest(1.05,'m')}return;
 case'coalW':fr(k<.46?'c0':'c1');G(.8);b.f=dir;if(Math.random()<.4)parts.push({x:b.x-b.f*70,y:y-118,vx:0,vy:-40,l:.5,m:.5,c:'#ffb347',s:3,g:-20});if(b.t<=0){bossAct('coal',.3);const n=b.ph+2,x=b.x+b.f*48,y0=y-128;for(let i=0;i<n;i++){const T=.78+i*.13,tx=px+(i-(n-1)/2)*96+P.vx*.18,g_=720;shots.push({x,y:y0,vx:lim((tx-x)/T,-760,760),vy:(y-16-y0-.5*g_*T*T)/T,g:g_,coal:1,l:3.4,fl:b.ph>1?1.5:.9})}ton('kohle',.4)}return;
 case'coal':fr('c2');if(b.t<=0){bossAct('rest',.7);b.rf='w0'}return;
 /* Feueratem: laeuft am Boden entlang nach vorn. Hinter ihr ist es sicher, und dort liegt der Meiler */
 case'breathW':fr(k<.1?'w0':'b0');G(1.1,3);if(b.t>.5)b.f=dir;if(b.t<=0){bossAct('breath',b.ph===3?2.1:1.8);b.jet=60;ton('feueratem',.46);addTrauma(.3)}return;
 case'breath':{fr(Math.floor(b.age*5)%2?'b1':'b2');G(1.15);b.jet=Math.min(b.jet+dt*500,430);mv(-b.f*10);if(k<.92)bhit(44,44+b.jet,70,0);addTrauma(dt*.9);
  if(Math.random()<.5){const u=Math.random();parts.push({x:b.x+b.f*(60+u*b.jet),y:y-30-Math.random()*50,vx:b.f*(160+Math.random()*200),vy:-40-Math.random()*90,l:.45,m:.45,c:['#ffe2a0','#ffb347','#ff6a1a'][Math.random()*3|0],s:3+Math.random()*4,g:-60})}
  if(b.t<=0){b.jet=0;for(let i=0;i<4;i++)fleck(b.x+b.f*(110+i*105),y,.7+Math.random()*.4);bossAct('spent',b.ph===3?1.9:2.2);groan(90,1,.1)}return}
 case'spent':fr(k<.1||b.t<.3?'b3':'kn');G(0,5);if(b.t<=0){bossAct('walk',.2);b.cd=.35;b.poke=0}return;
 /* Ausbruch: der Meiler wirft Glut in den Himmel, dann kommt sie zurueck */
 case'eruptW':fr('b0');G(1.2,3);b.shake=.1;if(b.t<=0){bossAct('erupt',b.ph===3?3:2.6);thud(1.2);addTrauma(.6);hieb_('imp',b.x-b.f*30,y,b.f,90);for(let i=0;i<26;i++)parts.push({x:b.x-b.f*42,y:y-168,vx:(Math.random()-.5)*340,vy:-420-Math.random()*380,l:1,m:1,c:i%2?'#ffb347':'#ff6a1a',s:4,g:260});b.rn=0}return;
 case'erupt':{fr('br');G(.9);b.rn-=dt;if(b.rn<=0&&k<.9){b.rn=b.ph===3?.17:.23;const w=VW/2-40,x=Math.random()<.34?px+(Math.random()-.5)*120:lim(cam.x+(Math.random()-.5)*2*w,A.x0+20,A.x1-20);shots.push({x,y:y-440,vx:(Math.random()-.5)*30,vy:150,g:190,coal:1,l:4,fl:.7})}if(b.t<=0){bossAct('spent',1.5)}return}
 case'rest':{const q=1-b.t/(b.tm||1);fr(b.t<.2?'w0':b.rf==='s'?(q<.12?'s2':q<.5?'s3':'idle'):b.rf==='m'?(q<.42?'m2':'m3'):b.rf||'w0')}G(.25);if(b.t<=0){bossAct('walk',.2);b.cd=b.ph===3?.12:b.ph===2?.26:.42}return}}
/* ---------- Zeichnen ---------- */
const WALDART={
 wimg(n,x,y,h,o={}){const m=FR.wald[n],im=IMG.wald;if(!im||!m)return;const w=o.w||h*m[2]/m[3];g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);if(o.fl)g.scale(-1,1);g.globalAlpha*=o.a??1;g.drawImage(im,m[0],m[1],m[2],m[3],-w/2+(o.dx||0),-h+(o.dy||0),w,h);g.restore()},
 /* Flamme mit Fuss am Boden */
 feuer(x,y,h,t,a=1,l=1){const m=FR.lmann.flam;if(!m||!IMG.lmann||a<=.02)return;const w=h*m[2]/m[3]*.92;g.save();g.translate(x,y+h*.07);g.transform((Math.sin(x*7)>0?1:-1)*(1+Math.sin(t*9+x)*.05),0,Math.sin(t*6+x*.7)*.12,1+Math.sin(t*13+x)*.09,0,0);g.globalAlpha=a;g.drawImage(IMG.lmann,m[0],m[1],m[2],m[3],-w/2,-h,w,h);g.restore();g.globalAlpha=1;if(l)light(x,y-h*.4,h*2.6,.8*a)},
 bogen(r,a0,a1,th,fire,al){if(a1-a0<.05)return;const n=30,cr=(R0,z0,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<=n;i++){const q=a0+(a1-a0)*i/n;g[i?'lineTo':'moveTo'](Math.cos(q)*R0,Math.sin(q)*R0)}for(let i=n;i>=0;i--){const u=i/n,q=a0+(a1-a0)*u,w=u*6.2%1,z=z0*Math.sin(Math.PI*Math.pow(u,.6))+(u<.95?z0*.35*(1-u)*Math.pow(w,1.8)*Math.min(1,u*6):0);g.lineTo(Math.cos(q)*(R0-z),Math.sin(q)*(R0-z))}g.fill()};g.globalAlpha=al;cr(r+3,th+5,'rgba(16,9,7,.85)');cr(r+1,th,fire?'#f0641c':'#a9643c');cr(r,th*.66,fire?'#ffb347':'#e6c08e');cr(r-1,th*.3,'#fff6df');g.globalAlpha=1},
 /* Spuren der gluehenden Spitze */
 ketteSchlag(){const a=P.atkAge,big=P.combo===3,F=P.face,x=ix()+11,y=iy()+45,T=big?.24:.17,s0=big?.1:P.combo===2?.055:.04,k=lim((a-s0)/T,0,1);if(!(P.atk>-.1)||k<=0||k>=1)return;const al=k<.4?1:1-(k-.4)/.6,fire=SAVE.lflame,st=(L,w,q)=>{/* Stichspur: vorn breit, hinten Flammenfetzen */for(const[c,b,o]of[['rgba(16,9,7,.85)',w+4,3],[fire?'#f0641c':'#a9643c',w,0],[fire?'#ffb347':'#e6c08e',w*.6,-5],['#fff6df',w*.26,-10]]){g.fillStyle=c;g.beginPath();const Q=L*q+(w-b)*2;g.moveTo(L+o,0);g.quadraticCurveTo(L-10,-b*.9,L-26,-b);g.quadraticCurveTo(L-40,-b*.75,Q+14,-b*.45);g.lineTo(Q-4,-b*.7);g.lineTo(Q+6,-b*.08);g.lineTo(Q-12,b*.1);g.lineTo(Q+10,b*.42);g.quadraticCurveTo(L-44,b*.7,L-30,b);g.lineTo(L-34,b*1.5);g.quadraticCurveTo(L-14,b*1.1,L+o,0);g.fill()}};
  g.save();g.globalAlpha=al;
  if(P.adir==='up'){g.translate(x+F*2,y);g.rotate(-1.5708);st(106,6.5,.36+k*.4)}
  else if(P.adir==='side'&&P.combo<2){const Y=P.ground?-41:-45;g.translate(x,y+Y);g.scale(F,1);st(P.ground?90:82,6,.32+k*.42)}
  else if(P.adir==='side'){g.translate(x+F*(big?6:2),y-(big?34:38));g.scale(F,1);const r=big?74:70,A0=big?-2.3:1.15,A1=big?.62:-.86,q=1-Math.pow(1-Math.min(1,k*2.4),2),an=A0+(A1-A0)*q,tl=A0+(A1-A0)*lim(k*1.7-.55,0,.97);this.bogen(r,Math.min(tl,an),Math.max(tl,an),big?21:14,fire||big,al)}
  g.restore();light(x+F*60,y-38,big?150:100,.75*al);
  if(big&&P.kd!==atkId&&a>.12){P.kd=atkId;const X=P.x+11+F*62;if(P.ground&&near.some(s=>!s.off&&X>s.x&&X<s.x+s.w&&Math.abs(s.y-P.y-P.h)<10)){dust(X,P.y+P.h,9,'#b8a894',150,.5);for(let i=0;i<12;i++)parts.push({x:X,y:P.y+P.h-3,vx:F*(Math.random()*240-60),vy:-90-Math.random()*210,l:.5,m:.5,c:i%3?'#ffb347':'#ff6a1a',s:2+Math.random()*2,g:620});ton('trefferG',.36);eisen(1,.8);addTrauma(.2)}}},
 /* Stange wirbelt um den Koerper */
 ketteWirbel(back){if(!(P.adir==='spin'&&P.atk>0))return;const a=P.atkAge,x=ix()+11,y=iy()+16,q=lim(a/.34,0,1);for(let n=5;n>=0;n--){const an=a*23-n*.24;if((Math.sin(an)<0)!==!!back&&n)continue;if(!n&&!back)continue;const c=Math.cos(an),s_=Math.sin(an)*.36;g.save();g.translate(x,y);g.transform(c*1.7,s_*1.7,-s_*.8,1,0,0);g.globalAlpha=n?.16*(1-q*.5):1;spr('hak','stange');g.restore()}g.globalAlpha=1;
  if(back)return;light(x,y,170,.9*(1-q))},
 waldHinten(t){if(!LV.lifts)return;
  for(const[a,b,y]of LV.glut||[]){if(b<cam.x-VW/2-200||a>cam.x+VW/2+200||Math.abs(y-cam.y)>VH+220)continue;const n=Math.max(1,Math.round((b-a)/170));for(let i=0;i<n;i++){const x=a+(b-a)*(i+.5)/n;light(x,y-10,190+Math.sin(t*2+x)*14,.72)}if(Math.random()<Math.min(.5,(b-a)/900)){const x=a+Math.random()*(b-a);if(Math.abs(x-cam.x)<VW/2)parts.push({x,y:y-6,vx:(Math.random()-.5)*20,vy:-50-Math.random()*80,l:1.5,m:1.5,c:Math.random()<.5?'#ffb347':'#ff6a1a',s:2+Math.random()*1.6,g:-14})}}
  for(const e of LV.ents){if(Math.abs(e.x-cam.x)>VW/2+640)continue;
   if(e.t==='meiler'){const y=e.y+9;const O=n=>{const m=FR.zus[n];this.zimg(n,e.x,e.y,m[3]/PX,{px:m[4]/m[2],py:m[5]/m[3],a:A})};let A=1;O(e.v+'0');if(e.lit){const k=lim(e.t0*2,0,1),f=1+Math.sin(t*7+e.x)*.05;A=k;O(e.v+'1');A=1;light(e.x,e.y-46,210*f,.95*k);light(e.x,e.y-150,150,.4*k);g.globalCompositeOperation='lighter';gi('warm',e.x,e.y-88,34,26,.5*k*f);const H=e.y-60-e.top;for(let i=0;i<7;i++){const u=(t*.55+i/7)%1,sx=Math.sin(t*1.7+i*2.1+u*4)*22,h=H*.16;gi('warm',e.x+sx,e.y-70-u*H,9+u*9,h,.13*k*Math.sin(u*3.14))}g.globalCompositeOperation='source-over'}
    else if(Math.abs(P.x-e.x)<260){const p=.5+Math.sin(t*3)*.5;g.globalCompositeOperation='lighter';gi('warm',e.x+(e.v==='schlot'?0:-13),e.y-(e.v==='schlot'?44:6),15,11,.2+.2*p);g.globalCompositeOperation='source-over';light(e.x,e.y-26,70,.4)}}
   else if(e.t==='baum'){const a=e.a||0,z=e.burn&&!e.liegt&&!e.a?Math.sin(t*60)*1.3:0,S_=e.s,q=Math.sin(a),B=(n,x,y,rot)=>{const m=FR.zus[n],k=S_/2;g.save();g.translate(x,y);if(rot)g.rotate(rot);g.drawImage(IMG.zus,m[0],m[1],m[2],m[3],-m[4]*k,-m[5]*k,m[2]*k,m[3]*k);g.restore()};
    if(IMG.zus){B('stumpfb',e.x,e.y);if(!e.weg)B('stammb',e.x+z+30*q*q,e.y-73*S_*(1-Math.pow(q,5))+5*q,a)}
    const p=.5+Math.sin(t*4)*.5;if(!e.liegt){light(e.x,e.y-76*S_,105,.55);g.globalCompositeOperation='lighter';gi('warm',e.x-3,e.y-78*S_,17,17,.26+.18*p);g.globalCompositeOperation='source-over';if(e.burn){const k=lim(e.burn*2,0,1)*(1-q*.8);this.feuer(e.x-8,e.y-58*S_,44*k,t);this.feuer(e.x+9,e.y-62*S_,58*k,t+1)}}else light(e.x,e.y-72*S_,70,.35)}
   else if(e.t==='kind'&&!e.gone){const w=e.weg||0,a=(1-lim((w-1.1)/1.3,0,1))*(.72+.14*Math.sin(t*2.3)),f=w<.5?'kind0':w<1.1?'kind1':'kind2',m=FR.zus[f];if(m){g.globalAlpha=1;this.zimg(f,e.x,e.y+4-Math.max(0,w-1.1)*26,m[3]/PX,{a});light(e.x,e.y-26,120,.7*a,'pale');g.globalCompositeOperation='lighter';gi('pale',e.x,e.y-24,44,44,.3*a);g.globalCompositeOperation='source-over'}}
   else if(e.t==='waffe'){const im=IMG.hak;if(!e.gone&&im){g.save();g.translate(e.x+5,e.y-84);const p_=.5+Math.sin(t*2)*.5;g.globalCompositeOperation='lighter';gi('warm',0,0,30,58,.34+.14*p_);gi('warm',5,-38,24,24,.55+.25*p_);g.globalCompositeOperation='source-over';g.rotate(-1.43);g.scale(1.3,2.1);spr('hak','stange');g.globalCompositeOperation='lighter';g.globalAlpha=.55;spr('hak','stange');g.globalAlpha=1;g.globalCompositeOperation='source-over';g.restore()}this.wimg('stumpf0',e.x,e.y+7,56);if(!e.gone){const p=.5+Math.sin(t*2)*.5;light(e.x,e.y-50,190+p*40,.95);g.globalCompositeOperation='lighter';gi('warm',e.x,e.y-58,54,34,.2+.16*p);g.globalCompositeOperation='source-over'}}}
  if(LV.balken){const[x,y]=LV.balken;this.wimg('haken',x,y+20,66)}
  for(const d of dummies)if(d.hook&&SAVE.kette){const l=Math.hypot(d.x-P.x-11,d.y-P.y-16);if(l<300){const p=P.target===d?1.6:.5+Math.sin(t*5)*.5;light(d.x,d.y,80,.5);g.globalCompositeOperation='lighter';gi('warm',d.x,d.y,20+p*5,20+p*5,.45*(1-l/420));g.globalCompositeOperation='source-over'}}
  for(const o of ows)if(o.k==='brand'||o.k==='cbrand'){if(Math.abs(o.x-cam.x)>VW/2+160)continue;const brennt=o.k==='brand'?o.b>0:o.t>0&&!o.off,u=o.k==='brand'?o.b:.55-o.t;if(o.off&&!o.fall)continue;const j=brennt?Math.sin(t*70+o.x)*1.2:0,fy=o.fall?o.fall*o.fall*500:0;if(fy>520)continue;g.save();g.translate(o.x+o.w/2,o.y+j+fy);if(o.fall)g.rotate(o.fall*.9*(o.x%200?1:-1));const m=FR.wald.brett,w=o.w+6,h=w*m[3]/m[2];if(IMG.wald)g.drawImage(IMG.wald,m[0],m[1],m[2],m[3],-w/2,-4,w,h);g.restore();
    if(o.k==='cbrand')for(const q of[-.34,.34]){const X=o.x+o.w/2+o.w*q;g.fillStyle='#17130f';g.fillRect(X-3.4,o.y+10,6.8,o.bo-o.y-10);g.fillStyle='#4a3a30';g.fillRect(X-2,o.y+10,4,o.bo-o.y-10)}
    if(brennt&&!o.fall){const k=lim(u*4,0,1);for(let i=0;i<3;i++)this.feuer(o.x+14+i*(o.w-28)/2,o.y+6,(26+i%2*12)*k,t+i,1,i===1)}}
  if(LV.br&&LV.br.f!==null&&LV.br.f<LV.br.b+120){const x=LV.br.f+20;if(Math.abs(x-cam.x)<VW/2+200)light(x,-350,260,.9)}},
 ranken(t){if(ROOM!=='wald'||!IMG.zus||!IMG.wald)return;
  for(const e of LV.ents)if(e.t==='ranke'&&Math.abs(e.x-cam.x)<VW/2+190){const b=e.burn||0,in_=e.x===7960||e.x===17416,N=in_?'rkB':'rkA',X=e.x+e.w/2+({7960:-26,17416:24,6448:-4}[e.x]??-4),fl=e.x%3?1:-1,hh=in_?e.h+20:e.h+24,B=(n,a,h)=>{const m=FR.zus[n];if(!m||a<=0)return;const w=h*m[2]/m[3];g.save();g.translate(X,e.by+(in_?9:12));g.scale(fl,1);g.globalAlpha=a;g.drawImage(IMG.zus,m[0],m[1],m[2],m[3],-w/2,-h,w,h);g.restore();g.globalAlpha=1};
   if(b>.3){const m=FR.zus[N+'r'],M=FR.zus[N];if(m){B(N+'r',lim((b-.3)*3,0,1),hh*m[3]/M[3]);if(!e.gone||b<9)light(X,e.by-18,70,.5*lim(1.6-b*.2,0,1))}}if(e.gone)continue;gi('dark',X,e.by+3,74,8,.5);B(N,1-lim((b-.5)/.6,0,1),hh);
   if(!b){const d=Math.abs(P.x-e.x);if(d<240){const p=.5+Math.sin(t*3.4)*.5;light(e.x+26,P.y+10,90,.35)}}else for(let i=0;i<7;i++){const q=i/7,k=lim(b*5-q*1.6,0,1)*(1-lim((b-.75)/.5,0,1));this.feuer(e.x+(i%3)*e.w/2,e.by-e.h*q*.86+6,(58-q*12)*k,t+i*.7,1,i%2===0)}}},
 waldVorn(t){if(ROOM!=='wald'&&ROOM!=='boss2'||!IMG.wald)return;
  if(LV.docht)for(const k of LV.docht)if(k.a>0&&Math.abs(k.x-cam.x)<VW/2+130){const q=k.a,z=1+Math.sin(t*11+k.i*2)*.07+Math.sin(t*23+k.i)*.05,h=(q<.35?q/.35*1.5:1.5-.5*lim((q-.35)/.4,0,1))*z,n=Math.sin(t*3.1+k.i*1.7)*.9+lim((k.x-P.x-11)/30,-1,1)*lim(1-Math.abs(k.x-P.x-11)/60,0,1)*2.5*lim(Math.abs(P.vx)/300,0,1);
   const fl=(w,l,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(k.x+n*l/10,k.y-l*h);g.lineTo(k.x+w*.62+n*.4,k.y-l*.52*h);g.lineTo(k.x+w,k.y-l*.2*h);g.lineTo(k.x+w*.55,k.y+1.2);g.lineTo(k.x-w*.55,k.y+1.2);g.lineTo(k.x-w,k.y-l*.2*h);g.lineTo(k.x-w*.62+n*.4,k.y-l*.52*h);g.fill()};fl(3.7,12.5,'#20100a');fl(2.8,10.6,'#ff7a22');fl(2,7.6,'#ffb347');fl(1.1,4.6,'#fff3cf');
   light(k.x,k.y-16,104*z*(.4+.6*q),.8*q);g.globalCompositeOperation='lighter';gi('warm',k.x,k.y-5,19*z,19*z,.42*q);gi('warm',k.x,k.y-26,48*z,44*z,.16*q);g.globalCompositeOperation='source-over'}
  for(const s of LV.schilde||[]){g.save();g.translate(s.x,s.y);g.rotate(s.r);g.globalAlpha=lim(s.l,0,1);const m=FR.wfoe.schild;g.drawImage(IMG.wfoe,m[0],m[1],m[2],m[3],-m[2]/PX/2,-m[3]/PX/2,m[2]/PX,m[3]/PX);g.restore()}},
 fleckenZ(t){for(const f of flecken){const k=lim(f.l*4,0,1)*lim((f.m-f.l)*8,0,1);this.feuer(f.x,f.y+5,(f.own?34:42)*k,t+f.x,1,1)}},
 asche(t){if(ROOM!=='wald'&&ROOM!=='boss2'||area?.y!==undefined)return;for(let i=0;i<46;i++){const s=.5+i%5*.2,px=((i*97.3+t*(-16-i%6*7)-cam.x*(.3+s*.7))%(VW+80)+VW+80)%(VW+80)-40+Math.sin(t*.9+i)*9,py=((i*61.7+t*(22+i%7*6)-cam.y*(.3+s*.7))%(VH+40)+VH+40)%(VH+40)-20;g.globalAlpha=.24+.4*s*.7;g.fillStyle=i%9===0?'#ff9a4a':'#b9b2aa';const r=1.1+s*1.3;g.fillRect(px,py,r*1.7,r)}g.globalAlpha=1},
 /* Gegner */
 wfoe(e,t){if(Math.abs(e.x-cam.x)>VW/2+130||!IMG.wfoe)return;const WN=e.fi&&e.k==='knecht'?'wsm':'wfoe',K=e.K,W=e.st==='wind'?1-e.t/K.wind:0;let f,rot=0,sx=1,sy=1,oy=0,a=1,x=e.x;const die=e.st==='die',q=.75-e.t;if(die){a=lim(e.t*2.6,0,1)}
  if(e.k==='knecht'){const go=e.st==='walk'&&e.still<=.12,r=K.rest-e.t;f=die||e.st==='flinch'?'kn6':e.st==='sprung'?(e.t>e.sp_.d?'nw':e.t>e.sp_.d*.35?'ng1':'ng0'):e.st==='wind'?(e.ram||W<.3?'nw':'kn3'):e.st==='hit'?(e.ram?(Math.floor((.5-e.t)/.085)%2?'ng2':'nr0'):'kn4'):e.st==='rest'?(r<.1?'kn4':r<.42?'nn':e.t>.3?'kn5':'kn2'):go||e.st==='idle'&&e.still<=.12?['ng0','ng1','ng3','ng2'][Math.floor(e.walk/9.5)%4]:'kn2';if(die){rot=-Math.min(1.35,q*q*9);oy=-12*Math.min(1,q*q*7)}
   if(e.st==='wind'){rot=e.ram?.12*ease(W*2):-.05*ease(W*2);if(e.ram){x-=e.face*9*ease(W*1.5);sy=1-.05*ease(W*2)}if(W>.72)x+=Math.sin(t*85)}if(e.st==='hit'&&e.ram)rot=.13;if(e.st==='rest')sy=1+Math.sin(t*8)*.013;if(e.st==='sprung'){if(e.t>e.sp_.d){sy=.88;sx=1.06}else{sy=1.05;rot=.07}}if(e.st==='rise'){oy=Math.max(0,e.t)*64;a=1-e.t}if(!go&&!die)sy*=1+Math.sin(e.age*3)*.01}
  else if(e.k==='kroete'){const p=e.hop&&e.ht?1-e.t/e.ht:0,r=e.st==='rest'&&e.hopL>e.age?1.15-e.t:9;f=die||e.st==='flinch'?'kr4':e.st==='wind'?(e.hop?'kt0':'kr2'):e.st==='hit'?(e.hop?(p<.5?'kt1':'kt3'):'kr3'):r<.24?'kt4':Math.sin(e.age*2.4)>.3?'kr1':'kr0';if(e.st==='wind'){const k=ease(W*1.6);sx=.86+.2*k;sy=.86+.22*k;if(W>.6)x+=Math.sin(t*80)*1.1}if(e.hop&&e.st==='wind'){sx=1.02+.12*ease(W*1.5);sy=1-.2*ease(W*1.5)}if(e.hop&&e.st==='hit'){oy=-e.hy;rot=-.1+.2*p}else if(e.st==='hit'){sx=1.08;sy=.94}if(e.st==='rest'){sy=1+Math.sin(t*9)*.03;if(r<.24){const k=1-r/.24;sy=1-.16*k;sx=1+.12*k}}if(die){sy=Math.max(.3,1-q*1.2);sx=1+q*.5}}
  else{const fl=e.st==='rest'?13:9;f=die||e.st==='flinch'?'ka4':e.st==='idle'||e.st==='sleep'?'ka0':e.st==='hit'?'ku4':e.st==='wind'?'ku3':['ku0','ku1','ku2','ku1'][Math.floor(e.age*fl)%4];if(e.st==='hit'){rot=lim(Math.atan2(e.wy,Math.abs(e.wx))-.7,-1.2,.5)}if(e.st==='wind'){if(W>.5)x+=Math.sin(t*80)*1.2;rot=-.2*W;oy=-6*ease(W*2)}if(e.st==='walk'||e.st==='rest')oy=-Math.cos(e.age*fl*Math.PI/2)*2.5;if(die){rot=q*7;oy=q*q*180}}
  const y=e.y+(e.k==='kraehe'?2:FOOT),H=e.k==='knecht'?74:e.k==='kroete'?40:34;gi('rauch',x,y-H*.5,H*.95+22,H*.9,.5*a);light(x,y-H*.5,H*1.5+24,.5*a);if(e.k!=='kraehe')gi('dark',x,y-1,K.w*.95,7,.5*a);g.save();if(e.st==='rise'){g.beginPath();g.rect(x-90,y-140,180,142);g.clip()}g.globalAlpha=a;g.translate(x+(e.flash>0?Math.sin(t*120)*1.5:0),y+oy);g.scale(e.face*sx,sy);if(e.k==='kraehe')g.translate(0,-13);g.rotate(rot);if(e.k==='kraehe')g.translate(0,13);
  spr(WN,f);g.globalAlpha=a*(e.k==='kroete'?.08:.28);g.globalCompositeOperation='lighter';spr(WN,f);g.globalCompositeOperation='source-over';if(e.flash>0){g.globalAlpha=a*(OPT.calm?.35:.85);spr(WN,f,TINT[WN])}
  if(e.k==='knecht'&&!e.ohne&&!die){const z=e.schildT>0?Math.sin(t*90)*2.5:0,m=FR.wfoe.schild,p=e.st==='wind'?[27,-40,.02]:e.st==='hit'?(e.ram?[25,-38,.1]:[-14,-40,-.2]):e.st==='rest'?[24,-26,.45]:[22,-38,-.02];g.globalAlpha=a;g.translate(p[0]-z,p[1]);g.rotate(p[2]);g.drawImage(IMG.wfoe,m[0],m[1],m[2],m[3],-m[2]/PX/2,-m[3]/PX/2,m[2]/PX,m[3]/PX)}g.restore();
  if(e.k==='knecht')light(x+e.face*10,y-46,54,.35*a);if(e.k==='kroete'){const k=e.st==='wind'?ease(W*1.4):.25;light(x+e.face*6,y-18,60+k*70,(.3+.6*k)*a);if(k>.3){g.globalCompositeOperation='lighter';gi('warm',x+e.face*8,y-16,20*k,16*k,.5*k*a);g.globalCompositeOperation='source-over'}}if(e.k==='kraehe')light(x,y-14,50,.4*a)},
 /* Die Koehlerin */
 koehl(t){const b=boss;if(!IMG.koehl||!IMG.koehl2)return;const nr=n=>FR.koehl2[n]?'koehl2':'koehl',OX={s0:-4,s2:16,m1:6,m2:14,m3:-2,c2:8,b1:6,b2:8,h0:-6}[b.fr]||0,wind=/W$/.test(b.st),W=b.tm?1-Math.max(0,b.t)/b.tm:0,sh=(b.shake>0?Math.sin(t*110)*2.2:0)+(wind&&W>.7?Math.sin(t*85)*1.2:0)+(b.st==='breath'?Math.sin(t*70)*1.1:0),X=b.x+sh,Y=b.y+FOOT+2,q=b.sq;let rot=0,sy=1+Math.sin(b.age*2.1)*.008;if(b.st==='breathW'||b.st==='eruptW'){sy=1+.035*ease(W);rot=-.035*ease(W*1.6)}else if(wind)rot=-.045*ease(W*1.8);if(b.st==='sweep')rot=.03;if(b.st==='spent')sy=1+Math.sin(t*6)*.014;if(b.st==='walk')sy=1+Math.abs(Math.sin(b.walk/34*Math.PI))*.014;
  gi('fog',X,b.y-88,175,150,.3*b.al);gi('fog',X,b.y-70,95,95,.2*b.al);gi('dark',X,b.y+4,82,13,.72*b.al);light(X+b.f*26,b.y-118,170,.5*b.al);g.save();g.globalAlpha=b.al;g.translate(X,Y);g.scale(b.f*(2-q),q*sy);g.rotate(rot);g.translate(OX,0);if(b.pt>0&&b.pf&&b.st!=='sweep'&&b.st!=='smash'){g.globalAlpha=b.al*.55*b.pt/.08;spr(nr(b.pf),b.pf);g.globalAlpha=b.al}spr(nr(b.fr),b.fr);if(b.flash>0){g.globalAlpha=b.al*(OPT.calm?.3:.75);spr(nr(b.fr),b.fr,TINT[nr(b.fr)])}g.restore();g.globalAlpha=1;
  const[KX,KY]={kn:[46,82],b1:[36,100],b2:[34,96],s2:[36,112],m2:[34,104],m0:[52,112],c1:[36,118]}[b.fr]||[44,118],kx=X-b.f*KX,ky=Y-KY,G_=b.glow*(1+Math.sin(t*9)*.07);if(G_>.05){g.globalCompositeOperation='lighter';gi('warm',kx,ky,44+30*G_,40+28*G_,.42*G_*b.al);gi('warm',kx+b.f*6,ky-50,22*G_,26*G_,.5*G_*b.al);g.globalCompositeOperation='source-over';light(kx,ky,140+150*G_,.95*Math.min(1,G_+.2)*b.al)}
  if(b.fr==='c1'){const hx=X-b.f*62,hy=Y-88;g.globalCompositeOperation='lighter';gi('warm',hx,hy,30,28,.6);g.globalCompositeOperation='source-over';light(hx,hy,120,.9)}
  if(b.jet>0){/* aus dem Mund schraeg zu Boden, dann rollt das Feuer an der Erde entlang */const k0=lim(b.t*4,0,1),F_=i=>FR.fx3['feu'+((Math.floor(t*10)+i)%2)],mx=X+b.f*(b.fr==='b2'?60:54),my=Y-(b.fr==='b2'?82:97),D=(m,x,y,r,L,H,py)=>{g.save();g.translate(x,y);g.scale(b.f,1);g.rotate(r);g.globalAlpha=k0;const c=r?0:m[2]*.13;g.drawImage(IMG.fx3,m[0]+c,m[1],m[2]-c,m[3],0,-H*py,L,H);g.restore();g.globalAlpha=1},L=Math.max(60,b.jet+6),wb=1+Math.sin(t*29)*.05;if(b.jet>85)D(F_(1),mx-b.f*2,Y+7,0,L,Math.min(104,50+L*.16)*wb,1);D(F_(0),mx-b.f*4,my,.74,Math.min(132,b.jet+60),58*wb,.6);for(let i=0;i<4;i++)light(mx+b.f*L*(.12+i*.27),Y-40,165,.85*k0)}
  for(const q of hiebe){const n=q.k==='imp'?(q.t<.06?'imp0':q.t<.2?'imp1':'imp2'):q.t<.1?'feg0':'feg1',m=FR.fx3[n],H=q.h*(n==='imp0'?.7:n==='imp2'?.74:1)*(1+q.t*.25),w=H*m[2]/m[3];g.save();g.translate(q.x,q.y+FOOT+5);g.scale(q.f,1);g.globalAlpha=q.k==='imp'?lim((.46-q.t)*5,0,1):lim((.32-q.t)*6,0,1);g.drawImage(IMG.fx3,m[0],m[1],m[2],m[3],-w/2,-H,w,H);g.restore();g.globalAlpha=1;if(q.t<.3)light(q.x,q.y-30,120,.6)}}};
/* ---------- Wahl nach einem grossen Gegner ---------- */
const WAHL={1:[['hieb','Flammenhieb','Der dritte Schlag wirft Feuer',2],['herz','Offene Glut','Dein Schal glüht viel schneller wieder auf',3]],2:[['spur','Feuerspur','Dein Dash hinterlässt Flammen',4],['sturz','Glutsturz','Dein Sturz schickt zwei Feuerwellen los',5]],4:[['hall','Nachhall','Ein pariertes Eisen schlägt Funken nach allen Seiten',6],['atem','Zweiter Atem','Einmal je Feuerschale stehst du wieder auf',7]]};
let wahlAn=false;
function wahl(n,cb){wahlAn=true;letGo();const m=$('menu');m.innerHTML='';m.className='scr mid wahl';el('h2','big','Eine Flamme, zwei Wege',m);const d=el('div','flames zwei',null,m);let zu=false;const t0=performance.now();for(const[k,t,s,i]of WAHL[n]){const q=btn(d,'',()=>{if(zu||!window.__manual&&performance.now()-t0<650)return;zu=true;SAVE['up'+n]=k;if(STORY())saveNow();q.classList.add('ja');ton('fund',.42);setTimeout(()=>{wahlAn=false;m.hidden=true;m.className='';cb()},window.__manual?0:480)});q.className='fl on karte';q.appendChild(UI.shrine(i,true));el('b','',t,q);el('small','',s,q)}m.hidden=false;dirty=true}
function buildBoss2(){buildWald();LV.foes=[];LV.haken=[];LV.br=null;LV.rufe=[];LV.ents=LV.ents.filter(e=>e.t==='meiler'&&e.x>20500);LV.lifts=LV.ents.slice();LV.areas=[{x:-999,n:'Köhlerin',amb:[212,200,190],bg:0,fix:1}];LV.x0=20140;LV.x1=22220;LV.start=[20280,-192];sol(20080,-800,60,650,'e',{slick:1})}
function schildStep(dt){for(const s of LV.schilde||[]){s.l-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=900*dt;s.r+=dt*7*Math.sign(s.vx||1);if(s.y>s.g-14&&s.vy>0){s.y=s.g-14;s.vy*=-.3;s.vx*=.4;if(Math.abs(s.vy)<40){s.vy=0;s.r=1.57}}}if(LV.schilde)LV.schilde=LV.schilde.filter(s=>s.l>0)}
