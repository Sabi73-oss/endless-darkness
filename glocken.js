'use strict';
/* ---------- Kapitel 3: Die versunkenen Glocken ----------
 Jede Glocke bewegt das Wasser. Mal gibt es den Weg darunter frei, mal traegt es dich hinauf.
 In der Weberstube wird der Schal fertig: wer in der Luft noch einmal springt und haelt, gleitet.
 Am Ende steht kein Gegner, sondern der Turm. */
const MW=/*GEO3*/{"FL": [[0, 480, 300, "e"], [480, 900, 230, "e"], [900, 1080, 400, "e"], [1080, 1700, 560, "e"], [1700, 2700, 230, "e"], [2700, 2880, 400, "e"], [2880, 3050, 560, "e"], [3050, 3220, 720, "e"], [3220, 4300, 880, "e"], [4300, 4860, 230, "e"], [5010, 5210, 450, "r"], [5390, 5530, 520, "r"], [5720, 5840, 440, "r"], [6030, 6230, 520, "r"], [6400, 6500, 400, "r"], [6650, 8050, 230, "e"], [9420, 10000, 420, "e"], [10820, 10980, 250, "r"], [11300, 11900, -260, "e"], [12560, 12640, -150, "r"], [13262, 13560, 120, "u"], [13560, 15300, 120, "e"], [15300, 15460, 290, "e"], [15460, 15620, 460, "e"], [15620, 16900, 620, "e"], [16900, 19140, 120, "e"]], "CE": [[16010, 16170, 490]], "LE": [[1590, 400, 110]], "NI": [1700, 2010, 430, 560], "BK": [{"x0": 900, "x1": 1700, "hi": 290, "lo": 760, "st": 1}, {"x0": 2700, "x1": 4300, "hi": 300, "lo": 1010, "st": 0}, {"x0": 4860, "x1": 6650, "hi": 300, "lo": 640, "st": 1, "zeit": 6.2}, {"x0": 8050, "x1": 9420, "hi": 640, "lo": 640, "st": 1}, {"x0": 10000, "x1": 11300, "hi": 640, "lo": 640, "st": 1}, {"x0": 11900, "x1": 13560, "hi": 640, "lo": 640, "st": 1}, {"x0": 15300, "x1": 16900, "hi": 175, "lo": 760, "st": 1, "zeit": 8.6}], "GL": [[800, 230, 0], [4215, 880, 1], [4770, 230, 2], [15215, 120, 6]], "FS": [[3960, 880, 170, 1], [16690, 620, 170, 6]], "KL": [[10190, 250], [10440, 150], [10660, 120], [12180, -420], [13010, -260]], "ZG": [[8700, 640, -60], [11140, 640, -420], [12880, 640, -330]], "TU": {"x0": 18420, "x1": 19100, "y": 120, "top": -2700}}/*ENDE3*/;
function buildGlocken(){LV=blank();LV.k=3;LV.meer=1;LV.x0=0;LV.x1=20060;LV.rr=24;LV.fall=1300;LV.start=[90,258];const T=MW.TU,F=MW.FL,[N0,N1,ND,NB]=MW.NI;
 sol(-600,-1600,600,3200,'e',{slick:1});
 for(const[a,b,y,k]of F){if(k==='r'){sol(a,y,b-a,26,'dach');continue}if(k==='u'){sol(a,y,b-a,104,'e');continue}
  if(a===N0){/* Nische unter der Strasse */sol(a,y,b-a,ND-y,'e',{slick:1});sol(N1,ND,b-N1,1700-ND,'e');sol(a,NB,N1-a,1700-NB,'e');continue}
  sol(a,y,b-a,1700-y,'e',{slick:[4300,6650,11300,16900].includes(a)?1:0})}
 for(const[a,b,y]of MW.CE)sol(a,-1600,b-a,1600+y,'e',{nt:1,slick:1});
 for(const[x,y,w]of MW.LE)plat(x,y,w,'ledge');
 /* Wasser: ein Becken je Abschnitt */
 LV.becken=MW.BK.map((b,i)=>({...b,i,y:b.st?b.hi:b.lo,an:b.st,t:0,v:0}));for(const b of LV.becken){b.grund=Math.max(...F.filter(f=>f[0]>=b.x0-1&&f[1]<=b.x1+1&&f[3]!=='r').map(f=>f[2]),F.some(f=>f[3]==='r'&&f[0]>=b.x0&&f[1]<=b.x1)||b.hi===b.lo?9e9:0)+4;b.w=R(b.x0,b.y,b.x1-b.x0,1400);b.w.bk=b;LV.waters.push(b.w)}
 for(const[x,y,i]of MW.GL)ent('glocke',x,y,{b:i});for(const[x,y]of MW.KL)ent('klang',x,y);for(const[x,y,t]of MW.ZG)ent('zug',x,y,{top:t});
 for(const[x,y,w,i]of MW.FS)plat(x,y-16,w,'floss',{fl:i,y0:y-16});
 /* Turm */
 {const x=T.x0,q=T.x1;LV.turm={...T,st:0,wy:T.y+80,t:0};sol(x-46,-3500,46,3500+T.y-150,'mauer',{nt:1,slick:1});LV.turm.tuer=sol(x-46,T.y-150,46,150,'tuer',{door:1,slick:1,off:true});sol(q,T.top,1500,1700-T.top,'e',{slick:1});sol(q-6,-2010,6,640,'griff');sol(x-46,-3500,q-x+1600,340,'mauer',{nt:1});sol(q+1420,-3300,80,700,'mauer',{nt:1,slick:1});
  LV.turm.w=R(x,T.y+90,q-x,3400);LV.turm.w.turm=1;LV.waters.push(LV.turm.w);
  for(const[a,y,w]of[[40,-20,150],[470,-150,150],[30,-420,140],[540,-820,140],[360,-1290,320],[40,-2270,130],[490,-2560,130]])plat(x+a,y,w,'ledge');
  for(const[a,y]of[[280,-290],[385,-2030],[205,-2140],[230,-2400]])plat(x+a,y,100,'cbrett',{t:0,sh:0});
  for(const[a,y]of[[300,-560],[470,-690],[410,-2470]])ent('klang',x+a,y,{turm:1});
  plat(x+88,-700,156,'ledge');ent('zug',x+165,-700,{top:-1340});sol(x+510,-1990,44,620,'balken');ent('grosse',x+340,T.y)}
 LV.areas=[{x:-600,n:'Das Ufer',amb:[206,224,226]},{x:2690,n:'Die nasse Stadt',amb:[196,216,220]},{x:6640,n:'Weberstube',amb:[206,214,208]},{x:8060,n:'Glockengasse',amb:[190,212,220]},{x:13560,n:'Fischmarkt',amb:[196,214,216]},{x:15310,n:'Die Schleuse',amb:[184,206,212]},{x:18380,n:'Sankt Niemand',amb:[170,186,190]}].map(a=>({...a,fix:1,bg:0}));
 for(const[x,y]of[[2160,230],[4480,230],[6800,230],[9560,420],[11420,-260],[13660,120],[15050,120],[17080,120],[18260,120]])shrine(x,y);
 ent('webstuhl',7560,230);ent('heart3',1960,560);ent('rune',11830,-260,{id:3});ent('npc',14970,120,{id:3,f:1});ent('door',19930,T.top,{plain:1});
 LV.arena=[{x0:13800,x1:14840,y:120,id:'m',wellen:[[['drowned',.25],['drowned',.8]],[['glockner',.75],['kraehe',.3]],[['nix',.2],['nix',.8],['kraehe',.5]]]}];
 for(const a of LV.arena)a.h=[sol(a.x0-30,a.y-330,30,330,'gitter',{door:1,slick:1,off:true}),sol(a.x1,a.y-330,30,330,'gitter',{door:1,slick:1,off:true})];
 foe('drowned',1330,560);foe('nix',2450,230);
 foe('drowned',3420,880);foe('nix',3700,880);
 foe('kraehe',5600,140);
 foe('glockner',7180,230);
 foe('nix',9800,420);foe('kraehe',10560,-60);
 foe('nix',11640,-260);
 foe('drowned',15900,620,{sleep:1,f:-1});foe('nix',16330,620);
 foe('glockner',17620,120);foe('nix',17900,120);
 LV.glut=[];LV.pools=[];LV.lamps=[];LV.decor=[];LV.backs=[];LV.haken=[];LV.deep=[];
 LV.rufe=[[240,'Hörst du sie? Unter dir.'],[3300,'Sie läuten, damit einer kommt.'],[6900,'Hier riecht es nach mir.'],[11330,'Nicht hinunterschauen.'],[17500,'Diese nicht.'],[19200,'Da fehlt etwas in ihr.']].map(([x,l])=>({x,l}));voice={l:'',t:0,q:[]};return LV}
