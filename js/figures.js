/* Figures animées des exercices (SVG généré, aucune image externe).
   Vue de profil : squelette calculé par angles + cinématique inverse pour les mains/pieds fixés.
   Vue de face : pour les mouvements latéraux. */
const G=172, L={torso:46,ua:26,fa:24,th:38,sh:36,neck:5,head:9};
const rad=d=>d*Math.PI/180, P=(p,a,l)=>[p[0]+l*Math.cos(rad(a)),p[1]-l*Math.sin(rad(a))];
function ik(a,t,l1,l2,bend){ // renvoie le coude/genou
 let dx=t[0]-a[0],dy=a[1]-t[1],d=Math.hypot(dx,dy);d=Math.min(d,l1+l2-0.01);d=Math.max(d,Math.abs(l1-l2)+0.01);
 const base=Math.atan2(dy,dx)*180/Math.PI,k=Math.acos((l1*l1+d*d-l2*l2)/(2*l1*d))*180/Math.PI;
 return P(a,base+bend*k,l1);
}
/* Poses de profil : hip, t (buste), jambe (th/sh ou f+kb), bras (ua/fa, rel = relatif au buste, ou h/hr+hb), leg2/arm2 optionnels */
const SIDE={
 curl:{a:{hip:[100,98],t:90,f:[100,172],kb:1,ua:-92,fa:-90},b:{hip:[100,98],t:90,f:[100,172],kb:1,ua:-95,fa:75}},
 pushdown:{a:{hip:[100,98],t:80,f:[100,172],kb:1,ua:-95,fa:10},b:{hip:[100,98],t:80,f:[100,172],kb:1,ua:-95,fa:-70}},
 ohTriceps:{a:{hip:[100,98],t:75,f:[112,172],kb:1,ua:85,fa:-120},b:{hip:[100,98],t:75,f:[112,172],kb:1,ua:80,fa:75}},
 ohPress:{seat:1,a:{hip:[92,136],t:90,th:0,sh:-90,ua:-55,fa:100},b:{hip:[92,136],t:90,th:0,sh:-90,ua:88,fa:90}},
 seatedPress:{seat:1,a:{hip:[90,136],t:95,th:0,sh:-90,ua:-165,fa:5},b:{hip:[90,136],t:95,th:0,sh:-90,ua:-2,fa:0}},
 inclinePress:{a:{hip:[122,120],t:150,th:-25,sh:-90,ua:-125,fa:62},b:{hip:[122,120],t:150,th:-25,sh:-90,ua:62,fa:60}},
 inclineCurl:{a:{hip:[122,122],t:130,th:-25,sh:-90,ua:-95,fa:-92},b:{hip:[122,122],t:130,th:-25,sh:-90,ua:-95,fa:70}},
 dips:{a:{hip:[100,82],t:90,th:-100,sh:-160,h:[102,84],hb:1},b:{hip:[98,102],t:78,th:-100,sh:-160,h:[102,84],hb:1}},
 dbRow:{a:{hip:[68,92],t:8,f:[62,172],kb:1,ua:-90,fa:-90},b:{hip:[68,92],t:8,f:[62,172],kb:1,ua:125,fa:-80}},
 seatedRow:{a:{hip:[62,150],t:88,th:3,sh:-5,ua:-8,fa:-3},b:{hip:[62,150],t:100,th:3,sh:-5,ua:-165,fa:5}},
 facePull:{a:{hip:[96,98],t:86,f:[92,172],kb:1,ua:8,fa:5},b:{hip:[96,98],t:86,f:[92,172],kb:1,ua:178,fa:70}},
 squat:{a:{hip:[100,98],t:88,f:[106,172],kb:1,hr:[-8,6],hb:-1},b:{hip:[78,128],t:52,f:[106,172],kb:1,hr:[-8,6],hb:-1}},
 legPress:{a:{hip:[100,142],t:128,f:[168,82],kb:1,ua:-60,fa:-20},b:{hip:[100,142],t:128,f:[140,100],kb:1,ua:-60,fa:-20}},
 legExt:{seat:1,a:{hip:[90,132],t:95,th:0,sh:-95,ua:-80,fa:-40},b:{hip:[90,132],t:95,th:0,sh:-2,ua:-80,fa:-40}},
 legCurl:{seat:1,a:{hip:[90,132],t:100,th:0,sh:-8,ua:-80,fa:-40},b:{hip:[90,132],t:100,th:0,sh:-110,ua:-80,fa:-40}},
 rdl:{a:{hip:[100,98],t:88,f:[104,172],kb:1,ua:-90,fa:-90},b:{hip:[84,100],t:18,f:[104,172],kb:1,ua:-90,fa:-90}},
 bulgarian:{a:{hip:[100,100],t:88,f:[128,172],kb:1,ua:-90,fa:-90,leg2:[58,132],kb2:-1},b:{hip:[94,126],t:84,f:[128,172],kb:1,ua:-90,fa:-90,leg2:[58,132],kb2:-1}},
 hipThrust:{a:{hip:[96,150],t:150,f:[140,172],kb:1,ua:-120,fa:-60},b:{hip:[100,118],t:176,f:[140,172],kb:1,ua:-120,fa:-60}},
 calf:{a:{hip:[100,98],t:90,f:[100,172],kb:1,toe:[114,172],ua:-92,fa:-90},b:{hip:[100,88],t:90,f:[100,162],kb:1,toe:[114,172],ua:-92,fa:-90}},
 cableCrunch:{a:{hip:[100,134],t:95,th:-90,sh:180,rel:1,ua:65,fa:170},b:{hip:[100,134],t:40,th:-90,sh:180,rel:1,ua:65,fa:170}},
 legRaise:{a:{hip:[100,102],t:90,th:-90,sh:-90,h:[100,8],hb:1},b:{hip:[96,100],t:96,th:10,sh:-40,h:[100,8],hb:1}},
 abWheel:{a:{hip:[60,134],t:62,th:-90,sh:180,ua:-80,fa:-80},b:{hip:[80,142],t:15,th:-127,sh:180,ua:-25,fa:-25}},
 bike:{a:{hip:[90,108],t:70,f:[112,158],kb:1,leg2:[112,130],kb2:1,h:[138,84],hb:-1},b:{hip:[90,108],t:70,f:[112,130],kb:1,leg2:[112,158],kb2:1,h:[138,84],hb:-1}},
};

