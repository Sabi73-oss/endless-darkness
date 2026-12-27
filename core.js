'use strict';
const $=id=>document.getElementById(id);let g=makeDraw($('c'));const cv=$('c'),app=$('app'),panel=$('panel');
/* ---------- Werte ---------- */
const DEF={run:330,jumpH:112,apex:.36,fall:1.6,dbl:88,dashV:980,dashT:.22,slide:75,recharge:1.3,reach:200};
const NAMES={run:['Lauftempo',220,460,10],jumpH:['Sprunghöhe',80,150,2],fall:['Falltempo',1,2.4,.05],dashV:['Dash Tempo',500,1100,20],recharge:['Dash Aufladezeit',.5,2.2,.05]};
let C={...DEF};const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??d}catch(e){return d}},store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
Object.assign(C,load('glut5-cfg',{}));
let OPT={light:100,shake:60,calm:false,vib:true,music:70,fps:false,voice:true,kg:100,ks:85,kp:{}};Object.assign(OPT,load('glut-opt5',{}));if(!OPT.kp||typeof OPT.kp!=='object')OPT.kp={};
const lim=(v,a,b)=>Math.max(a,Math.min(b,v)),R=(x,y,w,h)=>({x,y,w,h}),over=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
/* ---------- Rueckmeldung ---------- */
let trauma=0,shT=0,stop=0,stopRest=0,edge={l:0,at:-9},touched=false,canBuzz=true;
function addTrauma(a){trauma=Math.min(1,trauma+Math.max(0,a))}
function hitStop(s){if(s<=0||(stopRest>0&&s<.09))return;stop=Math.min(.15,Math.max(stop,s))}
function buzz(ms){if(!ms||!OPT.vib||!touched||!canBuzz||!navigator.vibrate)return;try{if(navigator.vibrate(ms)===false)canBuzz=false}catch(e){canBuzz=false}}
function edgeFlash(){const n=performance.now()/1000;if(n-edge.at<.34)return;edge={l:.5,at:n}}
function fxReset(){trauma=0;stop=0;stopRest=0;edge.l=0;P.sq=1;P.sqv=0}
function realTime(d){trauma=Math.max(0,trauma-1.4*d);shT+=d;edge.l=Math.max(0,edge.l-d);if(stop>0){const u=Math.min(stop,d);stop-=u;d-=u;if(stop<=1e-6){stop=0;stopRest=.04}}else stopRest-=d;return d}
function shakeAt(){const a=trauma*trauma*OPT.shake/100,t=shT*30;return{x:13*a*(.6*Math.sin(t*1.7)+.4*Math.sin(t*3.1+1)),y:9*a*(.6*Math.sin(t*2.3+2)+.4*Math.sin(t*3.7)),r:.018*a*Math.sin(t*1.1)}}
/* ---------- Zustand ---------- */
let solids=[],ows=[],spikes=[],waters=[],dummies=[],near=[],nearO=[],nearT=0;
const P={x:80,y:360,w:22,h:40,vx:0,vy:0,face:1,ground:false,wall:0,coy:0,wcoy:0,wdir:0,buf:0,lock:0,dash:0,cool:0,hasDash:true,charge:1,hasDbl:true,jumping:false,atk:0,atkCd:0,adir:'side',warm:0,combo:0,comboT:0,sq:1,sqv:0,dead:0,cling:0,spin:0,fly:false,dbuf:0,target:null,homing:null,ox:80,oy:360,inv:0,hp:5,slam:false,stuck:0,chg:0,safe:null,safeT:0,gone:0,sit:0,land:0,on:null,q:''};
let ROOM='level',time=0,deaths=0,parts=[],ghosts=[],cuts=[],frozen=false;
const scarf=Array.from({length:16},()=>({x:80,y:370,px:80,py:370}));
function place(x,y){Object.assign(P,{x,y,man:null,sw:null,vault:0,atkAge:9,mom:0,skid:0,dg:0,lean:0,vx:0,vy:0,dash:0,hasDash:true,charge:1,hasDbl:true,dead:0,lock:0,atk:0,atkCd:0,buf:0,jumping:false,spin:0,fly:false,dbuf:0,target:null,homing:null,ox:x,oy:y,wall:0,wcoy:0,coy:0,slam:false,stuck:0,chg:0,combo:0,comboT:0,gone:0,q:'',hatk:'',moved:false,warm:0,land:0,on:null});P.safe={x,y};nearT=0;scarf.forEach((s,i)=>{s.x=s.px=x-i*4*P.face;s.y=s.py=y+i})}
/* ---------- Eingabe ---------- */
const I={look:false,atkDir:'',atkCancel:false,x:0,jump:false,jumpP:false,dashP:false,atkP:false,hold:false,rel:false},keys={};
const ATKK=['KeyJ','KeyX'];
addEventListener('keydown',e=>{if(e.repeat)return;const k=e.code;keys[k]=true;unlock();if(k==='Escape'){toggleMenu();return}if(open())return;if(k==='Enter'&&talk.on){talkNext();return}if(['Space','KeyK','ArrowUp'].includes(k)){if(k!=='ArrowUp')I.jumpP=true;if($('title').hidden)e.preventDefault()}if(['ShiftLeft','ShiftRight','KeyL','KeyC'].includes(k))I.dashP=true;if(k==='KeyQ'||k==='KeyE')swapWpn();if(ATKK.includes(k))fire(keys.KeyW||keys.ArrowUp?'up':keys.KeyS||keys.ArrowDown?'down':'')});
addEventListener('keyup',e=>{keys[e.code]=false;if(ATKK.includes(e.code))I.rel=true});
function letGo(){for(const k in keys)keys[k]=false;touches.clear();sticks.length=0;stick=null;pend=null;I.look=I.hold=I.jumpP=I.dashP=I.atkP=I.rel=false;P.chg=0}
addEventListener('blur',()=>{letGo();dives.clear()});document.addEventListener('visibilitychange',()=>{if(document.hidden){letGo();if(playing&&!open()&&!P.dead)toggleMenu();if(ac)ac.suspend()}else if(ac&&touched)ac.resume()});
addEventListener('contextmenu',e=>e.preventDefault());
let W=800,H=400,S=1,rot=false,wantRot=false,dpr=1,VW=800,VH=410;
const touches=new Map(),sticks=[];let stick=null,pend=null;
/* Abstand zu Kamera, Rundung und Gestenleiste, soweit das Handy ihn meldet */
const SA={l:0,r:0,b:0};let saEl=null;function rand(){if(!saEl){saEl=document.createElement('div');saEl.style.cssText='position:fixed;visibility:hidden;pointer-events:none;width:0;height:0;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.appendChild(saEl)}const q=getComputedStyle(saEl),v=k=>Math.min(56,parseFloat(q['padding'+k])||0),t=v('Top'),r=v('Right'),b=v('Bottom'),l=v('Left');Object.assign(SA,rot?{l:t,r:b,b:l}:{l,r,b})}
/* Lage der Knoepfe: Abstaende von der Ecke, wachsen mit der eingestellten Groesse mit */
const kMass=()=>Math.min(1,H/380)*lim(OPT.kg,70,130)/100;
function arrows(){const s=kMass(),q=OPT.kp.lr||[118,70],m=lim(SA.l+q[0]*s,SA.l+108*s,Math.max(SA.l+108*s,W*.44-106*s)),y=lim(H-SA.b*.5-q[1]*s,54+48*s,H-50*s);return{l:{x:m-56*s,y},r:{x:m+56*s,y},mid:m,s}}
function local(e){return rot?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY}}
let liftB=0,liftT=-1e9;function btns(){const n=performance.now();if(n-liftT>700){liftT=n;const f=document.querySelector('iframe');liftB=f&&f.offsetHeight>0&&!rot?54:0}return btnsAt(H-liftB-SA.b*.5,habe().length>1&&!BARE)}
const KNOPF={wpn:[180,140,27],jump:[72,78,48],dash:[178,52,37],atk:[84,190,43]};
const LOOK=[118,152,27];function lookR(){const s=kMass(),[a,b]=OPT.kp.look||LOOK,r=LOOK[2]*s;return{x:lim(SA.l+a*s,r+2,W*.45-r),y:lim(H-SA.b*.5-b*s,56+r,H-r-2),r}}
function btnsAt(H1,mitW){const s=kMass(),o={};for(const k in KNOPF){if(k==='wpn'&&!mitW)continue;const[a,b]=OPT.kp[k]||KNOPF[k],r=KNOPF[k][2]*s;o[k]={x:lim(W-SA.r-a*s,W*.47+r,W-r-2),y:lim(H1-b*s,56+r,H1-r-2),r}}return o}
const pauseR=()=>R(W-58-SA.r,8,48,44),druck={},hit=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
const dives=new Map();
function dive(e){const m=dives.get(e.pointerId);if(!m)return;const p=local(e),t=performance.now();m.h.push([t,p.x,p.y]);while(m.h.length>1&&t-m.h[0][0]>300)m.h.shift();
 if(P.ground){m.done=false;return}if(m.done||!playing||P.slam)return;
 let y0=m.h[0];for(const q of m.h)if(q[2]<y0[2])y0=q;const dy=p.y-y0[2],dx=Math.abs(p.x-y0[1]);
 if(dy>(m.left?44:24)&&dy>dx*1.2){m.done=true;if(pend&&pend.id===e.pointerId)pend.dir='down';fire('down',true)}}
cv.addEventListener('pointermove',dive);for(const ev of['pointerup','pointercancel'])addEventListener(ev,e=>{if(ev==='pointerup')dive(e);dives.delete(e.pointerId)});
cv.addEventListener('pointerdown',e=>{e.preventDefault();unlock();const p=local(e);dives.set(e.pointerId,{left:p.x<W*.45,done:false,h:[[performance.now(),p.x,p.y]]});
 if(H>W){wantRot=true;size();return}
 if(hit(p,pauseR())){toggleMenu();return}
 if(talk.on){talkNext();return}
 {const b=lookR();if(Math.hypot(p.x-b.x,p.y-b.y)<b.r+5){touches.set(e.pointerId,'look');dives.delete(e.pointerId);return}}
 if(p.x<W*.45){stick={id:e.pointerId,x:p.x};sticks.push(stick);return}
 let bk=null,bd=1e9;for(const[k,b]of Object.entries(btns())){const d=Math.hypot(p.x-b.x,p.y-b.y)-b.r;if(k==='wpn'?d<=3&&d<bd:d<bd){bd=d;bk=k}}
 if(bd<46){touches.set(e.pointerId,bk);druck[bk]=performance.now();if(bk==='jump')I.jumpP=true;if(bk==='dash')I.dashP=true;if(bk==='wpn')swapWpn();if(bk==='atk'){pend={id:e.pointerId,x:p.x,y:p.y,t:performance.now(),dir:''};fire('')}}});
/* Der Schlag startet beim Beruehren, ein Wisch lenkt ihn um. Halten laedt den Glutwirbel, wenn man ihn gefunden hat. */
function fire(dir,cancel){I.atkP=true;I.atkDir=dir;I.atkCancel=!!cancel}
function swipe(p){if(!pend||pend.dir)return;const dx=p.x-pend.x,dy=p.y-pend.y;if(Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)*.7&&performance.now()-pend.t<450){pend.dir=dy<0?'up':'down';fire(pend.dir,true)}}
cv.addEventListener('pointermove',e=>{const p=local(e);if(pend&&pend.id===e.pointerId)swipe(p);for(const q of sticks)if(q.id===e.pointerId)q.x=p.x});
for(const ev of['pointerup','pointercancel'])addEventListener(ev,e=>{if(pend&&pend.id===e.pointerId){if(ev==='pointerup')swipe(local(e));pend=null;I.rel=true}
 const i=sticks.findIndex(q=>q.id===e.pointerId);if(i>=0){sticks.splice(i,1);stick=sticks[sticks.length-1]||null}touches.delete(e.pointerId)});
