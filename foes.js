'use strict';
/* ---------- Gegner ----------
 Jeder ist immer verletzbar und hat genau einen schweren Angriff.
 schlaeft -> bemerkt -> geht -> holt aus -> schlaegt -> erholt sich (dann ist er wehrlos)
 Nur Haltung und Geraeusch verraten, was kommt. */
const KIND={
 crawler:{hp:2,w:40,h:28,speed:46,range:150,wind:.55,hit:.36,rest:1.05,see:240},
 drowned:{hp:8,w:28,h:62,speed:62,range:66,wind:.56,hit:.14,rest:.95,dmg:1,see:330},
 guard:{hp:16,w:42,h:86,speed:44,range:92,wind:.86,hit:.13,rest:1.3,dmg:2,see:360},
 witch:{hp:5,w:30,h:62,speed:58,hover:26,range:360,wind:.85,hit:.2,rest:1.35,dmg:1,see:400}};
let foes=[],shots=[],tokenT=0,waves=[];
/* Erdwelle: laeuft am Boden entlang, man springt drueber */
function wave(x,y,d,v,l,h=34){const[a,b]=zone(x,y),q=x-d*30,at=s=>!s.off&&Math.abs(s.y-y)<3&&q>=s.x-40&&q<=s.x+s.w+40,g_=ows.some(at)?'h':solids.some(s=>s.k==='s'&&at(s))?'s':'e';waves.push({x,y,d,v,l,m:l,h,a:0,z0:a,z1:b,g:g_});ton('spuer',.26,1,0,x)}
function wavesStep(dt){for(const w of waves){w.l-=dt;w.a+=dt;w.x+=w.d*w.v*dt;if(w.x<w.z0+8||w.x>w.z1-8)w.l=Math.min(w.l,0);if(Math.random()<.5)dust(w.x-w.d*14,w.y-4,1,w.g==='s'?(Math.random()<.5?'#9aa09a':'#6e756f'):w.g==='h'?(Math.random()<.5?'#b98a55':'#6a4a2e'):Math.random()<.3?'#ffb46a':LV.berg?'#e6eef2':LV.lifts?'#a8a098':'#6a4e38',w.g==='e'?90:130,.45);
  if(w.l>.08&&P.dash<=0&&over({x:P.x+4,y:P.y+4,w:P.w-8,h:P.h-4},{x:w.x-13,y:w.y-w.h*.72,w:26,h:w.h*.72}))hurt(1,w.x-w.d*20);if(w.l<=0)dust(w.x,w.y-6,10,w.g==='s'?'#8a918b':w.g==='h'?'#a87b49':LV.berg?'#e6eef2':LV.lifts?'#a8a098':'#6a4e38',130,.5)}waves=waves.filter(w=>w.l>0)}
function zone(x,y){let z0=x-200,z1=x+200;const s=[...solids,...ows].find(s=>!s.off&&Math.abs(s.y-y)<2&&x>=s.x-1&&x<=s.x+s.w+1);if(s){z0=s.x;z1=s.x+s.w;
  /* Nahtlos anschliessender Boden zaehlt dazu */for(let n=0,w=1;w&&n<9;n++){w=0;for(const q of solids)if(!q.off&&'esh'.includes(q.k)&&Math.abs(q.y-y)<2){if(q.x<=z1+2&&q.x+q.w>z1+2){z1=q.x+q.w;w=1}if(q.x+q.w>=z0-2&&q.x<z0-2){z0=q.x;w=1}}}
  for(const o of solids)if(!o.off&&o!==s&&o.y<y-20&&o.y+o.h>y-40){if(o.x>=x&&o.x<z1)z1=o.x;if(o.x+o.w<=x&&o.x+o.w>z0)z0=o.x+o.w}
  /* nicht in Dornen laufen */for(const q of spikes)if(Math.abs(q.y+q.h-y)<24){if(q.x>x&&q.x<z1)z1=q.x;if(q.x+q.w<x&&q.x+q.w>z0)z0=q.x+q.w}}return[z0,z1]}
