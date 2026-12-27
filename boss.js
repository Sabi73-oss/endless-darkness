'use strict';
/* ---------- Der Laternenmann ----------
 Er hat jeden Abend die Laternen im Dorf angezuendet. Jetzt loescht er sie.
 Feger (drueberspringen), Schmetterschlag (weg, Welle ueberspringen), Stich (durchdashen),
 Laternenwurf (fliegt hin und zurueck), Sog (weglaufen, danach ist er offen).
 Je weniger Laternen brennen, desto dunkler. Wer eine wieder anzuendet, blendet ihn. */
let boss=null;
const ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
const DARK=[[88,100,102],[136,146,143],[192,199,193],[246,248,244]];
function bossAmb(n){for(const a of LV.areas)if(a.n===(ROOM==='boss'?LV.areas[0].n:'Stille Lichtung'))a.amb=DARK[n]}
function bossInit(){const A=LV.boss;if(!A.h){A.h=[sol(A.x0-60,A.y-620,34,620,'hedge',{hedge:1,off:true,slick:1}),sol(A.x1+26,A.y-620,34,620,'hedge',{hedge:1,off:true,slick:1})]}for(const h of A.h)h.off=true;
 boss={x:A.at,y:A.y,f:-1,hip:-10,st:'sleep',t:0,tm:0,hp:108,max:108,flash:0,shake:0,ph:1,done:false,A,age:0,walk:0,cd:.7,last:'',poke:0,blows:0,blind:0,suckCd:4,hideCd:3,al:1,sq:1,fr:'idle',lit:0,combo:0,lan:null,eyes:.5,
  lamps:[A.x0+130,A.x0+570,A.x1-130].map(x=>({x,y:A.y,on:true,t:9,g:1}))};bossAmb(3)}
const litN=()=>boss.lamps.filter(l=>l.on).length;
function bossBox(){const b=boss;if(b.kind==='r')return b.ph===2?rOhr():rKopf();if(b.kind)return kBox();return R(b.x-30,b.y-162,60,162)}
function lampBox(l){return R(l.x-10,l.y-126,58,122)}
function bossTargets(){const b=boss;if(b.st==='sleep'||b.st==='dead')return[];const l=[];if(b.al>.4)l.push({...bossBox(),o:b,hit:(d,fx,how)=>hitBoss(d,fx,how)});
 for(const q of b.lamps)if(!q.on&&q.t>.5)l.push({...lampBox(q),o:q,hit(){relight(q);return'soft'}});return l}
function relight(q){const b=boss;q.on=true;q.t=0;bossAmb(litN());dust(q.x+30,q.y-96,26,'#ffc25a',190,.8,-60);ton('laterne',.36);hitStop(.06);addTrauma(.2);buzz(14);
 if(b.st!=='dead'&&b.blind<=0&&Math.abs(b.x-q.x)<430&&!['blind','suckR'].includes(b.st)){b.al=1;b.lan=null;b.f=q.x>b.x?1:-1;b.blind=9;bossAct('blind',1.9);groan(150,.7,.14)}}
const OPEN=['rest','blind','suckR','caught'];
function hitBoss(d,fx,how){if(boss.kind==='r')return rHit(d,fx,how,boss);if(boss.kind)return kHit(d,fx,how);const b=boss,open=OPEN.includes(b.st);if(open)d=d>1?3:2;else if(how==='side'||how==='slam')d=1;if(!open)b.poke++;b.hp-=d;b.flash=.1;b.shake=.14;hitStop(d>1?.07:.045);addTrauma(d>1?.3:.16);buzz(d>1?16:9);cutSound(d>1);const x=b.x+(fx<b.x?-14:14),y=how==='up'?b.y-60:lim(P.y+14,b.y-130,b.y-20);
 cuts.push({x,y,a:how==='up'?-1.4:how==='side'?(P.combo===2?-.45:.5):1.5,l:.14,m:.14,b:d>1});for(let i=0;i<9;i++)parts.push({x,y,vx:(Math.random()-.5)*300,vy:-60-Math.random()*190,l:.6,m:.6,c:i%3?'#5a4a34':'#dfe8dc',s:2+Math.random()*3,g:560});
 if(b.hp<=0&&b.st!=='dead'){b.st='dead';b.t=0;b.n=0;b.al=1;b.lan=null;waves=[];if(ROOM==='level'){SAVE.boss=true;saveNow()}addTrauma(.8);hitStop(.18);buzz(60);groan(110,1.8,.12);musicMode('sieg')}return'boss'}