/* ein Finger, der waehrend eines Gespraechs links liegen blieb, laeuft danach weiter */
function readInput(){if(!stick&&playing&&!talk.on&&!open())for(const[id,m]of dives)if(m.left){stick={id,x:m.h[m.h.length-1][1]};sticks.push(stick);break}let x=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0);if(stick){const d=stick.x-arrows().mid;if(!stick.d||Math.abs(d)>9)stick.d=d<0?-1:1;x=stick.d}I.x=x;I.look=[...touches.values()].includes('look')||!!(keys.ArrowDown||keys.KeyS)&&!x&&P.ground;I.jump=!!(keys.Space||keys.KeyK)||[...touches.values()].includes('jump');I.hold=!!(pend&&!pend.dir)||ATKK.some(k=>keys[k])}
/* ---------- Physik ---------- */
function gather(){near=solids.filter(s=>!s.off&&s.x<P.x+520&&s.x+s.w>P.x-500&&s.y<P.y+620&&s.y+s.h>P.y-600);nearO=ows.filter(s=>!s.off&&s.x<P.x+520&&s.x+s.w>P.x-500&&Math.abs(s.y-P.y)<620)}
const frei=(x,y)=>!near.some(s=>!s.off&&over({x,y,w:P.w,h:P.h},s));
function move(dx,dy){const n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/8)||1;for(let i=0;i<n;i++){
 P.x+=dx/n;for(const s of near)if(!s.off&&over(P,s)){const up=P.y+P.h-s.y;if(up>0&&up<=(P.ground?11:P.dash>0?16:14)&&P.vy>=-60&&!near.some(q=>!q.off&&over({x:P.x,y:s.y-P.h,w:P.w,h:P.h},q))){P.y=s.y-P.h;P.vy=0;P.ground=true;P.on=s}else{P.x=dx>0?s.x-P.w:s.x+s.w;P.vx=0}}
 /* flache Kante eines Stamms oder Stegs: einfach hinauftreten, statt darunter durchzufallen */
 if(P.vy>=0&&(P.coy>.085||P.dash>0))for(const s of nearO)if(!s.off&&!s.mv){const up=P.y+P.h-s.y;if(up>0&&up<=11&&P.x+P.w>s.x&&P.x<s.x+s.w&&frei(P.x,s.y-P.h)){P.y=s.y-P.h;P.vy=0;P.ground=true;P.on=s;dy=0}}
 const f0=P.y+P.h;P.y+=dy/n;for(const s of near)if(!s.off&&over(P,s)){if(dy<0){const l=P.x+P.w-s.x,r=s.x+s.w-P.x;if(l<=12&&frei(P.x-l,P.y)){P.x-=l;continue}if(r<=12&&frei(P.x+r,P.y)){P.x+=r;continue}}if(dy>0){P.y=s.y-P.h;P.ground=true;P.on=s}else{P.y=s.y+s.h;P.jumping=false}P.vy=0;dy=0}
 if(dy>0)for(const s of nearO)if(!s.off&&f0<=s.y+1&&P.y+P.h>=s.y&&P.x+P.w>s.x&&P.x<s.x+s.w){P.y=s.y-P.h;P.ground=true;P.on=s;P.vy=0;dy=0}}}