/* Boxe : garde orthodoxe vue de profil (bras avant = proche, bras arrière = loin) */
const BG={hip:[100,100],t:86,f:[122,172],kb:1,leg2:[80,172],kb2:1,ua:-55,fa:105,ua2:-65,fa2:110};
const bx=(o)=>({...BG,...o});
Object.assign(SIDE,{
 bGuard:{a:bx({}),b:bx({hip:[100,104]})},
 bStep:{a:bx({hip:[94,100],f:[116,172],leg2:[74,172]}),b:bx({hip:[112,100],f:[134,172],leg2:[92,172]})},
 bJab:{a:bx({}),b:bx({t:82,ua:2,fa:2})},
 bCross:{a:bx({}),b:bx({hip:[104,100],t:76,ua2:0,fa2:0})},
 bHook:{a:bx({}),b:bx({t:80,ua:12,fa:175})},
 bHook2:{a:bx({}),b:bx({t:78,hip:[103,100],ua2:12,fa2:175})},
 bUpper:{a:bx({}),b:bx({hip:[100,108],ua:-35,fa:78})},
 bUpper2:{a:bx({}),b:bx({hip:[102,108],ua2:-35,fa2:78})},
 bBody:{a:bx({}),b:bx({hip:[104,114],t:70,ua2:-12,fa2:-10})},
 bLow:{a:bx({}),b:bx({t:100,leg2:[150,132],kb2:-1})},
 bMid:{a:bx({}),b:bx({t:104,leg2:[166,98],kb2:-1})},
 bTeep:{a:bx({}),b:bx({t:102,f:[160,104],kb:1})},
 bKnee:{a:bx({}),b:bx({t:98,leg2:[120,142],kb2:1,ua:-25,fa:-60,ua2:-30,fa2:-60})},
 bSlip:{a:bx({}),b:bx({hip:[104,104],t:68})},
 bRoll:{a:bx({}),b:bx({hip:[96,120],t:66})},
 bParry:{a:bx({}),b:bx({ua2:-45,fa2:60})},
 bCheck:{a:bx({}),b:bx({f:[126,136],kb:1})},
 bPull:{a:bx({}),b:bx({hip:[92,100],t:100,f:[116,172],leg2:[72,172]})},
 bBalance:{a:bx({f:[122,172]}),b:bx({f:[112,140],kb:1,t:90})},
});
/* Vue de face : a = écartement du bras (0 = le long du corps, 90 = horizontal, 180 = en haut), e = angle de l'avant-bras par rapport au bras, oy = décalage vertical */
const FRONT={
 latRaise:{a:{a:12,e:0,oy:0},b:{a:88,e:8,oy:0}},
 fly:{a:{a:115,e:-10,oy:0},b:{a:22,e:28,oy:0}},
 pulldown:{seat:1,a:{a:165,e:5,oy:0},b:{a:48,e:128,oy:0}},
 pullup:{hang:1,a:{a:168,e:2,oy:18},b:{a:52,e:125,oy:-4}},
 revFly:{a:{a:10,e:0,oy:0},b:{a:80,e:5,oy:0}},
};
const lerp=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>lerp(v,b[i],k)):(typeof a==='number'?a+(b-a)*k:a);
function mix(A,B,k){const o={};for(const key in A)o[key]=lerp(A[key],B[key],k);return o}

