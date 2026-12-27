'use strict';
/* ---------- Der Mond ----------
 Er hat die Sonne verschluckt. Man sieht sie noch durch die Risse.
 Gesichter: 0 geschlossen, 1 ruhig, 2 misstrauisch, 3 hungrig, 4 getroffen.
 Er wechselt nur mit Grund und nie mitten im Blick: die Lider gehen zu, das Gesicht aendert sich, die Lider gehen auf. */
const AUGE=[0,.093,.046,.088,.114];
const mondNeu=()=>({f:0,n:0,z:1,lid:1,px:0,py:0,tx:0,ty:0,bl:2,glut:.5,rot:0,halt:0});
function mondGesicht(m,ziel,dt,schnell){m.halt-=dt;if(ziel!==m.n&&m.halt<=0){m.n=ziel;m.halt=1.5}
 /* Lider: zu, wenn sich etwas aendert oder er blinzelt */
 m.bl-=dt;if(m.bl<-.09)m.bl=2.6+Math.random()*5.5;const zu=m.f!==m.n&&!schnell&&m.n!==0||m.n===0||m.bl<0;
 if(schnell&&m.f!==m.n){m.g=m.f;m.f=m.n;m.z=0;m.lid=0}
 m.lid+=((zu?1:0)-m.lid)*Math.min(1,dt*(zu?(m.n===0?3:17):8));if(m.lid>.9&&m.f!==m.n&&m.n!==0){m.g=undefined;m.f=m.n;m.z=1}if(m.f===0&&m.n)m.f=m.n;m.z=Math.min(1,m.z+dt*3.4)}
function mondBlick(m,x,y,dt,v=5){m.tx=x;m.ty=y;const k=1-Math.exp(-dt*v);m.px+=(m.tx-m.px)*k;m.py+=(m.ty-m.py)*k}
/* malt in jede Zeichenflaeche: Spiel und Startmenue */
function mondMalen(c,m,R,t){const im=IMG.mond;if(!im)return;const w=R*2*(177.2/176),T=(n,a)=>{if(a<=.01)return;const q=FR.mond[n];c.globalAlpha=a;c.drawImage(im,q[0],q[1],q[2],q[3],-w/2,-w/2,w,w)};
 const f=m.f||1,ea=1-m.lid;
 if(m.g&&m.z<1){T('f'+m.g,1);T('f'+f,ease(m.z))}else T('f'+f,1);
 /* das Glimmen in den Hoehlen folgt dir */
 const ry=AUGE[f]*(m.g&&m.z<1?.4+.6*m.z:1),r=R*.05;if(ea>.05)for(const s of[-1,1]){const x=(s*.396+m.px*.125)*R,y=(-.2+m.py*ry*.42)*R;for(const[k,col,a]of[[2.1,'#8fb39a',.16],[1.35,'#c8dcbc',.32],[.8,'#f4f7dd',1]]){c.globalAlpha=a*ea;c.fillStyle=col;c.beginPath();c.ellipse?.(x,y,r*k,Math.min(r*k,ry*R*.86),0,0,7);c.fill()}}
 if(m.lid>.02)T('f0',m.lid<.5?m.lid*2*.9:1);
 /* die Sonne in ihm atmet */const p=.5+.5*Math.sin(t*1.3),G=(m.glut*(.55+.45*p));c.globalCompositeOperation='lighter';if(m.lid<.6)T('g'+f,G*.62*(m.g?ease(m.z):1));else T('g0',G*.5);c.globalCompositeOperation='source-over';c.globalAlpha=1}