const touching=d=>near.some(s=>!s.off&&!s.slick&&over({x:P.x+d,y:P.y+4,w:P.w,h:P.h-12},s));
function dust(x,y,n,col,sp=120,life=.35,gv=300){for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*sp*2,vy:(Math.random()-.8)*sp,l:life*(.6+Math.random()*.6),m:life,c:col,s:2+Math.random()*3,g:gv})}
function refill(){P.charge=1;P.hasDash=true;P.hasDbl=true}
function findTarget(){let best=null,bd=1e9;const cx=P.x+11,cy=P.y+20;for(const d of dummies){if(d.dead>0)continue;const dx=d.x-cx,dy=d.y-cy,dist=Math.hypot(dx,dy);
  if(d.hook){if(!SAVE.kette||dist>285||dist<44||dy>60||dx*(I.x||P.face)<-60||P.ground&&foes.some(f=>f.st!=='die'&&Math.abs(f.x-cx)<330&&Math.abs(f.y-cy)<200))continue}else if(!P.hasDash||dist>C.reach)continue;
  if(near.some(s=>!s.off&&[.25,.5,.75].some(k=>{const x=cx+dx*k,y=cy+dy*k;return x>s.x&&x<s.x+s.w&&y>s.y&&y<s.y+s.h})))continue;const score=dist+(dx*P.face<0?140:0);if(score<bd){bd=score;best=d}}return best}
/* ---------- Schuerhaken ----------
 Lange Eisenstange: sticht auf Abstand, stemmt vom Boden hoch, haengt sich in Haken ein.
 Haken gehoeren zum Dash, nie zum Schlag. SAVE.kette heisst aus alten Spielstaenden so. */
const kette=()=>SAVE.kette&&SAVE.cur==='kette'&&!BARE;
const eisen=(v=1,f=1)=>ton('eisen',.2*v,f);
let wpnT=0;function swapWpn(){const L=habe();if(L.length<2||BARE||P.dead||frozen||P.atk>.05||P.slam)return;SAVE.cur=L[(L.indexOf(SAVE.cur)+1)%L.length];wpnT=.35;P.atkCd=Math.max(P.atkCd,.1);P.combo=0;P.atkAge=9;ton('griff',.2);eisen(.5,ham()?.7:kette()?1:1.3);buzz(8)}
/* Schwung am Haken: im Bogen unter dem Haken durch, dann hoch hinaus */
const SR=72;function schwung(dt){const w=P.sw,h=w.h;w.t+=dt/.2;const k=Math.min(1,w.t),e=k*k*(1.6-.6*k),a=w.a+(w.b-w.a)*e,x=h.x+Math.sin(a)*SR-11,y=h.y+Math.cos(a)*SR-20;let zu=false;if(frei(x,y)){P.x=x;P.y=y}else zu=true;P.vx=P.vy=0;P.face=w.d;
 if(k>=1||zu){P.homing=null;P.sw=null;h.dead=.45;P.vx=zu?0:w.d*C.run*1.08;P.vy=-640;P.jumping=false;P.spin=.34;P.cool=.06;refill();whoosh();dust(h.x,h.y,8,'#ffc27a',190,.4)}}
/* ---------- Schlag ---------- */
let atkId=0,hitSet=new Set();
function autoDir(){const px=P.x+11,py=P.y+20;for(const b of hurtBoxes()){const dx=Math.max(b.x-px,px-b.x-b.w,0),top=b.y-py,bot=py-(b.y+b.h);if(!P.ground&&dx<22&&top>8&&top<90)return'down';if(dx<14&&bot>18&&bot<70)return'up'}return'side'}
function startAttack(dir,cancel){
 if(P.slam||P.dead||P.gone)return;
 const fall=dir==='down'&&!P.ground,soft=!fall&&cancel&&P.atkCd>.1&&P.atkAge<.2;
 if(P.atkCd>0&&!soft&&!(fall&&P.adir!=='slam')){if(dir||P.atkCd<.2)P.q=dir||'auto';return}
 P.q='';atkId++;if(!soft){hitSet=new Set();P.klar=time-(P.atkZ??-9)>(ham()?.95:.66)}P.atkZ=time;P.atkAge=0;P.warm=.05;
 if(dir==='down'&&!P.ground){P.slam=true;P.adir='slam';P.atk=9;P.atkCd=.3;P.vy=ham()?1000:kette()?940:880;P.vx=kette()?P.vx*.35:0;P.dash=0;P.jumping=false;P.combo=0;ton('sturz',.3,kette()?.9:1.1);return}
 if(!dir||dir==='down')dir=autoDir();P.adir=dir;
 if(dir==='side'){P.combo=P.comboT>0&&!soft?P.combo%(ham()?2:3)+1:1;if(I.x)P.face=P.wall?-P.wall:Math.sign(I.x)}else P.combo=0;
 const hm=ham(),big=hm?P.combo===2:P.combo===3;const kt=kette();P.wel=0;if(big&&SAVE.lflame&&SAVE.up1!=='herz'&&!BARE){if(kt)P.wel=1;else flameHit()}P.atk=hm?.31:kt?(big?.27:.19):big?.24:.19;P.atkCd=hm?(dir==='up'?.6:big?.76:.6):kt?(big?.56:P.combo===2?.36:.33):big?.5:.3;if(hm){P.warm=dir==='up'?.12:.17;P.bo=0;ton('hieb',.36,.72)}if(kt){if(big)P.warm=.09;if(dir==='side'&&P.ground&&!P.wall&&(!I.x||I.x===P.face)){const x=P.x+11+P.face*30;/* Ausfallschritt, aber nie ueber eine Kante */
  if(near.some(s=>!s.off&&x>s.x&&x<s.x+s.w&&Math.abs(s.y-P.y-P.h)<4)&&!targets().some(q=>{const d=(q.x+q.w/2-P.x-11)*P.face;return d>-30&&d<q.w/2+46&&q.y<P.y+P.h&&q.y+q.h>P.y-20})){P.vx=P.face*(big?330:P.combo===2?210:270);P.lock=Math.max(P.lock,.07)}}}P.comboT=P.atkCd+.28;
 if(hm);else if(kt)ton(big?'hieb':'schwung',big?.34:.26,big?1:.95+P.combo*.06);else swish(big?.8:1.1+P.combo*.08)}
function atkRect(){if(ham()){if(P.slam)return R(P.x-20,P.y+8,62,64);if(P.adir==='spin')return R(P.x-78,P.y-38,178,98);if(P.adir==='up')return R(P.x-26,P.y-80,74,92);if(P.adir==='side')return P.combo===2?R(P.face>0?P.x-26:P.x+48-102,P.y-22,102,58):R(P.face>0?P.x:P.x+22-88,P.y-44,88,88)}if(kette()){if(P.slam)return R(P.x-4,P.y+8,30,60);if(P.adir==='spin')return R(P.x-71,P.y-36,164,96);if(P.adir==='up')return R(P.x-10,P.y-66,42,78);if(P.adir==='side'){const L=P.combo===1?88:P.combo===2?80:84,[t,h]=P.combo===1?[-14,38]:P.combo===2?[-48,84]:[-44,86];return R(P.face>0?P.x+2:P.x+20-L,P.y+t,L,h)}}
 if(P.adir==='spin')return R(P.x-62,P.y-34,146,92);if(P.adir==='up')return R(P.x-20,P.y-58,62,62);if(P.adir==='down')return R(P.x-20,P.y+P.h-14,62,56);if(P.slam)return R(P.x-14,P.y+8,50,52);
 const L=P.combo===3?74:62;return R(P.face>0?P.x+4:P.x+P.w-4-L,P.y-16,L,54)}