/* ---------- Wasser und Glocken ---------- */
const wasserBei=x=>{for(const w of waters)if(x>w.x&&x<w.x+w.w)return w;return null};
function laeute(e){if(e.sw>.6)return;const b=LV.becken[e.b];e.sw=1;e.d=P.face;ton('glocke',.5,1,0,e.x);addTrauma(.18);buzz(16);wellen.push({x:e.x,y:e.y-96,t:0});if(b.zeit){b.an=0;b.t=b.zeit}else b.an=b.an?0:1;ton('flut',.4,b.an?1:.85,.15)}
let wellen=[];
/* Kleine Glocken in der Luft: ein Schlag darauf traegt dich weiter */
function klangHit(e){if(e.cd>0)return false;e.cd=.35;e.sw=1;e.d=P.face;ton('klang',.4,e.x%3===0?1:e.x%3===1?1.12:.94,0,e.x);wellen.push({x:e.x,y:e.y,t:0,k:1});if(!P.ground){P.slam=false;P.atk=Math.min(P.atk,.04);P.vy=-600;P.jumping=false;P.glide=0;P.glP=false;P.spin=0;refill();P.atkCd=Math.min(P.atkCd,.12);P.q='';addTrauma(.12);hitStop(.045);buzz(10);dust(e.x,e.y,10,'#ffd98a',170,.45)}return'klang'}
function meerTargets(){const o=[];for(const e of LV.ents){if(Math.abs(e.x-P.x)>300||e.gone)continue;
  if(e.t==='glocke')o.push({x:e.x-30,y:e.y-124,w:60,h:92,o:e,hit(){laeute(e);return'soft'}});
  else if(e.t==='klang')o.push({x:e.x-20,y:e.y-22,w:40,h:46,o:e,hit(){return klangHit(e)||'soft'}});
  else if(e.t==='grosse'&&!LV.turm.st)o.push({x:e.x-62,y:e.y-150,w:124,h:140,o:e,hit(){turmLos(e);return'soft'}})}return o}
function beckenStep(dt){for(const b of LV.becken){if(b.zeit&&!b.an&&b.y>=b.lo-1){b.t-=dt;if(b.t<=1.3&&!b.w1){b.w1=1;ton('flut',.3,1.1)}if(b.t<=0){b.an=1;b.w1=0;ton('flut',.42)}}
  const z=b.an?b.hi:b.lo,d=z-b.y,v=b.an?b.zeit?150:140:430;b.v+=((Math.abs(d)<1?0:Math.sign(d)*v)-b.v)*Math.min(1,dt*3);const n=b.y+b.v*dt;b.y=d>0?Math.min(z,Math.max(b.y,n)):Math.max(z,Math.min(b.y,n));b.w.y=b.y;if(Math.abs(d)<1)b.v=0}
 for(const o of ows)if(o.fl!==undefined){const b=LV.becken[o.fl],w=b.y-9+Math.sin(time*1.7+o.x)*(b.y-9<o.y0?1.3:0),ny=Math.min(o.y0,w),d=ny-o.y;if(d){const auf=P.on===o&&P.ground&&!P.dead&&!P.gone;o.y=ny;if(auf){P.y=ny-P.h;P.oy+=d;P.vy=0}}}}
