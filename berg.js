'use strict';
/* ---------- Kapitel 4: Der Berg der Schlaefer ----------
 Unter dem Schnee liegen Riesen. Ihr Atem kommt und geht: mal schiebt er dich, mal traegt er dich.
 Ganz oben wacht einer auf. */
const BW=/*GEO4*/{"FL": [[0, 900, 300, "e"], [900, 1300, 150, "e"], [1300, 1480, -10, "e"], [1480, 2300, -150, "e"], [2300, 2520, -20, "t"], [2520, 3160, -150, "e"], [3160, 3700, -310, "e"], [5300, 6900, -640, "e"], [6900, 8000, -1640, "e"], [8600, 8760, -1600, "r"], [9500, 9945, -1760, "e"], [11100, 12462, -1928, "e"], [12462, 12720, -2100, "e"], [12720, 12905, -2260, "e"], [12905, 16500, -2400, "e"]], "TF": [[3700, 5300, 250], [8000, 11100, -1000], [17800, 19300, 60]], "LE": [[4490, -850, 150], [6690, -900, 120], [6540, -1130, 130], [6690, -1380, 120]], "FE": [[1980, -150, 70, 74], [2760, -150, 70, 74]], "BR": [[3860, -330, 210, 58, 0], [4290, -420, 210, 78, 1.3], [4720, -510, 210, 78, 2.6], [5085, -590, 160, 50, 3.9], [9075, -1640, 150, 70, 1]], "WI": [{"x0": 1560, "x1": 3150, "y0": -520, "y1": -100, "d": -1, "T": 4.6, "an": 2.3, "k": 1}, {"x0": 8000, "x1": 11180, "y0": -2300, "y1": -1100, "d": 1, "T": 5, "an": 3.2, "k": 1, "auf": [9930, 11140, -1975]}], "ZG": [[4395, -300, -960, 60, 4.6, 2.4], [6770, -650, -1170, 130, 4.8, 2.5], [6640, -1140, -1690, 150, 5.4, 3.0]], "HK": [[10160, -1960], [10510, -2030], [10850, -2060]], "SC": [3340, 5440, 6480, 7060, 9620, 11230, 12380, 13980], "KF": [[18230, 18560, -300], [18720, 18880, -440], [18440, 18580, -600], [18700, 18930, -760], [18250, 18430, -900], [18600, 18760, -1060], [18230, 18400, -1200], [18540, 19000, -1330]], "EI": [[6610, -990, -640, 3.4, 0], [6735, -990, -640, 4.1, 1.3], [6865, -990, -640, 3.7, 2.2], [12600, -2380, -2100, 3.2, 0.4], [12820, -2540, -2260, 3.6, 1.7]]}/*ENDE4*/;
function buildBerg(){LV=blank();LV.k=4;LV.berg=1;LV.x0=0;LV.x1=16500;LV.fall=1400;LV.start=[90,258];
 sol(-600,-1800,600,3600,'e',{slick:1});sol(16500,-4200,400,4200,'e',{slick:1,nt:1});
 for(const[a,b,y,k]of BW.FL){if(k==='r'){sol(a,y,b-a,30,'e');continue}sol(a,y,b-a,a===9500?1500:2400,'e',{slick:[9500,11100].includes(a)?1:0});if(k==='t')LV.spikes.push(R(a+6,y-14,b-a-12,18))}
 for(const[x,y,w]of BW.LE)plat(x,y,w,'eis');
 for(const[x,y,w,h]of BW.FE)sol(x,y-h,w,h+4,'fels');
 for(const[x,y,w,A,p]of BW.BR)plat(x,y,w,'floss',{br:{y,A,p}});
 for(const[a,b,y]of BW.TF){const w=R(a,y,b-a,3000);w.tief=1;LV.waters.push(w)}
 LV.wind=BW.WI.map(w=>({...w,s:0}));LV.lk=0;
 for(const[x,y,t,w,T,an]of BW.ZG)ent("zug",x,y,{top:t,w:w+14,T,an:an+.9,p:(x*7)%5});
 LV.tropf=BW.EI.map(([x,y0,y1,T,p])=>({x,y0,y1,T,p}));for(const q of LV.tropf)plat(q.x-48,q.y0-32,96,'eis');LV.haken=BW.HK;for(const[a,b,y]of BW.KF)plat(a,y,b-a,'koerper');
 LV.areas=[{x:-600,n:'Am Fuß des Berges',amb:[214,222,232]},{x:3700,n:'Die atmende Schlucht',amb:[204,214,228]},{x:5320,n:'Die kalte Hand',amb:[204,212,226]},{x:7900,n:'Windgrat',amb:[210,220,234]},{x:11090,n:'Steinkreis',amb:[212,220,230]},{x:12930,n:'Das Gesicht',amb:[204,212,226]},{x:17000,n:'',amb:[196,204,220]}].map(a=>({...a,fix:1,bg:0}));
 for(const x of BW.SC){const f=BW.FL.find(q=>q[0]<=x&&q[1]>x);shrine(x,f[2])}
 ent('heart4',4565,-850);ent('rune',7850,-1640,{id:4});ent('door',16240,-2400,{plain:1});
 LV.arena=[{x0:11360,x1:12330,y:-1928,id:'s',wellen:[[['wicht',.2],['wicht',.75],['wicht',.9]],[['widder',.85],['wicht',.2]],[['guard',.8],['witch',.15],['wicht',.6]]]}];
 for(const a of LV.arena)a.h=[sol(a.x0-30,a.y-330,30,330,'gitter',{door:1,slick:1,off:true}),sol(a.x1,a.y-330,30,330,'gitter',{door:1,slick:1,off:true})];
 foe('wicht',760,300);foe('wicht',1180,150);foe('wicht',1240,150);foe('kraehe',1700,-420);foe('widder',2140,-150);
 foe('witch',3560,-310);
 foe('wicht',5760,-640);foe('wicht',5840,-640);foe('widder',6120,-640);
 foe('widder',7560,-1640);foe('wicht',7760,-1640);
 foe('kraehe',9965,-1980);foe('wicht',9800,-1760);
 foe('wicht',12820,-2260);foe('widder',13500,-2400);
 LV.boss={x0:14150,x1:15560,y:-2400,at:14860,trig:14420};
 LV.glut=[];LV.pools=[];LV.lamps=[];LV.decor=[];LV.backs=[];LV.deep=[];
 LV.rufe=[[220,'Leise.'],[2560,'Sie träumen von uns.'],[3340,'Halt dich fest, wenn er atmet.'],[8300,'So hoch oben ist es fast hell.'],[13250,'Er hat dich gehört.']].map(([x,l])=>({x,l}));voice={l:'',t:0,q:[]};return LV}