/* Anlass melden: Gesicht, Dauer, Vorrang */
let mondWill=null;function mondSieht(f,d,v=1){if(mondWill&&mondWill.v>v&&mondWill.t>0)return;mondWill={f,t:d,v}}
const MONDART={moon(t){const s=this.ms||(this.ms={...mondNeu(),x:VW*.74,cx:cam.x,k:1,st:0,hp:0,cp:-2,seen:0,l:t,fl:0,bo:0,zi:null,zt:0}),dt=Math.min(.05,Math.max(0,t-s.l));s.l=t;
 const fight=boss&&boss.st!=='sleep'&&boss.st!=='dead',pr=ROOM==='level'?lim(cam.x/27000,0,1)*.6:ROOM==='wald'?.6+lim(cam.x/40000,0,1)*.4:LV.k?1:.5;
 if(s.room!==ROOM){s.room=ROOM;if(LV.mond)s.x=VW*.3;s.cx=cam.x;s.hp=P.hp;s.cp=cpNow;s.fl=FLAMES();s.zi=null}
 /* Er steht ruhig am Himmel, wandert langsam mit und kommt mit jedem Kapitel naeher */
 const dc=cam.x-s.cx;s.cx=cam.x;if(Math.abs(dc)<400)s.x-=dc*.045;const want=LV.mond?VW*(.3+(LV.blk?.nah||0)*.34):VW*(.76-.12*Math.sin(cam.x/5200));s.x+=(want-s.x)*Math.min(1,dt*.22);s.x=lim(s.x,VW*.2,VW*.85);
 const still=playing&&!frozen&&P.ground&&Math.abs(P.vx)<20;s.st=still?s.st+dt:Math.max(0,s.st-dt*3);
 if(!s.seen&&playing&&(P.x>620||ROOM!=='level')){s.seen=1;if(ROOM==='level')ton('tief',.34)}
 /* Anlaesse */
 if(playing){if(P.dead&&!s.tot){s.tot=1;mondSieht(3,3.2,5)}if(!P.dead)s.tot=0;
  if(P.hp<s.hp-0&&!P.dead)mondSieht(fight?3:2,fight?2.6:2.2,2);s.hp=P.hp;
  if(cpNow>s.cp&&s.cp>-2)mondSieht(2,3.5,1);s.cp=cpNow;
  if(bflame&&(bflame.st==='in'||bflame.st==='burst'))mondSieht(4,3.4,6);if(FLAMES()>s.fl){s.fl=FLAMES();mondSieht(4,3,5)}
  const bt=boss&&boss.st==='dead';if(bt&&!s.bt)mondSieht(4,4.5,4);s.bt=bt;if(LV.turm&&LV.turm.st===2)mondSieht(3,.6,2)}
 let f=!playing||!s.seen?0:1;const amFeuer=playing&&!fight&&LV.ents.some(e=>e.t==='shrine'&&e.lit&&Math.abs(e.x-P.x-11)<70&&Math.abs(e.y-P.y-P.h)<60);
 if(mondWill){mondWill.t-=dt;if(mondWill.t<=0)mondWill=null}
 if(f){if(mondWill)f=mondWill.f;else if(P.dead)f=3;else if(fight)f=boss.ph===3||P.hp<=1?3:2;else if(P.hp<=1)f=3;else if(amFeuer&&s.st>1.6)f=0;}
 const jetzt=mondWill&&(mondWill.f===4||mondWill.v>=5);if(jetzt)s.halt=0;mondGesicht(s,f,dt,jetzt&&s.f!==f&&s.lid<.5);const bk=LV.mond&&LV.blk;if(bk&&s.seen){const na=bk.nah||0;s.f=s.n=P.dead?3:na>.3?1:bk.wut>.5?3:2;s.g=undefined;s.lid=P.dead?0:Math.max(0,1-Math.max(bk.k*(bk.p===1?1.1:1),na*1.2))}
 /* Wohin er schaut: zu dir, im Kampf auch zum Gegner, und wenn du lange stehst, zu dem, was du uebersehen hast */
 const K=1+(LV.mond?.45+(LV.blk?.nah||0)*2.3+(LV.blk?.wut||0)*1.1+(LV.blk?.k||0)*.12:0)+.3*pr+(P.dead?.42:0)+Math.min(.16,Math.max(0,s.st-2)*.03);s.k+=(K-s.k)*Math.min(1,dt*(P.dead?1.3:.7));const R=VH*.118*s.k,x=s.x,y=VH*(LV.mond?.25+(LV.blk?.nah||0)*.12:.235)-(this.vv||0)+Math.sin(t*.23)*4;
 s.zt-=dt;if(s.zt<=0){s.zt=1.6+Math.random()*2.4;s.zi=null;if(fight&&Math.random()<.4)s.zi=boss;else if(s.st>4&&Math.random()<.6)s.zi=LV.ents.find(e=>(e.t.startsWith('heart')||e.t==='skill'||e.t==='rune'&&!e.read)&&!e.gone&&Math.abs(e.x-P.x)<1300)||null}
 const zx=s.zi?s.zi.x:P.x+11,zy=s.zi?s.zi.y-40:P.y,px=VW/2-cam.x+zx,py=VH*.58-cam.y+zy,dx=px-x,dy=py-y,d=Math.hypot(dx,dy)||1,n=Math.min(1,d/(VH*.34));mondBlick(s,dx/d*n,dy/d*n,dt,P.dead?9:4.2);
 s.rot+=(lim(dx/VW,-.5,.5)*.1-s.rot)*Math.min(1,dt*1.2);s.glut+=((f===4?1.5:f===3?1.1:.55+.2*pr)-s.glut)*Math.min(1,dt*2);
 g.globalCompositeOperation='lighter';gi('pale',x,y,R*2.1,R*2.1,.24);if(bk&&bk.k>0)gi('pale',x,y,R*4.6,R*4.6,.5*bk.k);if(s.glut>.9)gi('warm',x,y,R*1.7,R*1.7,(s.glut-.9)*.4);g.globalCompositeOperation='source-over';g.save();g.translate(x,y);g.rotate(s.rot);mondMalen(g,s,R,t);g.restore()}};
