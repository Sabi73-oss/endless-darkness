'use strict';
const $=id=>document.getElementById(id);let g=makeDraw($('c'));const cv=$('c'),app=$('app'),panel=$('panel');
/* ---------- Werte ---------- */
const DEF={run:330,jumpH:112,apex:.36,fall:1.6,dbl:88,dashV:980,dashT:.22,slide:75,recharge:1.3,reach:200};
const NAMES={run:['Lauftempo',220,460,10],jumpH:['Sprunghöhe',80,150,2],fall:['Falltempo',1,2.4,.05],dashV:['Dash Tempo',500,1100,20],recharge:['Dash Aufladezeit',.5,2.2,.05]};
let C={...DEF};const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??d}catch(e){return d}},store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
Object.assign(C,load('glut5-cfg',{}));
let OPT={light:100,shake:60,calm:false,vib:true,music:70,fps:false,voice:true};Object.assign(OPT,load('glut-opt5',{}));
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
function place(x,y){Object.assign(P,{x,y,man:null,atkAge:9,mom:0,skid:0,dg:0,lean:0,vx:0,vy:0,dash:0,hasDash:true,charge:1,hasDbl:true,dead:0,lock:0,atk:0,atkCd:0,buf:0,jumping:false,spin:0,fly:false,dbuf:0,target:null,homing:null,ox:x,oy:y,wall:0,wcoy:0,coy:0,slam:false,stuck:0,chg:0,combo:0,comboT:0,gone:0,q:'',hatk:'',moved:false,warm:0,land:0,on:null});P.safe={x,y};nearT=0;scarf.forEach((s,i)=>{s.x=s.px=x-i*4*P.face;s.y=s.py=y+i})}
/* ---------- Eingabe ---------- */
const I={atkDir:'',atkCancel:false,x:0,jump:false,jumpP:false,dashP:false,atkP:false,hold:false,rel:false},keys={};
const ATKK=['KeyJ','KeyX'];
addEventListener('keydown',e=>{if(e.repeat)return;const k=e.code;keys[k]=true;unlock();if(k==='Escape'){toggleMenu();return}if(open())return;if(k==='Enter'&&talk.on){talkNext();return}if(['Space','KeyK','ArrowUp'].includes(k)){if(k!=='ArrowUp')I.jumpP=true;if($('title').hidden)e.preventDefault()}if(['ShiftLeft','ShiftRight','KeyL','KeyC'].includes(k))I.dashP=true;if(k==='KeyQ'||k==='KeyE')swapWpn();if(ATKK.includes(k))fire(keys.KeyW||keys.ArrowUp?'up':keys.KeyS||keys.ArrowDown?'down':'')});
addEventListener('keyup',e=>{keys[e.code]=false;if(ATKK.includes(e.code))I.rel=true});
function letGo(){for(const k in keys)keys[k]=false;touches.clear();sticks.length=0;stick=null;pend=null;I.hold=I.jumpP=I.dashP=I.atkP=I.rel=false;P.chg=0}
addEventListener('blur',letGo);document.addEventListener('visibilitychange',()=>{if(document.hidden){letGo();if(playing&&!open()&&!P.dead)toggleMenu();if(ac)ac.suspend()}else if(ac&&touched)ac.resume()});
addEventListener('contextmenu',e=>e.preventDefault());
let W=800,H=400,S=1,rot=false,wantRot=false,dpr=1,VW=800,VH=410;
const touches=new Map(),sticks=[];let stick=null,pend=null;
const arrows=()=>({l:{x:62,y:H-70},r:{x:174,y:H-70},mid:118});
function local(e){return rot?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY}}
let liftB=0,liftT=-1e9;function btns(){const n=performance.now();if(n-liftT>700){liftT=n;const f=document.querySelector('iframe');liftB=f&&f.offsetHeight>0&&!rot?54:0}const u=Math.min(1,H/380),H0=H;return btnsAt(u,H0-liftB)}
function btnsAt(u,H){return{...(SAVE.kette&&!BARE?{wpn:{x:W-176*u,y:H-139*u,r:27*u}}:{}),jump:{x:W-72*u,y:H-78*u,r:48*u},dash:{x:W-178*u,y:H-52*u,r:37*u},atk:{x:W-84*u,y:H-190*u,r:43*u}}}
const pauseR=()=>R(W-58,8,48,44),hit=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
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
 if(p.x<W*.45){stick={id:e.pointerId,x:p.x};sticks.push(stick);return}
 let bk=null,bd=1e9;for(const[k,b]of Object.entries(btns())){const d=Math.hypot(p.x-b.x,p.y-b.y)-b.r;if(d<bd){bd=d;bk=k}}
 if(bd<46){touches.set(e.pointerId,bk);if(bk==='jump')I.jumpP=true;if(bk==='dash')I.dashP=true;if(bk==='wpn')swapWpn();if(bk==='atk'){pend={id:e.pointerId,x:p.x,y:p.y,t:performance.now(),dir:''};fire('')}}});