/* ---------- Atem ----------
 T Dauer eines Zuges, an so lange atmet er aus. s: aktuelle Staerke, minus heisst er zieht */
const atemU=(q,t)=>{const u=((t+(q.p||0))%q.T+q.T)%q.T;return u<q.an?Math.min(1,u*2.4,(q.an-u)*3):-.42*Math.min(1,(u-q.an)*2,(q.T-u)*2)};
function atemStep(dt){if(!LV.berg)return;const px=P.x+11,py=P.y+20;
 for(const w of LV.wind){const o=w.s;w.s=atemU(w,time);if(o<=0&&w.s>0&&Math.abs(px-lim(px,w.x0,w.x1))<500)ton('atem',.4,1,0,lim(px,w.x0,w.x1));if(!w.s||P.dead||P.gone||frozen)continue;if(px>w.x0&&px<w.x1&&py>w.y0&&py<w.y1){
   /* hinter einem Fels ist es still */const L=near.some(s=>!s.off&&s.k==='fels'&&(w.d<0?s.x+s.w<=0:0)||s.k==='fels'&&!s.off&&(w.d<0?s.x>=P.x+20&&s.x-P.x<120:s.x+s.w<=P.x+2&&P.x-s.x-s.w<120)&&P.y+34>s.y);
   if(!L&&P.dash<=0&&!P.wall&&!P.man&&!P.homing){const v=w.s*w.d*(P.glide?430:P.ground?168:205);const nx=P.x+v*dt;if(frei(nx,P.y))P.x=nx}}
  if(Math.abs(w.s)>.1&&Math.random()<Math.abs(w.s)*.95){const x=cam.x+(Math.random()-.5)*VW*1.1,y=lim(cam.y+(Math.random()-.6)*VH,w.y0,w.y1);if(x>w.x0-80&&x<w.x1+80)parts.push({x,y,vx:w.d*w.s*(520+Math.random()*420),vy:(Math.random()-.5)*30,l:.7,m:.7,c:Math.random()<.6?'#eef4f6':'#b9c8d2',s:1.6+Math.random()*2,g:0})}}
 for(const e of LV.ents)if(e.t==='zug'){const o=e.s||0;e.s=atemU(e,time);if(o<=0&&e.s>0&&Math.abs(e.x-px)<620)ton('atem',.32,1.15,0,e.x);if(Math.abs(e.x-px)<900&&Math.random()<Math.abs(e.s)*.4)parts.push({x:e.x+(Math.random()-.5)*2*e.w,y:e.s>0?e.y-Math.random()*(e.y-e.top)*.8:e.top+Math.random()*(e.y-e.top),vx:(Math.random()-.5)*14,vy:-e.s*(330+Math.random()*200),l:1,m:1,c:Math.random()<.6?'#eef4f6':'#b9c8d2',s:1.5+Math.random()*1.8,g:0})}
 /* Eiszapfen: loesen sich im Takt */
 for(const q of LV.tropf){const u=((time+q.p)%q.T+q.T)%q.T,n=u<.85?0:u-.85;q.h=u<.85;q.yy=q.y0+n*n*760;if(u>.85&&q.yy<q.y1&&over({x:P.x+4,y:P.y+4,w:P.w-8,h:P.h-6},R(q.x-7,q.yy-34,14,40)))hurt(1,q.x);const w=q.yy>=q.y1;if(w&&!q.w&&Math.abs(q.x-px)<600){ton('eis',.2,1,0,q.x);dust(q.x,q.y1-4,8,'#cfe2ec',150,.5)}q.w=w}
 /* Brustkoerbe heben und senken sich */
 for(const o of ows)if(o.br){const b=o.br,ny=b.y-b.A*(.5-.5*Math.cos((time/4.6)*6.283+b.p)),d=ny-o.y;if(d){const auf=P.on===o&&P.ground&&!P.dead&&!P.gone&&P.y+40<o.y+3;o.y=ny;if(auf){P.y=ny-P.h;P.oy+=d;P.vy=0}}}
 if(LV.lk>0)LV.lk-=dt}
/* ---------- Gegner am Berg ----------
 Wicht: klein, nie allein. Er wartet, bis du beschaeftigt bist, und springt dann.
 Widder: stuermt quer durch, prallt an Waenden ab, ist danach benommen. */
Object.assign(KIND,{wicht:{hp:3,w:24,h:34,speed:120,range:150,wind:.46,hit:.42,rest:.9,dmg:1,see:380,ki:wichtKI},widder:{hp:9,w:58,h:54,speed:60,range:420,wind:.78,hit:1.1,rest:1.7,dmg:1,see:460,ki:widderKI}});
Object.assign(WALDCOL,{wicht:'#8c8a86',widder:'#d8d2c2'});Object.assign(WALDPUSH,{wicht:260,widder:70});Object.assign(WALDDROP,{wicht:0,widder:2});
VOICE.wicht=()=>ton('v_wicht',.26);VOICE.widder=()=>ton('v_widder',.32);
const siehtB=(e,px,py)=>!P.dead&&!P.gone&&!(schonT>0)&&(e.jagd||!ruheort()&&py>e.y-200&&py<e.y+60&&Math.abs(px-e.x)<e.K.see)&&px>e.z0-260&&px<e.z1+260;
function wichtKI(e,dt,px,py){const K=e.K,dx=px-e.x,ad=Math.abs(dx),dir=dx>=0?1:-1,see=siehtB(e,px,py);
 switch(e.st){
 case'idle':case'sleep':if(see){e.st='alert';e.t=.25+Math.random()*.25;e.awake=true;e.face=dir;VOICE.wicht()}return 0;
 case'alert':if(e.t<=0){e.st='walk';e.cd=.2+Math.random()*.5;e.sei=Math.random()<.5?-1:1}return 0;
 case'flinch':if(e.t<=0){e.st='walk';e.cd=.4}return 0;
 case'walk':{if(!see){e.st='idle';e.awake=false;return 0}e.face=dir;const L=foes.filter(o=>o!==e&&o.awake&&o.st!=='die'&&Math.abs(o.x-px)<320),besch=L.some(o=>o.st==='wind'||o.st==='hit')||P.atk>0;
   /* zwei Wichte nehmen dich in die Mitte */if(L.some(o=>o.k==='wicht'&&(o.x-px)*(e.x-px)>0&&Math.abs(o.x-px)<ad))e.sei=-dir;else e.sei=dir>0?-1:1;
   const ziel=px+e.sei*(besch?112:150),d=ziel-e.x;if(e.cd<=0&&(tokenT<=0||besch&&tokenT<.35)&&ad>56&&ad<175&&Math.abs(py+20-e.y)<130){e.st='wind';e.t=e.tm=K.wind;tokenT=Math.max(tokenT,.32);ton('v_wicht',.2,1.2);return 0}
   if(!(e.hopT>e.age)&&Math.abs(d)>90&&e.x>e.z0+30&&e.x<e.z1-30&&Math.random()<dt*.8)e.hopT=e.age+.3;return Math.abs(d)>12?Math.sign(d)*K.speed*(Math.abs(d)>120?1.35:.8):0}
 case'wind':if(e.t>.14)e.face=dir;if(e.t<=0){e.st='hit';e.t=e.ht=K.hit;e.hitDone=false;e.wv=lim(ad/K.hit*1.12,190,430);ton('sprung',.24,1.4)}return 0;
 case'hit':{const q=1-Math.max(0,e.t)/e.ht;e.hy=Math.sin(Math.min(1,q)*3.14)*44;if(!e.hitDone&&over({x:P.x+3,y:P.y+3,w:P.w-6,h:P.h-6},R(e.x-14+e.face*6,e.y-e.hy-34,28,30))){if(parFoe(e)){if(e.st==='die')return 0;e.hy=0;e.st='flinch';e.t=.5;hitFoe(e,3,px,'side');return 0}if(hurt(1,e.x))e.hitDone=true}if(e.t<=0){e.hy=0;e.st='rest';e.t=K.rest;dust(e.x,e.y,6,'#e8eef0',110,.4)}return e.face*e.wv}
 case'rest':e.hy=0;if(e.t<=0){e.st='walk';e.cd=.7+Math.random()*.8}return 0}return 0}