/* Treffer auf irgendetwas: Gegner, Boss, Bretter */
function attackStep(dt){P.atkAge=(P.atkAge||0)+dt;
 if(!(P.atk>0)||P.warm>0)return;if(P.wel&&P.atkAge>.16){P.wel=0;flameHit()}const b=atkRect(),hm=ham(),dmg=P.adir==='spin'?3:hm?(P.combo===2?4:3):P.slam?2:P.combo===3?2:1;if(hm&&!P.bo&&!P.slam&&P.adir==='side'){P.bo=1;if(P.combo===1&&P.ground){const X=P.x+11+P.face*62;if(near.some(s=>!s.off&&X>s.x&&X<s.x+s.w&&Math.abs(s.y-P.y-P.h)<10)){ton('einschlag',.36,1.1);addTrauma(.24);buzz(14);dust(X,P.y+P.h,11,LV.berg?'#e8eef0':'#b8a894',190,.5);for(let i=0;i<10;i++)parts.push({x:X,y:P.y+P.h-3,vx:P.face*(Math.random()*260-80),vy:-90-Math.random()*220,l:.5,m:.5,c:i%3?'#ffb347':'#ff6a1a',s:2+Math.random()*2,g:620})}}}
 let any=false;for(const t of targets())if(!hitSet.has(t.o)&&over(b,t)){hitSet.add(t.o);const r=t.hit(dmg,P.x+11,P.slam?'slam':P.adir);if(r)any=r;if(r&&kette()&&!P.slam){/* die gluehende Spitze haelt auf Abstand */
  const dx=t.x+t.w/2-P.x-11,sp=P.adir==='side'&&Math.abs(dx)-t.w/2>34;P.combo===3?ton('trefferG',.46):ton('treffer',.38);if(r==='schild')eisen(1.2,.9);const X=lim(P.x+11+P.face*68,t.x+4,t.x+t.w-4),Y=lim(P.y+2,t.y+4,t.y+t.h-4);for(let i=0;i<(sp?9:4);i++)parts.push({x:X,y:Y,vx:P.face*(40+Math.random()*240),vy:-40-Math.random()*200,l:.42,m:.42,c:i%3?'#ffb347':'#fff0c4',s:1.6+Math.random()*2,g:560});if(sp&&t.o.K&&t.o.st!=='die')t.o.push*=1.5}}
 if(any){charge(P.slam?.1:.16);if(P.adir==='down'){P.vy=-500;P.jumping=false;P.hasDbl=true}else if(P.slam){const k=kette();P.slam=false;P.atk=0;P.vy=k?-590:-430;P.hasDbl=true;P.atkCd=k?.42:.6;P.q='';P.jumping=false;if(k){P.vault=.2;ton('treffer',.36,.9)}}
  else if(P.adir==='side'&&P.ground&&any!=='soft'){if(ham()){P.vx=-P.face*30}else if(kette()){P.vx=-P.face*70;P.lock=Math.max(P.lock,.05)}else{P.vx=-P.face*150;P.lock=Math.max(P.lock,.07)}}else if(P.adir==='side'&&any==='boss'&&!kette()){P.vx=-P.face*300;P.lock=.2}
  /* Treffer in der Luft tragen kurz */
  if(P.adir==='side'&&!P.ground&&any!=='soft'&&!P.slam&&P.vy>-90)P.vy=-90}}
function charge(v){if(SAVE.up1==='herz')v*=2;if(!P.hasDash&&P.dash<=0){P.charge=Math.min(1,P.charge+v);P.hasDash=P.charge>=1}}
/* Treffer gegen den Spieler */
function hurt(n,fromX,hard){if(P.inv>0||P.dead||P.gone||P.dash>0||P.dg>0||P.homing||frozen||GOD)return false;P.hp-=n;P.man=null;P.vault=0;P.inv=1.25;P.vx=(P.x+11<fromX?-1:1)*280;P.vy=-230;P.lock=.26;P.atkCd=.5;P.jumping=false;P.slam=false;P.atk=0;P.q='';P.combo=0;P.chg=0;P.wall=0;hurts++;
 addTrauma(.6);hitStop(.12);buzz(40);dust(P.x+11,P.y+20,14,'#ffb46a',210,.45);edgeFlash();ton('au',.5,1,0,null);if(P.hp<=0)die();return true}
let GOD=false,hurts=0;
function die(){if(P.dead)return;if(SAVE.up4==='atem'&&!P.atemW&&!BARE&&!(LV.turm&&LV.turm.st===2)){P.atemW=1;P.hp=2;P.inv=2.2;P.gone=0;P.charge=1;P.hasDash=true;hitStop(.15);addTrauma(.6);buzz(50);ton('glutan',.5);ton('ort',.3,1.2);dust(P.x+11,P.y+16,46,'#ffb347',300,1,-80);for(const e of foes)if(Math.abs(e.x-P.x)<170&&Math.abs(e.y-P.y)<120)e.push=(e.x>P.x?1:-1)*420;return}P.dead=1.5;deaths++;addTrauma(.7);hitStop(.15);buzz(60);dust(P.x+11,P.y+20,34,'#ff8a2a',240,.9,120);edgeFlash();ton('tod',.55,1,0,null)}
/* Dornen und Wasser: kostet ein Leben und bringt dich an die letzte sichere Stelle */
function hazard(kind){if(P.gone||P.dead)return;if(GOD&&!window.__haz)return;if(ROOM==='parcours'){die();return}if(kind==='water'){for(let i=0;i<18;i++)parts.push({x:P.x+11+(Math.random()-.5)*26,y:P.y+30,vx:(Math.random()-.5)*160,vy:-120-Math.random()*220,l:.6,m:.6,c:'#8fa6b4',s:3,g:700});ton('platsch',.42)}
 /* wer gerade getroffen wurde und deshalb faellt, zahlt nicht doppelt */
 const free=P.inv>0;if(!free)P.inv=0;P.dash=0;P.homing=null;P.slam=false;if(!free&&!hurt(1,P.x+11+P.face))P.hp=Math.max(1,P.hp);if(!P.dead){P.gone=.55;P.vx=P.vy=0}}
