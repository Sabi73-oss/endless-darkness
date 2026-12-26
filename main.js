'use strict';
/* ---------- Kamera ---------- */
let zoom=1,dirty=true,maxDpr=2;
/* Ruckelt das Handy, wird die Aufloesung einmal leise gesenkt */
let slowT=0;function watch(ms){if(ms>200)return;slowT=ms>25?slowT+ms:Math.max(0,slowT-ms*2);if(slowT>2200&&maxDpr>1){slowT=0;maxDpr=maxDpr>1.5?1.5:maxDpr>1.25?1.25:1;dpr=Math.min(maxDpr,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr}}
function size(){dpr=Math.min(maxDpr,devicePixelRatio||1);app.classList.toggle('rot',wantRot&&innerHeight>innerWidth);dirty=true;rot=wantRot&&innerHeight>innerWidth;W=rot?innerHeight:innerWidth;H=rot?innerWidth:innerHeight;app.style.width=W+'px';app.style.height=H+'px';app.style.transform=rot?`translate(${innerWidth}px,0) rotate(90deg)`:'none';cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';sticks.length=0;stick=null;touches.clear();view()}
function view(){VH=448*zoom;VW=VH*W/H;if(VW<760*zoom){VW=760*zoom;VH=VW*H/W}S=W/VW}
addEventListener('resize',size);
/* Wie tief geht es an der Stelle x unter der Figur hinunter? */
function dropAt(x){const y=P.y+P.h-6;let f=y+900;for(const s of solids)if(!s.off&&x>s.x&&x<s.x+s.w&&s.y+s.h>y&&s.y<f)f=Math.max(y,s.y);for(const s of ows)if(!s.off&&x>s.x&&x<s.x+s.w&&s.y>=y&&s.y<f)f=s.y;for(const L of[LV.pools,LV.glut])if(L)for(const q of L)if(x>q[0]&&x<q[1]&&q[2]>=y-4&&q[2]<f)f=Math.max(y,q[2]);return f-y}
let lookD=0,edgeT=0;
function camera(dt){const k=r=>1-Math.exp(-r*dt),x=ix(),y=iy(),fight=boss&&boss.st!=='sleep'&&!(boss.st==='dead'&&boss.done);
 const z=fight?1.03:1;if(Math.abs(zoom-z)>.001){zoom+=(z-zoom)*k(1.6);view()}
 if(!P.wall&&P.lock<=0&&Math.abs(P.vx)>100)look+=(Math.sign(P.vx)*VW*.11-look)*k(1.7);
 if(P.ground||P.wall)camY=y-18;else if(y<camY-95)camY=y+95;else if(y>camY+46)camY=y-46;
 let tx=x+11+look,ty=camY;if(fight){tx=lim((x+boss.x)/2,boss.A.x0+VW/2-120,boss.A.x1-VW/2+120);ty=boss.y-(boss.kind?84:108)}else{/* an Kanten und im Fall nach unten schauen */
  let want=0;if(P.ground&&!P.dead){const d=P.face||1,q=x+11,h=Math.max(dropAt(q+d*46),dropAt(q+d*92),Math.abs(P.vx)<60?dropAt(q-d*34):0);if(h>70){edgeT+=dt;if(edgeT>.1)want=lim(h*.5,40,132)}else edgeT=0}else if(!P.wall){want=P.vy>120?Math.min(150,70+P.vy*.12):lookD}else want=dropAt(x+11)>140?64:0;
  if(LV.haken&&SAVE.kette&&(!P.ground||P.homing)&&dummies.some(d=>d.hook&&Math.abs(d.x-x)<330&&d.y<y+30&&y-d.y<330))want=-118;lookD+=(want-lookD)*k(want>lookD?4.2:want<-50?3.6:2.4);ty+=40+lookD}if(ROOM==='arena')tx=lim(tx,LV.x0+VW/2-120,LV.x1+120-VW/2);
 {const u=ROOM==='prolog'?0:lim((3780-x)/200,0,1);if(u>0){const lo=-190+VH*.58+2,hi=640-VH*.4;ty+=(lim(ty,lo,hi)-ty)*u}}cam.x+=(tx-cam.x)*k(fight?3:7.5);cam.y+=(ty-cam.y)*k(P.vy>500?11:4.6);if(!fight&&Math.abs(cam.x-x)>VW*.36)cam.x=x+Math.sign(cam.x-x)*VW*.36;
 const a=LV.x0+VW/2-70,b=LV.x1-VW/2+70;cam.x=a>b?(a+b)/2:lim(cam.x,a,b)}
/* ---------- Anzeige ---------- */
const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
function propUI(n,x,y,h,a=1){const m=FR.props[n];if(!IMG.props)return;const s=h/m[3];g.globalAlpha=a;g.drawImage(IMG.props,m[0],m[1],m[2],m[3],x-m[2]*s/2,y-h/2,m[2]*s,h);g.globalAlpha=1}
function wrap(s,w){const o=[];let l='';for(const x of s.split(' ')){const n=l?l+' '+x:x;if(l&&g.measureText(n).width>w){o.push(l);l=x}else l=n}o.push(l);return o}
let fade=1,hpShow=5;
function ui(t){
 const e=edge.l;if(e>0){if(!ART.rv){const c=ART.rv=mk(128,64),x=c.getContext('2d'),q=x.createRadialGradient(64,32,25,64,32,80);q.addColorStop(0,'rgba(120,16,10,0)');q.addColorStop(1,'rgba(120,16,10,1)');x.fillStyle=q;x.fillRect(0,0,128,64)}g.globalAlpha=OPT.calm?.2:.55*e/.5;g.drawImage(ART.rv,0,0,W,H);g.globalAlpha=1}
 /* Leben: Kohlen, darunter gesammelte Glut */
 for(let i=0;i<P.max;i++){const on=i<P.hp,b=on&&P.hp===1?Math.sin(t*7)*2:0;propUI('coal',26+i*27,25,33+b,on?1:.2)}
 if(embers||P.hp<P.max)for(let i=0;i<5;i++){g.fillStyle=i<embers?'#ffb75a':'rgba(255,220,190,.2)';g.beginPath();g.arc(20+i*11,49,3.2,0,7);g.fill()}
 if(OPT.fps){g.font='13px Georgia,serif';g.textAlign='center';g.fillStyle='#e6d5c4';g.fillText(fpsV+' Bilder/s · '+(g.isGL?'Grafikchip':'einfach')+' · '+dpr.toFixed(2).replace('.',','),W/2,20)}
 if(ROOM==='arena'){g.font='15px Georgia,serif';g.textAlign='left';g.fillStyle='#e6d5c4';g.fillText('Runde '+Math.max(1,arenaWave),14,72)}
 if(H>W){g.fillStyle='rgba(20,12,22,.94)';g.fillRect(0,0,W,H);g.textAlign='center';g.fillStyle='#ffe4c0';g.font='400 28px Fell,Georgia,serif';g.fillText('Dreh dein Handy quer',W/2,H/2-10);g.font='15px Georgia,serif';g.fillText('Dreht es nicht? Dann hier tippen.',W/2,H/2+20);return}
 /* Gebietsname */
 if(open())return;if(nameT>0&&!talk.on)UI.title(boss?.kind?'Die Köhlerin':'Der Laternenmann',H*.28,42,lim(Math.min(nameT/.8,(3.4-nameT)/.7),0,1));else if(areaT>0&&area&&(STORY()||ROOM==='prolog')&&!talk.on)UI.title(area.n,H*.27,36,lim(Math.min(areaT/.8,(3.4-areaT)/.7),0,1));
 /* Pause */{const q=pauseR();UI.btn('pause',q.x+24,q.y+20,20,0)}
 if(ROOM==='prolog'||ROOM==='wald')voiceDraw();
 /* Tasten */
 if(!talk.on&&!P.dead&&!ended){const a=arrows(),dir=stick?(stick.x<a.mid?-1:1):0,held=[...touches.values()];g.globalAlpha=.92;UI.btn('left',a.l.x,a.l.y,48,dir<0);UI.btn('right',a.r.x,a.r.y,48,dir>0);
  for(const[k,b]of Object.entries(btns())){if(k==='dash'&&BARE)continue;if(k==='wpn'){UI.btn(kette()?'sichelW':'ketteW',b.x,b.y,b.r,wpnT>0||LV.wT>0&&Math.sin(t*6)>0);continue}const on=held.includes(k),say_=k==='atk'&&canTalk;if(say_)UI.btn(canTalk.t==='npc'?'Reden':canTalk.t==='altar'?'Nehmen':canTalk.t==='rune'?'Lesen':'Weiter',b.x,b.y,b.r,1);else if(k==='dash'&&!P.hasDash&&!P.target)UI.btn(k,b.x,b.y,b.r,0,Math.min(.99,P.charge));else if(k==='atk'&&SAVE.skill&&P.chg>.12)UI.btn(kette()?'ketteW':k,b.x,b.y,b.r,0,Math.min(.99,P.chg/.62));else UI.btn(k==='atk'&&kette()?'ketteW':k,b.x,b.y,b.r,on||k==='dash'&&(P.target||LV.gotT>0&&Math.sin(t*6)>0)||k==='atk'&&P.chg>=.62)}g.globalAlpha=1}
 /* Gespraech */
 if(talk.on){const pic=!!UI.who[talk.who],w=Math.min(660,W-60),h=118,x=(W-w)/2,y=H-h-14,L_=pic?118:0,k=Math.min(1,talk.i?1:talk.t*6+.3),Y=y+(1-k)*14,f_=UI.frame(w,h,L_);g.globalAlpha=k;g.drawImage(f_,x-8,Y-8,w+16,h+16);if(pic){g.save();UI.face(talk.who,x+13,Y+10,L_-20,h-18,t);g.restore();g.globalAlpha=k}
  g.textAlign='left';g.font='400 23px Fell,Georgia,serif';g.fillStyle='#ffbf6a';g.fillText(talk.who,x+L_+20,Y+31);g.font='17px Georgia,serif';g.fillStyle='#f4e8d6';const q=talk.l[talk.i]||'',n=Math.floor(talk.t*46);let c=0;wrap(q,w-L_-44).forEach((l,i)=>{g.fillText(l.slice(0,Math.max(0,n-c)),x+L_+20,Y+55+i*21);c+=l.length+1});g.globalAlpha=1;
  if(n>=q.length){const b=Math.sin(t*4)*2,X=x+w-24,V=Y+h-22+b;g.fillStyle='#0a120e';g.beginPath();g.moveTo(X-9,V-6);g.lineTo(X+9,V-6);g.lineTo(X,V+8);g.fill();g.fillStyle='#ff9a3a';g.beginPath();g.moveTo(X-6,V-4);g.lineTo(X+6,V-4);g.lineTo(X,V+5);g.fill()}}
 /* Blende bei Tod und Sturz */
 let f=fade;if(P.dead)f=Math.max(f,lim((.5-P.dead)*2.6,0,1));if(P.gone>0)f=Math.max(f,P.moved?lim(P.gone*4,0,1):lim((.55-P.gone)*3.6,0,1));if(ended)f=Math.max(f,ended>90?1:lim((ended-torEnde()+.75)*1.5,0,1));if(f>0){g.fillStyle='rgba(7,14,12,'+f+')';g.fillRect(0,0,W,H)}if(card)cardDraw();
 if(P.dead&&P.dead<1.1){g.globalAlpha=lim((1.1-P.dead)*2,0,1)*lim(P.dead*4,0,1);g.textAlign='center';g.font='400 46px Fell,Georgia,serif';g.fillStyle='#ffb77a';g.fillText('Erloschen',W/2,H*.44);g.globalAlpha=1}}
/* ---------- Menues ---------- */
const btn=(p,t,f,main)=>{const b=document.createElement('button');b.textContent=t;if(main)b.className='main';b.onclick=()=>{unlock();snd(420,560,.06,'sine',.04);f()};p.appendChild(b);return b};
let playing=false;const open=()=>!$('title').hidden||!$('menu').hidden||!panel.hidden;
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const MENU={"nx": 0.425, "ny": 0.39, "mx": 0.79, "my": 0.26, "ax": 0.565},EYE=[0,[-.395,-.13,.388,-.13,.088,.07],[-.40,-.122,.408,-.122,.075,.026],[-.414,-.118,.40,-.118,.05,.075]];
/* ---------- Startmenue ---------- */
const AREAS=['Moorrand','Versunkenes Dorf','Alte Birken','Vergessener Friedhof','Stille Lichtung'];
const TM={c:$('mc'),x:$('mc').getContext('2d'),img:new Image(),px:0,py:0,fx:null,fy:null,f:1,g:1,o:1,bl:2,idle:0,sp:[],t:0,go:0,mood:0,sx:0};
TM.img.src='art/menu.webp';
let canContinue=()=>SAVE.cp>=0||!!SAVE.intro||SAVE.pro>0;
function nav(items,back,to){const b=to||$('tb');b.innerHTML='';b.classList.toggle('two',!to&&items.length>3&&!!back);items.forEach(([t,f,o={}],i)=>{const q=btn(b,'',f);q.className='nav'+(o.main?' hot':'')+(o.dim?' dim':'');const s=document.createElement('span');s.textContent=t;q.appendChild(s);if(o.sub){const e=document.createElement('small');e.textContent=o.sub;q.appendChild(e)}q.style.animationDelay=i*.05+'s';q.onpointerenter=()=>{TM.mood=o.mood||0};q.onfocus=()=>{TM.mood=o.mood||0}});if(back)btn(b,'Zurück',back).className='nav dim'}
function toTitle(){playing=false;voxStop();saveTime();if(SIM){SAVE=SIM;SIM=null}$('menu').hidden=panel.hidden=true;$('title').hidden=false;$('title').classList.remove('bye');$('tsub').hidden=false;talk.on=false;frozen=false;TM.go=0;TM.mood=0;musicMode('calm');mainNav()}
const AREAS2=['Aschewald','Bei den Meilern','Die hohle Eiche','Glutschlucht','Glutschlucht','Glutschlucht','Rauchtal','Rauchtal','Rauchtal','Köhlerdorf'];
function mainNav(){$('tsub').textContent='Es wurde nie wieder Tag.';const c=canContinue(),l=[],w=SAVE.pro===1?'prolog':SAVE.chap===2?'wald':'level';
 if(c)l.push(['Fortsetzen',()=>leave(()=>start(w)),{main:1,sub:(w==='prolog'?'Prolog, ':w==='wald'?(SAVE.done2?'Kapitel 2 geschafft':AREAS2[SAVE.cp2]||'Aschewald')+', ':(SAVE.done?'Kapitel 1 geschafft':AREAS[SAVE.cp]||'Moorrand')+', ')+fmt(SAVE.time)+(w==='prolog'?'':', '+FLAMES()+(FLAMES()===1?' Flamme':' Flammen'))}]);
 l.push(['Neues Spiel',()=>c?askNew():fresh(),{main:!c,mood:c?2:0}],['Übungsräume',roomNav],['Einstellungen',()=>settings()]);nav(l)}
function fresh(){leave(()=>{SIM=null;SAVE={...SAVE0,broken:[],bv:2};SAVE.pro=1;store('glutschal-save',SAVE);start('prolog',true);walkIn()},3)}
function askNew(){$('tsub').textContent='Dein alter Spielstand geht dabei verloren.';nav([['Ja, neu beginnen',fresh,{main:1,mood:3}]],mainNav);TM.mood=2}
const probe=o=>{SIM=SAVE;SAVE={...SAVE0,broken:[],bv:2,pro:2,...o}};
function roomNav(){$('tsub').textContent='Zum Üben, ohne deinen Spielstand zu ändern.';nav([['Von vorn',()=>leave(()=>{probe({pro:1});start('prolog',true);walkIn()}),{sub:'Prolog und alle Kapitel'}],['Aschewald',()=>leave(()=>{probe({chap:2,lflame:true,boss:true,after:1,intro:1,up1:SAVE.up1||'hieb',skill:SAVE.skill,heart:SAVE.heart,hpMax:SAVE.heart?6:5});passage('wald','Kapitel 2','Der Aschewald')}),{sub:'Kapitel 2 von Anfang an'}],['Laternenmann',()=>leave(()=>start('boss')),{sub:'Boss von Kapitel 1',mood:2}],['Köhlerin',()=>leave(()=>{probe({lflame:true,up1:SAVE.up1||'hieb',skill:SAVE.skill,kette:true,cur:'kette'});start('boss2')}),{sub:'Boss von Kapitel 2',mood:2}],['Kampfplatz',()=>leave(()=>start('arena')),{sub:'Gegner in Runden'}],['Parcours',()=>leave(()=>start('parcours')),{sub:'Springen und dashen'}]],mainNav)}
/* Abblenden, der Mond sieht noch einmal her */
function leave(f,mood=2){if(TM.go)return;TM.go=1;TM.mood=mood;$('title').classList.add('bye');setTimeout(()=>{TM.go=0;f()},window.__manual?0:520)}
addEventListener('pointermove',e=>{const p=local(e);TM.fx=p.x;TM.fy=p.y;TM.idle=0});addEventListener('pointerdown',e=>{const p=local(e);TM.fx=p.x;TM.fy=p.y;TM.idle=0},true);
/* Bild, Mond mit Augen, Funken vom Schal */
function menuDraw(d){const M=TM,c=M.c,x=M.x,q=Math.min(2,devicePixelRatio||1);if(c.width!==Math.round(W*q)||c.height!==Math.round(H*q)){c.width=Math.round(W*q);c.height=Math.round(H*q)}M.t+=d;M.idle+=d;const t=M.t,I=M.img;x.setTransform(q,0,0,q,0,0);x.fillStyle='#081210';x.fillRect(0,0,W,H);if(!I.complete||!I.naturalWidth)return;
 const iw=I.naturalWidth,ih=I.naturalHeight,s=Math.max(W*1.03/iw,H*1.03/ih),hw=iw*s,hh=ih*s;M.sx+=(((M.fx??W/2)/W-.5)-M.sx)*Math.min(1,d*2);
 /* die Figur bleibt immer im Bild, auch wenn das Handy schmaler ist */const X0=lim(W*MENU.ax-iw*MENU.nx*s,W-hw,W*.2)-M.sx*4,Y0=lim((H-hh)*.62,H-hh,0);if(X0>0){/* links geht der Wald gespiegelt weiter */x.save();x.translate(X0+1,0);x.scale(-1,1);x.drawImage(I,0,Y0,hw,hh);x.restore()}x.drawImage(I,X0,Y0,hw,hh);
 const nx=X0+MENU.nx*hw,ny=Y0+MENU.ny*hh;
 /* Mond */const R_=Math.min(H*.235,W*.13),mx=lim(X0+MENU.mx*hw,W*.6,W-R_*1.45)+M.sx*7,my=Math.max(R_*1.25,Y0+MENU.my*hh)+Math.sin(t*.3)*3;
 const want=M.mood||(M.idle>14?3:M.idle>7?2:1);if(want!==M.f){M.g=M.f;M.f=want;M.o=0}M.o=Math.min(1,M.o+d*1.8);if(t>M.bl)M.bl=t+2.5+Math.random()*5;const blink=M.bl-t<.13;
 if(IMG.fx2&&IMG.fx){const gl=x.createRadialGradient(mx,my,R_*.8,mx,my,R_*2.6);gl.addColorStop(0,'rgba(222,236,214,.17)');gl.addColorStop(1,'rgba(222,236,214,0)');x.fillStyle=gl;x.fillRect(mx-R_*2.6,my-R_*2.6,R_*5.2,R_*5.2);
  const tx=(M.fx??nx)-mx,ty=(M.fy??ny)-my,D=Math.hypot(tx,ty)||1,k=Math.min(1,d*6);M.px+=(tx/D*Math.min(1,D/(R_*1.2))-M.px)*k;M.py+=(ty/D*Math.min(1,D/(R_*1.2))-M.py)*k;x.save();x.translate(mx,my);x.rotate(M.px*.05);
  const face=(n,a)=>{const m=FR.fx2['m'+n],w=R_*2.04;x.globalAlpha=a;x.drawImage(IMG.fx2,m[0],m[1],m[2],m[3],-w/2,-w/2,w,w);x.globalAlpha=1},eyes=(n,a)=>{if(!n)return;const E=EYE[n],m=FR.fx.pup;x.globalAlpha=a;for(const i of[0,2]){const r=E[4]*R_,ry=n===2?r*.62:r;x.drawImage(IMG.fx,m[0],m[1],m[2],m[3],(E[i]+M.px*.07)*R_-r,(E[i+1]+M.py*E[5]*.8)*R_-ry,r*2,ry*2)}x.globalAlpha=1};
  if(blink)face(0,1);else{if(M.o<1){face(M.g,1);eyes(M.g,1-M.o)}face(M.f,M.o);eyes(M.f,M.o)}x.restore()}
 /* Schal glimmt, Funken steigen */const fl=.8+Math.sin(t*9)*.1+Math.sin(t*23)*.06,fg_=x.createRadialGradient(nx,ny,2,nx,ny,H*.3);fg_.addColorStop(0,`rgba(255,150,50,${.30*fl})`);fg_.addColorStop(1,'rgba(255,120,30,0)');x.globalCompositeOperation='lighter';x.fillStyle=fg_;x.fillRect(nx-H*.3,ny-H*.3,H*.6,H*.6);
 if(M.sp.length<26&&Math.random()<d*11)M.sp.push({x:nx-Math.random()*H*.14,y:ny+(Math.random()-.5)*H*.05,vx:-14-Math.random()*30,vy:-10-Math.random()*24,l:2.4,s:1+Math.random()*1.7});for(const p of M.sp){p.l-=d;p.x+=p.vx*d+Math.sin(t*3+p.y*.05)*.3;p.y+=p.vy*d;x.globalAlpha=Math.max(0,Math.min(1,p.l*.8));x.fillStyle=p.l>1.2?'#ffc25a':'#ff7a2a';x.beginPath();x.arc(p.x,p.y,p.s,0,7);x.fill()}M.sp=M.sp.filter(p=>p.l>0);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
function start(room,fresh,prac){PRAC=!!prac;card=null;arrive=0;fadeV=1.6;voxStop();sinceV=99;$('title').hidden=$('menu').hidden=panel.hidden=true;letGo();enter(room,fresh);fade=1;playing=true;tSave=time=0;musicMode('calm')}
let tSave=0;function saveTime(){if(STORY()&&playing===false&&time>0){SAVE.time+=time;time=0;saveNow()}}
function setMute(v){mute=v;store('glut-mute',mute);if(master)master.gain.value=mute?0:1}
/* Regler per Finger auch bei gedrehtem Bild */
panel.addEventListener('pointerdown',e=>{const el=e.target;if(!rot||el.type!=='range')return;e.preventDefault();const set=ev=>{const r=el.getBoundingClientRect(),f=lim((ev.clientY-r.top)/r.height,0,1);el.value=+el.min+f*(el.max-el.min);el.oninput({target:el})};set(e);el.setPointerCapture(e.pointerId);el.onpointermove=set;el.onpointerup=()=>el.onpointermove=null});
/* ---------- Musik: leise, alles im Browser erzeugt ---------- */
let mNext=0,mStep=0,mMode='calm',drone=null,echo=null;
function musicInit(){voxLoad();mus=ac.createGain();mus.gain.value=OPT.music/100*.8;mus.connect(master);echo=ac.createDelay(1.2);echo.delayTime.value=.46;const fb=ac.createGain();fb.gain.value=.38;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1500;echo.connect(lp);lp.connect(fb);fb.connect(echo);lp.connect(mus);
 drone=ac.createGain();drone.gain.value=.05;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=210;for(const[h,d]of[[73.4,0],[73.4,7],[110,-5]]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=h;o.detune.value=d;o.connect(f);o.start()}const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=.07;lg.gain.value=70;l.connect(lg);lg.connect(f.frequency);l.start();f.connect(drone);drone.connect(mus);
 const w=ac.createBufferSource(),wf=ac.createBiquadFilter(),wg=ac.createGain();w.buffer=nbuf;w.loop=true;wf.type='bandpass';wf.frequency.value=330;wf.Q.value=.8;wg.gain.value=.028;w.connect(wf);wf.connect(wg);wg.connect(master);w.start();mNext=ac.currentTime+.3}
function musicMode(m){mMode=m;if(drone&&ac)drone.gain.setTargetAtTime(m==='boss'?.085:.05,ac.currentTime,.8)}
const N=n=>146.83*Math.pow(2,n/12);
function pluck(f,at,v,len=1.7){const o=ac.createOscillator(),q=ac.createOscillator(),a=ac.createGain();o.type='triangle';q.type='sine';o.frequency.value=f;q.frequency.value=f*2.003;a.gain.setValueAtTime(.0001,at);a.gain.linearRampToValueAtTime(v,at+.012);a.gain.exponentialRampToValueAtTime(.0006,at+len);const h=ac.createGain();h.gain.value=.28;o.connect(a);q.connect(h);h.connect(a);a.connect(mus);a.connect(echo);o.start(at);q.start(at);o.stop(at+len);q.stop(at+len)}
function drum(at,v,f=88){const o=ac.createOscillator(),a=ac.createGain();o.frequency.setValueAtTime(f*1.5,at);o.frequency.exponentialRampToValueAtTime(f*.45,at+.16);a.gain.setValueAtTime(v,at);a.gain.exponentialRampToValueAtTime(.001,at+.34);o.connect(a);a.connect(mus);o.start(at);o.stop(at+.36)}
const TUNES=[[0,null,3,null,7,null,5,3,null,null,2,null,0,null,null,null,-5,null,0,null,3,null,2,null,null,null,-2,null,-5,null,null,null],[7,null,null,8,null,7,null,null,3,null,null,5,null,3,2,null,0,null,null,3,null,2,null,null,-1,null,null,2,null,0,null,null],[0,null,null,null,7,null,null,null,8,null,null,7,null,null,3,null,null,null,5,null,null,null,2,null,null,null,0,null,null,null,null,null]];
function musicTick(){if(!ac||ac.state!=='running'||OPT.music<=0)return;if(mNext<ac.currentTime-.5)mNext=ac.currentTime+.1;while(mNext<ac.currentTime+.25){const s=mStep++;
  if(mMode==='boss'){const b=s%16;if([0,3,6,10,12].includes(b))drum(mNext,b===0?.34:.2,b===12?120:86);if(b%2===0)pluck(N([0,0,3,0,-2,0,1,0][b/2]-12),mNext,.06,.32);const L=[12,null,null,13,null,null,12,null,8,null,null,10,null,null,7,null,12,null,null,15,null,null,13,null,12,null,8,null,7,null,null,null];const kq=boss?.kind,q=kq?[0,null,1,0,null,null,-4,null,0,null,1,5,null,1,null,0,8,null,7,5,null,null,1,null,0,null,-4,null,-5,null,null,null][s%32]:L[s%32];if(q!=null&&(boss?.ph===2||boss?.ph===3&&boss.kind))pluck(N(q),mNext,.05,.9);mNext+=.135}
  else{const wd=ROOM==='wald'||ROOM==='boss2',T=(wd?TUNES2:TUNES)[Math.floor(s/64)%3],n=T[s%32],bar=Math.floor(s/32)%3;if(n!=null&&bar!==2&&Math.random()<.9)pluck(N(n+(bar?0:0)),mNext,.05+Math.random()*.018);if(s%32===0)pluck(N(-12),mNext,.055,4);if(s%32===16&&bar)pluck(N(-5-12+(bar===2?2:0)),mNext,.04,4);mNext+=wd?.41:.36}}}
/* Aschewald: tiefer, langsamer, mit Pausen */
const TUNES2=[[-5,null,null,null,0,null,null,null,1,null,null,0,null,null,null,null,-4,null,null,null,-5,null,null,null,null,null,-7,null,null,null,null,null],[7,null,null,null,null,8,null,null,5,null,null,null,1,null,null,null,0,null,null,null,null,null,1,null,-4,null,null,null,-5,null,null,null],[0,null,null,null,null,null,-5,null,null,null,-4,null,null,null,null,null,1,null,null,null,0,null,null,null,-7,null,null,null,null,null,null,null]];
/* ---------- Schleife ---------- */
let waitT=0,fpsN=0,fpsT=0,fpsV=0;let last=performance.now(),acc=0,slowN=0;
function frame(now){requestAnimationFrame(frame);if(!$('title').hidden)menuDraw(Math.min(.05,Math.max(0,(now-last)/1000)));const raw=now-last;fpsN++;if(now-fpsT>500){fpsV=Math.round(fpsN*1000/(now-fpsT));fpsN=0;fpsT=now}const d=Math.min(.05,raw/1000);last=now;musicTick();if(playing&&!open()&&!window.__manual)watch(raw);
 if(playing&&card&&!window.__manual&&!open()){card.t+=d;fade=1;acc=0;ART.stream();if(card.t>card.m&&(ART.ready()||card.t>12)){card=null;fadeV=.75}}else if(playing&&!window.__manual&&!ART.ready()&&(waitT+=d)<12){fade=1;acc=0;ART.stream()}else if(!window.__manual&&H<=W&&playing&&!open()){waitT=0;if(talk.on)talk.t+=d;fade=Math.max(0,fade-d*fadeV);if(!fade)fadeV=1.6;acc+=realTime(d);while(acc>=1/120){readInput();step(1/120);fx(1/120);acc-=1/120}}
 else if(!window.__manual)acc=0;
 alpha=window.__manual?1:Math.min(1,acc*120);if(LV&&$('title').hidden){if(!window.__manual)camera(d);if(!open()||dirty||window.__manual){dirty=false;draw()}if(!open())dirty=true}}
addEventListener('load',()=>{size();enter('level');toTitle();requestAnimationFrame(frame)});
window.__t={P,I,C};

/* Vollbild beim Tippen, damit keine Leiste des Handys ueber dem Spiel steht */
let fsT=-1e9;function full(e){const d=document;if(e.pointerType!=='touch'||d.fullscreenElement||!d.fullscreenEnabled||self!==top)return;const n=performance.now();if(n-fsT<2500||Math.min(innerWidth,innerHeight)>=Math.min(screen.width,screen.height)-2)return;fsT=n;
 try{d.documentElement.requestFullscreen({navigationUI:'hide'}).then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{})}catch(x){}}
addEventListener('pointerup',full,true);