function bossAct(st,t){const b=boss;b.st=st;b.t=b.tm=t;b.hitDone=false;b.n=0}
/* Schlagflaeche vor ihm, nach hinten nur ein kleines Stueck */
const bhit=(r0,r1,y0,y1)=>{const b=boss;if(b.hitDone)return;const x0=b.x+b.f*r0,x1=b.x+b.f*r1;if(over({x:P.x+3,y:P.y+3,w:P.w-6,h:P.h-4},R(Math.min(x0,x1),b.y-y0,Math.abs(x1-x0),y0-y1))){if(PARB.includes(b.st)&&kannPar(b.x)){b.hitDone=true;parade(P.x+11+P.face*34,P.y+6,1);b.poke=0;b.combo=0;hitSet.add(b);b.par=1;b.parT=1.25;return}b.hitDone=hurt(1,b.x)}};
/* Paradierte Hiebe werfen auch Bosse aus dem Tritt */
const PARB=['sweep','smash','thrust'];function bossPar(dt){const b=boss;if(b.parT>0&&b.st!=='dead'){if(b.par){b.par=0;waves=[];bossAct('rest',1.25);b.rf=b.kind?'h0':'hurt'}b.parT-=dt}}
function attack(c,q=1){const b=boss,k=(b.ph===3?.86:b.ph===2?.93:1)*q;b.last=c;if(c==='sweep'){bossAct('sweepW',.74*k);ton('knurr',.26)}else if(c==='smash'){bossAct('smashW',.86*k);groan(96,.6,.09)}else if(c==='thrust'){bossAct('thrustW',.64*k);ton('rassel',.26)}
 else if(c==='throw'){bossAct('throwW',.72*k);ton('rassel',.32)}else if(c==='suck'){b.suckCd=13;bossAct('suckW',.8);groan(70,1.4,.13)}else if(c==='hide'){b.hideCd=9;bossAct('hideO',.42);ton('gleiten',.34,.8)}else if(c==='blow'){bossAct('blowW',.95);ton('zug',.3)}}