function zonenNeu(){for(const e of foes)if(e.o&&e.st!=='die'&&e.k!=='kraehe'){const[a,b]=zone(e.x,e.y),m=e.K.w/2+3-(e.k==='kroete'?60:0);e.z0=Math.max(a+m,e.k!=='crawler'||e.o.zl===undefined?-1e9:e.o.x-e.o.zl);e.z1=Math.max(e.z0,Math.min(b-m,e.k!=='crawler'||e.o.zr===undefined?1e9:e.o.x+e.o.zr))}}
/* Stufen: wer dich verfolgt, springt hinauf oder hinunter, statt an der Kante stehen zu bleiben */
function stufe(e,d){const m=e.K.w/2+3,xe=d>0?e.z1+m:e.z0-m,auf=e.k==='guard'?84:128,ab=e.k==='guard'?150:235,x=xe+d*(m+9);
 const S=solids.filter(s=>!s.off&&x>=s.x-1&&x<=s.x+s.w+1&&s.y+s.h>e.y-auf-90);let b=null;for(const s of S)if('esh'.includes(s.k)&&!s.door&&s.y>=e.y-auf&&s.y<=e.y+ab&&(!b||s.y<b.y))b=s;if(!b||Math.abs(b.y-e.y)<3)return null;
 const y=b.y,o=Math.min(y,e.y)-26,h=e.k==='guard'?92:64;const zu=q=>!q.off&&q!==b&&q.x<Math.max(x,e.x)+m&&q.x+q.w>Math.min(x,e.x)-m&&q.y<Math.min(y,e.y)-4&&q.y+q.h>o-h;if(solids.some(zu))return null;
 const[a,c]=zone(x,y);if(c-a<2*m+14)return null;for(const q of spikes)if(q.x<x+m+6&&q.x+q.w>x-m-6&&q.y<y+20&&q.y+q.h>y-h)return null;for(const w of waters)if(x>w.x-4&&x<w.x+w.w+4&&y>w.y)return null;return{x:lim(x,a+m,c-m),y}}
function sprung(e,dt){if(e.st!=='sprung'){return false}const p=e.sp_;if(e.t>p.d){/* Anlauf nehmen */return true}
 if(!p.los){p.los=1;p.x0=e.x;e.z0=Math.min(e.z0,p.x);e.z1=Math.max(e.z1,p.x);p.y0=e.y;ton('sprung',.2,.8);dust(e.x,e.y,5,LV.berg?'#e6eef2':LV.lifts?'#b8b0a8':'#7a8a80',90,.4)}
 const q=lim(1-e.t/p.d,0,1),hoch=p.hoch||Math.max(20,p.y0-p.y+22);e.x=p.x0+(p.x-p.x0)*q;e.y=p.y0+(p.y-p.y0)*q-4*hoch*q*(1-q)*(p.hoch?1:p.y<p.y0?.62:.55);
 if(q>=1){e.y=p.y;e.st='rest';e.t=p.hoch?.22:.3;if(p.hoch){e.face=P.x+11>e.x?1:-1;tokenT=Math.min(tokenT,.1)}e.cd=Math.max(e.cd,.45);e.hx=e.x;const m=e.K.w/2+3,[a,b]=zone(e.x,e.y);e.z0=a+m;e.z1=Math.max(e.z0,b-m);thud(e.k==='guard'?.6:.28);dust(e.x,e.y,8,LV.berg?'#e6eef2':LV.lifts?'#b8b0a8':'#7a8a80',120,.4);if(e.k==='guard')addTrauma(.14)}return true}
