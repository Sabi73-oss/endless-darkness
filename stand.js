'use strict';
/* ---------- Spielstaende ----------
 Automatisch: glutschal-save, wie bisher, an jeder Feuerschale.
 Feste Plaetze: ed-stand-1 bis 7. Die aendert nur, wer selbst speichert. Sie merken sich auch die genaue Stelle. */
const PLAETZE=7,sKey=i=>'ed-stand-'+i,sLies=i=>{const s=load(i?sKey(i):'glutschal-save',null);if(!s||typeof s!=='object')return null;if(!i){if(!(s.cp>=0||s.intro||s.pro>0))return null;s.bild=load('ed-bild',null)?.b}return s};
const sRaum=s=>s.pro===1?'prolog':['level','level','wald','glocken','berg','kloster'][s.chap||1],sOrt=s=>{const r=sRaum(s);return r==='prolog'?'Prolog':s.ort||({level:AREAS,wald:AREAS2,glocken:AREAS3,berg:AREAS4,kloster:AREAS5}[r][s[CPK[r]]]||{level:'Moorrand',wald:'Aschewald',glocken:'Das Ufer',berg:'Der Aufstieg',kloster:'Der weiße Garten'}[r])},sKap=s=>({prolog:'Prolog',level:s.done?'Kapitel 1 geschafft':'Kapitel 1',wald:s.done2?'Kapitel 2 geschafft':'Kapitel 2',glocken:s.done3?'Kapitel 3 geschafft':'Kapitel 3',berg:s.done4?'Kapitel 4 geschafft':'Kapitel 4',kloster:s.done5?'Kapitel 5 geschafft':'Kapitel 5'})[sRaum(s)];
const sTag=w=>{if(!w)return'';const d=new Date(w),h=new Date(),g=new Date(h-864e5),z=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');return d.toDateString()===h.toDateString()?'Heute, '+z:d.toDateString()===g.toDateString()?'Gestern, '+z:d.getDate()+'.'+(d.getMonth()+1)+'., '+z};
/* liegt etwas im laufenden Stand, das in keinem festen Platz steht? */
const sOffen=()=>{const s=SIM||SAVE;return(s.cp>=0||!!s.intro||s.pro>0)&&s.time+(playing&&!SIM?time:0)-(s.ges||0)>20};
const sSchreib=(k,o)=>{try{localStorage.setItem(k,JSON.stringify(o));return true}catch(e){return false}};
let ohneUI=false;
function sBild(){try{ohneUI=true;draw();const q=$('c'),c=mk(300,150),x=c.getContext('2d'),a=q.width/q.height,h=q.height*.86,w=Math.min(q.width,h*2);x.filter='brightness(1.35)';x.drawImage(q,(q.width-w)/2,q.height*.07,w,h,0,0,300,150);return c.toDataURL('image/jpeg',.7)}catch(e){return null}finally{ohneUI=false}}
const sSpielt=()=>playing&&(STORY()||ROOM==='prolog'&&!PRAC);
function sBildAuto(){if(sSpielt()&&!SIM)sSchreib('ed-bild',{b:sBild()})}
function sSichern(i,bild){const im=sSpielt(),s={...SAVE,ort:undefined,time:SAVE.time+(im?time:0),wann:Date.now(),bild};delete s.ges;delete s.pos;
 if(im){const kampf=boss&&!['sleep','dead'].includes(boss.st);if(!kampf&&!ended&&!P.dead&&!LV.r2&&(ROOM!=='prolog'||BARE&&!frozen))s.pos={r:ROOM,x:Math.round(P.safe.x),y:Math.round(P.safe.y*10)/10};if(ROOM!=='prolog'&&area?.n)s.ort=area.n}
 if(!sSchreib(sKey(i),s))return false;if(!SIM){SAVE.ges=s.time;sSchreib('glutschal-save',{...SAVE,time:s.time,ges:s.time})}return true}
function sLaden(i){const s=sLies(i);if(!s)return;const f=()=>{SIM=null;if(i){delete s.bild;delete s.wann;delete s.ort;SAVE={...SAVE0,...s,broken:[...(s.broken||[])],bv:2,ges:s.time};sSchreib('ed-bild',{b:sLies(i).bild});sSchreib('glutschal-save',SAVE)}panel.hidden=true;start(sRaum(SAVE))};
 if($('title').hidden){boss=null;ended=0;outE=null;talk.on=frozen=false;f()}else{panel.hidden=true;leave(f)}}
const sFrei=()=>{for(let i=1;i<=PLAETZE;i++)if(!sLies(i))return i;return 0};
let sWahl=-1,sFrage='';
function standMenu(neu=true){const imSpiel=$('title').hidden,kann=imSpiel&&sSpielt();if(neu){sWahl=-1;sFrage='';standMenu.b=kann?sBild():null}panel.innerHTML='';panel.scrollTop=0;
 const hd=el('div','head stand',null,panel),h=el('h2','','Spielstände',hd),r=el('div','btns',null,hd),s=sWahl>=0?sLies(sWahl):null,mal=()=>standMenu(false);
 const kn=(t,f,frag)=>{if(sFrage&&sFrage!==t)return;const b=btn(r,t,()=>{if(frag&&sFrage!==t){sFrage=t;mal();return}sFrage='';f()});b.className='wood'+(sFrage===t?' ja':'');return b};
 const sichere=()=>{if(sSichern(sWahl,standMenu.b)){standMenu.neu=sWahl;sWahl=-1;mal();setTimeout(()=>{standMenu.neu=0},50)}else{h.textContent='Der Speicher ist voll'}};
 if(sWahl>=0){if(s&&(sWahl||!imSpiel))kn('Laden',()=>sLaden(sWahl),sWahl>0&&sOffen());if(kann&&sWahl)kn(s?'Überschreiben':'Speichern',sichere,!!s);if(!imSpiel&&!s&&sWahl)kn('Neues Spiel',()=>{panel.hidden=true;mainNav();neuesSpiel()});if(s&&sWahl)kn('Löschen',()=>{localStorage.removeItem(sKey(sWahl));sWahl=-1;mal()},true)}
 if(sFrage==='Laden')h.innerHTML='<small>Dein laufender Stand geht verloren.</small>';if(sFrage==='Löschen'||sFrage==='Überschreiben')h.innerHTML='<small>Platz '+sWahl+' wirklich '+sFrage.toLowerCase()+'?</small>';
 btn(r,sFrage?'Abbrechen':'Zurück',()=>{if(sFrage){sFrage='';mal();return}panel.hidden=true;if(imSpiel)pauseMenu()}).className='wood';
 const g_=el('div','plaetze',null,panel);for(let i=0;i<=PLAETZE;i++){const q=sLies(i),k=btn(g_,'',()=>{sFrage='';sWahl=sWahl===i?-1:i;mal()});k.className='platz'+(q?'':' leer')+(sWahl===i?' an':'')+(standMenu.neu===i&&i?' frisch':'');k.setAttribute('aria-pressed',sWahl===i);const b=el('div','bild',null,k);if(q?.bild)b.style.backgroundImage='url('+q.bild+')';el('i','',i?String(i):'Automatisch',b);if(q){el('b','',sOrt(q),k);el('small','',sKap(q)+', '+fmt(q.time||0),k);if(q.wann&&i)el('small','tag',sTag(q.wann),k)}else el('b','','Leer',k)}
 panel.hidden=false}
/* Neues Spiel: wer noch nicht gespeichert hat, kann das vorher tun */
function neuesSpiel(){if(!sOffen()){fresh();return}const n=sFrei();$('tsub').textContent='Dein laufender Stand ist noch nicht gespeichert.';nav([...(n?[['Speichern und neu beginnen',()=>{sSichern(n,load('ed-bild',null)?.b);fresh()},{main:1,sub:'Platz '+n}]]:[['Spielstände ansehen',()=>{mainNav();standMenu()},{main:1,sub:'Alle Plätze sind voll'}]]),['Ohne Speichern neu beginnen',fresh,{mood:3}]],mainNav);TM.mood=2}