function bossStep(dt){if(boss.kind==='r')return rStep(dt);if(boss.parT>0)bossPar(dt);if(boss.kind)return kStep(dt);const b=boss,A=b.A,px=P.x+11,dx=px-b.x,ad=Math.abs(dx),dir=dx>=0?1:-1,y=b.y;b.t-=dt;b.cd-=dt;b.flash-=dt;b.shake-=dt;b.blind-=dt;b.suckCd-=dt;b.hideCd-=dt;b.age+=dt;b.sq+=(1-b.sq)*Math.min(1,dt*13);const k=b.tm?1-Math.max(0,b.t)/b.tm:1,fr=n=>{if(b.fr!==n){b.fr=n;b.sq=.93}};
 for(const l of b.lamps){l.t+=dt;l.g+=((l.on?1:0)-l.g)*Math.min(1,dt*7)}
 const mv=v=>{const o=b.x;b.x=lim(b.x+v*dt,A.x0+56,A.x1-56);return Math.abs(b.x-o)};
 if(b.st==='sleep'){fr('idle');b.eyes=.35;if(P.x>A.trig&&!P.dead&&P.ground){for(const h of A.h)h.off=false;nearT=0;bossAct('wake',2.2);nameT=3.4;musicMode('boss');groan(84,1.6,.1);buzz(30)}return}
 if(b.st==='wake'){b.f=dir;fr(k<.5?'idle':'w3');b.eyes=.4+.6*k;if(k>.55&&!b.n){b.n=1;ton('rassel',.36);groan(130,.7,.12)}if(b.t<=0){bossAct('walk',.2);b.cd=.35}return}
 /* Er sinkt auf die Knie, eine Laterne nach der anderen geht an, dann gibt er seine Flamme frei */
 if(b.st==='dead'){if(talk.on)return;b.t+=2*dt;const q=b.t;fr(q<.7?'hurt':'kneel');b.eyes=Math.max(0,1-q);
  if(b.n<b.lamps.length&&q>1.3+b.n*.42){const l=b.lamps[b.n++];if(!l.on){l.on=true;l.t=0;bossAmb(litN())}dust(l.x+29,l.y-90,16,'#ffc25a',130,.9,-60);ton('laterne',.3,Math.pow(1.12,b.n))}
  if(q>2.9&&!b.said){b.said=1;b.lit=1;ton('ruhig',.34);if(!P.dead)say('Laternenmann',['Ist es … schon Morgen?','Dann kann ich sie ja ausmachen. Und nach Hause gehen.']);return}
  if(q>3.5&&!b.gave){b.gave=1;flameAt(b.x+b.f*24,y-50,y-92);bflame.st='rise';b.lit=0;addTrauma(.25);ton('schale',.42);dust(b.x+b.f*24,y-50,30,'#ffd27a',200,1.1,-90)}
  if(q>4.1){b.al=Math.max(0,1-(q-4.1)/1.9);if(b.al>0&&Math.random()<.8)parts.push({x:b.x+(Math.random()-.5)*56,y:y-Math.random()*92,vx:46+Math.random()*50,vy:-24-Math.random()*40,l:2.4,m:2.4,c:Math.random()<.5?'#ffd98a':'#e8f0dc',s:2+Math.random()*2.5,g:-12})}
  if(b.done&&ROOM==='boss'&&!P.dead&&(b.fin-=dt)<=0)finish();return}
 b.eyes+=((OPEN.includes(b.st)?.3:.9)-b.eyes)*Math.min(1,dt*6);
 const ph=b.hp<=b.max*.34?3:b.hp<=b.max*.68?2:1;b.ph=Math.max(b.ph,ph);
 /* wer nur draufhaut, bekommt keine Pause: erst ausweichen, dann ist er offen */
 const rest=(t,f)=>{if(b.poke>3&&b.combo<1&&!P.dead)b.combo=1;b.poke=Math.max(0,b.poke-2);if(b.combo>0&&!P.dead){b.combo--;b.f=dir;const L=ad<190?['sweep','smash','thrust']:['thrust','throw'];if(!P.hasDash){const i=L.indexOf('thrust');if(i>=0)L.splice(i,1)}const o=L.filter(q=>q!==b.last);if(!o.length)o.push('smash');attack(o[Math.floor(Math.random()*o.length)],.72);return}bossAct('rest',t);b.rf=f};
 switch(b.st){
 case'walk':{if(P.dead){fr('idle');return}if(dir!==b.f&&ad>16){bossAct('turn',.2);return}
  const want=ad>142?1:ad<72?-1:0,sp=(b.ph===3?112:b.ph===2?92:76)*(want<0?.8:1);if(want){b.walk+=mv(b.f*want*sp)*want;fr('w'+(((Math.floor(b.walk/25)%4)+4)%4))}else fr('w1');
  if(b.cd>0)return;const n=litN();
  if(b.blows<b.ph&&n>0||n>0&&b.ph>1&&b.lamps.some(l=>l.on&&l.t>11)&&b.last!=='blow'&&Math.random()<.5){attack('blow');return}
  if(b.poke>2&&ad<130){b.poke=0;bossAct('back',.3);ton('gleiten',.26,1.2);return}
  const L=ad<130?['sweep','smash','sweep']:ad<300?['sweep','smash','thrust','thrust']:['throw','throw','thrust'];if(ad<300&&ad>150)L.push('throw');if(b.ph>1&&b.suckCd<=0&&ad>100){b.combo=0;attack('suck');return}if(n<=1&&b.hideCd<=0)L.push('hide','hide','hide');
  const Q=L.filter(q=>q!==b.last),c=Q[Math.floor(Math.random()*Q.length)];b.combo=['suck','hide','throw'].includes(c)?0:b.ph===3?(Math.random()<.7?2:1):b.ph===2&&Math.random()<.6?1:0;attack(c);return}
 case'turn':fr('w1');if(b.t<=0){b.f=dir;bossAct('walk',.1)}return;
 case'back':fr('w3');mv(-b.f*620*Math.min(1,b.t/.16));if(Math.random()<.5)dust(b.x,y,1,'#8d8178',90,.4);if(b.t<=0){b.f=dir;b.combo=b.ph>1?1:0;attack('thrust')}return;
 case'sweepW':fr(k<.45?'sw0':'L0');if(b.t>.22)b.f=dir;if(ad>100)mv(b.f*150);if(b.t<=0){bossAct('sweep',.17);ton('schlagG',.42)}return;
 case'sweep':fr(k<.6?'L1':'L2');mv(b.f*240);if(k<.8)bhit(-20,108,42,0);if(Math.random()<.8)dust(b.x+b.f*(40+Math.random()*130),y,1,'#8d8178',110,.4);if(b.t<=0)rest(.78,'sw1');return;
 case'smashW':fr(k<.55?'sm0':'L3');if(b.t>.2)b.f=dir;if(b.t>.2&&ad>92)mv(b.f*150);if(b.t<=0){bossAct('smash',.11);ton('schlagG',.42,.8)}return;
 case'smash':fr('sm1');if(k>.35)bhit(24,104,160,0);if(b.t<=0){thud(1.3);addTrauma(.6);buzz(24);const x=b.x+b.f*96;dust(x,y,26,'#8d8178',230,.7);wave(x+b.f*18,y,b.f,b.ph===3?350:300,1.7,36);if(b.ph>1)wave(b.x-b.f*40,y,-b.f,270,1.4,32);rest(1.05,'sm1')}return;
 case'thrustW':fr(k<.3?'th0':'L5');if(b.t>.2)b.f=dir;mv(-b.f*44);if(b.t<=0){bossAct('thrust',.34);ton('schlagG',.42,1.15);b.th=b.x}return;
 case'thrust':fr('th1');mv(b.f*(b.ph===3?1020:880)*Math.max(.12,1-k*1.05));if(k<.8)bhit(0,122,86,30);if(b.t<=0)rest(.72,'th1');return;
 case'throwW':fr('sm0');if(b.t>.2)b.f=dir;if(b.t<=0){bossAct('throw',9);b.lan={x:b.x+b.f*62,y:y-60,v:b.f*(b.ph===3?760:660),d:b.f,r:0,back:0};ton('schlagG',.36);ton('rassel',.28)}return;
 case'throw':{fr('tw1');const l=b.lan;l.r+=dt*l.d*11;l.y+=((y-24)-l.y)*Math.min(1,dt*9);l.v-=l.d*(b.ph===3?1000:860)*dt;l.x+=l.v*dt;if(!l.back&&l.v*l.d<0){l.back=1;b.hitDone=false;l.v=0}l.x=lim(l.x,A.x0-10,A.x1+10);if(Math.random()<.35)dust(l.x,y,1,'#8d8178',80,.4);if(!b.hitDone&&over({x:P.x+4,y:P.y+4,w:P.w-8,h:P.h-5},R(l.x-17,l.y-20,34,42)))b.hitDone=hurt(1,l.x);
  if(l.back&&(l.x-b.x)*l.d<50||b.t<4){b.lan=null;ton('eisen',.24,1.2);bossAct('rest',.6);b.rf='w1'}return}
 case'blowW':fr('blow');b.f=1;if(!b.n){b.n=1;const c=b.lamps.filter(l=>l.on).sort((p,q)=>Math.abs(p.x-b.x)-Math.abs(q.x-b.x))[0];b.tl=c;b.bf=c&&c.x<b.x?-1:1}b.f=b.bf||1;if(Math.random()<.6)parts.push({x:b.x+b.f*40,y:y-118,vx:b.f*(160+Math.random()*160),vy:-10+Math.random()*30,l:.7,m:.7,c:'#cfe6df',s:3+Math.random()*3,g:0});
  if(b.t<=0){const l=b.tl;b.blows++;if(l&&l.on){l.on=false;l.t=0;ton('laterneaus',.38);dust(l.x+32,y-92,16,'#aebfb8',110,1,-50);bossAmb(litN())}b.cd=.25;b.poke=0;bossAct('rest',.5);b.rf='idle'}return;
 case'hideO':fr('w3');b.al=Math.max(0,1-k*1.15);if(Math.random()<.7)dust(b.x+(Math.random()-.5)*50,y-Math.random()*130,1,'#26332e',70,.7,-30);if(b.t<=0){b.al=0;b.hx0=b.x;const s=P.face>0?-1:1;let q=px+s*170;if(q<A.x0+70||q>A.x1-70)q=px-s*170;b.hx1=lim(q,A.x0+60,A.x1-60);bossAct('hide',.85)}return;
 case'hide':b.x=b.hx0+(b.hx1-b.hx0)*ease(k);b.eyes=1;if(b.t<=0){b.f=dir;b.combo=b.ph===3?1:0;bossAct('hideI',.28);ton('gleiten',.36,1)}return;
 case'hideI':fr('th0');b.al=k;b.f=dir;if(b.t<=0){b.al=1;attack(ad>210?'thrust':Math.random()<.5?'sweep':'thrust')}return;
 case'suckW':fr('w1');b.f=dir;if(k>.3)fr('suck');if(b.t<=0){bossAct('suck',b.ph===3?2.3:1.9);ton('sog',.42)}return;
 /* Sog: zieht dich und dein Licht heran. Weglaufen oder dashen */
 case'suck':{fr('suck');b.f=dir;const s=ad<560?1:.5;if(!P.dead&&!P.gone&&P.dash<=0){P.x+=-dir*(b.ph===3?205:178)*s*dt*Math.min(1,k*5)*(P.ground?1:.7);nearT=0}
  if(Math.random()<.95){const a=Math.random();parts.push({x:px+(b.x-px)*a*.2,y:P.y+10+Math.random()*14,vx:-dir*(ad*1.5+60),vy:(y-78-P.y-14)*1.3+(Math.random()-.5)*50,l:.62,m:.62,c:Math.random()<.6?'#ffb347':'#ff7a2a',s:2+Math.random()*3,g:0})}
  if(ad<58&&!P.dead&&hurt(1,b.x)){P.hasDash=false;P.charge=0;P.cool=Math.max(P.cool||0,.6);b.lit=1;bossAct('fed',.7);ton('laterne',.4);return}if(b.t<=0){bossAct('suckR',1.7);groan(120,.8,.09)}return}
 case'fed':fr('suck');if(b.t<=0){b.combo=1;attack('smash',.9);b.lit=1}return;
 case'suckR':fr('w3');b.lit=0;if(b.t<=0){bossAct('walk',.2);b.cd=.35}return;
 case'blind':fr('hurt');mv(-b.f*26);if(b.t<=0){bossAct('walk',.2);b.cd=.4}return;
 case'rest':{const v=b.tm-b.t,n=b.rf==='sw1'?(v<.13?'L2':'L7'):b.rf==='sm1'?(v<.24?'sm1':'L4'):b.rf==='th1'?(v<.1?'th1':v<.36?'L6':'L7'):b.rf||'w1';fr(b.t<.26?'w1':n)}if(b.t<=0){b.lit=0;bossAct('walk',.2);b.cd=b.ph===3?.12:b.ph===2?.28:.45}return}}