/* Wer ins Wasser faellt: Becken in den Anfangszustand, damit man nie festsitzt */
function beckenZurueck(x){for(const b of LV.becken||[])if(x>b.x0-5&&x<b.x1+5){b.an=b.st;b.t=0;b.w1=0;b.v=0;b.y=b.an?b.hi:b.lo;b.w.y=b.y}}
const imBecken=(x,y)=>LV.meer&&(x>1690&&x<2015&&y>430&&y<610||(LV.becken||[]).some(b=>x>b.x0&&x<b.x1&&y>b.hi-6)||LV.turm&&x>LV.turm.x0-60&&x<LV.turm.x1&&LV.turm.st>0&&LV.turm.st<3);
/* ---------- Der Turm ---------- */
function turmLos(e){const T=LV.turm;T.st=1;T.t=0;e.sw=1;e.d=P.face;ton('glockeG',.6);addTrauma(.7);hitStop(.12);buzz(50);wellen.push({x:e.x,y:e.y-80,t:0,g:1});T.tuer.off=false;nearT=0;voice.q=[];musicMode('boss')}
function turmReset(){const T=LV.turm;if(!T)return;T.st=0;T.t=0;T.wy=T.y+90;T.w.y=T.wy;T.tuer.off=true;nearT=0}
function turmStep(dt){const T=LV.turm;if(!T||!T.st)return;T.t+=dt;
 if(T.st===1){if(T.t>.35&&!T.b1){T.b1=1;ton('tor',.4)}if(T.t>1.1){T.st=2;ton('flut',.6,.8);T.b1=0}}
 else if(T.st===2){const h=T.wy-(P.y+40),u=lim((T.y-T.wy)/2800,0,1);let v=74+46*u;if(h>430)v*=1+Math.min(1.2,(h-430)/260);else if(h<120)v*=.86;if(P.dead)v*=.4;T.wy-=v*dt;T.w.y=T.wy;if(Math.random()<dt*3)addTrauma(.05);
  T.gr=(T.gr||0)-dt;if(T.gr<=0){T.gr=2.6+Math.random();ton('flut',.26,.8+Math.random()*.2)}
  if(P.x>T.x1+40&&P.ground&&!P.dead){T.st=3;SAVE.turm=1;musicMode('sieg');voice.q.push('Still jetzt.')}T.wy=Math.max(T.wy,T.top+70)}
 else if(T.st===3){T.wy=Math.max(T.top+70,T.wy-60*dt);T.w.y=T.wy}}
/* ---------- Kampf hinter Gittern ---------- */
function arenaStep(dt){for(const a of LV.arena||[]){if(a.ok)continue;const zu=a.st>0;
  if(!zu){if(!P.dead&&P.ground&&P.x>a.x0+150&&P.x<a.x1-150&&Math.abs(P.y+40-a.y)<60){if(SAVE.ar?.includes(ROOM+a.id)){a.ok=1;continue}a.st=1;a.n=0;a.t=.9;for(const h of a.h){h.off=false;h.t=0}nearT=0;zonenNeu();ton('tor',.42);addTrauma(.3);buzz(20)}continue}
  for(const h of a.h)h.t=Math.min(1,(h.t||0)+dt*3.5);
  if(P.dead)continue;const leben=foes.filter(f=>f.ar===a&&f.st!=='die').length;if(leben)continue;a.t-=dt;if(a.t>0)continue;
  if(a.n<a.wellen.length){for(const[k,u]of a.wellen[a.n]){const x=a.x0+(a.x1-a.x0)*u;let q=x;if(Math.abs(q-P.x)<120)q=P.x>(a.x0+a.x1)/2?q-240:q+240;const f=spawnFoe({k,x:lim(q,a.x0+60,a.x1-60),y:k==='kraehe'?a.y-250:a.y,f:q>P.x?-1:1,rise:k==='kraehe'?0:1});f.ar=a;f.awake=true;f.jagd=1}a.n++;a.t=.8;ton('platsch',.3,.8)}
  else{a.ok=1;a.st=0;SAVE.ar=[...(SAVE.ar||[]),ROOM+a.id];saveNow();for(const h of a.h)h.off=true;nearT=0;zonenNeu();ton('tor',.42,1.1);for(let i=0;i<5;i++)floaters.push({x:(a.x0+a.x1)/2,y:a.y-60,vx:(Math.random()-.5)*400,vy:-200,t:-i*.08})}}}
function arenaReset(){for(const a of LV.arena||[]){a.st=0;a.n=0;for(const h of a.h){h.off=true;h.t=0}}}
/* ---------- Gleiten ---------- */
const GLV=88;
function glideStep(dt){P.zug=0;const f=SAVE.gleit&&!BARE&&P.glP&&I.jump&&!P.ground&&!P.slam&&P.dash<=0&&!P.homing&&!P.wall&&!P.dead&&P.lock<=0&&!(P.adir==='spin'&&P.atk>0);
 if(!f){if(P.glide>.3&&!P.ground)ton('tuch',.12,1.3);P.glide=0;return}
 let z=null;for(const e of LV.ents)if(e.t==='zug'&&Math.abs(P.x+11-e.x)<(e.w||62)&&P.y+40<=e.y+4&&P.y+40>e.top-14&&(e.s===undefined||e.s>.06)){z=e;break}
 if(LV.bz&&Math.abs(P.x+11-LV.bz.x)<LV.bz.w&&P.y+40<=LV.bz.y+6&&P.y+40>LV.bz.top-20)z=LV.bz;
 if(P.vy<-30&&!z&&!P.glide)return;if(!P.glide){P.glide=.01;P.spin=0;ton('tuch',.3)}P.glide=Math.min(1,P.glide+dt*6);
 if(z){const berg=LV.berg&&z!==LV.bz,d=P.y+40-z.top,v=(berg?-lim(d*5+60,0,400):d>70?-400:-400*lim(d/70,-.15,1))*(z.s??1);P.vy+=(v-P.vy)*Math.min(1,dt*(berg?22:7));
  /* ohne Eingabe traegt dich die Saeule sanft zur Mitte */if(berg&&!I.x){const nx=P.x+lim(z.x-P.x-11,-90*dt,90*dt);if(frei(nx,P.y))P.x=nx}P.zug=1;P.jumping=false;P.hasDbl=true}
 else{/* ueber der grossen Schlucht hebt dich die Boee */const q=LV.berg&&LV.wind.find(w=>w.auf&&w.s>.3&&P.x>w.auf[0]&&P.x<w.auf[1]&&P.y<w.y1);
  if(q){P.vy=P.y+40>q.auf[2]?Math.min(P.vy,-170):Math.min(P.vy,0);P.jumping=false}else if(P.vy>GLV)P.vy+=(GLV-P.vy)*Math.min(1,dt*11)}}