/* Der Schlag startet beim Beruehren, ein Wisch lenkt ihn um. Halten laedt den Glutwirbel, wenn man ihn gefunden hat. */
function fire(dir,cancel){I.atkP=true;I.atkDir=dir;I.atkCancel=!!cancel}
function swipe(p){if(!pend||pend.dir)return;const dx=p.x-pend.x,dy=p.y-pend.y;if(Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)*.7&&performance.now()-pend.t<450){pend.dir=dy<0?'up':'down';fire(pend.dir,true)}}
cv.addEventListener('pointermove',e=>{const p=local(e);if(pend&&pend.id===e.pointerId)swipe(p);for(const q of sticks)if(q.id===e.pointerId)q.x=p.x});
for(const ev of['pointerup','pointercancel'])addEventListener(ev,e=>{if(pend&&pend.id===e.pointerId){if(ev==='pointerup')swipe(local(e));pend=null;I.rel=true}
 const i=sticks.findIndex(q=>q.id===e.pointerId);if(i>=0){sticks.splice(i,1);stick=sticks[sticks.length-1]||null}touches.delete(e.pointerId)});
function readInput(){let x=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0);if(stick)x=stick.x<arrows().mid?-1:1;I.x=x;I.jump=!!(keys.Space||keys.KeyK)||[...touches.values()].includes('jump');I.hold=!!(pend&&!pend.dir)||ATKK.some(k=>keys[k])}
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
function findTarget(){let best=null,bd=1e9;const cx=P.x+11,cy=P.y+20;for(const d of dummies){if(d.dead>0||d.hook)continue;const dx=d.x-cx,dy=d.y-cy,dist=Math.hypot(dx,dy);if(dist>C.reach)continue;
  if(near.some(s=>!s.off&&[.25,.5,.75].some(k=>{const x=cx+dx*k,y=cy+dy*k;return x>s.x&&x<s.x+s.w&&y>s.y&&y<s.y+s.h})))continue;const score=dist+(dx*P.face<0?140:0);if(score<bd){bd=score;best=d}}return best}
/* ---------- Kettensichel ----------
 Weite Schlaege, zieht leichte Gegner heran und dich an Haken durch die Luft */
const kette=()=>SAVE.kette&&SAVE.cur==='kette'&&!BARE;
let wpnT=0;function swapWpn(){if(!SAVE.kette||BARE||P.dead||frozen||P.atk>.05)return;SAVE.cur=kette()?'sichel':'kette';wpnT=.35;P.atkCd=Math.max(P.atkCd,.12);P.combo=0;for(let i=0;i<4;i++)noise(.03,2300+i*300,.07,'bandpass',i*.05);snd(kette()?240:420,kette()?420:240,.1,'triangle',.05);buzz(8)}
/* Haken oder Schlag? Wer kaempft, schlaegt. Nach oben gewischt oder ohne Boden unter den Fuessen geht es zum Haken. */
function hakenFrei(dir){const cx=P.x+11,cy=P.y+20,B=hurtBoxes();
 if(dir==='up')return!B.some(b=>Math.abs(b.x+b.w/2-cx)<b.w/2+34&&b.y+b.h/2<cy-20&&b.y+b.h>cy-120);
 const f=I.x?Math.sign(I.x):P.face;if(B.some(b=>{const d=(b.x+b.w/2-cx)*f;return d>-20&&d<b.w/2+128&&b.y<cy+34&&b.y+b.h>cy-40}))return false;
 if(P.ground)return!B.some(b=>Math.abs(b.x+b.w/2-cx)<330&&Math.abs(b.y+b.h/2-cy)<200);
 const boden=[...solids,...ows].some(s=>!s.off&&cx>s.x&&cx<s.x+s.w&&s.y>=P.y+P.h-6&&s.y<P.y+P.h+170);
 return!(boden&&B.some(b=>Math.abs(b.x+b.w/2-cx)<300&&Math.abs(b.y+b.h/2-cy)<200))}