function sidePts(p){
 const hip=p.hip,sh=P(hip,p.t,L.torso),neck=P(sh,p.t,L.neck),head=P(neck,p.t,L.head);
 let knee,ank;
 if(p.f){knee=ik(hip,p.f,L.th,L.sh,p.kb);ank=p.f}else{knee=P(hip,p.th,L.th);ank=P(knee,p.sh,L.sh)}
 const toe=p.toe||[ank[0]+11,ank[1]];
 let elb,hand;
 if(p.h||p.hr){const t=p.h||[sh[0]+p.hr[0],sh[1]+p.hr[1]];elb=ik(sh,t,L.ua,L.fa,p.hb);hand=P(elb,Math.atan2(elb[1]-t[1],t[0]-elb[0])*180/Math.PI,L.fa)}
 else{const off=p.rel?p.t-90:0;elb=P(sh,p.ua+off,L.ua);hand=P(elb,p.fa+off,L.fa)}
 let knee2,ank2;if(p.leg2){knee2=ik(hip,p.leg2,L.th,L.sh,p.kb2);ank2=p.leg2}
 let elb2,hand2;if(p.ua2!=null){elb2=P(sh,p.ua2,L.ua);hand2=P(elb2,p.fa2,L.fa)}
 return{hip,sh,head,knee,ank,toe,elb,hand,knee2,ank2,elb2,hand2};
}
const ln=(a,b,w,c)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const ci=(p,r,f,s)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="${f}"${s?` stroke="${s}" stroke-width="2"`:''}/>`;
let BODY='#f4f4f6',FAR='#7d8794',EQ='#4a4a58',ACC='#ff1f3d',GLOVE2='#8e1424';
function figTheme(b){if(b){BODY='#f5ecd9';FAR='#8c7c62';EQ='#4d4232';ACC='#c8161e';GLOVE2='#6e0f14'}else{BODY='#f4f4f6';FAR='#7d8794';EQ='#4a4a58';ACC='#ff1f3d';GLOVE2='#8e1424'}}
function propSide(pr,q,pat){
 let s='';const h=q.hand;
 if(pr==='db'||pr==='goblet')s+=ln([h[0]-7,h[1]],[h[0]+7,h[1]],3,EQ)+ci([h[0]-7,h[1]],5,ACC)+ci([h[0]+7,h[1]],5,ACC);
 if(pr==='handle')s+=ci(h,4,ACC);
 if(pr==='gloves')s+=ci(h,7,ACC);
 if(pr==='barBack'||pr==='barHip'){const c=pr==='barBack'?[q.sh[0]-2,q.sh[1]+3]:[q.hip[0],q.hip[1]-8];s+=ci(c,15,'none',ACC)+ci(c,3,ACC)}
 if(pr==='cableHi')s+=ln([150,4],h,1.5,ACC)+ci([150,4],4,EQ);
 if(pr==='cableLo')s+=ln(pat==='ohTriceps'?[30,166]:[150,166],h,1.5,ACC)+ci(pat==='ohTriceps'?[30,166]:[150,166],4,EQ);
 if(pr==='cableMid')s+=ln([195,pat==='facePull'?50:140],h,1.5,ACC)+ci([195,pat==='facePull'?50:140],4,EQ);
 if(pr==='bars')s+=ln([78,86],[134,86],5,EQ)+ln([126,86],[126,172],3,EQ);
 if(pr==='barHi')s+=ln([60,h[1]],[140,h[1]],4,ACC);
 if(pr==='sled'){const d=[q.ank[0]-q.hip[0],q.ank[1]-q.hip[1]],n=Math.hypot(...d),u=[-d[1]/n*20,d[0]/n*20];s+=ln([q.ank[0]+u[0],q.ank[1]+u[1]],[q.ank[0]-u[0],q.ank[1]-u[1]],6,ACC)}
 if(pr==='wheel')s+=ci([h[0],h[1]+2],8,'none',ACC);
 if(pr==='bike')s+=ci([112,144],15,'none',EQ)+ln([90,112],[112,144],3,EQ)+ln([138,84],[120,144],3,EQ);
 return s;
}
function env(pat){
 const t={ohPress:'b',seatedPress:'s',legExt:'s',legCurl:'s'};
 if(t[pat]==='b')return ln([80,138],[120,138],5,EQ)+ln([84,138],[82,70],5,EQ)+ln([100,138],[100,172],4,EQ);
 if(t[pat]==='s')return ln([72,138],[118,138],5,EQ)+ln([76,138],[74,80],5,EQ)+ln([96,138],[96,172],4,EQ);
 if(pat==='inclinePress'||pat==='inclineCurl'){const a=pat==='inclinePress'?150:130,s=[122,126],e=P(s,a,60);return ln([s[0]+10,s[1]],s,5,EQ)+ln(s,e,5,EQ)+ln([118,128],[118,172],4,EQ)}
 if(pat==='dbRow')return`<rect x="96" y="120" width="60" height="8" rx="3" fill="${EQ}"/>`+ln([126,128],[126,172],4,EQ);
 if(pat==='seatedRow')return ln([40,152],[110,152],5,EQ)+ln([130,130],[130,165],5,EQ);
 if(pat==='bulgarian')return`<rect x="40" y="134" width="38" height="8" rx="3" fill="${EQ}"/>`+ln([59,142],[59,172],4,EQ);
 if(pat==='hipThrust')return`<rect x="20" y="124" width="48" height="10" rx="3" fill="${EQ}"/>`+ln([44,134],[44,172],4,EQ);
 if(pat==='legPress')return ln([60,150],[120,150],5,EQ)+ln([66,150],[44,96],5,EQ);
 if(pat==='calf')return`<rect x="96" y="172" width="30" height="0" />`;
 return '';
}
function drawSide(pat,k,prop){
 const d=SIDE[pat],p=mix(d.a,d.b,k),q=sidePts(p);
 let s=`<line x1="0" y1="${G+1}" x2="200" y2="${G+1}" stroke="#2a313b" stroke-width="2"/>`+env(pat);
 if(q.knee2)s+=ln(q.hip,q.knee2,7,FAR)+ln(q.knee2,q.ank2,6,FAR)+ln(q.ank2,[q.ank2[0]+10,q.ank2[1]],4,FAR);
 if(q.elb2)s+=ln(q.sh,q.elb2,6,FAR)+ln(q.elb2,q.hand2,5,FAR)+(prop==='gloves'?ci(q.hand2,6.5,GLOVE2):'');
 s+=ln(q.hip,q.knee,8,BODY)+ln(q.knee,q.ank,7,BODY)+ln(q.ank,q.toe,5,BODY);
 s+=ln(q.hip,q.sh,10,BODY)+ci(q.head,L.head,BODY);
 s+=ln(q.sh,q.elb,9,'#1b2027')+ln(q.elb,q.hand,8,'#1b2027')+ln(q.sh,q.elb,6,BODY)+ln(q.elb,q.hand,5,BODY);
 return s+propSide(prop,q,pat);
}
function drawFront(pat,k,prop){
 const d=FRONT[pat],p=mix(d.a,d.b,k),oy=p.oy+(d.hang?0:0);
 const sy=58+oy,hipy=106+oy,cx=100;
 let s=`<line x1="0" y1="${G+1}" x2="200" y2="${G+1}" stroke="#2a313b" stroke-width="2"/>`;
 if(d.seat)s+=`<rect x="78" y="${hipy+4}" width="44" height="8" rx="3" fill="${EQ}"/>`+ln([100,hipy+12],[100,172],4,EQ);
 s+=ln([cx,sy],[cx,hipy],12,BODY)+ln([cx-14,sy],[cx+14,sy],8,BODY)+ci([cx,sy-16],L.head,BODY);
 const legs=d.seat?[[cx-10,hipy],[cx-22,hipy+2],[cx-22,172]]:d.hang?[[cx-7,hipy],[cx-8,hipy+38],[cx-8,hipy+72]]:[[cx-8,hipy],[cx-11,hipy+33],[cx-12,172]];
 [1,-1].forEach(m=>{const X=v=>cx+(v-cx)*m;
  s+=ln([X(legs[0][0]),legs[0][1]],[X(legs[1][0]),legs[1][1]],8,BODY)+ln([X(legs[1][0]),legs[1][1]],[X(legs[2][0]),legs[2][1]],7,BODY);
  const shp=[cx+14*m,sy],u=-90+p.a,el=P([0,0],u,L.ua),e2=[shp[0]+el[0]*m,shp[1]+el[1]],fo=P([0,0],u+p.e,L.fa),h=[e2[0]+fo[0]*m,e2[1]+fo[1]];
  s+=ln(shp,e2,6,BODY)+ln(e2,h,5,BODY);
  if(prop==='db')s+=ln([h[0],h[1]-6],[h[0],h[1]+6],3,EQ)+ci([h[0],h[1]-6],4,ACC)+ci([h[0],h[1]+6],4,ACC);
  if(prop==='cableHi')s+=ln([100+88*m,4],h,1.5,ACC);
  if(prop==='cableLo'&&m===1)s+=ln([60,166],h,1.5,ACC);
  if(prop==='handle')s+=ci(h,4,ACC);
  if(prop==='barHi'&&m===1)s+=ln([h[0]+8,h[1]],[cx-(h[0]-cx)-8,h[1]],4,ACC);
 });
 return s;
}
function figSVG(exId,cls){return `<svg class="fig ${cls||''}" viewBox="0 0 200 180" data-ex="${exId}"></svg>`}
function renderFig(svg,k){
 const e=EX[svg.dataset.ex]||(typeof TECH!=='undefined'&&TECH[svg.dataset.ex]);if(!e)return;
 svg.innerHTML=FRONT[e.p]?drawFront(e.p,k,e.prop):SIDE[e.p]?drawSide(e.p,k,e.prop):'';
}
let figT0=performance.now();
function animFigs(now){
 const k=(1-Math.cos((now-figT0)/2600*2*Math.PI))/2;
 document.querySelectorAll('svg.fig').forEach(s=>{if(s.dataset.static)return;const r=s.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)renderFig(s,k)});
 requestAnimationFrame(animFigs);
}
requestAnimationFrame(animFigs);

/* Carte des muscles : face + dos */
const MFRONT={delt_a:[[70,52,9,8],[130,52,9,8]],delt_l:[[63,56,6,9],[137,56,6,9]],pecs:[[88,66,13,9],[112,66,13,9]],biceps:[[64,78,6,12],[136,78,6,12]],
 avbras:[[60,104,5,13],[140,104,5,13]],abdos:[[100,96,11,20]],obliques:[[84,100,5,13],[116,100,5,13]],quadris:[[89,146,9,22],[111,146,9,22]],mollets:[[88,192,5,14],[112,192,5,14]],cardio:[[100,70,8,8]]};
const MBACK={trapezes:[[100,58,18,10]],delt_p:[[70,54,9,8],[130,54,9,8]],dos:[[86,82,11,16],[114,82,11,16]],triceps:[[64,80,6,12],[136,80,6,12]],
 lombaires:[[100,104,10,8]],fessiers:[[90,124,11,10],[110,124,11,10]],ischios:[[89,152,9,20],[111,152,9,20]],mollets:[[88,190,7,14],[112,190,7,14]],avbras:[[60,104,5,13],[140,104,5,13]]};
function bodyOutline(){return `<circle cx="100" cy="24" r="12" fill="#232a33"/><path d="M76 44h48l12 10 6 60h-10l-6-46-2 48 4 64-2 40h-12l-4-50-2 50h-12l-4-40 4-64-2-48-6 46h-10l6-60z" fill="#232a33"/>`}
function muscleMap(m,s){
 const draw=(map)=>Object.entries(map).map(([k,list])=>list.map(([x,y,rx,ry])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${m.includes(k)?ACC:s.includes(k)?'#6e1020':'#323b47'}"/>`).join('')).join('');
 return `<div class="mmap"><svg viewBox="40 0 120 230">${bodyOutline()}${draw(MFRONT)}</svg><svg viewBox="40 0 120 230">${bodyOutline()}${draw(MBACK)}</svg></div>`;
}