function step(dt){
 P.ox=P.x;P.oy=P.y;nearT-=dt;if(nearT<=0){gather();nearT=.12}
 time+=dt;
 if(P.dead){P.dead-=dt;worldStep(dt);if(P.dead<=0)onDeath();I.jumpP=I.dashP=I.atkP=I.rel=false;return}
 if(P.gone){P.gone-=dt;if(P.gone<=.25&&!P.moved){P.moved=true;let s=P.safe;const hp=P.hp;if(LV.meer){beckenZurueck(P.x+11);beckenZurueck(s.x);if(waters.some(w=>!w.turm&&s.x>w.x&&s.x<w.x+w.w&&s.y+40>w.y+6)){const c=shrines()[cpNow];s=c?{x:c.x+34,y:c.y-40}:{x:LV.start[0],y:LV.start[1]}}}place(s.x,s.y);P.hp=hp;P.gone=.25;P.moved=true;P.inv=1.3;cam.x+=0}if(P.gone<=0){P.gone=0;P.moved=false}worldStep(dt);I.jumpP=I.dashP=I.atkP=I.rel=false;return}
 if(frozen){I.x=outX();I.jumpP=I.dashP=I.atkP=false;I.jump=false;I.hold=false}
 /* ueber die Kante ziehen: weich hochgleiten, Eingaben werden gemerkt */
 if(P.man){const m=P.man;m.t+=dt/m.T;const k=Math.min(1,m.t),e=q=>q*q*(3-2*q);P.x=m.x0+(m.x1-m.x0)*e(lim((k-.46)/.54,0,1));P.y=m.y0+(m.y1-m.y0)*e(lim(k*2.1,0,1));P.vx=P.vy=0;P.face=m.d;P.atkAge=(P.atkAge||0)+dt;P.inv-=dt;P.atkCd-=dt;P.wall=0;if(I.jumpP)P.buf=.16;if(I.dashP)P.dbuf=.16;if(k>=1){P.man=null;P.ground=true;P.on=m.s;P.coy=.1;P.hasDbl=true;P.vx=I.x===m.d?m.d*C.run*.8:0;P.sq=.95}worldStep(dt);I.jumpP=I.dashP=I.atkP=I.rel=false;return}
 const G=2*C.jumpH/(C.apex*C.apex),JV=G*C.apex;
 P.buf=I.jumpP?.13:P.buf-dt;P.coy-=dt;P.wcoy-=dt;P.lock-=dt;P.cool-=dt;P.atk-=dt;P.atkCd-=dt;P.warm-=dt;P.spin-=dt;P.inv-=dt;P.stuck-=dt;P.comboT-=dt;P.land-=dt;P.mom-=dt;P.vault-=dt;P.skid-=dt;P.dg-=dt;
 for(const d of dummies)d.dead-=dt;
 const was=P.ground,fallV=P.vy;
 if(P.homing){const d=P.homing,dx=d.x-P.x-11,dy=d.y-P.y-20,l=Math.hypot(dx,dy),v=(d.hook?900:950)*dt;if(ghosts.length<24&&!P.sw&&(!d.hook||Math.random()<.22))ghosts.push({x:P.x,y:P.y,f:P.face,l:.22});
  if(P.sw)schwung(dt);
  else if(d.hook&&l<=SR+v){/* einhaken */const w=I.x||P.face,a=Math.atan2(P.x+11-d.x,P.y+20-d.y),q=lim(a,-1.5,1.5);P.sw={h:d,t:0,d:w,a:q,b:w*1.2};addTrauma(.12);hitStop(.03);buzz(12);ton('haken',.36);dust(d.x,d.y,9,'#ffc27a',200,.4)}
  else if(l<=v+6){P.x+=dx;P.y+=dy;d.dead=2.2;addTrauma(.25);hitStop(.05);buzz(12);dust(d.x,d.y,18,'#9dff7a',220,.4);ton('schnittG',.4);ton('docht',.25);refill();P.homing=null;P.vy=-560;P.vx=P.face*C.run;P.jumping=false;P.spin=.34;P.cool=.06}
  else{P.x+=dx/l*v;P.y+=dy/l*v;P.vx=dx/l*v/dt;P.vy=0}
  if(I.dashP)P.dbuf=.13;if(I.atkP)P.hatk=I.atkDir||'auto';if(I.jumpP)P.buf=.13;I.jumpP=I.dashP=I.atkP=I.rel=false;worldStep(dt);return}
 if(P.hatk){I.atkP=true;I.atkDir=P.hatk==='auto'?'':P.hatk;P.hatk=''}
 const side=!P.ground&&P.lock<=0?(touching(6)?1:touching(-6)?-1:0):0;
 if(side){P.wcoy=.15;P.wdir=side;P.hasDbl=true}
 const grab=side&&P.vy>=-40&&I.x!==-side&&!P.slam?side:0;
 if(grab&&!P.wall){P.cling=.2;P.fly=false;ton('griff',.16);dust(P.x+(grab>0?22:0),P.y+20,4,'#8d7f7c',60)}
 if(side&&I.x===side&&P.vy>-70&&!P.slam&&P.dash<=0&&P.buf<=0&&P.atk<=0){const s=near.find(s=>!s.off&&!s.slick&&!s.door&&!s.mv&&s.w>=22&&s.y>P.y+3&&s.y<P.y+31&&over({x:P.x+side*7,y:P.y,w:P.w,h:P.h},s));if(s){const x1=side>0?s.x+3:s.x+s.w-P.w-3,y1=s.y-P.h;if(frei(P.x,y1)&&frei(x1,y1)&&!spikes.some(q=>!q.off&&over({x:x1,y:y1,w:P.w,h:P.h},q))){P.man={t:0,T:.2,d:side,s,x0:P.x,y0:P.y,x1,y1};P.jumping=false;P.fly=false;P.chg=0;P.wall=0;P.face=side;ton('griff',.15);dust(P.x+(side>0?22:0),s.y+2,4,'#8d7f7c',60,.3)}}}
 P.wall=grab;if(P.ground){P.fly=false;P.coy=.1+1/240;P.hasDbl=true}
 if(P.charge<1&&P.dash<=0&&(P.ground||P.wall)){P.charge=Math.min(1,P.charge+dt/(P.wall?.3:C.recharge*(SAVE.up1==='herz'?.6:1)));if(P.charge>=1){ton('docht',.13,1.15);dust(P.x+11,P.y+5,7,'#ffb347',80,.4,-60)}}
 P.hasDash=P.charge>=1&&!BARE;P.target=BARE?null:findTarget();P.dbuf=I.dashP?.13:P.dbuf-dt;
 if(P.stuck>0&&P.buf>0)P.buf=.13;
 if(P.dbuf>0&&(P.hasDash||P.target?.hook)&&P.cool<=0&&P.stuck<=0){P.dbuf=0;P.fly=false;P.charge=0;P.hasDash=false;P.jumping=false;P.slam=false;P.atk=Math.min(P.atk,0);P.chg=0;whoosh();dust(P.x+11,P.y+20,10,'#ff8a2a',150);
  if(P.target){P.homing=P.target;P.sw=null;P.face=P.target.x>P.x+11?1:-1;P.dash=0;if(P.target.hook)eisen(.7,1.25)}else{let d=I.x||P.face;if(P.wall)d=-P.wall;P.face=d;P.dash=C.dashT;P.cool=C.dashT+.1;P.lock=0}P.trail=0}
 /* Glutwirbel: halten, loslassen. Kostet die Glut im Schal. */
 if(SAVE.skill&&I.hold&&P.hasDash&&!P.slam&&P.dash<=0){P.chg+=dt;if(P.chg>=.62&&P.chg-dt<.62){ton('docht',.3,.8);buzz(10);dust(P.x+11,P.y+15,10,'#ffc04a',120,.4,-80)}}
 if(I.rel||!I.hold){if(P.chg>=.62&&P.hasDash){atkId++;hitSet=new Set();P.adir='spin';P.combo=0;P.atk=.34;P.atkCd=.55;P.warm=.03;P.atkAge=0;P.charge=0;P.hasDash=false;P.vy=Math.min(P.vy,-80);addTrauma(.25);ton('wirbel',.42);for(let i=0;i<22;i++){const a=i/22*6.28;parts.push({x:P.x+11+Math.cos(a)*40,y:P.y+18+Math.sin(a)*22,vx:Math.cos(a)*180,vy:Math.sin(a)*90,l:.4,m:.4,c:i%2?'#ffb347':'#ff6a1a',s:4,g:0})}}P.chg=0}
 I.rel=false;
 if(I.atkP&&(I.atkDir==='down'&&!P.ground||!interact())){startAttack(I.atkDir,I.atkCancel)}I.atkDir='';I.atkCancel=false;
 if(P.q&&P.atkCd<=0)startAttack(P.q==='auto'?'':P.q);
 if(P.buf>0&&!P.ground&&P.coy<=0&&P.wcoy<=0&&P.lock<=0){const w=P.vx>40&&touching(13)?1:P.vx<-40&&touching(-13)?-1:0;if(w){P.wcoy=.02;P.wdir=w}}
 if(P.buf>0&&P.stuck<=0&&!P.homing){
  if(P.coy>0){if(P.dash>0){P.mom=.42;P.vx=P.face*Math.min(Math.abs(P.vx),640)}P.vy=-JV;P.jumping=true;P.coy=0;P.buf=0;P.dash=0;P.sq=1.16;dust(P.x+11,P.y+40,6,'#8d7f7c');ton('sprung',.17)}
  else if(P.wcoy>0){P.vy=-JV*.97;P.vx=-P.wdir*C.run*1.1;P.face=-P.wdir;P.lock=.12;P.fly=true;P.jumping=true;P.wcoy=0;P.wall=0;P.buf=0;P.dash=0;P.sq=1.16;dust(P.x+(P.wdir>0?22:0),P.y+30,8,'#8d7f7c');ton('sprung',.19,1.06);ton('griff',.12)}
  else if(P.hasDbl&&!BARE){P.vy=-Math.sqrt(2*G*C.dbl);P.hasDbl=false;P.jumping=true;P.buf=0;P.dash=0;P.sq=1.14;P.spin=.34;P.glP=true;dust(P.x+11,P.y+40,10,'#ffb347',130);ton('dsprung',.24)}else P.glP=true}
 if(!I.jump||P.ground)P.glP=false;
 if(P.homing){}
 else if(P.dash>0){P.dash-=dt;P.dg=.05;const k=Math.max(0,P.dash/C.dashT);P.vx=P.face*(C.run+(C.dashV-C.run)*Math.min(1,k*1.8));P.vy=0;P.gh=(P.gh||0)+1;if(P.gh%5===0)ghosts.push({x:P.x,y:P.y,f:P.face,l:.2})}
 else{
  if(P.lock<=0){const heavy=P.ground&&P.atk>.05&&P.adir!=='spin'?(ham()?.16:.38):P.chg>.3&&P.ground?.55:1,t=P.stuck>0?0:I.x*C.run*heavy,weit=P.mom>0&&!P.ground&&I.x*P.vx>0&&Math.abs(P.vx)>C.run,a=P.ground?(I.x?6500:7000):weit?900:(I.x?(P.fly?3200:4200):P.fly?0:2600);if(P.ground&&!I.x&&Math.abs(P.vx)>250&&P.lock<=0&&!(P.atk>.02)){P.skid=.11;P.skd=Math.sign(P.vx);dust(P.x+11+P.skd*8,P.y+38,2,'#8d7f7c',70,.3)}P.vx+=lim(t-P.vx,-a*dt,a*dt);if(I.x&&!(P.atk>.05&&P.adir==='side'))P.face=Math.sign(I.x)}
  if(P.jumping&&!I.jump&&P.vy<0){P.vy*=.5;P.jumping=false}
  let gr=G;if(P.vy>0){gr*=C.fall;P.jumping=false}else if(P.jumping&&Math.abs(P.vy)<110)gr*=.55;
  if(P.slam)P.vy=880;else P.vy=Math.min(P.vy+gr*dt,680);
  if(LV.lifts)liftStep(dt);glideStep(dt);
  if(P.wall&&P.vy>=0){P.face=-P.wall;P.cling-=dt;P.vy=P.cling>0?0:Math.min(P.vy,C.slide);P.vx=P.wall*60;if(I.x===-P.wall){P.vx=I.x*C.run;P.wall=0}if(P.cling<=0&&Math.random()<.2)dust(P.x+(P.wall>0?22:0),P.y+32,1,'#8d7f7c',40)}}
 P.ground=false;{const d0=P.dash>0;move(P.vx*dt,P.vy*dt);if(d0&&P.vx===0&&P.dash<C.dashT-.02){P.dash=0;P.mom=0;if(P.on===null||!P.ground)P.cool=Math.min(P.cool,.05)}}
 if(!P.ground&&P.vy>=0){const f=near.find(s=>!s.off&&over({x:P.x,y:P.y+1,w:P.w,h:P.h},s))||nearO.find(s=>!s.off&&Math.abs(P.y+P.h-s.y)<1.01&&P.x+P.w>s.x&&P.x<s.x+s.w);if(f){P.ground=true;P.on=f}}
 if(P.ground&&P.slam&&kette()){/* hochstemmen */P.slam=false;P.atk=0;P.atkCd=.14;P.vy=-Math.sqrt(2*G*140);P.vault=.24;P.ground=false;P.jumping=false;P.hasDbl=true;P.coy=0;P.sq=1.12;P.vx=I.x*C.run;addTrauma(.18);buzz(10);dust(P.x+11,P.y+40,10,'#a08c80',170);for(let i=0;i<8;i++)parts.push({x:P.x+11,y:P.y+38,vx:(Math.random()-.5)*260,vy:-60-Math.random()*160,l:.4,m:.4,c:'#ffb347',s:2,g:600});ton('boden',.42);if(P.on?.k==='stamm')stammBruch(P.on);slamLand();P.on=null}
 else if(P.ground&&P.slam){P.slam=false;P.atk=0;P.atkCd=.26;P.stuck=.24;P.lock=.24;P.vx=0;P.sq=.7;addTrauma(.3);dust(P.x+11,P.y+40,14,'#a08c80',200);ton('boden',.36);if(ham()){addTrauma(.5);buzz(30);ton('einschlag',.46,.9);P.atkCd=.42;P.stuck=P.lock=.3;dust(P.x+11,P.y+40,22,LV.berg?'#e8eef0':'#b8a894',300,.6);atkId++;hitSet=new Set();for(const t of targets())if(!hitSet.has(t.o)&&over(R(P.x-84,P.y-6,190,50),t)){hitSet.add(t.o);t.hit(3,P.x+11,'slam')}}if(P.on?.k==='stamm')stammBruch(P.on);slamLand()}
 else if(P.ground&&!was&&fallV>200){const k=Math.min(1,(fallV-200)/480);P.sq=.92-.16*k;P.sqv=0;P.hart=fallV>600&&!I.x;P.land=P.hart?.24:.05+.07*k;dust(P.x+11,P.y+40,3+k*8|0,'#8d7f7c',80+k*80);stepSound(.7+k)}
 attackStep(dt);
 const pb={x:P.x+4,y:P.y+5,w:P.w-8,h:P.h-7};for(const s of spikes)if(!s.off&&over(pb,s)){hazard('thorn');break}
 for(const w of waters)if(P.x+11>w.x&&P.x+11<w.x+w.w&&P.y+P.h>w.y+18){if(w.turm){if(!P.dead&&!GOD){ton('platsch',.5);P.hp=0;die()}}else hazard(w.tief?'tief':'water');break}
 if(P.y>FALL)hazard('water');
 /* letzte sichere Stelle merken */
 if(P.ground&&P.on&&!/^(c|brand|floss|blume|stein)/.test(P.on.k||'')&&!imBecken(P.x+11,P.y+40)&&!P.on.door&&!P.on.mv&&P.inv<=0){const m=P.on;if(P.x>m.x+6&&P.x+P.w<m.x+m.w-6&&!spikes.some(s=>!s.off&&Math.abs(s.x+s.w/2-P.x-11)<s.w/2+46&&Math.abs(s.y-P.y)<110)){P.safeT+=dt;if(P.safeT>.12)P.safe={x:P.x,y:P.y}}else P.safeT=0}else P.safeT=0;
 worldStep(dt);I.jumpP=I.dashP=I.atkP=false}