function widderKI(e,dt,px,py){const K=e.K,dx=px-e.x,ad=Math.abs(dx),dir=dx>=0?1:-1,see=siehtB(e,px,py);
 switch(e.st){
 case'idle':case'sleep':if(see){e.st='alert';e.t=.5;e.awake=true;e.face=dir;VOICE.widder()}return 0;
 case'alert':if(e.t<=0){e.st='walk';e.cd=.3}return 0;
 case'flinch':if(e.t<=0)e.st='walk';return 0;
 case'walk':if(!see){e.st='idle';e.awake=false;return 0}if(dir!==e.face){e.dr=(e.dr||0)+dt;if(e.dr>.3){e.face=dir;e.dr=0}return 0}e.dr=0;
  if(e.cd<=0&&tokenT<=0&&ad>70&&ad<K.range&&Math.abs(py+20-e.y)<120){e.st='wind';e.t=e.tm=K.wind;e.n2=0;tokenT=1.3;ton('v_widder',.3,.85);return 0}return ad>230?e.face*K.speed:ad<130?-e.face*K.speed*1.3:0;
 case'wind':if(Math.random()<.5)dust(e.x+e.face*20,e.y-2,1,'#e8eef0',90,.4);if(e.t<=0){e.st='hit';e.t=e.ht=K.hit;e.hitDone=false;ton('stampfen',.28,1.5)}return 0;
 case'hit':{const w=e.face>0?e.x>=e.z1-3:e.x<=e.z0+3;if(!e.hitDone&&over({x:P.x+3,y:P.y+4,w:P.w-6,h:P.h-6},R(e.face>0?e.x+2:e.x-38,e.y-46,36,42))){if(parFoe(e))return 0;if(hurt(1,e.x)){e.hitDone=true;P.vx=e.face*400;P.lock=.26}}
   e.lf=(e.lf||0)+dt;if(e.lf>.15){e.lf=0;thud(.3);dust(e.x-e.face*24,e.y-2,2,'#e8eef0',120,.4)}
   if(w){/* prallt ab und kommt noch einmal zurueck, dann sitzt er benommen da */const kante=!solids.some(s=>!s.off&&s.y<e.y-20&&s.y+s.h>e.y-10&&(e.face>0?Math.abs(s.x-e.x)<60:Math.abs(s.x+s.w-e.x)<60));if(!kante){addTrauma(.35);ton('bums',.5)}if(!e.n2&&!kante){e.n2=1;e.face*=-1;e.t=.9;e.hitDone=false;return 0}e.st='rest';e.t=kante?.9:K.rest+.4;return 0}
   if(e.t<=0){e.st='rest';e.t=e.hitDone?.8:K.rest*.75;return 0}return e.face*470*Math.min(1,.3+(e.ht-e.t)*3)}
 case'rest':if(e.t<=0){e.st='walk';e.cd=.5}return 0}return 0}
/* ---------- Der Schlaefer: erster Hauptboss ----------
 Erster Teil: er steht hinter der Kuppe und kaempft mit den Haenden. Wo eine Hand aufschlaegt, bleibt sie einen Moment liegen.
 Atmet er nach oben aus, traegt dich die Luft bis vor sein Gesicht.
 Zweiter Teil: er hebt dich hoch. Man klettert an ihm hinauf bis zum Ohr, in dem der Kloeppel steckt. */
const R2={x:18330,y:-300};let hart=null;/* gemeinsame Hiebpruefung */
const rRaum=z=>{LV.x0=z?18080:ROOM==='boss4'?14060:0;LV.x1=z?19020:16500};
function rInit(){const A=LV.boss;rRaum(LV.r2);if(!A.h)A.h=[sol(A.x0-40,A.y-620,34,620,'hedge',{hedge:1,off:true,slick:1}),sol(A.x1+6,A.y-620,34,620,'hedge',{hedge:1,off:true,slick:1})];for(const h of A.h)h.off=true;
 const z=LV.r2?2:1;boss={kind:'r',x:A.at,y:A.y,f:-1,hip:0,st:z===2?'klettern':'sleep',t:z===2?3:0,tm:3,hp:z===2?60:100,max:z===2?60:100,flash:0,shake:0,ph:z,done:false,A,age:0,cd:1,last:'',poke:0,al:1,lamps:[],n:0,ky:z===2?0:330,fr:0,hd:[],eis:[],zg:0,oben:0,fl:0};LV.bz=null}
const rKopf=()=>{const b=boss;return R(b.x-62,b.y-330+b.ky,124,120)};
const rOhr=()=>R(18735,-1610,190,150);
function rTargets(){const b=boss,l=[];if(b.st==='sleep'||b.st==='dead'||b.st==='heben'||b.st==='wake')return l;
 for(const h of b.hd)if(h.auf>0)l.push({x:h.x-58,y:h.y-(h.k==='wand'?118:74),w:116,h:h.k==='wand'?116:72,o:h,hit:(d,fx,how)=>rHit(d,fx,how,h)});
 if(b.ph===1&&b.st==='atem')l.push({...rKopf(),o:b,hit:(d,fx,how)=>rHit(d,fx,how,b)});
 if(b.ph===2&&b.oben)l.push({...rOhr(),o:b,hit:(d,fx,how)=>rHit(d,fx,how,b)});return l}