/* ---------- Grosse Flammen ----------
 Jeder grosse Gegner huetet eine Flamme der Sonne. Wer sie nimmt, wird staerker. */
let bflame=null,nameT=0,rage=0,gloom=0,fires=[];
const FLAMES=()=>+!!SAVE.heart+ +!!SAVE.skill+ +!!SAVE.lflame+ +!!SAVE.heart2+ +!!SAVE.flame2+ +!!SAVE.heart3+ +!!SAVE.heart4+ +!!SAVE.heart5+ +!!SAVE.flame4;
function flameAt(x,y,y1){bflame={x,y,y0:y,y1:y1??y,st:'wait',t:0,a:0,k:1}}
function flameStep(dt){nameT-=dt;rage-=dt;const f=bflame;if(!f)return;f.t+=dt;const px=P.x+11,py=P.y+14;
 if(f.st==='rise'){const k=ease(f.t/1.7);f.y=f.y0+(f.y1-f.y0)*k;f.k=.35+.65*k;if(f.t>1.7){f.st='wait';f.t=0;if(f.pro)frozen=false}else if(f.pro)frozen=true}
 else if(f.st==='wait'){f.k=1;if(!P.dead&&!P.gone&&!talk.on&&P.ground&&(f.pro||Math.abs(px-f.x)<40&&Math.abs(py-f.y)<135)){f.st='in';f.t=0;f.a=Math.atan2(f.y-py,f.x-px);f.d=Math.hypot(f.x-px,f.y-py);frozen=true;letGo();P.vx=0;P.atk=0;P.q='';P.slam=false;P.dash=0;P.inv=3;ton('schale',.45);ton('ort',.3,1.12,.2)}}
 else if(f.st==='in'){frozen=true;P.inv=Math.max(P.inv,.6);const k=Math.min(1,f.t/1.45),d=f.d*(1-ease(k))+4,a=f.a+k*k*11;f.x=px+Math.cos(a)*d*1.1;f.y=py-8*(1-k)+Math.sin(a)*d*.7;f.k=1-.62*ease(k);
  for(let i=0;i<2;i++){const u=Math.random()*6.28,r_=70+Math.random()*60;parts.push({x:px+Math.cos(u)*r_,y:py+Math.sin(u)*r_*.8,vx:-Math.cos(u)*r_*2.1,vy:-Math.sin(u)*r_*1.7,l:.45,m:.45,c:Math.random()<.5?'#ffb347':'#ffe2a0',s:3,g:0})}
  if(f.t>=1.45){f.st='burst';f.t=0;hitStop(.14);addTrauma(.75);buzz(60);ton('welle',.5);ton('fund',.5);for(let i=0;i<54;i++){const u=i/54*6.28,v=170+Math.random()*260;parts.push({x:px,y:py,vx:Math.cos(u)*v,vy:Math.sin(u)*v*.8,l:1,m:1,c:['#ffe2a0','#ffb347','#ff6a1a'][i%3],s:3+Math.random()*3,g:-20})}
   P.max=P.max||5;P.hp=P.max;P.charge=1;P.hasDash=true;rage=7;ton('glutan',.4);if(f.pro)gotScarf();else if(ROOM==='level'){SAVE.lflame=true;saveNow()}else if(ROOM==='wald'){SAVE.flame2=true;saveNow()}else if(ROOM==='berg'){SAVE.flame4=true;saveNow()}}}
 else if(f.st==='burst'){frozen=true;if(f.t>1.5){bflame=null;frozen=false;if(f.pro)return;const end=()=>{if(boss){boss.done=true;boss.fin=.6;for(const h of boss.A.h)h.off=true;nearT=0}};
  if(ROOM==='level')wahl(1,()=>say('Die Flamme',['Ja. Genau so.'],end));else if(ROOM==='wald')wahl(2,()=>say('Die Flamme',['Jetzt ist ihnen warm.','Weiter. Es gibt noch mehr.'],end));else if(ROOM==='berg')wahl(4,()=>say('Die Flamme',['Endlich schläft er richtig.','Fast ganz. Nur noch ein Stück von mir.'],end));else end()}}}