function findHook(up){if(!kette())return null;let b=null,bd=1e9;const cx=P.x+11,cy=P.y+16;for(const d of dummies){if(!d.hook||d.dead>0)continue;const dx=d.x-cx,dy=d.y-cy,l=Math.hypot(dx,dy);if(l>285||l<44||dy>120||!up&&dx*P.face<-60)continue;if(near.some(s=>!s.off&&[.25,.5,.75,.92].some(k=>{const x=cx+dx*k,y=cy+dy*k;return x>s.x&&x<s.x+s.w&&y>s.y&&y<s.y+s.h})))continue;const q=l+(dx*P.face<0?130:0);if(q<bd){bd=q;b=d}}return b}
/* ---------- Schlag ---------- */
let atkId=0,hitSet=new Set();
function autoDir(){const px=P.x+11,py=P.y+20;for(const b of hurtBoxes()){const dx=Math.max(b.x-px,px-b.x-b.w,0),top=b.y-py,bot=py-(b.y+b.h);if(!P.ground&&dx<22&&top>8&&top<90)return'down';if(dx<14&&bot>18&&bot<70)return'up'}return'side'}
function startAttack(dir,cancel){
 if(P.slam||P.dead||P.gone)return;
 const fall=dir==='down'&&!P.ground,soft=!fall&&cancel&&P.atkCd>.1&&P.atkAge<.2;
 if(P.atkCd>0&&!soft&&!(fall&&P.adir!=='slam')){if(dir||P.atkCd<.2)P.q=dir||'auto';return}
 {const h=!P.slam&&(dir===''||dir==='up'||dir==='side')&&hakenFrei(dir)?findHook(dir==='up'):null;if(h){P.q='';P.atkCd=.25;P.homing=h;P.hk0={x:P.x+11,y:P.y+16};P.face=h.x>P.x+11?1:-1;P.jumping=false;P.combo=0;P.atk=0;for(let i=0;i<6;i++)noise(.025,2500,.07,'bandpass',i*.035);snd(900,300,.12,'square',.03);return}}
 P.q='';atkId++;if(!soft)hitSet=new Set();P.atkAge=0;P.warm=.05;
 if(dir==='down'&&!P.ground){P.slam=true;P.adir='slam';P.atk=9;P.atkCd=.3;P.vy=880;P.vx=0;P.dash=0;P.jumping=false;P.combo=0;snd(420,90,.22,'sawtooth',.05);return}
 if(!dir||dir==='down')dir=autoDir();P.adir=dir;
 if(dir==='side'){P.combo=P.comboT>0&&!soft?P.combo%3+1:1;if(I.x)P.face=P.wall?-P.wall:Math.sign(I.x)}else P.combo=0;
 const big=P.combo===3;if(big&&SAVE.lflame&&SAVE.up1!=='herz'&&!BARE)flameHit();const kt=kette();P.atk=kt?(big?.34:.25):big?.24:.19;P.atkCd=kt?(big?.86:.5):big?.5:.3;if(kt)for(let i=0;i<4;i++)noise(.025,2100+i*260,.05,'bandpass',i*.04);P.comboT=P.atkCd+.28;
 swish(big?.8:1.1+P.combo*.08)}
function atkRect(){if(kette()&&!P.slam){const a=P.atkAge||0,k=lim((a-.04)/.12,.15,1);if(P.adir==='spin')return R(P.x-84,P.y-40,190,112);if(P.adir==='up')return R(P.x-24,P.y+4-104*k,66,104*k);if(P.adir==='side'){const L=(P.combo===3?136:P.combo===2?106:122)*k,[t,h]=P.combo===3?[-42,88]:P.combo===2?[-22,64]:[-4,36];return R(P.face>0?P.x+4:P.x+18-L,P.y+t,L,h)}}
 if(P.adir==='spin')return R(P.x-62,P.y-34,146,92);if(P.adir==='up')return R(P.x-20,P.y-58,62,62);if(P.adir==='down')return R(P.x-20,P.y+P.h-14,62,56);if(P.slam)return R(P.x-14,P.y+8,50,52);
 const L=P.combo===3?74:62;return R(P.face>0?P.x+4:P.x+P.w-4-L,P.y-16,L,54)}