/* ---------- Gegner im Wasser ----------
 Nix: haengt man ihm zu lange auf Abstand, taucht er in seine Pfuetze und kommt hinter dir hoch.
 Gloeckner: traegt eine Glocke ueber dem Kopf. Von vorn klingt sie nur. Hinter ihm, ueber ihm oder nach seinem Ansturm ist er weich. */
Object.assign(KIND,{nix:{hp:9,w:32,h:58,speed:82,range:72,wind:.5,hit:.16,rest:1,dmg:1,see:360,ki:nixKI,zange:0},glockner:{hp:17,w:46,h:92,speed:42,range:84,wind:.78,hit:.16,rest:1.25,dmg:1,see:380,ki:glocknerKI}});
Object.assign(WALDCOL,{nix:'#5f7f78',glockner:'#7a7258'});Object.assign(WALDPUSH,{nix:130,glockner:40});Object.assign(WALDDROP,{nix:1,glockner:3});
VOICE.nix=()=>ton('v_nix',.3);VOICE.glockner=()=>ton('v_glockner',.32);
const HIN=(e,dir)=>{if(dir!==e.face){if(!(e.dr>0))e.dr=e.k==='glockner'?.4:.16}else e.dr=0};
function nixKI(e,dt,px,py){const K=e.K,dx=px-e.x,ad=Math.abs(dx),dir=dx>=0?1:-1,lvl=py>e.y-190&&py<e.y+40,see=!P.dead&&!P.gone&&!(schonT>0)&&(e.jagd||!ruheort()&&lvl&&ad<K.see)&&px>e.z0-240&&px<e.z1+240;
 if(e.dr>0){e.dr-=dt;if(e.dr<=0)e.face=dir}
 switch(e.st){
 case'idle':case'sleep':e.tief=1;if(see&&ad<250){e.st='alert';e.t=.42;e.awake=true;e.face=dir;VOICE.nix();dust(e.x,e.y,10,'#8fb0aa',120,.5)}return 0;
 case'alert':e.tief=Math.max(0,e.t/.42);if(e.t<=0){e.tief=0;e.st='walk';e.cd=.35}return 0;
 case'flinch':e.tief=0;if(e.t<=0)e.st='walk';return 0;
 case'walk':e.tief=0;if(!see){e.lost=(e.lost||0)+dt;if(e.lost>1.6||P.dead){e.lost=0;e.st='idle';e.awake=false}return 0}e.lost=0;HIN(e,dir);
  if(e.cd<=0&&tokenT<=0&&dir===e.face&&ad<K.range&&Math.abs(py+20-e.y)<70){wind(e);return 0}
  if(!(e.taCd>e.age)&&!foes.some(o=>o!==e&&(o.st==='ab'||o.st==='unter'||o.st==='auf'))&&(e.reiz>1||e.cd<=0&&ad>112&&ad<330&&tokenT<=0)){e.st='ab';e.t=.3;e.reiz=0;e.taCd=e.age+3.6;ton('tauch',.34);return 0}
  return ad>K.range-14?e.face*K.speed:0;
 case'ab':e.tief=1-Math.max(0,e.t)/.3;if(e.t<=0){e.st='unter';e.t=1.5;e.tief=1;dust(e.x,e.y,12,'#8fb0aa',150,.5)}return 0;
 case'unter':{const zx=lim(px-P.face*58+P.vx*.12,e.z0,e.z1),d=zx-e.x;if(Math.random()<.7)parts.push({x:e.x+(Math.random()-.5)*22,y:e.y-1,vx:(Math.random()-.5)*50,vy:-30-Math.random()*50,l:.4,m:.4,c:Math.random()<.4?'#dcebe2':'#7fa39c',s:2.4,g:260});
  if(Math.abs(d)<14||e.t<=0){e.st='auf';e.t=e.tm=.42;e.face=px>=e.x?1:-1;ton('brodel',.34);tokenT=Math.max(tokenT,.5);return 0}return Math.sign(d)*Math.min(430,Math.abs(d)*9)}
 case'auf':if(Math.random()<.9)parts.push({x:e.x+(Math.random()-.5)*36,y:e.y-2,vx:(Math.random()-.5)*40,vy:-80-Math.random()*120,l:.45,m:.45,c:Math.random()<.5?'#dcebe2':'#7fa39c',s:2.6,g:420});if(e.t<=0){e.st='hit';e.sprg=1;e.t=e.ht=.34;e.tief=0;e.hitDone=false;ton('platsch',.42,1.15);dust(e.x,e.y,20,'#a8c4bc',230,.6);e.taCd=e.age+3.4}return 0;
 case'wind':if(e.t<=0){e.st='hit';e.t=e.ht=K.hit;e.hitDone=false;ton('schlagG',.26,1.2)}return 0;
 case'hit':{const q=1-Math.max(0,e.t)/e.ht;if(e.sprg)e.hy=Math.sin(Math.min(1,q)*3.14)*46;const b=e.sprg?R(e.x-30+e.face*8,e.y-e.hy-96,60,92):R(e.face>0?e.x-4:e.x+4-60,e.y-58,60,50);if(!e.hitDone&&(!e.sprg||q<.62)&&over(P,b)){if(parFoe(e)){e.hy=0;e.sprg=0;return 0}if(hurt(1,e.x))e.hitDone=true}
  if(e.t<=0){e.hy=0;e.st='rest';e.t=e.sprg?1.25:K.rest;e.sprg=0;thud(.3)}return e.sprg?0:e.face*240}
 case'rest':e.hy=0;if(e.t<=0){e.st='walk';e.cd=.4}return 0}
 return 0}