let FALL=900;
/* ---------- Effekte und Schal ---------- */
let stride=0,gust=0;
function fx(dt){{const w=P.ground?lim(P.vx/C.run,-1.4,1.4)*.055:lim(P.vx/C.run,-1.6,1.6)*.05+lim(P.vy/680,-1,1)*.03*Math.sign(P.vx||P.face);P.lean=(P.lean||0)+(w-(P.lean||0))*Math.min(1,dt*13)}P.sqv+=((1-P.sq)*620-P.sqv*30)*dt;P.sq+=P.sqv*dt;if(Math.abs(P.sq-1)<.003&&Math.abs(P.sqv)<.06){P.sq=1;P.sqv=0}
 for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.g??300)*dt;p.l-=dt}parts=parts.filter(p=>p.l>0);if(parts.length>260)parts.splice(0,parts.length-260);
 for(const h of ghosts)h.l-=dt;ghosts=ghosts.filter(h=>h.l>0);for(const c of cuts)c.l-=dt;cuts=cuts.filter(c=>c.l>0);
 const os=stride;if(P.ground)stride+=Math.abs(P.vx)*dt;else stride=0;if(P.ground&&Math.abs(P.vx)>90&&Math.floor(os/92)!==Math.floor(stride/92))stepSound(.45);
 const t=performance.now()/1000,hin=outK()?.hin,f=hin?.12:P.wall?P.wall:P.face,n=scarf[0],nk=ART.neck();n.x=nk.x;n.y=nk.y;gust=Math.sin(t*.7)*.5+Math.sin(t*1.9)*.3;
 for(let i=1;i<scarf.length;i++){const s=scarf[i],vx=(s.x-s.px)*.84,vy=(s.y-s.py)*.84;s.px=s.x;s.py=s.y;const k=i/scarf.length;
  s.x+=vx-f*(34+16*gust)*dt*(1.2-k*.4);s.y+=vy+((hin?90:P.hasDash?16-46*k:58)*dt)+Math.sin(t*8.5-i*.62)*.24*k*(P.hasDash?1:.3);
  if(P.ground&&s.y>P.y+P.h-2-k*3)s.y=P.y+P.h-2-k*3;
  const q=scarf[i-1];let dx=s.x-q.x,dy=s.y-q.y,d=Math.hypot(dx,dy)||1;const L=(SAVE.lflame?7.3:5.9)*(hin?.38*(outK().s||1):1);s.x=q.x+dx/d*L;s.y=q.y+dy/d*L}
 /* nicht einknicken */
 for(let i=2;i<scarf.length;i++){const a=scarf[i-2],b=scarf[i],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;if(d<9&&!hin){b.x=a.x+dx/d*9;b.y=a.y+dy/d*9}}
 if(P.hasDash&&!P.dead&&!(outE?.plain&&ended>.8)&&Math.random()<.2){const s=scarf[9+Math.random()*7|0];parts.push({x:s.x,y:s.y,vx:-f*20-10,vy:-30-Math.random()*30,l:.7,m:.7,c:Math.random()<.5?'#ffb347':'#ff6a1a',s:2,g:-20})}}