function rHit(d,fx,how,o){const b=boss,kopf=o===b;d=d>1?2:1;if(kopf&&b.ph===1)d+=1;if(b.ph===2&&b.hd.some(h=>h.auf>0))d+=1;if(ham())d+=1;b.hp-=d;b.flash=.1;b.shake=.14;o.fl=.1;b.poke++;hitStop(d>1?.07:.045);addTrauma(d>1?.3:.16);buzz(d>1?16:9);kopf&&b.ph===2?ton('klang',.3,.6,0,18950):cutSound(d>1);const x=kopf?(b.ph===2?lim(P.x+11+P.face*30,18760,18900):lim(P.x+11+P.face*40,b.x-50,b.x+50)):lim(P.x+11+P.face*46,o.x-46,o.x+46),y=lim(P.y-10,(kopf?b.ph===2?-1590:rKopf().y+10:o.y-70),(kopf?b.ph===2?-1480:rKopf().y+110:o.y-10));
 cuts.push({x,y,a:how==='up'?-1.4:how==='side'?(P.combo===2?-.45:.5):1.5,l:.14,m:.14,b:d>1});for(let i=0;i<10;i++)parts.push({x,y,vx:(Math.random()-.5)*320,vy:-60-Math.random()*200,l:.6,m:.6,c:i%3?'#8f9296':'#ffd9a0',s:2+Math.random()*3,g:620});
 if(b.hp<=0){if(b.ph===1){bossAct('heben',3.4);b.hd=[];LV.bz=null;shots=[];waves=[];addTrauma(.9);hitStop(.16);ton('riese',.6,.8);buzz(60)}else if(b.st!=='dead'){b.st='dead';b.t=0;b.n=0;b.hd=[];b.eis=[];waves=[];if(ROOM==='berg'){SAVE.boss4=true;saveNow()}addTrauma(1);hitStop(.18);buzz(80);ton('glockeG',.5,1.3);ton('riese',.5,.7,.3);musicMode('sieg')}}return'boss'}
const rHand=(k,x,y,o={})=>{const h={k,x,y,vx:0,vy:0,t:0,auf:0,al:0,d:1,...o};boss.hd.push(h);return h};
const rSchlag=(x,y,w,h,fx)=>{if(!hart&&over({x:P.x+3,y:P.y+3,w:P.w-6,h:P.h-5},R(x-w/2,y-h,w,h))&&hurt(1,fx??x))hart=1};
/* Faust: haengt ueber dir, zittert, faellt */
function rFaust(q=1){const px=P.x+11,A=boss.A;const h=rHand('faust',lim(px+(Math.random()-.5)*160,A.x0+70,A.x1-70),boss.y-470,{st:'hang',t:.95*q,q});ton('steinzug',.3);return h}
function handStep(h,dt){const b=boss,A=b.A,px=P.x+11,z2=b.ph===2,bod=z2?-1330:b.y;h.t-=dt;if(h.fl>0)h.fl-=dt;h.al=Math.min(1,h.al+dt*5);
 if(h.k==='faust'){const oy=bod-(z2?205:200);if(h.st==='hang'){h.y+=(oy-h.y)*Math.min(1,dt*7);if(h.t>.3){const v=lim((px+P.vx*.1-h.x)*4,-330,330);h.x=lim(h.x+v*dt,z2?18560:A.x0+66,z2?18880:A.x1-66)}else h.zit=1;if(h.t<=0){h.st='fall';h.vy=700;hart=null;ton('schlagG',.4,.7)}}
  else if(h.st==='fall'){h.vy+=5200*dt;h.y+=h.vy*dt;rSchlag(h.x,h.y,96,100);if(h.y>=bod){h.y=bod;h.st='liegt';h.zit=0;h.k2=1;h.t=h.kurz?.5:z2?1.25:1.75;h.auf=h.kurz?0:1;thud(1.5);addTrauma(.6);buzz(26);ton('einschlag',.44);dust(h.x,bod,18,'#dfe6e8',260,.7);for(let i=0;i<8;i++)parts.push({x:h.x+(Math.random()-.5)*90,y:bod-6,vx:(Math.random()-.5)*420,vy:-160-Math.random()*260,l:.8,m:.8,c:'#777b80',s:3+Math.random()*4,g:800});if(!z2){wave(h.x+56,bod,1,300,1.2,34);wave(h.x-56,bod,-1,300,1.2,34)}}}
  else if(h.st==='liegt'){if(h.t<=0){h.st='weg';h.auf=0;h.t=.5;ton('steinzug',.22,1.1)}}
  else{h.y-=620*dt;h.al-=dt*6.5;h.weg=h.t<=0}}
 else if(h.k==='wand'){/* flache Hand fegt quer ueber die Kuppe, oder zwei klatschen zusammen */
  if(h.st==='warte'){h.y+=(b.y-h.y)*Math.min(1,dt*8);h.zit=h.t<.35;if(h.t<=0){h.st='los';hart=null;ton('schlagG',.42,.6);ton('steinzug',.3,.8)}}
  else if(h.st==='los'){h.v=Math.min(h.vm,(h.v||120)+dt*1900);h.x+=h.d*h.v*dt;if(Math.random()<.9)dust(h.x-h.d*30,b.y-2,2,'#dfe6e8',150,.5);rSchlag(h.x,h.y,64,112,h.x-h.d*40);if(h.d*(h.x-h.ziel)>=0){h.x=h.ziel;h.st='liegt';h.t=1.5;h.auf=1;thud(1.1);addTrauma(h.klatsch?.6:.35);if(h.klatsch&&h.d>0){ton('einschlag',.46);dust(h.x+20,b.y-50,20,'#dfe6e8',260,.6)}}}
  else if(h.st==='liegt'){if(h.t<=0){h.st='weg';h.auf=0;h.t=.45}}else{h.y+=420*dt;h.al-=dt*6.5;h.weg=h.t<=0}}}