/* Treffer auf irgendetwas: Gegner, Boss, Bretter */
function attackStep(dt){P.atkAge=(P.atkAge||0)+dt;
 if(!(P.atk>0)||P.warm>0)return;const b=atkRect(),dmg=P.adir==='spin'?3:P.slam?2:P.combo===3?2:1;
 let any=false;for(const t of targets())if(!hitSet.has(t.o)&&over(b,t)){hitSet.add(t.o);const r=t.hit(dmg,P.x+11,P.slam?'slam':P.adir);if(r)any=r;if(r&&kette()&&P.adir==='side'&&P.combo<3&&t.o.K&&PULL[t.o.k]&&t.o.st!=='die'&&!(time<(t.o.zug||0))){const d=P.x+11-t.o.x;if(Math.abs(d)>62){t.o.push=(d-Math.sign(d)*48)*5.9;t.o.zug=time+2.4;t.o.st='flinch';t.o.hop=0;t.o.ram=0;t.o.zwei=0;if(t.o.k==='kroete')t.o.hy=0;t.o.t=.3;t.o.stg=1;for(let i=0;i<4;i++)noise(.03,1900,.06,'bandpass',i*.05)}}}
 if(any){charge(P.slam?.1:.16);if(P.adir==='down'){P.vy=-500;P.jumping=false;P.hasDbl=true}else if(P.slam){P.slam=false;P.atk=0;P.vy=-430;P.hasDbl=true;P.atkCd=.6;P.q='';P.jumping=false}
  else if(P.adir==='side'&&P.ground&&any!=='soft'){P.vx=-P.face*(kette()?60:150);P.lock=Math.max(P.lock,.07)}else if(P.adir==='side'&&any==='boss'&&!kette()){P.vx=-P.face*300;P.lock=.2}
  /* Treffer in der Luft tragen kurz */
  if(P.adir==='side'&&!P.ground&&any!=='soft'&&!P.slam&&P.vy>-90)P.vy=-90}}
function charge(v){if(SAVE.up1==='herz')v*=2;if(!P.hasDash&&P.dash<=0){P.charge=Math.min(1,P.charge+v);P.hasDash=P.charge>=1}}
/* Treffer gegen den Spieler */
function hurt(n,fromX,hard){if(P.inv>0||P.dead||P.gone||P.dash>0||P.dg>0||P.homing||frozen||GOD)return false;P.hp-=n;P.man=null;P.inv=1.25;P.vx=(P.x+11<fromX?-1:1)*280;P.vy=-230;P.lock=.26;P.atkCd=.5;P.jumping=false;P.slam=false;P.atk=0;P.q='';P.combo=0;P.chg=0;P.wall=0;hurts++;
 addTrauma(.6);hitStop(.12);buzz(40);dust(P.x+11,P.y+20,14,'#ffb46a',210,.45);edgeFlash();snd(230,60,.25,'sawtooth',.09);noise(.12,900,.1);if(P.hp<=0)die();return true}
let GOD=false,hurts=0;
function die(){if(P.dead)return;P.dead=1.5;deaths++;addTrauma(.7);hitStop(.15);buzz(60);dust(P.x+11,P.y+20,34,'#ff8a2a',240,.9,120);edgeFlash();snd(300,40,.8,'sawtooth',.09);snd(150,30,1,'sine',.1)}
/* Dornen und Wasser: kostet ein Leben und bringt dich an die letzte sichere Stelle */
function hazard(kind){if(P.gone||P.dead)return;if(GOD&&!window.__haz)return;if(ROOM==='parcours'){die();return}if(kind==='water'){for(let i=0;i<18;i++)parts.push({x:P.x+11+(Math.random()-.5)*26,y:P.y+30,vx:(Math.random()-.5)*160,vy:-120-Math.random()*220,l:.6,m:.6,c:'#8fa6b4',s:3,g:700});noise(.3,600,.14)}
 /* wer gerade getroffen wurde und deshalb faellt, zahlt nicht doppelt */
 const free=P.inv>0;if(!free)P.inv=0;P.dash=0;P.homing=null;P.slam=false;if(!free&&!hurt(1,P.x+11+P.face))P.hp=Math.max(1,P.hp);if(!P.dead){P.gone=.55;P.vx=P.vy=0}}