function spawnFoe(o){const K=KIND[o.k],[a,b]=zone(o.x,o.y),m=K.w/2+3;const e={o,k:o.k,K,x:o.x,y:o.y,hy:0,z0:Math.max(a+m,K.w!==40||o.zl===undefined?-1e9:o.x-o.zl),z1:Math.min(b-m,K.w!==40||o.zr===undefined?1e9:o.x+o.zr),hx:o.x,face:o.f||-1,st:o.sleep?'sleep':o.rise?'rise':'idle',t:o.rise?.9:.5+Math.random(),age:Math.random()*5,hp:K.hp,cd:.3,push:0,flash:0,stg:0,awake:false,hitDone:false,walk:0,still:0};e.z1=Math.max(e.z0,e.z1);if(o.k==='knecht')e.fi=Math.floor(o.x/37)%2;if(o.k==='drowned')e.fi=ROOM==='arena'?['','fischer','grab'][Math.random()*3|0]:ROOM!=='level'||o.x<6500?'':o.x<14500?'fischer':o.x<25000?'grab':'';if(o.k==='kraehe'){e.z0=-1e9;e.z1=1e9}if(o.k==='kroete'){e.z0-=60;e.z1+=60}foes.push(e);return e}
const fbox=(e,g=0)=>({x:e.x-e.K.w/2+g,y:e.y-e.hy-e.K.h+g,w:e.K.w-2*g,h:e.K.h-g});
function foeTargets(){return foes.filter(e=>e.st!=='die'&&e.st!=='rise'&&e.st!=='unter'&&!(e.st==='auf'&&e.t>.12)).map(e=>({...fbox(e,-3),o:e,hit:(d,fx,how)=>hitFoe(e,d,fx,how)}))}
/* Wer nach seinem Schlag aus dem Gleichgewicht ist, nimmt doppelten Schaden.
 Wer ihn vorher reizt, bekommt sofort die Antwort. */
function hitFoe(e,d,fx,how){if(schild(e,fx,how))return'schild';{const s=meerSchild(e,fx,how);if(s)return s}const dir=e.x>=fx?1:-1,open=e.st==='rest'||e.st==='sleep';const hm=ham()&&(how==='side'||how==='slam'||how==='up');if(hm){const dick=['guard','glockner','widder'].includes(e.k);d=open?(d>3?4:3):dick&&d<4?1:2;if(dick&&!open&&e.st==='walk'){e.cd=0;e.reizT=1}if(!open&&(e.st==='wind'||e.st==='walk'||e.st==='alert')&&!(e.stg>0)&&!['guard','glockner','widder','kraehe','crawler'].includes(e.k)){const w=P.combo===2||how==='slam';e.st='flinch';e.t=w?.42:.24;e.hop=0;e.cd=w?.5:.12;e.stg=w?1.1:.8}}else{if((how==='side'||how==='slam')&&!open)d=1;if(open&&e.k!=='witch')d=d>1&&how==='side'?3:d*2}if(e.par>0)d+=1;e.hp-=d;e.flash=.11;const big=d>1;e.awake=true;
 e.push=dir*({crawler:230,drowned:120,guard:36,witch:190,...WALDPUSH}[e.k])*(big?1.35:1);
 hitStop(big?.075:.045);addTrauma(big?.34:.18);buzz(big?16:9);cutSound(big);
 const hx=e.x-dir*e.K.w*.2,hy=e.y-e.hy-e.K.h*.55;cuts.push({x:hx,y:hy,a:how==='up'?-1.4:how==='down'||how==='slam'?1.5:P.combo===2?-.45:.5,l:.14,m:.14,b:big});
 const col={crawler:'#7a6a44',drowned:'#6d8f86',guard:'#cfc4ac',witch:'#7d7488',...WALDCOL}[e.k];for(let i=0;i<(big?12:7);i++)parts.push({x:hx,y:hy,vx:dir*(60+Math.random()*220),vy:-60-Math.random()*160,l:.5,m:.5,c:i%4?col:'#ffc27a',s:2+Math.random()*2.5,g:620});
 if(e.hp<=0){e.st='die';e.t=.75;e.push=dir*150;hitStop(.1);addTrauma(.3);ton('knochen',.42,e.k==='guard'?.8:e.k==='crawler'?1.25:1,.03,e.x);
  const n={crawler:0,drowned:1,guard:3,witch:1,...WALDDROP}[e.k];for(let i=0;i<n;i++)floaters.push({x:e.x,y:hy,vx:(Math.random()-.5)*160,vy:-90-Math.random()*90,t:-i*.09});return'hard'}
 if(e.k==='crawler'){e.st='flinch';e.t=.2;return'hard'}
 if(e.st==='sleep'||e.st==='idle'){e.st='alert';e.t=.4;e.face=fx>e.x?1:-1}
 else if(e.k==='glockner'||e.st==='ab');
 else if((e.k==='witch'||e.k==='kroete')&&(e.st==='wind'||e.st==='walk')&&e.stg<=0){e.st='flinch';e.hop=0;e.zwei=0;e.hy=e.k==='kroete'?0:e.hy;e.t=.34;e.cd=.35;e.stg=1.7}
 else if(e.k==='kraehe'){e.st='flinch';e.t=.28}else if(e.st==='walk'||e.st==='alert'||e.st==='turn'){if(e.stg<=0&&e.k!=='guard'){e.st='flinch';e.t=.15;e.stg=1.6}e.cd=0;tokenT=Math.min(tokenT,.05)}
 return'hard'}