function glocknerKI(e,dt,px,py){const K=e.K,dx=px-e.x,ad=Math.abs(dx),dir=dx>=0?1:-1,lvl=py>e.y-170&&py<e.y+40,see=!P.dead&&!P.gone&&!(schonT>0)&&(e.jagd||!ruheort()&&lvl&&ad<K.see)&&px>e.z0-240&&px<e.z1+240;if(e.klirr>0)e.klirr-=dt;
 if(e.dr>0){e.dr-=dt;if(e.dr<=0)e.face=dir}
 switch(e.st){
 case'idle':case'sleep':if(see&&ad<330){e.st='alert';e.t=.7;e.awake=true;VOICE.glockner()}return 0;
 case'alert':if(e.t<=0){e.st='walk';e.cd=.4;e.face=dir}return 0;
 case'flinch':if(e.t<=0)e.st='walk';return 0;
 case'walk':if(!see){e.lost=(e.lost||0)+dt;if(e.lost>1.6||P.dead){e.lost=0;e.st='idle';e.awake=false}return 0}e.lost=0;HIN(e,dir);
  if(e.reiz>2&&tokenT<=0){e.reiz=0;e.zg=2;e.st='wind';e.t=e.tm=.62;tokenT=1;ton('knurr',.3,.8);return 0}
  if(e.cd<=0&&tokenT<=0&&dir===e.face&&Math.abs(py+20-e.y)<80){if(ad>125&&ad<360&&!(e.raT>e.age)){e.zg=1;e.raT=e.age+3.2;e.st='wind';e.t=e.tm=.74;tokenT=1.2;ton('v_glockner',.3,.9);return 0}if(ad<K.range){e.zg=0;wind(e);e.tm=K.wind;return 0}}
  return ad>K.range-16?e.face*K.speed:0;
 case'wind':if(e.zg===1&&Math.random()<.5)dust(e.x-e.face*16,e.y-2,1,'#8a9490',80,.4);if(e.t<=0){e.st='hit';e.hitDone=false;e.t=e.ht=e.zg===1?1.05:e.zg===2?.2:K.hit;if(e.zg===1)ton('stampfen',.3,1.2);else if(e.zg===2){ton('glocke',.46,.8,0,e.x);addTrauma(.4);wellen.push({x:e.x,y:e.y-60,t:0});wave(e.x+30,e.y,1,290,.8,34);wave(e.x-30,e.y,-1,290,.8,34)}else ton('schlagG',.32,.85)}return 0;
 case'hit':if(e.zg===1){const w=e.face>0?e.x>=e.z1-2:e.x<=e.z0+2;if(!e.hitDone&&over({x:P.x+3,y:P.y+4,w:P.w-6,h:P.h-6},R(e.face>0?e.x-4:e.x-40,e.y-88,44,84))){if(parFoe(e)){e.zg=0;return 0}if(hurt(1,e.x)){e.hitDone=true;P.vx=e.face*430;P.lock=.28}}if(Math.random()<.6)dust(e.x-e.face*20,e.y-2,1,'#8a9490',110,.45);
   e.lf=(e.lf||0)+dt;if(e.lf>.18){e.lf=0;thud(.4);addTrauma(.05)}if(w){e.st='rest';e.t=2;ton('glocke',.42,1.1,0,e.x);addTrauma(.45);hitStop(.05);e.push=-e.face*120;return 0}if(e.t<=0){e.st='rest';e.t=1.35;return 0}return e.face*395*Math.min(1,.35+(e.ht-e.t)*3)}
  if(e.zg===2){if(e.t<=0){e.st='rest';e.t=1.2}return 0}
  {const b=R(e.face>0?e.x-4:e.x-66,e.y-92,70,90);if(!e.hitDone&&over(P,b)){if(parFoe(e))return 0;if(hurt(1,e.x))e.hitDone=true}if(e.t<=0){e.st='rest';e.t=K.rest;thud(.7);addTrauma(.25);dust(e.x+e.face*50,e.y,10,'#8a9490',150,.5)}return e.face*170}
 case'rest':if(e.t<=0){e.st='walk';e.cd=.35;e.reiz=0}return 0}
 return 0}
/* Treffer, die nicht durchgehen */
function meerSchild(e,fx,how){if(e.k==='moench'&&e.st==='stein'){if(ham()&&how!=='up'){e.hp-=2;e.flash=.1;hitStop(.07);addTrauma(.3);ton('versteint',.4,.8);dust(e.x,e.y-50,12,'#d8d8cc',170,.5);if(e.hp<=0){e.st='rest';e.hp=1;return false}return'schild'}hitStop(.03);addTrauma(.1);ton('spiegel',.2,.7);if(how==='side'){P.vx=-P.face*170;P.lock=Math.max(P.lock,.1)}return'schild'}if(e.k==='falter'&&e.st==='licht')return false;if(e.k==='nix'){if(e.st==='unter'||e.st==='auf'||e.st==='ab'&&e.t<.18)return'soft';e.reiz=(e.reiz||0)+(e.st==='rest'?0:1);return false}
 if(e.k!=='glockner'||how!=='side'||e.st==='rest'||e.st==='rise'||(fx-e.x)*e.face<=0)return false;if(ham()){ton('glocke',.4,1.2,0,e.x);if(P.combo===2){e.st='rest';e.t=1.1}return false}e.klirr=.3;e.reiz=(e.reiz||0)+1;e.awake=true;if(e.st==='idle')e.st='alert',e.t=.3;hitStop(.035);addTrauma(.14);ton('klang',.34,.7+Math.random()*.06,0,e.x);wellen.push({x:e.x+e.face*16,y:e.y-66,t:0,k:1});for(let i=0;i<6;i++)parts.push({x:e.x+e.face*24,y:e.y-60,vx:e.face*(60+Math.random()*160),vy:-60-Math.random()*120,l:.35,m:.35,c:i%2?'#c9b878':'#ffe2a0',s:2.2,g:500});P.vx=-P.face*(kette()?170:230);P.lock=Math.max(P.lock,.1);return'schild'}
/* ---------- Schritt ---------- */
function meerStep(dt){for(const w of wellen)w.t+=dt;if(wellen.length)wellen=wellen.filter(w=>w.t<(w.g?1.4:.8));if(LV.arena)arenaStep(dt);if(!LV.meer)return;beckenStep(dt);turmStep(dt);
 for(const e of LV.ents){if(e.sw>0)e.sw=Math.max(0,e.sw-dt*(e.t==='klang'?1.1:.55));if(e.cd>0)e.cd-=dt;const d=Math.abs(e.x-P.x-11);if(d>900)continue;
  if(e.t==='zug'){if(Math.random()<dt*26){const u=Math.random();parts.push({x:e.x+(u-.5)*96,y:e.y-Math.random()*(e.y-e.top)*.7,vx:(Math.random()-.5)*12,vy:-240-Math.random()*150,l:1.1,m:1.1,c:u<.5?'#dfeee6':'#9fc0b8',s:1.4+Math.random()*1.5,g:0})}}
  if(e.t==='webstuhl'&&!e.gone&&!SAVE.gleit&&d<26&&Math.abs(e.y-P.y-P.h)<60&&P.ground&&!P.dead){e.gone=1;SAVE.gleit=1;saveNow();hitStop(.12);addTrauma(.3);buzz(30);ton('fund',.46);ton('tuch',.4,.8,.1);dust(e.x,e.y-60,36,'#ffb347',220,1,-70);say('Webstuhl',['Dein Schal war nie fertig.','Die letzte Reihe ist noch warm.'])}
  if(e.t==='heart3'&&!e.gone&&d<34&&Math.abs(e.y-P.y-P.h)<60&&!P.dead){e.gone=1;SAVE.heart3=true;SAVE.hpMax=Math.min(8,SAVE.hpMax+1);P.max=SAVE.hpMax;P.hp=P.max;hitStop(.1);dust(e.x,e.y-40,40,'#ffb347',220,1.1,-80);ton('fund',.44);say('Herzkohle',['Nass. Und schlägt trotzdem.']);saveNow()}}}