function step(dt){
 P.ox=P.x;P.oy=P.y;nearT-=dt;if(nearT<=0){gather();nearT=.12}
 time+=dt;
 if(P.dead){P.dead-=dt;worldStep(dt);if(P.dead<=0)onDeath();I.jumpP=I.dashP=I.atkP=I.rel=false;return}
 if(P.gone){P.gone-=dt;if(P.gone<=.25&&!P.moved){P.moved=true;const s=P.safe,hp=P.hp;place(s.x,s.y);P.hp=hp;P.gone=.25;P.moved=true;P.inv=1.3;cam.x+=0}if(P.gone<=0){P.gone=0;P.moved=false}worldStep(dt);I.jumpP=I.dashP=I.atkP=I.rel=false;return}
 if(frozen){I.x=outX();I.jumpP=I.dashP=I.atkP=false;I.jump=false;I.hold=false}
 /* ueber die Kante ziehen: weich hochgleiten, Eingaben werden gemerkt */
 if(P.man){const m=P.man;m.t+=dt/m.T;const k=Math.min(1,m.t),e=q=>q*q*(3-2*q);P.x=m.x0+(m.x1-m.x0)*e(lim((k-.46)/.54,0,1));P.y=m.y0+(m.y1-m.y0)*e(lim(k*2.1,0,1));P.vx=P.vy=0;P.face=m.d;P.atkAge=(P.atkAge||0)+dt;P.inv-=dt;P.atkCd-=dt;P.wall=0;if(I.jumpP)P.buf=.16;if(I.dashP)P.dbuf=.16;if(k>=1){P.man=null;P.ground=true;P.on=m.s;P.coy=.1;P.hasDbl=true;P.vx=I.x===m.d?m.d*C.run*.8:0;P.sq=.95}worldStep(dt);I.jumpP=I.dashP=I.atkP=I.rel=false;return}
 const G=2*C.jumpH/(C.apex*C.apex),JV=G*C.apex;
 P.buf=I.jumpP?.13:P.buf-dt;P.coy-=dt;P.wcoy-=dt;P.lock-=dt;P.cool-=dt;P.atk-=dt;P.atkCd-=dt;P.warm-=dt;P.spin-=dt;P.inv-=dt;P.stuck-=dt;P.comboT-=dt;P.land-=dt;P.mom-=dt;P.skid-=dt;P.dg-=dt;
 for(const d of dummies)d.dead-=dt;
 const was=P.ground,fallV=P.vy;
 if(P.homing){const d=P.homing,dx=d.x-P.x-11,dy=d.y-P.y-20,l=Math.hypot(dx,dy),v=(d.hook?820:950)*dt;if(ghosts.length<24&&!d.hook)ghosts.push({x:P.x,y:P.y,f:P.face,l:.22});
  if(l<=v+(d.hook?20:6)){P.x+=dx*(d.hook?.6:1);P.y+=dy*(d.hook?.6:1);d.dead=d.hook?.45:2.2;addTrauma(d.hook?.12:.25);hitStop(d.hook?.02:.05);buzz(12);dust(d.x,d.y,d.hook?9:18,d.hook?'#ffc27a':'#9dff7a',220,.4);snd(220,70,.14,'square',.05);if(!d.hook)snd(500,1100,.2,'sine',.06);else noise(.06,2600,.1,'highpass');refill();P.homing=null;P.vy=-560;P.vx=P.face*C.run;P.jumping=false;P.spin=.34;P.cool=.06}
  else{P.x+=dx/l*v;P.y+=dy/l*v;P.vx=dx/l*v/dt;P.vy=0}
  if(I.dashP)P.dbuf=.13;if(I.atkP)P.hatk=I.atkDir||'auto';if(I.jumpP)P.buf=.13;I.jumpP=I.dashP=I.atkP=I.rel=false;worldStep(dt);return}
 if(P.hatk){I.atkP=true;I.atkDir=P.hatk==='auto'?'':P.hatk;P.hatk=''}
 const side=!P.ground&&P.lock<=0?(touching(6)?1:touching(-6)?-1:0):0;
 if(side){P.wcoy=.15;P.wdir=side;P.hasDbl=true}
 const grab=side&&P.vy>=-40&&I.x!==-side&&!P.slam?side:0;
 if(grab&&!P.wall){P.cling=.2;P.fly=false;snd(180,120,.05,'sine',.03);dust(P.x+(grab>0?22:0),P.y+20,4,'#8d7f7c',60)}
 if(side&&I.x===side&&P.vy>-70&&!P.slam&&P.dash<=0&&P.buf<=0&&P.atk<=0){const s=near.find(s=>!s.off&&!s.slick&&!s.door&&!s.mv&&s.w>=22&&s.y>P.y+3&&s.y<P.y+31&&over({x:P.x+side*7,y:P.y,w:P.w,h:P.h},s));if(s){const x1=side>0?s.x+3:s.x+s.w-P.w-3,y1=s.y-P.h;if(frei(P.x,y1)&&frei(x1,y1)&&!spikes.some(q=>!q.off&&over({x:x1,y:y1,w:P.w,h:P.h},q))){P.man={t:0,T:.2,d:side,s,x0:P.x,y0:P.y,x1,y1};P.jumping=false;P.fly=false;P.chg=0;P.wall=0;P.face=side;noise(.05,500,.05);dust(P.x+(side>0?22:0),s.y+2,4,'#8d7f7c',60,.3)}}}
 P.wall=grab;if(P.ground){P.fly=false;P.coy=.1+1/240;P.hasDbl=true}
 if(P.charge<1&&P.dash<=0&&(P.ground||P.wall)){P.charge=Math.min(1,P.charge+dt/(P.wall?.3:C.recharge*(SAVE.up1==='herz'?.6:1)));if(P.charge>=1){snd(500,1000,.1,'sine',.035);dust(P.x+11,P.y+5,7,'#ffb347',80,.4,-60)}}
 P.hasDash=P.charge>=1&&!BARE;P.target=P.hasDash?findTarget():null;P.dbuf=I.dashP?.13:P.dbuf-dt;
 if(P.stuck>0&&P.buf>0)P.buf=.13;
 if(P.dbuf>0&&P.hasDash&&P.cool<=0&&P.stuck<=0){P.dbuf=0;P.fly=false;P.charge=0;P.hasDash=false;P.jumping=false;P.slam=false;P.atk=Math.min(P.atk,0);P.chg=0;whoosh();dust(P.x+11,P.y+20,10,'#ff8a2a',150);
  if(P.target){P.homing=P.target;P.face=P.target.x>P.x+11?1:-1;P.dash=0}else{let d=I.x||P.face;if(P.wall)d=-P.wall;P.face=d;P.dash=C.dashT;P.cool=C.dashT+.1;P.lock=0}P.trail=0}
 /* Glutwirbel: halten, loslassen. Kostet die Glut im Schal. */
 if(SAVE.skill&&I.hold&&P.hasDash&&!P.slam&&P.dash<=0){P.chg+=dt;if(P.chg>=.62&&P.chg-dt<.62){snd(300,900,.2,'sine',.06);buzz(10);dust(P.x+11,P.y+15,10,'#ffc04a',120,.4,-80)}}
 if(I.rel||!I.hold){if(P.chg>=.62&&P.hasDash){atkId++;hitSet=new Set();P.adir='spin';P.combo=0;P.atk=.34;P.atkCd=.55;P.warm=.03;P.atkAge=0;P.charge=0;P.hasDash=false;P.vy=Math.min(P.vy,-80);addTrauma(.25);swish(.6);snd(180,60,.3,'sawtooth',.07);for(let i=0;i<22;i++){const a=i/22*6.28;parts.push({x:P.x+11+Math.cos(a)*40,y:P.y+18+Math.sin(a)*22,vx:Math.cos(a)*180,vy:Math.sin(a)*90,l:.4,m:.4,c:i%2?'#ffb347':'#ff6a1a',s:4,g:0})}}P.chg=0}
 I.rel=false;
 if(I.atkP&&(I.atkDir==='down'&&!P.ground||!interact())){startAttack(I.atkDir,I.atkCancel)}I.atkDir='';I.atkCancel=false;
 if(P.q&&P.atkCd<=0)startAttack(P.q==='auto'?'':P.q);
 if(P.buf>0&&!P.ground&&P.coy<=0&&P.wcoy<=0&&P.lock<=0){const w=P.vx>40&&touching(13)?1:P.vx<-40&&touching(-13)?-1:0;if(w){P.wcoy=.02;P.wdir=w}}
 if(P.buf>0&&P.stuck<=0&&!P.homing){
  if(P.coy>0){if(P.dash>0){P.mom=.42;P.vx=P.face*Math.min(Math.abs(P.vx),640)}P.vy=-JV;P.jumping=true;P.coy=0;P.buf=0;P.dash=0;P.sq=1.16;dust(P.x+11,P.y+40,6,'#8d7f7c');snd(230,420,.08,'triangle',.05)}
  else if(P.wcoy>0){P.vy=-JV*.97;P.vx=-P.wdir*C.run*1.1;P.face=-P.wdir;P.lock=.12;P.fly=true;P.jumping=true;P.wcoy=0;P.wall=0;P.buf=0;P.dash=0;P.sq=1.16;dust(P.x+(P.wdir>0?22:0),P.y+30,8,'#8d7f7c');snd(260,480,.08,'triangle',.05)}
  else if(P.hasDbl&&!BARE){P.vy=-Math.sqrt(2*G*C.dbl);P.hasDbl=false;P.jumping=true;P.buf=0;P.dash=0;P.sq=1.14;P.spin=.34;dust(P.x+11,P.y+40,10,'#ffb347',130);snd(340,640,.09,'triangle',.05)}}
 if(P.homing){}
 else if(P.dash>0){P.dash-=dt;P.dg=.05;const k=Math.max(0,P.dash/C.dashT);P.vx=P.face*(C.run+(C.dashV-C.run)*Math.min(1,k*1.8));P.vy=0;P.gh=(P.gh||0)+1;if(P.gh%5===0)ghosts.push({x:P.x,y:P.y,f:P.face,l:.2})}
 else{
  if(P.lock<=0){const heavy=P.ground&&P.atk>.05&&P.adir!=='spin'?.38:P.chg>.3&&P.ground?.55:1,t=P.stuck>0?0:I.x*C.run*heavy,weit=P.mom>0&&!P.ground&&I.x*P.vx>0&&Math.abs(P.vx)>C.run,a=P.ground?(I.x?6500:7000):weit?900:(I.x?(P.fly?3200:4200):P.fly?0:2600);if(P.ground&&!I.x&&Math.abs(P.vx)>250&&P.lock<=0&&!(P.atk>.02)){P.skid=.11;P.skd=Math.sign(P.vx);dust(P.x+11+P.skd*8,P.y+38,2,'#8d7f7c',70,.3)}P.vx+=lim(t-P.vx,-a*dt,a*dt);if(I.x&&!(P.atk>.05&&P.adir==='side'))P.face=Math.sign(I.x)}
  if(P.jumping&&!I.jump&&P.vy<0){P.vy*=.5;P.jumping=false}
  let gr=G;if(P.vy>0){gr*=C.fall;P.jumping=false}else if(P.jumping&&Math.abs(P.vy)<110)gr*=.55;
  if(P.slam)P.vy=880;else P.vy=Math.min(P.vy+gr*dt,680);
  if(LV.lifts)liftStep(dt);
  if(P.wall&&P.vy>=0){P.face=-P.wall;P.cling-=dt;P.vy=P.cling>0?0:Math.min(P.vy,C.slide);P.vx=P.wall*60;if(I.x===-P.wall){P.vx=I.x*C.run;P.wall=0}if(P.cling<=0&&Math.random()<.2)dust(P.x+(P.wall>0?22:0),P.y+32,1,'#8d7f7c',40)}}
 P.ground=false;{const d0=P.dash>0;move(P.vx*dt,P.vy*dt);if(d0&&P.vx===0&&P.dash<C.dashT-.02){P.dash=0;P.mom=0;if(P.on===null||!P.ground)P.cool=Math.min(P.cool,.05)}}
 if(!P.ground&&P.vy>=0){const f=near.find(s=>!s.off&&over({x:P.x,y:P.y+1,w:P.w,h:P.h},s))||nearO.find(s=>!s.off&&Math.abs(P.y+P.h-s.y)<1.01&&P.x+P.w>s.x&&P.x<s.x+s.w);if(f){P.ground=true;P.on=f}}
 if(P.ground&&P.slam){P.slam=false;P.atk=0;P.atkCd=.26;P.stuck=.24;P.lock=.24;P.vx=0;P.sq=.7;addTrauma(.3);dust(P.x+11,P.y+40,14,'#a08c80',200);snd(110,40,.2,'sine',.12);noise(.08,300,.12);if(P.on?.k==='stamm')stammBruch(P.on);slamLand()}
 else if(P.ground&&!was&&fallV>200){const k=Math.min(1,(fallV-200)/480);P.sq=.92-.16*k;P.sqv=0;P.hart=fallV>600&&!I.x;P.land=P.hart?.24:.05+.07*k;dust(P.x+11,P.y+40,3+k*8|0,'#8d7f7c',80+k*80);stepSound(.7+k)}
 attackStep(dt);
 const pb={x:P.x+4,y:P.y+5,w:P.w-8,h:P.h-7};for(const s of spikes)if(!s.off&&over(pb,s)){hazard('thorn');break}
 for(const w of waters)if(P.x+11>w.x&&P.x+11<w.x+w.w&&P.y+P.h>w.y+18){hazard('water');break}
 if(P.y>FALL)hazard('water');
 /* letzte sichere Stelle merken */
 if(P.ground&&P.on&&!/^(c|brand)/.test(P.on.k||'')&&!P.on.door&&!P.on.mv&&P.inv<=0){const m=P.on;if(P.x>m.x+6&&P.x+P.w<m.x+m.w-6&&!spikes.some(s=>!s.off&&Math.abs(s.x+s.w/2-P.x-11)<s.w/2+46&&Math.abs(s.y-P.y)<110)){P.safeT+=dt;if(P.safeT>.12)P.safe={x:P.x,y:P.y}}else P.safeT=0}else P.safeT=0;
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
function unlock(){touched=true;if(!ac){try{ac=new AudioContext();master=ac.createGain();master.gain.value=mute?0:1;const c=ac.createDynamicsCompressor();c.threshold.value=-16;c.ratio.value=5;master.connect(c);c.connect(ac.destination);const n=ac.sampleRate*2;nbuf=ac.createBuffer(1,n,ac.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;musicInit()}catch(e){ac=null}}else if(ac.state==='suspended')ac.resume()}
function snd(f,t,d=.09,type='triangle',v=.07,w=0){if(mute||!ac)return;const o=ac.createOscillator(),a=ac.createGain(),n=ac.currentTime+w;o.type=type;const k=.97+Math.random()*.06;o.frequency.setValueAtTime(f*k,n);o.frequency.exponentialRampToValueAtTime(Math.max(28,t*k),n+d);a.gain.setValueAtTime(.0001,n);a.gain.linearRampToValueAtTime(v,n+Math.min(.008,d/4));a.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(a);a.connect(master);o.start(n);o.stop(n+d+.02)}
function noise(d,f,v=.08,type='lowpass',w=0,f2){if(mute||!ac)return;const s=ac.createBufferSource(),q=ac.createBiquadFilter(),a=ac.createGain(),n=ac.currentTime+w;s.buffer=nbuf;q.type=type;q.frequency.setValueAtTime(f,n);if(f2)q.frequency.exponentialRampToValueAtTime(f2,n+d);a.gain.setValueAtTime(v,n);a.gain.exponentialRampToValueAtTime(.001,n+d);s.connect(q);q.connect(a);a.connect(master);s.start(n,Math.random());s.stop(n+d+.02)}
const swish=k=>{noise(.13,1500*k,.11,'bandpass',0,3800*k);snd(620*k,240*k,.07,'sine',.02)},whoosh=()=>{noise(.26,700,.16,'bandpass',0,2400);snd(180,70,.2,'sine',.05)},stepSound=v=>noise(.05,260+Math.random()*160,.05*v);
const thud=(v=1)=>{snd(95,34,.28,'sine',.2*v);noise(.14,240,.2*v)},cutSound=big=>{noise(big?.12:.07,2600,big?.17:.12,'highpass');snd(big?170:230,60,big?.16:.1,'square',big?.08:.05);snd(big?90:130,45,.12,'sine',.1)};
function groan(f,d,v=.07){if(mute||!ac)return;const o=ac.createOscillator(),q=ac.createBiquadFilter(),a=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain(),n=ac.currentTime;o.type='sawtooth';o.frequency.setValueAtTime(f*.8,n);o.frequency.linearRampToValueAtTime(f*1.25,n+d*.6);o.frequency.linearRampToValueAtTime(f*.7,n+d);q.type='bandpass';q.frequency.setValueAtTime(340,n);q.frequency.linearRampToValueAtTime(760,n+d*.6);q.Q.value=2.6;l.frequency.value=23;lg.gain.value=f*.09;l.connect(lg);lg.connect(o.frequency);a.gain.setValueAtTime(.001,n);a.gain.linearRampToValueAtTime(v*2.2,n+d*.45);a.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(q);q.connect(a);a.connect(master);o.start(n);l.start(n);o.stop(n+d);l.stop(n+d)}