function rStep(dt){const b=boss,A=b.A,px=P.x+11;b.t-=dt;b.cd-=dt;b.flash-=dt;b.shake-=dt;b.age+=dt;const k=b.tm?1-Math.max(0,b.t)/b.tm:1;for(const h of b.hd)handStep(h,dt);b.hd=b.hd.filter(h=>!h.weg);
 for(const e of b.eis){e.t-=dt;if(e.t<=0){e.vy=(e.vy||0)+1500*dt;e.y+=e.vy*dt;const bod=b.ph===2?(e.y>-1330&&e.x>18540?-1330:200):b.y;if(over({x:P.x+4,y:P.y+4,w:P.w-8,h:P.h-6},R(e.x-7,e.y-34,14,40))&&hurt(1,e.x))e.weg=1;if(e.y>bod){e.weg=1;ton('eis',.26,.9+Math.random()*.3,0,e.x);dust(e.x,bod-4,9,'#cfe2ec',160,.5)}}}b.eis=b.eis.filter(e=>!e.weg);
 const eis=(x,y,t)=>b.eis.push({x,y,t,vy:0});
 if(b.ph===1&&b.st!=='dead'&&b.st!=='sleep')b.x+=(lim(px,A.x0+330,A.x1-330)-b.x)*Math.min(1,dt*(b.st==='atem'||b.st==='zieh'?0:.55));
 switch(b.st){
 case'sleep':b.fr=3;if(P.x>A.trig&&!P.dead&&P.ground){for(const h of A.h)h.off=false;nearT=0;bossAct('wake',3.2);musicMode('boss');ton('riese',.5,.62);buzz(40)}return;
 case'wake':b.fr=k<.55?3:k<.9?1:0;b.ky=330*(1-ease(lim(k*1.5,0,1)));if(Math.random()<.6)addTrauma(dt*2.4);if(Math.random()<.7)parts.push({x:b.x+(Math.random()-.5)*300,y:b.y-20-Math.random()*200,vx:(Math.random()-.5)*60,vy:-20,l:1.2,m:1.2,c:'#e8eef0',s:2+Math.random()*3,g:320});if(k>.55&&!b.n){b.n=1;nameT=3.4;ton('riese',.6,.9);addTrauma(.7)}if(b.t<=0){bossAct('walk',.4);b.cd=.5}return;
 case'walk':{b.fr=0;if(P.dead||b.cd>0||b.hd.length)return;const halb=b.hp<b.max*.55,L=['faust','wisch','klatsch','faust'];if(b.zg>=(halb?2:3))L.length=0,L.push('atem');const Q=L.filter(q=>q!==b.last),c=Q.length?Q[Math.floor(Math.random()*Q.length)]:L[0];b.last=c;b.zg++;
  if(c==='faust'){bossAct('faust',halb?2.3:1.2);b.m=halb?3:1;b.nx=0}
  else if(c==='wisch'){const d=px>(A.x0+A.x1)/2?1:-1;/* kommt von der weiten Seite */rHand('wand',d>0?A.x0-30:A.x1+30,b.y+130,{st:'warte',t:.85,d,vm:halb?760:640,ziel:d>0?A.x1-60:A.x0+60});ton('steinzug',.36);bossAct('schau',1);if(halb)b.nach=1}
  else if(c==='klatsch'){const x=lim(px,A.x0+190,A.x1-190);for(const d of[-1,1])rHand('wand',x-d*330,b.y+130,{st:'warte',t:.95,d,vm:900,ziel:x-d*42,klatsch:1});ton('steinzug',.36,.9);bossAct('schau',1)}
  else{b.zg=0;bossAct('zieh',1.25);ton('sog',.4,.8)}return}
 case'faust':b.fr=0;b.nx-=dt;if(b.m>0&&b.nx<=0){b.m--;const h=rFaust(b.m?.72:1);h.kurz=b.m>0;b.nx=.78}if(b.m<=0&&!b.hd.length){bossAct('walk',.1);b.cd=b.hp<b.max*.55?.25:.5}return;
 case'schau':b.fr=0;if(b.t<=0&&!b.hd.length){if(b.nach){b.nach=0;bossAct('faust',1.2);b.m=1;b.nx=0;return}bossAct('walk',.1);b.cd=b.hp<b.max*.55?.25:.5}return;
 /* Er holt Luft: es zieht zu ihm hin. Dann blaest er nach oben */
 case'zieh':b.fr=1;{const d=Math.sign(b.x-px);if(!P.dead&&!P.gone&&P.dash<=0&&Math.abs(b.x-px)>20){const nx=P.x+d*70*dt;if(frei(nx,P.y))P.x=nx}if(Math.random()<.9)parts.push({x:px+(Math.random()-.5)*500,y:b.y-Math.random()*240,vx:(b.x-px)*.8,vy:-160,l:.6,m:.6,c:'#dfe9ec',s:2+Math.random()*2,g:0})}if(b.t<=0){bossAct('atem',3.6);b.n=0;ton('atem',.6,.7);ton('riese',.34,1.2);LV.bz={x:b.x,y:b.y-4,top:b.y-262,w:118,s:1,t:'zug'};addTrauma(.4)}return;
 case'atem':b.fr=1;LV.bz.s=b.t>.4?1:b.t/.4;addTrauma(dt*.7);if(Math.random()<.95)for(let i=0;i<2;i++)parts.push({x:b.x+(Math.random()-.5)*230,y:b.y-6-Math.random()*120,vx:(Math.random()-.5)*30,vy:-420-Math.random()*260,l:.75,m:.75,c:Math.random()<.6?'#f2f7f8':'#b9c8d2',s:2+Math.random()*2.4,g:0});b.nx=(b.nx||0)-dt;if(b.nx<=0&&b.t>.8){b.nx=b.hp<b.max*.55?.24:.36;let x=lim(px+(Math.random()-.5)*620,A.x0+30,A.x1-30);if(Math.abs(x-b.x)<150)x=b.x+(x<b.x?-1:1)*(150+Math.random()*120);eis(x,b.y-430,.55)}if(b.t<=0){LV.bz=null;bossAct('muede',1.3)}return;
 case'muede':b.fr=2;if(b.t<=0){bossAct('walk',.1);b.cd=.4}return;
 /* Er greift nach dir */
 case'heben':b.fr=k<.45?2:1;addTrauma(dt*2.2);P.inv=Math.max(P.inv,.6);if(k>.28&&!b.n){b.n=1;frozen=true;letGo();P.vx=0;b.griff=0}if(b.n){b.griff=Math.min(1,b.griff+dt*1.6);if(b.griff>=1)P.y-=520*dt*Math.min(1,(k-.5)*4),P.vy=0;frozen=true}if(b.t<=.45&&!b.m2){b.m2=1;}if(b.t<=0){frozen=false;b.m2=0;LV.r2=1;rRaum(1);b.ph=2;b.hp=b.max=60;b.oben=0;bossAct('klettern',3);b.n=0;for(const h of A.h)h.off=true;place(R2.x-11,R2.y-40);P.inv=1.2;cam.x=P.x+60;cam.y=camY=P.y-20;fade=1;fadeV=1;nearT=0}return;
 /* Klettern: er schuettelt sich. Wer dann auf dem Boden steht, fliegt */
 case'klettern':case'ruettel':{if(P.x>18540&&P.y+40<=-1329&&P.ground&&!b.oben){b.oben=1;bossAct('oben',.6);b.cd=.5;return}
  if(b.st==='klettern'){if(b.t<=0){bossAct('ruettel',1.15);ton('riese',.34,1.1);for(let i=0;i<2;i++)eis(lim(px+(Math.random()-.5)*340,18240,18980),P.y-330,.75+i*.2)}}else{b.shake=.1;addTrauma(dt*1.8);if(Math.random()<.6)parts.push({x:cam.x+(Math.random()-.5)*VW,y:cam.y-VH*.5,vx:0,vy:120,l:1.2,m:1.2,c:'#e8eef0',s:2+Math.random()*3,g:380});if(b.t<=.25&&!b.n){b.n=1;thud(1.4);addTrauma(.6);buzz(30);if(P.ground&&!P.dead&&!P.gone){P.vy=-330;P.vx=(P.x<18600?1:-1)*150;P.ground=false;P.lock=.16;P.jumping=false;P.hasDbl=true}}if(b.t<=0)bossAct('klettern',3.1)}return}
 case'oben':{if(P.dead)return;if(P.y>-1210&&P.ground){b.oben=0;b.hd=[];bossAct('klettern',2.4);return}if(b.cd>0||b.hd.length)return;b.zg=(b.zg+1)%3;if(b.zg===2){bossAct('stoss',1.1);b.n=0;ton('riese',.3,1.15);return}const h=rFaust(b.hp<33?.68:.86);h.x=lim(px,18560,18880);b.cd=.5;return}
 case'stoss':b.shake=.1;addTrauma(dt*1.6);if(b.t<=.2&&!b.n){b.n=1;thud(1.4);addTrauma(.6);buzz(30);if(P.ground&&!P.dead){P.vy=-360;P.vx=-250;P.ground=false;P.lock=.2;P.jumping=false;P.hasDbl=true}for(let i=0;i<3;i++)eis(18570+i*120+Math.random()*50,-1680,.3+i*.14)}if(b.t<=0){bossAct('oben',.1);b.cd=.55}return;
 case'dead':{if(talk.on)return;b.t+=2*dt;const q=b.t;b.fr=2;P.inv=Math.max(P.inv,.5);if(q<1.4)addTrauma(dt*2);if(q>.15&&!b.kl){b.kl={x:18830,y:-1530,vx:-220,vy:-420,r:0};}if(b.kl){b.kl.vy+=900*dt;b.kl.x+=b.kl.vx*dt;b.kl.y+=b.kl.vy*dt;b.kl.r-=dt*5}
  if(q>1.6&&!b.said){b.said=1;if(!P.dead)say('Der Schläfer',['Ah. Es ist raus.','Läuten sie noch, da unten?','Dann … schlafe ich wieder.']);return}
  if(q>2.1&&!b.zur){b.zur=1;rRaum(0);LV.r2=0;b.kl=null;b.ph=1;b.ky=0;b.x=A.at;b.fr=3;fade=1;fadeV=.8;place(A.at-240,b.y-40);P.face=1;cam.x=P.x+60;cam.y=camY=P.y-20;nearT=0;ton('ruhig',.34);const e=ent('hammer',A.at+230,b.y);e.neu=1}
  if(q>2.1)b.ky=Math.min(330,b.ky+dt*58);if(q>3.2&&!b.gave){b.gave=1;flameAt(A.at,b.y-70,b.y-112);bflame.st='rise';ton('schale',.42);dust(A.at,b.y-90,30,'#ffd27a',200,1.1,-90)}
  return}}}