/* Flammenhieb: der dritte Schlag einer Kombo fliegt weiter */
function flameHit(){fires.push({x:P.x+11+P.face*34,y:P.y+14,d:P.face,l:.4,h:new Set()});ton('feuer',.38)}
function firesStep(dt){for(const q of fires){q.l-=dt;q.x+=q.d*(q.boden?430:620)*dt;if(near.some(s=>!s.off&&!s.door&&q.x>s.x&&q.x<s.x+s.w&&q.y>s.y&&q.y<s.y+s.h)){q.l=0;dust(q.x,q.y,8,'#ffb347',120,.4);continue}
  if(Math.random()<.7)parts.push({x:q.x-q.d*14,y:q.y+(Math.random()-.5)*34,vx:-q.d*40,vy:-20-Math.random()*40,l:.4,m:.4,c:Math.random()<.5?'#ffb347':'#ff6a1a',s:3,g:-40});
  for(const t of targets())if(!q.h.has(t.o)&&!hitSet.has(t.o)&&over(R(q.x-20,q.y-26,40,52),t)){q.h.add(t.o);t.hit(q.boden?2:1,q.x-q.d*30,q.boden?'slam':'side')}}
 fires=fires.filter(q=>q.l>0)}
/* ---------- Der Laternenmann unterwegs ----------
 Man sieht ihn schon vorher: er steht an einer Laterne, pustet sie aus und verschwindet im Dunkeln */