/* ---------- Ton ---------- */
let ac=null,mute=load('glut-mute',false),master=null,mus=null,nbuf=null;
function unlock(){touched=true;if(!ac){try{ac=new AudioContext();master=ac.createGain();master.gain.value=mute?0:1;const c=ac.createDynamicsCompressor();c.threshold.value=-16;c.ratio.value=5;master.connect(c);c.connect(ac.destination);const n=ac.sampleRate*2;nbuf=ac.createBuffer(1,n,ac.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;tonLoad();musicInit()}catch(e){ac=null}}else if(ac.state==='suspended')ac.resume()}
/* Klangbibliothek (ton/bau.py): echte Aufnahmen, alle in einer Datei, je Klang mehrere Fassungen, nie zweimal dieselbe hintereinander.
 tonX: Ort der Quelle. Was weit weg ist, klingt leiser und von der Seite. */
const TON={"erde": [[0.2015, 0.191], [0.433, 0.209], [0.6817, 0.214], [0.9358, 0.176], [1.1521, 0.177]], "asche": [[1.3687, 0.26], [1.6685, 0.265], [1.9736, 0.266], [2.2793, 0.263], [2.5825, 0.27]], "stein": [[2.8924, 0.142], [3.0747, 0.148], [3.2623, 0.149], [3.4509, 0.141], [3.6319, 0.141]], "holz": [[3.8126, 0.134], [3.9867, 0.131], [4.1579, 0.136], [4.3336, 0.127], [4.5009, 0.131]], "landung": [[4.6722, 0.531], [5.2433, 0.348], [5.6316, 0.474]], "sprung": [[6.1457, 0.27], [6.456, 0.591], [7.0866, 0.291]], "dsprung": [[7.4176, 0.44], [7.8976, 0.456], [8.3936, 0.295]], "dash": [[8.7285, 0.45], [9.2185, 0.362], [9.6204, 0.45]], "griff": [[10.1104, 0.17], [10.3204, 0.17]], "sichel": [[10.5304, 0.43], [11.0, 0.443], [11.4829, 0.444], [11.9665, 0.778]], "sichel3": [[12.7845, 1.291], [14.1152, 0.556]], "schwung": [[14.7111, 0.659], [15.4101, 0.441], [15.891, 0.57]], "hieb": [[16.5009, 1.888], [18.4292, 1.092]], "sturz": [[19.5612, 1.839]], "schnitt": [[21.4399, 0.291], [21.7712, 0.278], [22.0894, 0.333], [22.4619, 0.3]], "schnittG": [[22.8017, 0.532], [23.3739, 0.433], [23.8471, 0.447]], "treffer": [[24.3338, 0.326], [24.7002, 0.312], [25.0518, 0.387], [25.4787, 0.337]], "trefferG": [[25.8552, 0.623], [26.5182, 0.557], [27.1152, 0.518]], "schild": [[27.6728, 0.299], [28.0119, 0.297], [28.3488, 0.301]], "eisen": [[28.6896, 0.203], [28.9331, 0.215], [29.188, 0.143]], "parade": [[29.3708, 0.678], [30.0884, 0.675], [30.8036, 0.637]], "glocke": [[31.4802, 4.3], [35.8197, 4.263]], "glockeG": [[40.1225, 7.063]], "klang": [[47.226, 1.846], [49.112, 2.0]], "flut": [[51.1522, 3.177], [54.3695, 3.175]], "tauch": [[57.5849, 1.216], [58.8408, 0.556]], "brodel": [[59.4371, 0.708], [60.1851, 0.704]], "tuch": [[60.9286, 0.869], [61.8373, 0.803]], "atem": [[62.68, 2.485], [65.2046, 2.476]], "steinzug": [[67.7208, 1.166], [68.9266, 0.987]], "riese": [[69.9534, 2.544], [72.5376, 2.227]], "eis": [[74.8045, 0.345], [75.1892, 0.338], [75.5668, 0.343]], "haken": [[75.9502, 0.39], [76.3803, 0.434]], "boden": [[76.8545, 0.528], [77.4223, 0.589]], "feuer": [[78.0518, 0.683], [78.7752, 0.69], [79.5052, 0.684]], "welle": [[80.2289, 0.91], [81.1789, 0.91]], "wirbel": [[82.1289, 1.198]], "docht": [[83.3668, 0.41], [83.8168, 0.41], [84.2668, 0.41]], "au": [[84.7168, 0.603], [85.36, 0.541], [85.9413, 0.612]], "tod": [[86.5933, 1.596]], "platsch": [[88.229, 1.423], [89.6916, 0.792], [90.5233, 1.2]], "bums": [[91.7636, 0.554], [92.3573, 0.632], [93.0294, 0.631], [93.7002, 0.612]], "bumsG": [[94.3524, 0.96], [95.3522, 0.913], [96.305, 0.708]], "spuer": [[97.0527, 0.641], [97.7335, 0.776], [98.5496, 0.961]], "knochen": [[99.551, 0.884], [100.4746, 0.888], [101.4023, 0.993]], "v_drowned": [[102.435, 1.61], [104.0846, 1.364], [105.4889, 1.292]], "v_knecht": [[106.8214, 1.112], [107.9737, 1.405], [109.4188, 1.09]], "v_guard": [[110.5486, 2.171], [112.7594, 1.999]], "v_witch": [[114.7981, 0.973], [115.8115, 0.954], [116.8053, 0.89]], "v_kroete": [[117.7357, 1.023], [118.7982, 1.342], [120.1804, 0.814]], "v_kraehe": [[121.0342, 0.976], [122.0504, 0.763]], "v_nix": [[122.8532, 0.963], [123.8562, 1.133]], "v_glockner": [[125.0292, 2.018], [127.0877, 2.14]], "v_wicht": [[129.268, 0.347], [129.6547, 0.398]], "v_widder": [[130.0926, 1.002], [131.1344, 1.268]], "krabbeln": [[132.4426, 0.587], [133.0695, 0.561]], "huschen": [[133.6708, 0.708]], "zauber": [[134.4183, 0.744], [135.2025, 0.922]], "gleiten": [[136.1642, 0.803]], "abwehr": [[137.0069, 0.335], [137.3823, 0.247]], "schlagG": [[137.6694, 0.755], [138.4646, 1.611], [140.1154, 0.356]], "knurr": [[140.5117, 0.742], [141.2941, 0.466], [141.8, 0.623]], "holzbruch": [[142.463, 0.754], [143.257, 0.654], [143.9514, 0.589]], "knarz": [[144.5805, 0.56], [145.1805, 0.56], [145.7805, 0.366]], "brett": [[146.186, 0.292], [146.5176, 0.543], [147.1006, 0.302]], "tor": [[147.4428, 2.334]], "hebel": [[149.8171, 0.354]], "brand": [[150.2114, 1.51], [151.7614, 1.655]], "stamm": [[153.4567, 1.085]], "baumfall": [[154.5816, 1.257]], "glutan": [[155.8782, 1.46]], "schale": [[157.3782, 1.707]], "heil": [[159.1252, 1.666]], "glut": [[160.8313, 0.697], [161.568, 0.714], [162.3219, 0.782]], "fund": [[163.1442, 2.556]], "rune": [[165.7401, 2.587]], "weiter": [[168.3669, 2.924]], "ort": [[171.3313, 2.151]], "geist": [[173.5222, 2.14]], "tief": [[175.7026, 2.887]], "klick": [[178.63, 0.13], [178.8, 0.13], [178.97, 0.13]], "blatt": [[179.14, 0.26], [179.44, 0.26], [179.74, 0.194]], "laterne": [[179.9735, 1.459], [181.4722, 1.544], [183.0559, 1.515]], "laterneaus": [[184.6108, 1.442]], "rassel": [[186.0933, 0.754]], "sog": [[186.8875, 2.3]], "feueratem": [[189.2273, 2.21]], "latern": [[191.4773, 1.743], [193.2601, 2.441], [195.7414, 1.303]], "laternL": [[197.0845, 2.39]], "koehl": [[199.5144, 1.97], [201.5241, 1.816], [203.3799, 1.923]], "koehlL": [[205.3433, 2.397]], "stampfen": [[207.7802, 0.96], [208.78, 0.913]], "kohle": [[209.7328, 1.433], [211.2058, 1.433]], "einschlag": [[212.6787, 0.615], [213.3341, 0.757], [214.1309, 0.764]], "zug": [[214.9345, 0.91]], "ruhig": [[215.8845, 1.79]], "mondauf": [[217.714, 2.412]], "mondzu": [[220.1663, 1.647]], "versteint": [[221.8534, 0.635], [222.5283, 0.774], [223.3426, 0.873]], "v_moench": [[224.256, 1.482], [225.7782, 1.599]], "v_falter": [[227.4176, 0.512], [227.9692, 0.534]], "spiegel": [[228.5437, 1.288], [229.8718, 1.261], [231.1728, 1.297]], "blume": [[232.5094, 1.43], [233.9794, 1.342], [235.361, 1.31]]};let tbuf=null,tonAlt={},tonT={},tonO=0,tonX=null;
function tonLoad(){if(tbuf!==null||!ac)return;tbuf=0;fetch('sfx.mp3').then(q=>q.ok?q.arrayBuffer():Promise.reject()).then(b=>ac.decodeAudioData(b)).then(b=>{const d=b.getChannelData(0),n=b.sampleRate*.35|0;let i=0;while(i<n&&d[i]<.2)i++;tonO=i<n?i/b.sampleRate-.1:0;tbuf=b}).catch(()=>{tbuf=null})}
function ton(k,v=.3,r=1,w=0,x=tonX){if(mute||!ac)return;if(!tbuf){tonLoad();return}const L=TON[k],n=ac.currentTime;if(!L||n+w-(tonT[k]??-9)<.028)return;let pan=0;if(x!==null){const d=(x-cam.x)/VW,q=Math.abs(d);if(q>1)return;v*=q<.45?1:1-(q-.45)/.55;pan=lim(d*1.1,-.55,.55)}tonT[k]=n+w;let i=Math.random()*L.length|0;if(L.length>1&&i===tonAlt[k])i=(i+1)%L.length;tonAlt[k]=i;
 const s=ac.createBufferSource(),a=ac.createGain();s.buffer=tbuf;s.playbackRate.value=r*(.965+Math.random()*.07);a.gain.value=v*(.92+Math.random()*.16);s.connect(a);if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;a.connect(p);p.connect(master)}else a.connect(master);s.start(n+w,Math.max(0,L[i][0]+tonO),L[i][1])}