/* ---------- Der Kloeppel ----------
 Schwer und langsam. Zwei Schlaege statt drei, jeder zaehlt. Bricht Schilde und bringt Glocken zum Schweigen. */
const ham=()=>SAVE.hammer&&SAVE.cur==='hammer'&&!BARE;
const WAFFEN={sichel:['Sicheln','gewöhnlich','Vom Feld. Sie haben schon vorher geschnitten.'],kette:['Schürhaken','selten','Am Griff sind Rillen. Von anderen Fingern.'],hammer:['Klöppel','legendär','Er hat siebzehn Mal geschlagen. Dann hat ihn einer versteckt.']},RANG={'gewöhnlich':'#b9b7ac','selten':'#7fb6c4','legendär':'#ffb347'};
const habe=()=>['sichel',...(SAVE.kette?['kette']:[]),...(SAVE.hammer?['hammer']:[])];
/* Fundkarte: Bild, Name, Rang */
let fund=null;function zeigeFund(k){fund={k,t:0}}
function fundStep(dt){if(!fund)return;fund.t+=dt;if(fund.t>4.6)fund=null}
function bergStep(dt){fundStep(dt);if(!LV.berg)return;atemStep(dt);for(const e of LV.ents){const d=Math.abs(e.x-P.x-11);
  if(e.t==='heart4'&&!e.gone&&d<34&&Math.abs(e.y-P.y-P.h)<60&&!P.dead){e.gone=1;SAVE.heart4=true;SAVE.hpMax=Math.min(9,SAVE.hpMax+1);P.max=SAVE.hpMax;P.hp=P.max;hitStop(.1);dust(e.x,e.y-40,40,'#ffb347',220,1.1,-80);ton('fund',.44);say('Herzkohle',['Er hatte sie im Schlaf umklammert.']);saveNow()}
  if(e.t==='hammer'&&!e.gone&&d<46&&Math.abs(e.y-P.y-P.h)<190&&!P.dead&&!bflame&&!wahlAn&&(!boss||boss.done)&&!talk.on){e.gone=1;SAVE.hammer=true;SAVE.cur='hammer';saveNow();hitStop(.14);addTrauma(.6);buzz(50);ton('glockeG',.5,1.2);ton('fund',.44,.8,.1);dust(e.x,e.y-44,44,'#ffb347',240,1.1,-60);LV.wT=6;zeigeFund('hammer');say('Klöppel',['Er hat siebzehn Mal geschlagen.','Dann hat ihn einer versteckt.'],()=>{LV.falle4=.7})}}
 if(LV.falle4>0){LV.falle4-=dt;if(LV.falle4<=0){for(const[k,x]of[['wicht',P.x-190],['wicht',P.x+200],['guard',P.x+330]]){const f=spawnFoe({k,x:lim(x,14100,16100),y:-2400,f:x>P.x?-1:1,rise:1});f.jagd=1}ton('v_guard',.32)}}}