const SPUK=[[13362,140],[16560,-420],[22570,-204]];
function spukInit(){LV.spuk=ROOM!=='level'?[]:SPUK.map(([x,y])=>({x:x+66,y,f:-1,st:SAVE.boss?'gone':'wait',t:0,tm:1,al:SAVE.boss?0:1,sq:1,fr:'w1',age:0,walk:0,eyes:.5,flash:0,shake:0,lit:0,lan:null,lamps:[{x,y,on:true,t:9,g:1}]}))}
function spukStep(dt){let dark=0;for(const b of LV.spuk||[]){const l=b.lamps[0],d=Math.abs(P.x-l.x),nah=d<900&&Math.abs(P.y+40-b.y)<260;l.t+=dt;l.g+=((l.on?1:0)-l.g)*Math.min(1,dt*7);if(!nah)continue;b.u=(b.u||0)+dt;b.t=Math.max(0,b.tm-b.u);b.age+=dt;const go=(q,m)=>{b.st=q;b.u=0;b.t=b.tm=m};
  if(b.st==='wait'){b.fr='idle';if(P.x>l.x-380&&P.x<l.x+300&&!P.dead)go('blowW',1.05)}
  else if(b.st==='blowW'){b.fr='blow';if(Math.random()<.6)parts.push({x:b.x-40,y:b.y-118,vx:-160-Math.random()*150,vy:-10+Math.random()*30,l:.5,m:.5,c:'#cfe6df',s:3+Math.random()*3,g:0});if(b.u>1.05){l.on=false;l.t=0;ton('laterneaus',.38);groan(84,1.2,.06);dust(l.x+32,b.y-92,16,'#aebfb8',110,1,-50);go('look',.9)}}
  else if(b.st==='look'){b.fr='w1';b.f=P.x>b.x?1:-1;b.eyes=1;if(b.u>.9||d<90)go('weg',.8)}
  else if(b.st==='weg'){b.fr='w3';b.al=Math.max(0,1-b.u/.8);if(Math.random()<.7)dust(b.x+(Math.random()-.5)*50,b.y-Math.random()*130,1,'#26332e',70,.7,-30);if(b.u>.8){b.st='gone';if(!LV.lh){LV.lh=1;0}}}
  if(!l.on&&d<620)dark=1}
 gloom+=(dark-gloom)*Math.min(1,dt*2.2)}
function spukTargets(){const o=[];for(const b of LV.spuk||[]){const l=b.lamps[0];if(!l.on&&l.t>.5)o.push({...lampBox(l),o:l,hit(){l.on=true;l.t=0;dust(l.x+30,l.y-96,26,'#ffc25a',190,.8,-60);ton('laterne',.36);hitStop(.06);addTrauma(.15);buzz(14);for(let i=0;i<5;i++)floaters.push({x:l.x+29,y:l.y-90,vx:(Math.random()-.5)*300,vy:-160,t:-i*.07});return'soft'}})}return o}