function snd(f,t,d=.09,type='triangle',v=.07,w=0){if(mute||!ac)return;const o=ac.createOscillator(),a=ac.createGain(),n=ac.currentTime+w;o.type=type;const k=.97+Math.random()*.06;o.frequency.setValueAtTime(f*k,n);o.frequency.exponentialRampToValueAtTime(Math.max(28,t*k),n+d);a.gain.setValueAtTime(.0001,n);a.gain.linearRampToValueAtTime(v,n+Math.min(.008,d/4));a.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(a);a.connect(master);o.start(n);o.stop(n+d+.02)}
function noise(d,f,v=.08,type='lowpass',w=0,f2){if(mute||!ac)return;const s=ac.createBufferSource(),q=ac.createBiquadFilter(),a=ac.createGain(),n=ac.currentTime+w;s.buffer=nbuf;q.type=type;q.frequency.setValueAtTime(f,n);if(f2)q.frequency.exponentialRampToValueAtTime(f2,n+d);a.gain.setValueAtTime(v,n);a.gain.exponentialRampToValueAtTime(.001,n+d);s.connect(q);q.connect(a);a.connect(master);s.start(n,Math.random());s.stop(n+d+.02)}
const swish=k=>k<.9?ton('sichel3',.34):ton('sichel',.26,.92+(k-1.1)*.5),whoosh=()=>ton('dash',.32),boden_=()=>{const k=P.on?.k;return k==='s'?'stein':!k||k==='e'?(LV.lifts?'asche':'erde'):'holz'},stepSound=v=>v>.6?(ton('landung',.13*v),ton(boden_(),.1*v)):ton(boden_(),.17*v);
const thud=(v=1)=>v>=1?ton('bumsG',.4*Math.min(1.35,v)):ton('bums',.14+.34*v),cutSound=big=>{if(kette())return;ton(big?'schnittG':'schnitt',big?.46:.36)};
/* Stimmen: im Kampf die des Gegners, sonst die der Ertrunkenen und Knechte */
function groan(f,d,v=.07){const g=Math.min(.5,v*3.4),r=lim(Math.pow(f/85,.25),.8,1.2);if(boss&&ROOM!=='prolog'&&tonX===null)ton((boss.kind?'koehl':'latern')+(d>1.25?'L':''),g,d>1.25?1:r);else ton(f<62?'v_guard':f>140?'v_witch':LV.lifts?'v_knecht':'v_drowned',g*.8,1)}