/* Stimme und Rufe, gilt fuer alle neuen Kapitel */
function rufStep(dt){sinceV+=dt;for(const v of LV.rufe||[])if(!v.s&&P.x>v.x&&!P.dead&&!frozen&&!talk.on){if(P.x>v.x+700)v.s=1;else if(sinceV>5){v.s=1;sinceV=0;voice.q.push(v.l)}}
 if(voice.t>0)voice.t-=dt;else if(voice.q.length&&!talk.on&&areaT<=.4){voice.l=voice.q.shift();voice.m=voice.t=2.7+voice.l.length*.06;vox(voice.l)}}

/* ---------- Zeichnen ---------- */
const MEERART={
 roh(){const l=cam.x-VW/2-20,r=cam.x+VW/2+20;for(const s of solids)if(!s.off&&s.x<r&&s.x+s.w>l){g.fillStyle=s.nt?'#2a3230':'#3c4844';g.fillRect(s.x,s.y,s.w,s.h);g.fillStyle='#c49a5a';g.fillRect(s.x,s.y,s.w,4)}for(const o of ows)if(!o.off&&o.x<r&&o.x+o.w>l){g.fillStyle=o.k[0]==='c'?'#9a6a3a':o.k==='floss'?'#7a8a4a':'#8a7a5a';g.fillRect(o.x,o.y,o.w,10)}},
 /* Bild aus dem Requisitenbogen: Fusspunkt, Breite oder Hoehe, Drehpunkt */
 mp(n,x,y,o={}){const m=FR.mprops[n],im=IMG.mprops;if(!im)return;const w=o.w||o.h*m[2]/m[3],h=o.hh||(o.h||o.w*m[3]/m[2]);g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);if(o.fl)g.scale(-1,1);g.globalAlpha*=o.a??1;g.drawImage(im,m[0],m[1],m[2],m[3],-w*(o.px??.5),-h*(o.py??1),w,h);g.restore()},
 pendel(e,t,A=.5,f=7){return e.sw>0?Math.sin((1-e.sw)*f*3.1+.4)*A*e.sw*(e.d||1):Math.sin(t*.9+e.x)*.012},
 brettZ(o,t){const c=o.k[0]==='c',j=c&&o.t>0&&!o.off?Math.sin(t*70)*1.5:0;if(c){for(const q of[.14,.86]){const X=o.x+o.w*q;g.fillStyle='#14110d';g.fillRect(X-2.4,o.y-240,4.8,244);g.fillStyle='#7a6440';for(let y=o.y-238;y<o.y;y+=9)g.fillRect(X-1.3,y,2.6,6.4)}}this.mp('brett',o.x+o.w/2,o.y-4+j,{w:o.w+8,py:0,hh:c?Math.min(38,(o.w+8)*.34):Math.min(52,(o.w+8)*.34)})},
 meerHinten(t){if(!LV.meer)return;if(window.ROH)this.roh();const l=cam.x-VW/2-60,r=cam.x+VW/2+60,T=LV.turm;
  for(const s of solids)if(s.k==='balken'&&s.x<r&&s.x+s.w>l){for(let y=s.y+s.h;y>s.y+1;y-=s.w*3.1){const h=Math.min(s.w*3.1,y-s.y),m=FR.mprops.brett;g.save();g.translate(s.x+s.w/2,y);g.rotate(-Math.PI/2);g.drawImage(IMG.mprops,m[0]+4,m[1],(m[2]-8)*h/(s.w*3.1),m[3]*.48,0,-s.w/2-2,h+.6,s.w+4);g.restore()}}
  else if(s.k==='griff'&&s.x<r&&s.x>l){/* alte Netze an der Wand: hier haelt man sich */g.strokeStyle='#1a1712';for(const[c,w]of[['#15120e',3.4],['#7d7456',1.5]]){g.strokeStyle=c;g.lineWidth=w;for(let y=s.y+8;y<s.y+s.h-10;y+=26){g.beginPath();g.moveTo(s.x+7,y);g.lineTo(s.x-7,y+13);g.lineTo(s.x+7,y+26);g.stroke()}}}
  for(const o of ows)if(!o.off&&o.x<r&&o.x+o.w>l){if(o.k==='ledge'&&T&&o.x>=T.x0||o.k==='cbrett')this.brettZ(o,t);else if(o.k==='floss'){const b=LV.becken[o.fl],s=b.y-9<=o.y0+2,rot=s?Math.sin(t*1.4+o.x)*.012:0;this.mp('floss',o.x+o.w/2,o.y-7,{w:o.w+26,py:0,rot})}}
  if(T){/* Tuer schlaegt zu */const d=T.tuer;if(!d.off&&d.x<r&&d.x>l){g.fillStyle='#0c0f10';g.fillRect(d.x+6,d.y,34,150);const m=FR.mprops.brett;for(let i=0;i<3;i++){g.save();g.translate(d.x+10+i*11,d.y+150);g.rotate(-Math.PI/2);g.drawImage(IMG.mprops,m[0]+6,m[1],m[2]-12,m[3]*.46,0,-6,150,12.6);g.restore()}g.fillStyle='#1b1a18';for(const y of[30,112])g.fillRect(d.x+4,d.y+y,38,7)}}
  for(const a of LV.arena||[])for(const h of a.h)if(!h.off&&h.x>l&&h.x<r){const k=ease(h.t||0);this.mp('gitter',h.x+15,h.y+h.h+8-(1-k)*260,{hh:270,w:86})}
  for(const e of LV.ents){if(e.x<l-120||e.x>r+120)continue;
   if(e.t==='glocke'){const a=this.pendel(e,t,.75),y=e.y+7,b=LV.becken[e.b],zeit=b.zeit&&!b.an;gi('dark',e.x-14,y-2,34,7,.5);this.mp('pfosten',e.x-16,y,{h:140});this.mp('glocke',e.x+13,y-114,{h:78,py:0,rot:a});light(e.x+10,e.y-80,120,.55);if(e.sw>.5){g.globalCompositeOperation='lighter';gi('warm',e.x+13,e.y-76,40,40,(e.sw-.5)*.8);g.globalCompositeOperation='source-over'}if(zeit){const q=lim(b.t/b.zeit,0,1);g.globalCompositeOperation='lighter';gi('warm',e.x+13,e.y-78,30,36,.18+.24*q*(.6+.4*Math.sin(t*(4+6*(1-q)))));g.globalCompositeOperation='source-over'}}
   else if(e.t==='klang'){const a=this.pendel(e,t,.8,6);for(let y=e.y-52;y>Math.max(cam.y-VH*.6-20,e.turm?e.y-260:-9e9);y-=9.5){g.fillStyle='#14110d';g.fillRect(e.x-2.5,y-9,5,9.6);g.fillStyle='#6f6a5c';g.fillRect(e.x-1.3,y-8,2.6,6.4)}this.mp('klang',e.x,e.y-54,{h:78,py:0,rot:a});const p=e.cd>0?0:.5+.5*Math.sin(t*2.6+e.x);light(e.x,e.y,120,.7);g.globalCompositeOperation='lighter';gi('warm',e.x,e.y+4,30,30,.16+.16*p+(e.sw>.6?(e.sw-.6):0));g.globalCompositeOperation='source-over'}
   else if(e.t==='zug'){const A=e.y<600&&!LV.turm||LV.turm&&e.x>LV.turm.x0;if(A)this.mp('schacht',e.x,e.y+7,{w:104});for(let i=0;i<9;i++){const u=(t*.42+i/9)%1,H=e.y-e.top,y=e.y-u*H,x=e.x+Math.sin(t*1.3+i*2.4+u*5)*30,L=34+i%3*16,q=Math.sin(u*3.14)*.34;g.globalAlpha=q;g.fillStyle='#dcebe2';g.beginPath();g.moveTo(x-1.4,y);g.quadraticCurveTo(x+4,y-L*.5,x,y-L);g.quadraticCurveTo(x+8,y-L*.5,x+1.4,y);g.fill()}g.globalAlpha=1;light(e.x,(e.y+e.top)/2,190,.24,'pale')}
   else if(e.t==='grosse'){const a=this.pendel(e,t,.42,5),y=e.y+8;gi('dark',e.x,y-2,110,9,.55);this.mp('stuhl',e.x,y,{h:178});this.mp('grosse',e.x-2,y-142,{h:101,py:0,rot:a});light(e.x,e.y-90,230,.8);if(!LV.turm.st){const p=.5+Math.sin(t*1.7)*.5;g.globalCompositeOperation='lighter';gi('warm',e.x,e.y-88,60,56,.12+.12*p);g.globalCompositeOperation='source-over'}}
   else if(e.t==='webstuhl'){const y=e.y+7;gi('dark',e.x,y-2,64,8,.5);this.mp('webstuhl',e.x,y,{h:128});if(!SAVE.gleit){const p=.5+Math.sin(t*2)*.5;light(e.x+10,e.y-60,210+p*40,1);g.globalCompositeOperation='lighter';gi('warm',e.x+26,e.y-62,50,38,.28+.2*p);g.globalCompositeOperation='source-over'}else{g.globalAlpha=.55;g.fillStyle='#151a19';g.fillRect(e.x+8,e.y-76,50,28);g.globalAlpha=1}}}},
 /* Wasser: dunkle Tiefe, gezeichnete Wellenkante, Lichtstreifen. Alles in Reichweite der Kamera */
 meerVorn(t){if(!LV.meer)return;const l=cam.x-VW/2-20,r=cam.x+VW/2+20,u=cam.y+VH*.46+20,o=cam.y-VH*.6;for(const w of waters){const a=Math.max(l,w.x),b=Math.min(r,w.x+w.w),y=w.y;if(b<=a||y>u||w.bk&&y>w.bk.grund||w.turm&&LV.turm.st===0)continue;const v=w.turm?LV.turm.st===2?1:0:Math.min(1,Math.abs(w.bk?.v||0)/140),z=Math.max(y,o);
   const gr=g.createLinearGradient(0,y,0,y+330);gr.addColorStop(0,'rgba(18,64,66,.62)');gr.addColorStop(.35,'rgba(10,40,46,.82)');gr.addColorStop(1,'rgba(5,18,22,.97)');g.fillStyle=gr;g.fillRect(a,z,b-a,u-z+4);
   const H=x=>Math.sin(x*.021+t*1.3)*2.1+Math.sin(x*.047-t*2.1)*1.3+v*(Math.sin(x*.06+t*9)*2.6+Math.sin(x*.13-t*12)*1.4);
   /* Kante in kurzen Stuecken: erst Tusche, dann Licht */
   for(const[c,dy,th]of[['#0a1416',-1.8,4.6],['#7fb0a8',-.6,2.2],['#dff0e4',-1,.9]]){g.fillStyle=c;for(let x=Math.floor(a/18)*18;x<b;x+=18){const p=Math.max(a,x),q=Math.min(b,x+18);if(q<=p)continue;g.beginPath();g.moveTo(p,y+H(p)+dy);g.lineTo(q,y+H(q)+dy);g.lineTo(q,y+H(q)+dy+th);g.lineTo(p,y+H(p)+dy+th);g.fill()}}
   const n=Math.ceil((b-a)/46);for(let i=0,k=Math.floor(a/46);i<=n+1;i++,k++){const h=((k*7919)%101+101)%101/101,x=k*46+h*40+Math.sin(t*.6+k)*9,L=(16+h*34)*(.55+.45*Math.sin(t*1.1+k*1.7)),Y=y+9+h*h*92;if(L<4||x<a||x+L>b||Y>u)continue;g.globalAlpha=(.5-h*.34)*(.6+.4*Math.sin(t*1.7+k));g.fillStyle='#a8d0c4';g.fillRect(x,Y,L,1.5)}g.globalAlpha=1;
   if(v>.2&&Math.random()<.8)for(let i=0;i<3;i++)parts.push({x:a+Math.random()*(b-a),y:y-1,vx:(Math.random()-.5)*60,vy:-60-Math.random()*120*v,l:.5,m:.5,c:Math.random()<.5?'#dff0e4':'#7fb0a8',s:1.8+Math.random()*1.6,g:420})}
  /* Klang: ein paar kurze Tuschestriche links und rechts der Glocke */
  for(const q of wellen){const k=q.t/(q.g?.8:.5);if(k>=1)continue;const R0=(q.g?84:q.k?22:34),n=q.g?3:2;g.globalAlpha=(1-k)*.8;for(const d of[-1,1])for(let i=0;i<n;i++){const R=R0+i*(q.g?20:10)+k*(q.g?46:20),w=.5-i*.1;for(const[c,b]of[['#0c1514',4.4],['#efe6bd',1.8]]){g.strokeStyle=c;g.lineWidth=b*(1-k*.7);g.beginPath();g.arc(q.x,q.y,R,d>0?-w:3.1416-w,d>0?w:3.1416+w);g.stroke()}}}g.globalAlpha=1},
 /* Gegner aus dem Wasser */
 mfoe(e,t){if(Math.abs(e.x-cam.x)>VW/2+130)return;const bg=e.k==='wicht'||e.k==='widder',A=bg?IMG.bfoe&&'bfoe':IMG.mfoe?'mfoe':null,K=e.K,W=e.st==='wind'?1-Math.max(0,e.t)/(e.tm||K.wind):0,die=e.st==='die',q=.75-e.t,a=die?lim(e.t*2.6,0,1):1,y=e.y+FOOT;let f,rot=0,sx=1,sy=1,oy=0,x=e.x,tief=0;const n={nix:'n',glockner:'b',wicht:'w',widder:'r'}[e.k],go=e.st==='walk'&&e.still<=.12;
  if(e.k==='wicht'){f=die||e.st==='flinch'?7:e.st==='wind'?3:e.st==='hit'?4:e.st==='rest'?5:go?1+Math.floor(e.walk/15)%2:0;oy=-e.hy;if(go)oy-=Math.abs(Math.sin(e.walk*.12))*4;if(e.st==='wind'&&W>.5)x+=Math.sin(t*90)}
  else if(e.k==='widder'){f=die||e.st==='flinch'?7:e.st==='wind'?3:e.st==='hit'?4+Math.floor(e.walk/44)%2:e.st==='rest'?6:go?1+Math.floor(e.walk/24)%2:0;if(e.st==='hit')oy=-Math.abs(Math.sin(e.walk*.07))*7;if(e.st==='wind'){x-=e.face*8*ease(W);if(W>.5)x+=Math.sin(t*80)*1.2}}
  else if(e.k==='nix'){f=die||e.st==='flinch'?7:e.st==='wind'?3:e.st==='hit'?(e.sprg?5:4):e.st==='rest'?(e.ht-e.t<0&&e.t>K.rest-.1?4:6):go?1+Math.floor(e.walk/20)%2:0;tief=e.tief||0;if(e.st==='auf'||e.st==='unter')tief=1;if(e.sprg)oy=-e.hy;if(e.st==='wind'&&W>.6)x+=Math.sin(t*85);if(e.st==='rest')sy=1+Math.sin(t*8)*.016;if(!go&&e.st==='walk')sy=1+Math.sin(e.age*3)*.012}
  else{f=die||e.st==='flinch'?7:e.st==='wind'?(e.zg===1?5:3):e.st==='hit'?(e.zg===1?5:4):e.st==='rest'?6:go?1+Math.floor(e.walk/26)%2:0;if(e.st==='wind'&&e.zg===1){rot=-.12*ease(W*2);x-=e.face*10*ease(W*1.4);if(W>.5)x+=Math.sin(t*70)*1.3}else if(e.st==='wind'&&W>.6)x+=Math.sin(t*75)*1.2;if(e.st==='hit'&&e.zg===1)oy=-Math.abs(Math.sin(e.age*17))*4;if(e.klirr>0)x+=Math.sin(t*110)*2.4;if(e.st==='rest')rot=Math.sin(t*3)*.03}
  if(die){rot=-Math.min(1.3,q*q*8);oy=-10*Math.min(1,q*q*7)}if(e.st==='rise'){oy=Math.max(0,e.t)*70}
  const H={nix:70,glockner:104,wicht:44,widder:72}[e.k];
  if(e.k==='nix'&&(tief>0||e.sprg||e.st==='alert')){/* seine Pfuetze */const k=e.st==='unter'?.75:1;g.globalAlpha=.9*Math.max(tief,.5);g.fillStyle='#0c1a1b';g.beginPath();g.ellipse(e.x,y-1,34*k,5.5,0,0,7);g.fill();g.fillStyle='#8fbab0';g.globalAlpha=.7;g.fillRect(e.x-20*k+Math.sin(t*5)*3,y-3,24*k,1.4);g.fillRect(e.x+2,y,20*k,1.2);g.globalAlpha=1}
  if(e.st==='unter'||e.st==='auf'){light(e.x,y-8,70,.4,'pale');return}
  gi('rauch',x,y-H*.5,H*.9+16,H*.85+14,(bg?.5:.55)*a*(1-tief));light(x,y-H*.5,H*1.5+20,.5*a);gi('dark',x,y-1,K.w*.95,7,.5*a*(1-tief));g.save();if(tief>0||e.st==='rise'){g.beginPath();g.rect(x-110,y-190,220,190);g.clip()}g.globalAlpha=a;g.translate(x,y+oy+tief*H*.86);g.scale(e.face*sx,sy);g.rotate(rot);const F=n+f;
  if(A){spr(A,F);g.globalAlpha=a*.5;g.globalCompositeOperation='lighter';spr(A,F);g.globalCompositeOperation='source-over';if(e.flash>0){g.globalAlpha=a*(OPT.calm?.35:.85);spr(A,F,TINT[A])}}else{g.fillStyle='#79a';g.fillRect(-K.w/2,-K.h,K.w,K.h)}g.restore();g.globalAlpha=1}};