function buildBoss4(){buildBerg();LV.foes=[];LV.arena=[];LV.rufe=[];LV.ents=LV.ents.filter(e=>e.t==='door');LV.x0=14060;const w=sol(14026,-3020,34,620,'hedge',{slick:1});LV.areas=[{x:-999,n:'Der Schläfer',amb:[204,212,226],bg:0,fix:1}];LV.start=[14180,-2460];SAVE.gleit=1}
/* ---------- Zeichnen ---------- */
const BERGART={
 bp(n,x,y,o={}){const m=FR.bprops?.[n],im=IMG.bprops;if(!im||!m)return;const w=o.w||o.h*m[2]/m[3],h=o.hh||(o.h||o.w*m[3]/m[2]);g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);if(o.fl)g.scale(-1,1);g.globalAlpha*=o.a??1;g.drawImage(im,m[0],m[1],m[2],m[3],-w*(o.px??.5),-h*(o.py??1),w,h);g.restore()},
 rkopf(x,y,n,fl){const A='riese',m=FR.riese?.['K'+n];if(!m||!IMG.riese)return;g.save();g.translate(x,y);g.scale(1.6,1.6);spr(A,'K'+n);if(fl>0){g.globalAlpha*=OPT.calm?.3:.7;spr(A,'K'+n,TINT.riese)}g.restore()},
 /* Aufwind wie im Holzschnitt: aufsteigende Boeen mit eingerollter Spitze */
 windsaeule(e,t){const k=lim((e.s||0),0,1),H=e.y-e.top,W=Math.min(e.w,70);g.save();g.lineCap='round';
  for(let i=0;i<9;i++){const u=((t*(k>.06?.62:.09)+i*.111)%1+1)%1,h=k>.06?H:46,y=e.y-u*h,d=i%2?1:-1,x=e.x+d*W*(.18+.62*((i*.37)%1)),a=Math.sin(u*3.14)*(k>.06?.35+.55*k:.3),len=k>.06?92:22,r=k>.06?14:6;if(a<.03)continue;
   const B=(p,q_,r_,s_,n=7)=>{for(let j=1;j<=n;j++){const m=j/n,v=1-m;g.lineTo(v*v*v*p[0]+3*v*v*m*q_[0]+3*v*m*m*r_[0]+m*m*m*s_[0],v*v*v*p[1]+3*v*v*m*q_[1]+3*v*m*m*r_[1]+m*m*m*s_[1])}};
   g.beginPath();g.moveTo(x-d*5,y+len);B([x-d*5,y+len],[x+d*9,y+len*.6],[x-d*10,y+len*.3],[x,y],10);B([x,y],[x+d*r*.8,y-r*1.2],[x+d*r*2,y],[x+d*r,y+r*.6]);B([x+d*r,y+r*.6],[x+d*r*.5,y+r*.8],[x+d*r*.4,y+r*.1],[x+d*r*.9,y],4);
   g.globalAlpha=a*.7;g.strokeStyle='#1d252d';g.lineWidth=8;g.stroke();g.globalAlpha=Math.min(1,a*1.25);g.strokeStyle='#e8f2f6';g.lineWidth=4.2;g.stroke()}g.restore()},
 /* hinter der Landschaft: er selbst */
 bergHinten(t){if(!LV.berg)return;const b=boss;if(b&&b.kind==='r'&&b.ph===1&&b.ky<325){const z=b.shake>0?Math.sin(t*90)*2.5:0,at=b.st==='atem'?Math.sin(t*31)*1.6:Math.sin(t*1.4)*3,x=b.x+z,y=b.y+36+b.ky+at,n=b.fr===3?2:b.fr;gi('fog',x,y-190,260,220,.5);this.rkopf(x,y,n,b.flash);{/* Dunst vor seiner Brust, damit man dich sieht */const k=lim(1-b.ky/200,0,1);for(let i=0;i<5;i++)gi('fog',x-230+i*115+Math.sin(t*.4+i*2)*18,b.y-34-(i%2)*14,150,62,.62*k)}if(b.st==='atem'||b.st==='zieh'){const k=b.st==='atem'?LV.bz?.s||0:.4;light(x,y-250,260*k+60,.8*k,'pale')}
   if(b.fr===0&&b.st!=='wake'){const p=.5+.5*Math.sin(t*3);g.globalCompositeOperation='lighter';for(const d of[-1,1])gi('pale',x+d*23,y-262,12,9,.25+.2*p);g.globalCompositeOperation='source-over'}}},
 bergMitte(t){if(!LV.berg)return;if(!this.tl.length||window.ROH)this.roh();const l=cam.x-VW/2-60,r=cam.x+VW/2+60;
  for(const o of ows)if(!o.off&&o.x<r&&o.x+o.w>l){if(o.br){const m=.5-.5*Math.cos((time/4.6)*6.283+o.br.p);this.bp('platte',o.x+o.w/2,o.y-6,{w:o.w+20,py:0});if(Math.random()<.04)parts.push({x:o.x+Math.random()*o.w,y:o.y+30,vx:0,vy:30,l:.9,m:.9,c:'#dfe9ee',s:2,g:260})}}
  if(FR.bprops?.kante&&IMG.bprops){const K=(x,y,fl,n)=>{const m=FR.bprops[n];if(x<l-240||x>r+240)return;g.save();g.translate(x,y-12);if(fl)g.scale(-1,1);g.drawImage(IMG.bprops,m[0],m[1],m[2],m[3],-200,0,m[2]/1.44,m[3]/1.44);g.restore()};K(11096,-1928,1,'kante');K(9496,-1760,1,'kante');K(16676,-2400,0,'kante');K(12905,-2400,1,'kante2')}
  for(const s of solids)if(s.k==='hedge'&&!s.off&&s.x<r&&s.x+s.w>l){const y=s.y+s.h+6;for(const[d,h,w]of[[-14,250,44],[16,330,56],[2,190,40],[-26,130,34]])this.bp('zapfen',s.x+17+d,y,{hh:h,w,rot:Math.PI,py:0});this.bp('scherben',s.x+17,y+4,{w:130})}
  for(const s of solids)if(s.k==='fels'&&s.x<r&&s.x+s.w>l)this.bp('fels',s.x+s.w/2,s.y+s.h+4,{h:s.h+16});
  for(const q of LV.tropf)if(q.x>l&&q.x<r&&!q.w)this.bp('zapfen',q.x+(q.h?Math.sin(t*80)*1.2:0),q.yy,{h:52});
  for(const a of LV.arena||[])for(const h of a.h)if(!h.off&&h.x>l&&h.x<r){const k=ease(h.t||0),y=h.y+h.h+8;/* Eis waechst aus dem Schnee */for(const[d,hh,w]of[[-16,210,44],[14,290,56],[0,150,40]])this.bp('zapfen',h.x+15+d,y+4,{hh:hh*k+1,w:w*(.6+.4*k),rot:Math.PI,py:0});this.bp('scherben',h.x+15,y+4,{w:60+60*k,a:k})}
  /* Haken: vereister Felsbrocken, Kette, Eisen */
  for(const[hx,hy]of LV.haken||[])if(hx>l-60&&hx<r+60){const dran=P.sw?.h&&Math.abs(P.sw.h.x-hx)<2;this.bp('platte',hx,hy-66,{w:70,py:0});for(const d of[-13,11])this.bp('zapfen',hx+d,hy-58,{h:24});g.save();g.lineCap='round';for(let i=0;i<6;i++){const cy=hy-56+i*8;g.strokeStyle='#14171b';g.lineWidth=4.5;g.beginPath();g.ellipse(hx,cy,i%2?1.6:4,5.5,0,0,6.29);g.stroke();g.strokeStyle='#8d949b';g.lineWidth=1.8;g.stroke()}g.restore();this.wimg('haken',hx,hy+22,40);const n=Math.hypot(hx-P.x-11,hy-P.y-16),p=.5+.5*Math.sin(time*5);light(hx,hy,90,.7);g.globalCompositeOperation='lighter';gi('warm',hx,hy+4,26+p*8,26+p*8,n<300||dran?.55:.28);g.globalCompositeOperation='source-over'}
  /* Ueberhaenge, an denen die Eiszapfen wachsen */
  for(const q of LV.tropf)if(q.x>l-60&&q.x<r+60){for(const[d,h]of[[-30,20],[-18,28],[20,24],[32,18]])this.bp('zapfen',q.x+d,q.y0-22+h,{h})}
  for(const o of ows)if(o.k==='eis'&&o.x<r&&o.x+o.w>l)this.bp('platte',o.x+o.w/2,o.y-5,{w:o.w+14,py:0});
  for(const e of LV.ents){if(e.x<l-140||e.x>r+140)continue;if(e.t==='zug'){this.bp('spalt',e.x,e.y+9,{w:Math.min(150,e.w*1.6)});if(e.s>0)light(e.x,(e.y+e.top)/2,170*e.s+30,.3*e.s,'pale');this.windsaeule(e,t)}
   else if(e.t==='hammer'&&!e.gone){const p=.5+.5*Math.sin(t*2);gi('dark',e.x,e.y+5,44,8,.6);g.save();g.translate(e.x,e.y+4);g.rotate(.14);if(IMG.bprops&&FR.bprops.kloeppel){const m=FR.bprops.kloeppel,h=132,w=h*m[2]/m[3];g.drawImage(IMG.bprops,m[0],m[1],m[2],m[3],-w/2,-h+16,w,h)}g.restore();light(e.x,e.y-50,230+p*50,1);g.globalCompositeOperation='lighter';gi('warm',e.x,e.y-20,60,46,.3+.25*p);g.globalCompositeOperation='source-over'}}},
 /* vor der Figur: Haende, Eis */
 rieseVorn(t){const b=boss;for(const h of b.hd){const z=h.zit?Math.sin(t*95)*3:0;g.save();g.globalAlpha=lim(h.al,0,1);const f=h.k==='wand'?'H2':h.k2?'H1':'H0';g.translate(h.x+z,h.y+(h.k==='wand'?8:6));if(h.k==='wand')g.scale(-h.d,1);spr('riese',f);if(h.auf>0&&h.st==='liegt'&&h.fl>0){g.globalAlpha*=.7;spr('riese',f,TINT.riese)}g.restore();g.globalAlpha=1;if(h.auf>0){const p=.5+.5*Math.sin(t*7);light(h.x,h.y-50,130,.5+.2*p)}else light(h.x,h.y-60,110,.35,'pale')}
  if(b.st==='heben'&&b.n){const k=ease(b.griff||0);g.save();g.globalAlpha=1;g.translate(P.x+11,P.y+52-(1-k)*340);spr('riese','H4');g.restore()}
  if(b.kl)this.bp('kloeppel',b.kl.x,b.kl.y,{h:132,py:.5,rot:b.kl.r});
  if(b.ph===2&&!b.kl){const z=b.flash>0?Math.sin(t*110)*3:0;this.bp('kloeppel',18925+z,-1478,{h:196,py:0,rot:2.06})}
  if(b.ph===2&&b.oben&&b.st!=='dead'){const p=.5+.5*Math.sin(t*4);light(18790,-1550,170,.6+.3*p);g.globalCompositeOperation='lighter';gi('warm',18768,-1566,46,46,.12+.14*p+(b.flash>0?.4:0));g.globalCompositeOperation='source-over'}
  for(const e of b.eis){const z=e.t>0?Math.sin(t*80)*1.4:0;this.bp('zapfen',e.x+z,e.y,{h:52})}},
 bergVorn(t){if(!LV.berg)return;/* feiner Schnee, der mit dem Atem zieht */const w=LV.wind.find(q=>P.x>q.x0-200&&P.x<q.x1+200&&Math.abs(P.y-(q.y0+q.y1)/2)<900),v=w?w.d*w.s:0;LV.sn=(LV.sn||0)+v*6;for(let i=0;i<54;i++){const s=.4+i%5*.2,px=((i*97.3+t*(-14-i%6*6)+LV.sn*(30+i%7*6)-cam.x*(.3+s*.7))%(VW+80)+VW+80)%(VW+80)-40+Math.sin(t*.8+i)*9,py=((i*61.7+t*(26+i%7*7)-cam.y*(.3+s*.7))%(VH+40)+VH+40)%(VH+40)-20;g.globalAlpha=.3+.4*s*.7;g.fillStyle='#eef4f6';const r=1+s*1.4;g.fillRect(px+cam.x-VW/2,py+cam.y-VH*.58,r*(1+Math.abs(v)*2.4),r)}g.globalAlpha=1;
  for(const q of LV.waters?waters:[])if(q.tief&&q.x<cam.x+VW/2&&q.x+q.w>cam.x-VW/2&&q.y<cam.y+VH*.6)for(let i=0;i<5;i++)gi('fog',q.x+((i*377+t*(12+i*4))%q.w),q.y+20+i%3*22,320,60,.3)}};

BERGART.hamSchlag=function(){const a=P.atkAge,F=P.face,x=ix()+11,y=iy()+45,big=P.combo===2,s0=P.adir==='up'?.1:.15,k=lim((a-s0)/.24,0,1);if(!(P.atk>-.16)||k<=0||k>=1)return;const al=k<.35?1:1-(k-.35)/.65,q=1-Math.pow(1-Math.min(1,k*2.2),2);g.save();g.globalAlpha=al;g.translate(x+F*2,y-(P.adir==='up'?40:big?34:38));g.scale(F,1);const r=P.adir==='up'?66:big?82:78,A0=P.adir==='up'?.6:big?2.5:-2.5,A1=P.adir==='up'?-2.3:big?-.5:.95,an=A0+(A1-A0)*q,tl=A0+(A1-A0)*lim(k*1.7-.5,0,.97);if(big&&P.adir!=='up')g.scale(1,.5);this.bogen(r,Math.min(tl,an),Math.max(tl,an),24,true,al);g.restore();light(x+F*56,y-40,170,.8*al)};