const VOICE={drowned:()=>ton('v_drowned',.26),guard:()=>{ton('v_guard',.32)},witch:()=>{ton('v_witch',.26)}};
let schonT=0;/* kurze Ruhe nach dem Aufwachen an der Feuerschale */
/* An einer brennenden Feuerschale lassen sie dich in Ruhe, solange du nicht selbst zuschlaegst */
let ruhT=0;const ruheort=()=>ruhT<=0&&P.dash<=0&&LV.ents.some(e=>e.t==='shrine'&&e.lit&&Math.abs(e.x-P.x-11)<95&&Math.abs(e.y-P.y-P.h)<60);
function foesStep(dt){ruhT-=dt;if(P.atk>0)ruhT=3.5;const ruhe=ruheort();if(schonT>0){if(!(P.sit>0))schonT-=dt;if(P.atk>0)schonT=0}tokenT-=dt*(foes.some(o=>o.st==='rest'&&o.awake&&Math.abs(o.x-P.x)<140)?1.7:1);wavesStep(dt);for(const q of blitze)q.t+=dt;if(blitze.length)blitze=blitze.filter(q=>q.t<.3);const px=P.x+11,py=P.y+20;
 for(const e of foes){if(Math.abs(e.x-px)>1000||Math.abs(e.y-py)>800)continue;const K=e.K,dx=px-e.x,ad=Math.abs(dx),dir=dx>=0?1:-1,level=py>e.y-150&&py<e.y+34;tonX=e.x;e.age+=dt;e.t-=dt;e.cd-=dt;e.flash-=dt;e.stg-=dt;let mv=0;
  e.push*=Math.pow(.003,dt);
  const see=!ruhe&&!P.dead&&!P.gone&&!(schonT>0)&&level&&ad<K.see&&px>e.z0-170&&px<e.z1+170;
  if(e.st==='die'){if(e.t<=.45&&!e.puff){e.puff=1;dust(e.x,e.y-22,26,'#8d8296',130,.9,-60);dust(e.x,e.y-26,10,'#ffb46a',90,.8,-90)}e.x=lim(e.x+e.push*dt,e.z0,e.z1);continue}
  if(e.st==='rise'){if(Math.random()<.3)dust(e.x+(Math.random()-.5)*30,e.y,1,'#5b4a3e',90,.5);if(e.t<=0){e.st='idle';e.t=.1;e.awake=true}continue}
  if(sprung(e,dt)){e.walk+=60*dt;e.push=0;e.still=0;continue}
  if(e.schildT>0)e.schildT-=dt;if(e.k==='kroete'||e.k==='kraehe')mv=waldFoe(e,dt,px,py);else if(K.ki)mv=K.ki(e,dt,px,py);
  else if(e.k==='crawler'){/* Kriecher: bemerkt dich, baeumt sich kurz auf, krabbelt blitzschnell los und bleibt dann erschoepft liegen */
   if(e.st==='flinch'){if(e.t<=0){e.st='walk';e.cd=Math.max(e.cd,.7)}}
   else if(e.st==='wind'){if(e.t<=0){e.st='hit';e.t=K.hit;ton('huschen',.26)}}
   else if(e.st==='hit'){mv=e.face*340*Math.min(1,.35+e.t/K.hit);if(Math.random()<.4)dust(e.x-e.face*18,e.y-3,1,'#7a6a44',70,.4);if(e.t<=0||e.x<=e.z0+2&&e.face<0||e.x>=e.z1-2&&e.face>0){e.st='rest';e.t=K.rest}}
   else if(e.st==='rest'){if(e.t<=0){e.st='walk';e.cd=1.5}}
   else{e.st='walk';mv=e.face*K.speed;if(e.x<=e.z0+1)e.face=1;if(e.x>=e.z1-1)e.face=-1;if(see&&Math.abs(py+20-e.y)<46&&ad<K.range&&ad>52&&e.cd<=0){e.face=dir;if(e.z1-e.z0>90){e.st='wind';e.t=K.wind;ton('krabbeln',.28)}}}}
  else if(e.st==='sleep'){if(see&&ad<205){e.st='alert';e.t=e.k==='guard'?.85:.6;e.awake=true;if(e.k==='guard'){ton('knurr',.3);addTrauma(.15)}(VOICE[e.k]||VOICE.drowned)()}}
  else if(e.st==='idle'){if(e.t<=0){e.dirw=[-1,0,1,0][Math.floor(Math.random()*4)];e.t=.9+Math.random()*1.4}if(e.dirw){e.face=e.dirw;mv=e.dirw*K.speed*.45;if(Math.abs(e.x+mv*dt-e.hx)>Math.min(120,(e.dirw<0?e.o.zl:e.o.zr)??120))e.dirw=0}if(see){e.st='alert';e.t=.34;e.awake=true;e.face=dir;(VOICE[e.k]||VOICE.drowned)()}}
  else if(e.st==='alert'){if(e.t<=0){e.st='walk';e.face=dir}}
  else if(e.st==='flinch'){if(e.t<=0)e.st='walk'}
  else if(e.st==='turn'){if(e.t<=0){e.face=dir;e.st='walk'}}
  else if(e.st==='walk'){
   if(!see&&ad>K.see*1.35||P.dead||ruhe){e.st='idle';e.t=.6;e.dirw=0;e.awake=false;continue}
   if(dir!==e.face&&ad>14){if(e.k==='witch')e.face=dir;else{e.st='turn';e.t=e.k==='guard'?.42:.24}}
   if(e.k!=='witch'&&dir===e.face&&ad<520&&ad>40&&!(e.spT>e.age)&&(dir<0?e.x<=e.z0+2:e.x>=e.z1-2)&&!foes.some(o=>o.st==='sprung')){e.spT=e.age+.35;const z=stufe(e,dir);if(z&&(z.x-px)*dir<60){e.sp_={...z,d:lim(.4+Math.abs(z.y-e.y)/600,.42,.72)};e.st='sprung';e.t=e.sp_.d+.2;e.still=0;continue}}
   if(zange(e,dir,ad))continue;
   if(e.k==='witch'&&(e.glT>0||ad<112&&!(e.glCd>e.age)&&(dir>0?e.x-e.z0:e.z1-e.x)>130)){/* gleitet zurueck, wenn man ihr zu nah kommt, und zaubert dann sofort */
     if(!(e.glT>0)){e.glT=.46;e.glCd=e.age+3.8;e.face=dir;e.cd=Math.max(e.cd,.5);ton('gleiten',.24)}e.glT-=dt;mv=-e.face*440*Math.min(1,.25+e.glT*2.4);if(Math.random()<.5)dust(e.x+e.face*10,e.y-e.hy-24,1,'#8d8296',50,.6,-20);if(e.glT<=0)e.cd=.12}
   else if(e.k==='witch'){mv=ad<190?-dir*K.speed*1.15:ad>300?dir*K.speed:0;if(e.cd<=0&&tokenT<=0&&ad<K.range&&Math.abs(dx)>50&&Math.abs(e.x-cam.x)<VW/2-10)wind(e,dir)}
   else{const edge=e.x<=e.z0+1&&dir<0||e.x>=e.z1-1&&dir>0;if(e.k==='knecht'&&!e.ohne&&e.cd<=0&&tokenT<=0&&dir===e.face&&ad>118&&ad<270&&Math.abs(py+20-e.y)<60&&!(e.ramT>e.age)){e.ram=1;e.ramT=e.age+3.4;wind(e,dir);e.t=.62;ton('knurr',.3)}else{const dran=tokenT<=0||!foes.some(o=>o!==e&&(o.st==='wind'||o.st==='hit')&&Math.abs(o.x-e.x)<260),deckt=foes.some(o=>o!==e&&o.st==='rest'&&o.awake&&Math.abs(o.x-e.x)<200&&Math.abs(o.x-px)<130);if(!dran&&ad<K.range+34&&!edge)mv=ad<K.range+12?-dir*K.speed*.8:0;else if(ad>K.range-12+(edge?26:0))mv=dir*K.speed*(deckt?1.55:1);else if(e.cd<=0&&tokenT<=0&&dir===e.face)wind(e,dir);}
    for(const o of foes)if(o!==e&&o.k!=='crawler'&&o.k!=='witch'&&o.st!=='die'&&Math.abs(o.x-e.x)<54&&Math.abs(o.y-e.y)<10&&(o.x-e.x)*dir>0)mv=0}}
  else if(e.st==='wind'){if(e.k==='witch')e.face=dir;if(e.t<=0){e.st='hit';e.t=e.ram?.5:e.k==='guard'&&e.zug_===2?.2:K.hit;e.hitDone=false;
    if(e.k==='witch'){const sx=e.x+e.face*36,sy=e.y-e.hy-52,l=Math.hypot(px-sx,py-sy)||1;shots.push({x:sx,y:sy,vx:(px-sx)/l*215,vy:(py-sy)/l*215,l:3.6,e});ton('zauber',.32)}
    else{ton('schlagG',e.k==='guard'?.34:.26,e.k==='guard'?.85:1.1);}}}
  else if(e.st==='hit'){if(e.k!=='witch'){const L=e.k==='guard'?(e.zug_===1?52:e.zug_===2?84:62):e.ram?44:e.k==='knecht'?92:48;if(e.k==='guard')mv=e.face*(e.zug_===1?90:e.zug_===2?230:330);if(e.k==='drowned'||e.k==='knecht')mv=e.face*(e.ram?430*Math.min(1,.4+e.t*2):e.k==='knecht'?190:300);if(!e.ram&&ad<30)mv=0;if(e.ram&&Math.random()<.6)dust(e.x-e.face*14,e.y-3,1,'#b8b0a8',90,.45);
     if(!e.hitDone&&(e.k!=='guard'||e.zug_===1||e.t<K.hit*.6||e.zug_===2&&e.t<.17)){const z=e.k==='guard'?e.zug_:0,b=R(e.face>0?e.x-6:e.x+6-L,e.y-(z===1?64:z===2?66:e.k==='guard'?96:64),L,z===1?44:z===2?46:e.k==='guard'?96:60);if(over(P,b)&&parFoe(e));else if(over(P,b)&&hurt(z===1?1:K.dmg,e.x)){e.hitDone=true;if(z===1){P.vx=e.face*470;P.lock=.3}}}}
    if(e.st==='rest')continue;/* der zweite von drei Angriffen des Ertrunkenen ist ein doppelter: er holt sofort noch einmal aus */
    if(e.t<=0&&e.k==='drowned'&&(e.nr=(e.nr||0)+1)%3===2&&ad<150&&dx*e.face>-20&&!P.dead){e.st='wind';e.t=.44;e.hitDone=false;VOICE.drowned();thud(.25);dust(e.x+e.face*46,e.y,5,'#7a8a80',110,.35)}
    else if(e.t<=0){e.st='rest';e.t=K.rest;e.ram=0;if(e.k==='guard'&&e.zug_){e.t=e.zug_===1?.85:1.15;thud(.4);dust(e.x+e.face*(e.zug_===1?24:60),e.y,6,'#8d8178',120,.4)}else if(e.k==='guard'){ton('stampfen',.46);addTrauma(.42);buzz(18);dust(e.x+e.face*78,e.y,20,'#8d8178',190,.6);wave(e.x+e.face*84,e.y,e.face,265,.95)}else if(e.k==='drowned'||e.k==='knecht'){thud(.35);dust(e.x+e.face*46,e.y,7,'#7a8a80',120,.4)}}}
  else if(e.st==='rest'){if(e.t<=0){e.st='walk';e.cd=e.k==='witch'?1:.35}}
  if(K.hover!==undefined){const ty=K.hover+Math.sin(e.age*1.9)*7;e.hy+=(ty-e.hy)*Math.min(1,dt*4)}
  const ox=e.x;e.x=lim(e.x+(mv+e.push)*dt,e.z0,e.z1);if(mv){e.walk+=Math.abs(e.x-ox);e.still=0}else e.still+=dt;
  if(e.par>0)e.par-=dt;if(e.k==='kraehe'&&e.st==='hit'&&over({x:P.x-6,y:P.y-8,w:P.w+12,h:P.h+8},fbox(e,2))&&parFoe(e))continue;
  if(!P.dead&&!P.gone&&P.inv<=0&&P.dash<=0&&over({x:P.x+3,y:P.y+4,w:P.w-6,h:P.h-6},fbox(e,e.k==='crawler'?3:e.k==='kraehe'?8:7))&&!(e.k==='kraehe'&&e.st!=='hit')&&!(e.k!=='crawler'&&(e.st==='rest'||e.st==='flinch'||e.st==='stein'||e.st==='licht'))&&!(e.tief>.3||e.st==='auf'||e.st==='ab')&&!(e.k==='crawler'&&P.adir==='down'&&P.atk>0)&&!P.slam)hurt(1,e.x)}
 tonX=null;for(const q of shots){q.l-=dt;if(q.g)q.vy+=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(Math.random()<.35)parts.push({x:q.x,y:q.y,vx:(Math.random()-.5)*20,vy:-10,l:.45,m:.45,c:q.back||q.coal?'#ff9a3a':'#9b7fb0',s:3,g:-30});
  if(q.back){if(boss&&boss.st!=='dead'&&boss.st!=='sleep'&&over({x:q.x-9,y:q.y-9,w:18,h:18},bossBox())){q.l=0;hitBoss(boss.kind?3:4,q.x-q.vx,'')}for(const e of foes)if(e.st!=='die'&&over({x:q.x-9,y:q.y-9,w:18,h:18},fbox(e,-4))){q.l=0;hitFoe(e,2,q.x-q.vx,'side')}}
  else if(P.dash<=0&&over({x:P.x+2,y:P.y+2,w:P.w-4,h:P.h-4},{x:q.x-8,y:q.y-8,w:16,h:16})&&P.inv<=0){q.l=0;hurt(1,q.x)}
  if(solids.some(s=>!s.off&&Math.abs(s.x+s.w/2-q.x)<s.w/2&&q.y>s.y&&q.y<s.y+s.h))q.l=0;if(q.l<=0&&q.fl&&!q.back){const s=solids.find(s=>!s.off&&q.x>s.x&&q.x<s.x+s.w&&q.y>s.y-14&&q.y<s.y+60);if(s)fleck(q.x,s.y,q.fl)}if(q.l<=0){dust(q.x,q.y,q.coal?16:10,q.coal?'#ff9a3a':'#9b7fb0',q.coal?190:140,.4,q.coal?300:0);if(q.coal){ton('einschlag',.36,1,0,q.x);addTrauma(.1)}}}
 shots=shots.filter(q=>q.l>0);foes=foes.filter(e=>!(e.st==='die'&&e.t<=0))}
/* Parieren: ein einzelner Schlag genau in den Angriff hinein. Wer nur draufhaut, pariert nie. */
const kannPar=x=>P.klar&&P.atk>-.02&&P.atkAge<(ham()?.3:kette()?.22:.21)&&!P.slam&&P.adir!=='spin'&&!P.dead&&(P.adir==='up'||(x-P.x-11)*P.face>-16);
let blitze=[];
function parade(x,y,big){if(SAVE.up4==='hall'&&!BARE){for(const e of[...foes])if(e.st!=='die'&&Math.abs(e.x-P.x-11)<160&&Math.abs(e.y-P.y-30)<110)hitFoe(e,2,P.x+11,'');for(let i=0;i<28;i++){const a=i/28*6.283;parts.push({x:P.x+11,y:P.y+16,vx:Math.cos(a)*420,vy:Math.sin(a)*300,l:.4,m:.4,c:i%2?'#ffb347':'#ff6a1a',s:3,g:0})}ton('welle',.3)}P.klar=false;P.inv=Math.max(P.inv,.45);P.vx=-P.face*(big?250:150);P.lock=Math.max(P.lock,.12);P.charge=1;P.hasDash=!BARE;P.hasDbl=true;P.atkCd=Math.min(P.atkCd,.08);P.comboT=.5;if(!P.ground&&P.vy>-240)P.vy=-240;hitStop(big?.13:.11);addTrauma(big?.42:.3);buzz(big?26:18);ton('parade',big?.5:.42,big?.86:1);blitze.push({x,y,t:0,b:big?1.05:.8,a:-.5+Math.random()*.4});for(let i=0;i<(big?22:15);i++){const a=Math.random()*6.28,v=120+Math.random()*330;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,l:.4,m:.4,c:i%3?'#ffe2a0':'#fffaf0',s:1.6+Math.random()*2,g:500})}}
function parFoe(e){if(!kannPar(e.x))return false;const big=e.k==='guard',d=e.x>=P.x+11?1:-1;parade((e.x+P.x+11)/2,P.y+10,big);hitSet.add(e);if(e.hp<=0){e.st='die';e.t=Math.max(e.t,.7);e.hy=0;return true}e.st='rest';e.t=big?1.7:1.5;e.par=e.t;e.ram=0;e.hitDone=true;e.push=d*(big?90:200);e.cd=.4;if(e.k==='knecht'&&!e.ohne)schildWeg(e);if(e.k==='kraehe'){e.wy=-160;e.wx=d*120}return true}
/* Zusammenspiel: steht einer vor dir und der andere kommt nicht dran, springt er hinter dich */
function zange(e,dir,ad){if(e.k!=='drowned'&&e.k!=='knecht'&&!(KIND[e.k].zange)||e.zaT>e.age||ad<60||ad>250||P.dead||!P.ground||Math.abs(e.y-P.y-P.h)>8)return false;const L=foes.filter(o=>o!==e&&o.awake&&o.st!=='die'&&!['kraehe','kroete','witch','crawler'].includes(o.k)&&Math.abs(o.y-e.y)<20&&Math.abs(o.x-P.x-11)<230);
 if(!L.length||!L.some(o=>(o.x-e.x)*dir>0||Math.abs(o.x-e.x)<70)||L.some(o=>(o.x-P.x-11)*dir>0)||foes.some(o=>o.st==='sprung'))return false;const x=P.x+11+dir*98;if(x<e.z0+4||x>e.z1-4)return false;e.zaT=e.age+6.5;e.sp_={x,y:e.y,d:.62,hoch:118};e.st='sprung';e.t=.62+.34;e.still=0;VOICE[e.k]();return true}
function wind(e){e.st='wind';e.t=e.K.wind;if(e.k==='guard'){const d=Math.abs(P.x+11-e.x);if(d<50&&e.zug_!==1){e.zug_=1;e.t=.46}else{e.nr=(e.nr||0)+1;e.zug_=e.nr%2?0:2;if(e.zug_)e.t=.78}}tokenT=.55;VOICE[e.k]()}
