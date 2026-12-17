/* ===== Espace boxe : au jardin (gants, protège-tibias, tapis, sac) ===== */
const TECH={
 garde:{n:'Garde',cat:'Base',p:'bGuard',prop:'gloves',say:'garde',c:['Pied avant vers la cible, pied arrière à 45°, écartement des épaules','Poids réparti, genoux souples, talon arrière légèrement levé','Poings aux pommettes, coudes contre les côtes, menton rentré'],e:['Menton levé','Mains qui tombent après chaque coup']},
 avance:{n:'Pas avant',cat:'Déplacement',p:'bStep',prop:'gloves',say:'avance',c:['Le pied avant part en premier, l’arrière suit de la même distance','Ne croise jamais les pieds','Garde en place pendant le pas'],e:['Sautiller sans contrôle','Pieds qui se rapprochent']},
 recule:{n:'Pas arrière',cat:'Déplacement',p:'bPull',prop:'gloves',say:'recule',c:['Le pied arrière part en premier','Petits pas, reste en équilibre'],e:['Reculer en ligne droite trop longtemps']},
 gauche:{n:'Pas à gauche',cat:'Déplacement',p:'bStep',prop:'gloves',say:'gauche',c:['Le pied gauche part en premier','Garde l’écartement des pieds'],e:['Croiser les pieds']},
 droite:{n:'Pas à droite',cat:'Déplacement',p:'bStep',prop:'gloves',say:'droite',c:['Le pied droit part en premier','Reste face à la cible'],e:['Croiser les pieds']},
 pivot:{n:'Pivot',cat:'Déplacement',p:'bStep',prop:'gloves',say:'pivot',c:['Tourne sur la pointe du pied avant','Le pied arrière balaye un quart de cercle','Sert à sortir de l’axe et à changer d’angle'],e:['Pivoter sur le talon']},
 jab:{n:'Jab (1)',cat:'Poings',p:'bJab',prop:'gloves',say:'jab',c:['Bras avant qui se tend droit, poing qui tourne en fin de course','L’épaule avant monte pour protéger le menton','Retour aussi vite que l’aller'],e:['Armer (reculer le poing avant de frapper)','Laisser tomber la main arrière']},
 cross:{n:'Direct arrière (2)',cat:'Poings',p:'bCross',prop:'gloves',say:'direct',c:['La puissance part du pied arrière : pivote dessus','Hanche et épaule tournent ensemble','Main avant reste collée au visage'],e:['Pencher le buste au-delà du genou avant']},
 crochet:{n:'Crochet avant (3)',cat:'Poings',p:'bHook',prop:'gloves',say:'crochet',c:['Coude à hauteur du poing, bras à 90°','Rotation du pied avant et de la hanche','Court et serré, pas de grand geste'],e:['Ouvrir le bras (coup en « gifle »)']},
 crochet2:{n:'Crochet arrière (4)',cat:'Poings',p:'bHook2',prop:'gloves',say:'crochet arrière',c:['Pivote sur le pied arrière','Coude levé, poing à hauteur du menton adverse'],e:['Baisser la garde avant']},
 upper:{n:'Uppercut avant (5)',cat:'Poings',p:'bUpper',prop:'gloves',say:'uppercut',c:['Fléchis légèrement les genoux, pousse avec les jambes','Poing qui monte paume vers toi','Reste court, ne descends pas le bras'],e:['Armer en baissant la main']},
 upper2:{n:'Uppercut arrière (6)',cat:'Poings',p:'bUpper2',prop:'gloves',say:'uppercut arrière',c:['Rotation de la hanche arrière vers l’avant','Le poing monte au centre'],e:['Se pencher en arrière']},
 corps:{n:'Direct au corps',cat:'Poings',p:'bBody',prop:'gloves',say:'au corps',c:['Descends avec les jambes, pas en pliant le dos','Tête hors de l’axe, garde haute'],e:['Baisser la tête en avant']},
 low:{n:'Low kick',cat:'Jambes',p:'bLow',prop:'gloves',say:'low kick',c:['Pivote sur le pied d’appui, talon vers la cible','Frappe avec le tibia, sur la cuisse du sac','Bras opposé qui balance pour l’équilibre, l’autre en garde'],e:['Frapper avec le pied','Ne pas pivoter le pied d’appui']},
 middle:{n:'Middle kick',cat:'Jambes',p:'bMid',prop:'gloves',say:'middle',c:['Même mécanique que le low, à hauteur des côtes','La hanche passe au travers de la cible'],e:['Lever la jambe sans tourner la hanche']},
 teep:{n:'Teep (coup de pied direct)',cat:'Jambes',p:'bTeep',prop:'gloves',say:'tip',c:['Monte le genou puis pousse avec la plante du pied','Sert à repousser et garder la distance','Hanche vers l’avant à l’impact'],e:['Taper avec les orteils']},
 genou:{n:'Genou',cat:'Jambes',p:'bKnee',prop:'gloves',say:'genou',c:['Hanche vers l’avant, monte sur la pointe du pied d’appui','Mains qui tirent la cible vers le bas'],e:['Se pencher en arrière']},
 slip:{n:'Esquive rotative (slip)',cat:'Défense',p:'bSlip',prop:'gloves',say:'esquive',c:['Petite rotation du buste, la tête sort de l’axe de quelques centimètres','Les genoux fléchissent légèrement','Reviens en position pour contrer'],e:['Esquiver trop large','Quitter la cible des yeux']},
 roll:{n:'Rouler sous le crochet',cat:'Défense',p:'bRoll',prop:'gloves',say:'rouler',c:['Fléchis les jambes et dessine un U avec la tête','Garde haute, yeux sur l’adversaire','Ressors du côté opposé, prêt à contrer'],e:['Se pencher en avant avec le dos']},
 parade:{n:'Parade',cat:'Défense',p:'bParry',prop:'gloves',say:'parade',c:['Petite tape de la main arrière qui dévie le jab','Geste court, la main revient tout de suite'],e:['Aller chercher le coup trop loin']},
 bloque:{n:'Blocage (garde haute)',cat:'Défense',p:'bGuard',prop:'gloves',say:'bloque',c:['Gants collés au front, coudes serrés','Encaisse sur les avant-bras, pas sur le visage'],e:['Fermer les yeux']},
 check:{n:'Check (blocage tibia)',cat:'Défense',p:'bCheck',prop:'gloves',say:'check',c:['Lève le genou avant, tibia vers l’extérieur','Le tibia rencontre le low kick adverse','Repose vite le pied en garde'],e:['Lever la jambe trop tard']},
 recul:{n:'Recul (pull back)',cat:'Défense',p:'bPull',prop:'gloves',say:'recule',c:['Le poids passe sur la jambe arrière','Le buste recule juste assez pour faire manquer le coup'],e:['Lever le menton en reculant']},
 equilibre:{n:'Équilibre sur une jambe',cat:'Base',p:'bBalance',prop:'gloves',say:'équilibre',c:['Genou levé, garde en place, 20 à 30 secondes','Change de jambe','Version dure : yeux fermés'],e:['Se pencher pour compenser']},
};
const TCATS=['Base','Déplacement','Poings','Jambes','Défense'];
/* Combinaisons par niveau */
const CB={
 pieds:[['avance'],['recule'],['gauche'],['droite'],['pivot'],['avance','recule'],['gauche','pivot']],
 n1:[['jab'],['jab','jab'],['jab','cross'],['jab','cross','crochet'],['cross','crochet','cross'],['jab','jab','cross']],
 n2:[['jab','cross','crochet','cross'],['jab','corps','crochet'],['jab','cross','upper2'],['upper','crochet','cross'],['crochet','crochet2'],['jab','cross','crochet','crochet2']],
 def:[['slip','cross'],['roll','crochet'],['jab','cross','slip','cross'],['parade','cross'],['jab','recul','cross'],['slip','slip','crochet'],['bloque','crochet','cross']],
 jambes:[['jab','cross','low'],['teep'],['jab','middle'],['check','cross'],['jab','cross','crochet','low'],['genou'],['teep','cross'],['low','cross']],
};
/* Séances (rotation). r : rounds [focus, combos, durée s, repos s, appel toutes les x–y s] */
const BS=[
 {id:'fond',n:'Fondations',d:'Garde, déplacements, jab-direct',lieu:'Tapis + sac',r:[['Garde et déplacements, sans frapper','pieds',120,60,[3,5]],['Jab en se déplaçant','n1j',120,60,[3,5]],['Jab-direct dans le vide','n1',120,60,[4,6]],['Au sac : jab-direct propres','n1',120,60,[4,6]],['Au sac : 1-2-3','n1',120,60,[3,5]],['Au sac : libre, reste en garde','',120,0,null]],fin:'3 × 15 pompes, 3 × 30 s de gainage'},
 {id:'combos',n:'Combos au sac',d:'Enchaînements et puissance',lieu:'Sac',r:[['Shadow : échauffe les combos','n1',120,60,[4,6]],['Sac : combos annoncés','mix12',120,60,[3,5]],['Sac : combos annoncés','mix12',120,60,[3,5]],['Sac : puissance, 1 combo, reset','mix12',120,60,[5,7]],['Sac : vitesse, mains rapides','n1',120,60,[2,4]],['Tempête : frappe sans arrêt','',60,0,null]],fin:'3 × 12 pompes diamant, 3 × 20 relevés de genoux'},
 {id:'def',n:'Défense & contres',d:'Esquiver, rouler, contrer',lieu:'Tapis',r:[['Garde et déplacements','pieds',120,60,[3,5]],['Esquives seules : slip gauche/droite','defs',120,60,[3,4]],['Esquive puis contre','def',120,60,[3,5]],['Esquive puis contre','def',120,60,[3,5]],['Mélange attaque et défense','mixdef',120,60,[3,5]],['Libre : jamais deux coups sans bouger la tête','',120,0,null]],fin:'3 × 30 s de squats sautés, 3 × 30 s de gainage latéral'},
 {id:'jambes',n:'Jambes & pieds',d:'Low, middle, teep, check',lieu:'Sac',r:[['Shadow : low kicks lents, technique','jk',120,60,[4,6]],['Sac : jab-direct-low','jambes',120,60,[4,6]],['Sac : teep et genoux','jambes',120,60,[4,6]],['Check puis contre','jambes',120,60,[4,6]],['Sac : mélange poings et pieds','mixall',120,60,[3,5]],['Libre au sac','',120,0,null]],fin:'Équilibre : 3 × 30 s par jambe, garde en place'},
 {id:'agil',n:'Équilibre & agilité',d:'Appuis, pivots, équilibre',lieu:'Tapis',r:[['Déplacements annoncés','pieds',120,45,[2,3]],['Déplacements + jab','pj',120,45,[2,4]],['Équilibre sur une jambe (change à mi-round)','',120,45,null],['Pivots et sorties d’angle','pv',120,45,[2,4]],['Déplacements + combos','mixp',120,45,[2,4]],['Shadow libre léger','',120,0,null]],fin:'3 × 10 fentes sautées, 3 × 20 s de planche'},
 {id:'duo',n:'Avec ton ami',d:'Réflexes, défense, sparring léger',lieu:'À deux',duo:true,r:[['Touche-épaules : touche-le, protège les tiennes','',90,45,null],['Il lance des jabs lents : parade ou esquive, puis 2','',120,60,null],['Il lance des crochets lents : roule et contre','',120,60,null],['Inversez les rôles','',120,60,null],['Il tient le sac : combos annoncés','mix12',120,60,[3,5]],['Sparring technique à 30 %, pas de tête au début','',120,0,null]],fin:'Protège-dents obligatoire pour le sparring. On touche, on ne cogne pas.'},
];
function pool(key,lvl){
 const p={pieds:CB.pieds,n1:CB.n1,n1j:[['jab'],['jab','jab'],['avance','jab'],['jab','recule']],defs:[['slip'],['slip','slip'],['roll'],['recul']],def:CB.def,jk:[['low'],['teep'],['check']],jambes:CB.jambes,pj:[...CB.pieds,['jab'],['avance','jab']],pv:[['pivot'],['jab','pivot'],['gauche','pivot'],['droite','pivot']],
  mix12:lvl>=2?[...CB.n1,...CB.n2]:CB.n1,mixdef:[...CB.n1,...CB.def],mixall:[...CB.n1,...CB.jambes,...(lvl>=2?CB.n2:[])],mixp:[...CB.pieds,...CB.n1]}[key];
 return p||[];
}
const bLevel=()=>{const n=(st.blog||[]).length;return n<8?1:n<20?2:3};
const LVL={1:'Niveau 1 · Fondations',2:'Niveau 2 · Combos',3:'Niveau 3 · Combat'};
const cbTxt=c=>c.map(t=>TECH[t].n.replace(/ \(.*\)/,'')).join(' · ');
const cbNum=c=>c.map(t=>({jab:'1',cross:'2',crochet:'3',crochet2:'4',upper:'5',upper2:'6'}[t]||null)).every(Boolean)?c.map(t=>({jab:'1',cross:'2',crochet:'3',crochet2:'4',upper:'5',upper2:'6'}[t])).join('-'):'';
const bMin=s=>Math.round((300+s.r.reduce((a,r)=>a+r[2]+r[3],0)+240)/60);

/* ===== Lecteur de séance (rounds) ===== */
let BR=null;
function say(t){if(st.voice===false||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';u.rate=1.15;const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.startsWith('fr'));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
function bell(n){try{audio();for(let i=0;i<n;i++){const t=actx.currentTime+i*.35,o=actx.createOscillator(),g=actx.createGain();o.type='triangle';o.frequency.value=1250;o.connect(g);g.connect(actx.destination);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+1.1);o.start(t);o.stop(t+1.2)}}catch(e){}}
function clap(){try{audio();[0,.15,.3].forEach(d=>{const t=actx.currentTime+d,o=actx.createOscillator(),g=actx.createGain();o.type='square';o.frequency.value=600;o.connect(g);g.connect(actx.destination);g.gain.setValueAtTime(.15,t);g.gain.exponentialRampToValueAtTime(.001,t+.08);o.start(t);o.stop(t+.1)})}catch(e){}}
function bPhases(s){
 const ph=[{k:'warm',dur:300,txt:'Échauffement',sub:'1 min montées de genoux · 1 min rotations bras/épaules/hanches · 1 min pas chassés · 2 min shadow très léger'}];
 s.r.forEach((r,i)=>{ph.push({k:'round',i,dur:r[2],txt:`Round ${i+1}/${s.r.length}`,sub:r[0],pool:r[1],call:r[4]});if(r[3])ph.push({k:'rest',dur:r[3],txt:'Repos',sub:`Ensuite : ${s.r[i+1]?s.r[i+1][0]:'finisher'}`})});
 ph.push({k:'fin',dur:240,txt:'Finisher',sub:s.fin});
 return ph;
}
function bStart(i){
 audio();if(window.speechSynthesis){try{speechSynthesis.speak(new SpeechSynthesisUtterance(''))}catch(e){}}
 const s=BS[i];BR={si:i,ph:bPhases(s),pi:0,t0:Date.now(),end:0,paused:0,call:null,nextCall:0,done:0};
 bEnter();wake(true);stack=[{v:'home'},{v:'bsess'}];render(true);
 clearInterval(BR.iv);BR.iv=setInterval(bTick,100);
}
function bEnter(){const p=BR.ph[BR.pi];BR.end=Date.now()+p.dur*1000;BR.call=null;BR.warned=false;BR.nextCall=Date.now()+2500;
 if(p.k==='round'){bell(1);say(p.sub)}else if(p.k==='rest'){bell(3);say('Repos. '+p.sub)}else if(p.k==='fin'){bell(3);say('Finisher. '+p.sub)}else say('Échauffement')}
function bTick(){
 if(!BR||BR.paused)return;const p=BR.ph[BR.pi],now=Date.now(),r=(BR.end-now)/1000;
 if(p.k==='round'&&p.call&&p.pool&&now>=BR.nextCall&&r>2){const pl=pool(p.pool,bLevel());if(pl.length){let c;do{c=pl[Math.floor(Math.random()*pl.length)]}while(pl.length>1&&BR.call&&c===BR.call);BR.call=c;BR.callT=now;say(c.map(t=>TECH[t].say).join(', '));
  BR.nextCall=now+1000*(p.call[0]+Math.random()*(p.call[1]-p.call[0]))}}
 if(p.k==='round'&&r<=10&&!BR.warned){BR.warned=true;clap()}
 if(r<=0){if(p.k==='round')BR.done++;if(BR.pi<BR.ph.length-1){BR.pi++;bEnter()}else return bFinish()}
 bPaint();
}
function bPaint(){
 const el=$('#bx');if(!el||!BR)return;const p=BR.ph[BR.pi],r=BR.paused?BR.left:Math.max(0,(BR.end-Date.now())/1000);
 el.className='bx '+p.k+(BR.paused?' paused':'')+(p.k==='round'&&r<=10?' hot':'');$('#bxP').textContent=p.txt;$('#bxS').textContent=p.sub;
 if(BR.lastPi!==BR.pi){BR.lastPi=BR.pi;document.querySelectorAll('.phs i').forEach((x,k)=>{x.classList.toggle('past',k<BR.pi);x.classList.toggle('now',k===BR.pi)})}
 $('#bxT').textContent=fmt(Math.ceil(r));
 $('#bxR').style.width=(100*(1-r/p.dur))+'%';
 const fresh=BR.call&&Date.now()-BR.callT<2500;
 $('#bxC').innerHTML=p.k==='round'&&BR.call?`<b class="${fresh?'fresh':''}">${esc(cbNum(BR.call)||cbTxt(BR.call))}</b>${cbNum(BR.call)?`<span>${esc(cbTxt(BR.call))}</span>`:''}`:'';
}
function bPause(){if(!BR)return;if(BR.paused){BR.end=Date.now()+BR.left*1000;BR.paused=0;BR.nextCall=Date.now()+1500}else{BR.left=Math.max(0,(BR.end-Date.now())/1000);BR.paused=1;if(window.speechSynthesis)speechSynthesis.cancel()}render()}
function bSkip(d){if(!BR)return;const p=BR.ph[BR.pi];if(d>0&&p.k==='round')BR.done++;BR.pi=Math.max(0,Math.min(BR.ph.length-1,BR.pi+d));BR.paused=0;bEnter();render()}
function bFinish(){if(!BR)return;clearInterval(BR.iv);bell(3);say('Séance terminée. Bravo.');wake(false);
 st.blog=st.blog||[];st.blog.push({t0:BR.t0,si:BR.free?-1:BR.si,min:Math.max(1,Math.round((Date.now()-BR.t0)/60000)),rounds:BR.done});if(!BR.free)st.bnext=(BR.si+1)%BS.length;save();
 const n=st.blog.length-1;BR=null;stack=[{v:'home'},{v:'bdone',a:n}];render(true)}
function bQuit(){sheet(`<h3>Arrêter la séance ?</h3><p class="mut">Les rounds faits seront enregistrés.</p><button class="btn acc full" onclick="closeModal();bFinish()">Arrêter et enregistrer</button><div style="height:8px"></div><button class="btn full" onclick="closeModal();clearInterval(BR.iv);BR=null;wake(false);tab('home')">Arrêter sans enregistrer</button><div style="height:8px"></div><button class="btn full ghost" onclick="closeModal()">Continuer</button>`)}

/* ===== Minuteur libre ===== */
function freeStart(){const R=+$('#fr').value||3,D=+$('#fd').value||3,P=+$('#fp').value||1,C=$('#fc').value;
 BS.push({id:'free',n:'Minuteur libre',d:'',lieu:'',tmp:true,r:Array.from({length:R},(_,i)=>['Round libre'+(C?' · combos annoncés':''),C,D*60,i<R-1?P*60:0,C?[3,5]:null]),fin:'Étirements'});
 const i=BS.length-1;bStart(i);BS.splice(i,1);BR.si=0;BR.free=1}

/* ===== Vues boxe ===== */
/* ===== Tes 4 piliers ===== */
const PIL={att:'Attaque',def:'Défense',agi:'Agilité',equ:'Équilibre'};
const PW={fond:{att:1,agi:1,equ:1,def:0.5},combos:{att:3,agi:0.5},def:{def:3,agi:1},jambes:{att:2,equ:2},agil:{agi:3,equ:2},duo:{def:2,att:1,agi:1},free:{att:1,agi:0.5}};
function pilXP(){const x={att:0,def:0,agi:0,equ:0};(st.blog||[]).forEach(l=>{const w=PW[l.si>=0&&BS[l.si]?BS[l.si].id:'free']||{};for(const k in w)x[k]+=w[k]*(l.rounds||0)});return x}
const pLvl=xp=>1+Math.floor(Math.sqrt(xp/10)),pNext=L=>10*L*L,pBase=L=>10*(L-1)*(L-1);
const RANKS=[[0,'Recrue'],[20,'Apprenti'],[60,'Amateur'],[150,'Compétiteur'],[300,'Combattant'],[600,'Champion']];
function rank(){const r=(st.blog||[]).reduce((a,l)=>a+(l.rounds||0),0);let i=0;RANKS.forEach((x,k)=>{if(r>=x[0])i=k});return{r,name:RANKS[i][1],next:RANKS[i+1],i}}
function weakest(){const x=pilXP();return Object.keys(PIL).sort((a,b)=>x[a]-x[b])[0]}
function recommend(){const w=weakest(),last=(st.blog||[]).slice(-1)[0];let best=0,bv=-1;BS.forEach((s,i)=>{if(s.tmp)return;let v=(PW[s.id][w]||0)-(last&&last.si===i?5:0)-(s.duo?0.5:0);if(v>bv){bv=v;best=i}});return best}
function radar(x,size){const L={};let mx=3;for(const k in PIL){L[k]=pLvl(x[k])+Math.min(.99,(x[k]-pBase(pLvl(x[k])))/(pNext(pLvl(x[k]))-pBase(pLvl(x[k]))));mx=Math.max(mx,Math.ceil(L[k]))}
 const c=100,R=72,ax={att:-90,agi:0,def:90,equ:180},pt=(k,v)=>[c+R*v/mx*Math.cos(ax[k]*Math.PI/180),c+R*v/mx*Math.sin(ax[k]*Math.PI/180)];
 const ring=f=>Object.keys(ax).map(k=>pt(k,mx*f).join(',')).join(' ');
 return`<svg viewBox="-34 -6 268 212" style="width:${size||'100%'};display:block;margin:auto">${[.25,.5,.75,1].map(f=>`<polygon points="${ring(f)}" fill="none" stroke="#3a3122" stroke-width="1"/>`).join('')}
 ${Object.keys(ax).map(k=>`<line x1="100" y1="100" x2="${pt(k,mx)[0]}" y2="${pt(k,mx)[1]}" stroke="#3a3122"/>`).join('')}
 <polygon points="${Object.keys(ax).map(k=>pt(k,Math.max(.35,L[k])).join(',')).join(' ')}" fill="rgba(224,177,74,.28)" stroke="#e0b14a" stroke-width="2.5" style="filter:drop-shadow(0 0 6px rgba(224,177,74,.7))"/>
 ${Object.keys(ax).map(k=>{const p=pt(k,mx*1.22);return`<text x="${p[0]}" y="${p[1]+4}" text-anchor="middle" font-family="Anton,Oswald,sans-serif" font-size="11" letter-spacing="1" fill="#f5ecd9">${PIL[k].toUpperCase()}</text>`}).join('')}</svg>`}
const QUOTES=['La défense gagne les combats.','Les jambes d’abord, les poings ensuite.','Chaque round compte.','Reste calme, reste en garde.','Le travail bat le talent.','Bouge la tête, toujours.'];
const BTABS=[['home','Ring','M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z'],['btechs','Techniques','M7 4h7a4 4 0 0 1 4 4v3a3 3 0 0 1-3 3H7zM7 14v6h8v-6M7 4v10'],['bfree','Minuteur','M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 10v4l2 2M10 2h4'],['bfiche','Fiche','M4 4h16v16H4zM8 9h8M8 13h8M8 17h5']];

/* ===== Ring (accueil boxe) ===== */
V.boxe=()=>{
 const i=recommend(),s=BS[i],bl=st.blog||[],ws=weekStart(Date.now()),wk=bl.filter(l=>l.t0>=ws).length,w=weakest(),rk=rank(),x=pilXP();
 const q=QUOTES[new Date().getDate()%QUOTES.length];
 return`<div class="poster">
  <div class="pk">Ce soir · au jardin</div>
  <div class="pvs"><span>${esc(st.fname||'Toi')}</span><em>vs</em><span>${PIL[w]}</span></div>
  <div class="ptitle">${esc(s.n)}</div>
  <div class="psub">${esc(s.d)} · ${s.r.length} rounds · ~${bMin(s)} min</div>
  <div class="pwhy">Ton point faible du moment : <b>${PIL[w].toLowerCase()}</b>. Cette séance le travaille en priorité.</div>
  <div class="row" style="margin-top:14px"><button class="btn ghost" style="flex:1" onclick="go('bprev',${i})">Le programme</button><button class="btn acc" style="flex:2" onclick="bStart(${i})">▶ Au combat</button></div>
 </div>
 <div class="fcard tap" onclick="tab('bfiche')"><div class="row sp"><div><div class="pk">Rang</div><div class="rk">${rk.name}</div><div class="mut sm">${rk.next?`${rk.next[0]-rk.r} rounds avant ${rk.next[1]}`:'Rang maximal'}</div></div><div style="width:130px">${radar(x)}</div></div>
  <div class="pills4">${Object.keys(PIL).map(k=>`<div><b>${pLvl(x[k])}</b><span>${PIL[k]}</span></div>`).join('')}</div></div>
 <div class="quote">« ${q} »</div>
 <div class="kpis"><div class="kpi"><b>${wk}</b><span>cette semaine</span></div><div class="kpi"><b>${rk.r}</b><span>rounds</span></div><div class="kpi"><b>${bl.reduce((a,l)=>a+l.min,0)}</b><span>minutes</span></div></div>
 <h2>Choisir ton combat</h2>${BS.map((y,k)=>`<div class="card tap row sp" onclick="go('bprev',${k})"><div style="flex:1"><b>${esc(y.n)}</b>${k===i?' <span class="tag y">recommandé</span>':''}<div class="mut sm">${esc(y.d)} · ${esc(y.lieu)}</div>
  <div class="pw">${Object.entries(PW[y.id]).filter(([,v])=>v>=1).map(([p,v])=>`<span>${PIL[p]} ${'●'.repeat(Math.round(v))}</span>`).join('')}</div></div><span class="chev">›</span></div>`).join('')}`;
};
V.bfiche=()=>{const x=pilXP(),rk=rank(),bl=st.blog||[];
 return{title:'Fiche',body:`<div class="fcard big2"><div class="pk">Fiche du combattant</div><div class="rk" onclick="rename()" style="font-size:40px">${esc(st.fname||'Toi')} ✎</div><div class="mut">${rk.name} · ${bl.length} séance${bl.length>1?'s':''} · ${rk.r} rounds</div>
 ${radar(x,'86%')}</div>
 ${Object.keys(PIL).map(k=>{const L=pLvl(x[k]),p=(x[k]-pBase(L))/(pNext(L)-pBase(L));return`<div class="card"><div class="row sp"><b>${PIL[k]}</b><span class="lv">Niv. ${L}</span></div><div class="gold"><i style="width:${Math.round(p*100)}%"></i></div><div class="mut sm" style="margin-top:6px">${{att:'Combos au sac, jambes, rounds libres.',def:'Esquives, rouler, parades, travail à deux.',agi:'Appuis, pivots, sorties d’angle.',equ:'Kicks, genoux, équilibre sur une jambe.'}[k]}</div></div>`}).join('')}
 <div class="card"><b>Échelle des rangs</b>${RANKS.map(([n,r],k)=>`<div class="row sp" style="margin-top:6px;${k===rk.i?'color:var(--acc)':k<rk.i?'':'opacity:.5'}"><span>${k<rk.i?'✓ ':k===rk.i?'▶ ':''}${r}</span><span class="mut sm">${n} rounds</span></div>`).join('')}</div>
 <h2>Combats passés</h2>${bl.map((l,k)=>[l,k]).reverse().map(([l])=>`<div class="card row sp"><div><b>${esc(l.si>=0&&BS[l.si]?BS[l.si].n:'Minuteur libre')}</b><div class="mut sm">${fdate(l.t0)} · ${l.min} min</div></div><span class="lv">${l.rounds} R</span></div>`).join('')||'<div class="empty">Ton premier combat t’attend.</div>'}
 <div class="card"><div class="row sp"><span>Annonce vocale des combos</span><button class="chip ${st.voice===false?'':'on'}" onclick="st.voice=st.voice===false;save();render()">${st.voice===false?'Off':'On'}</button></div>
 <div class="mut sm" style="margin-top:8px">2 à 3 séances par semaine, pas la veille de ta séance jambes. Bande tes mains sous les gants. Protège-dents obligatoire à deux.</div></div>`}};
function rename(){sheet(`<h3>Ton nom de combattant</h3><input id="fn" class="inp" value="${esc(st.fname||'')}" placeholder="Toi"><div style="height:10px"></div><button class="btn acc full" onclick="st.fname=$('#fn').value.trim().slice(0,18);save();closeModal();render()">OK</button>`)}
V.bprev=(i)=>{const s=BS[i],lv=bLevel();
 return{title:s.n,body:`<div class="big">${esc(s.n)}</div><div class="sub">${esc(s.d)} · ${esc(s.lieu)} · ~${bMin(s)} min</div>
 ${s.duo?'<div class="card hero"><b>Avec ton ami</b><div class="mut">Gants et protège-tibias pour les deux, protège-dents obligatoire. Tout à 30 % de puissance : on travaille le timing, pas la force.</div></div>':''}
 <div class="card"><b>Échauffement · 5 min</b><div class="mut sm">Montées de genoux, rotations bras/épaules/hanches, pas chassés, shadow très léger.</div></div>
 <h2>Rounds</h2>${s.r.map((r,k)=>{const pl=pool(r[1],lv);return`<div class="card"><div class="row sp"><b>Round ${k+1}</b><span class="mut sm">${fmt(r[2])}${r[3]?` · repos ${fmt(r[3])}`:''}</span></div><div>${esc(r[0])}</div>
 ${pl.length?`<div style="margin-top:6px">${pl.slice(0,6).map(c=>`<span class="tag y">${esc(cbNum(c)||cbTxt(c))}</span>`).join('')}${pl.length>6?`<span class="tag">+${pl.length-6}</span>`:''}</div>`:''}</div>`}).join('')}
 <div class="card"><b>Finisher</b><div class="mut sm">${esc(s.fin)}</div></div>
 <div class="spacer"></div><div class="sticky-b"><button class="btn acc full" onclick="bStart(${i})">▶ Démarrer</button></div>`}};
V.bsess=()=>{
 if(!BR){stack=[{v:'home'}];return V.home()}
 const s=BS[BR.si]||{n:'Minuteur libre'},p=BR.ph[BR.pi];
 return{title:BR.free?'Minuteur':s.n,right:`<button class="act" onclick="bQuit()">Arrêter</button>`,body:`
 <div id="bx" class="bx ${p.k}"><div class="caps" id="bxP">${esc(p.txt)}</div><div class="bxsub" id="bxS">${esc(p.sub)}</div>
  <div id="bxT" class="bxT">${fmt(p.dur)}</div><div class="rb"><i id="bxR"></i></div><div id="bxC" class="bxC"></div></div>
 <div class="row" style="justify-content:center;gap:10px;margin:14px 12px"><button class="btn" style="flex:1" onclick="bSkip(-1)">⏮</button><button class="btn acc" style="flex:2" onclick="bPause()">${BR.paused?'▶ Reprendre':'❚❚ Pause'}</button><button class="btn" style="flex:1" onclick="bSkip(1)">⏭</button></div>
 <div class="phs">${BR.ph.map((x,k)=>`<i class="${x.k} ${k<BR.pi?'past':''} ${k===BR.pi?'now':''}" style="flex:${x.dur}"></i>`).join('')}</div>
 <p class="mut sm" style="text-align:center;margin:10px 20px">Garde le téléphone posé face à toi, son activé. Le gong ouvre et ferme chaque round, le clap annonce les 10 dernières secondes.</p>`};
};
V.bdone=(i)=>{const l=(st.blog||[])[i];if(!l)return V.home();
 return{title:'Séance terminée',body:`<div class="big">Combat terminé</div><div class="sub">${esc(BS[l.si]?BS[l.si].n:'Minuteur libre')} · ${fdate(l.t0)}</div>
 <div class="kpis"><div class="kpi"><b>${l.min}</b><span>minutes</span></div><div class="kpi"><b>${l.rounds}</b><span>rounds</span></div><div class="kpi"><b>${st.blog.length}</b><span>séances boxe</span></div></div>
 <div class="card"><b>Piliers travaillés</b><div class="pw" style="margin-top:6px">${Object.entries(PW[l.si>=0&&BS[l.si]?BS[l.si].id:'free']).map(([p,v])=>`<span>${PIL[p]} +${Math.round(v*l.rounds)} xp</span>`).join('')}</div><div class="mut sm" style="margin-top:6px">Rang : ${rank().name}</div></div>
 <div class="card"><b>${LVL[bLevel()]}</b><div class="mut sm">${bLevel()<3?`Encore ${(bLevel()===1?8:20)-st.blog.length} séance(s) pour débloquer de nouveaux combos.`:'Tous les combos sont débloqués.'}</div></div>
 <div style="padding:12px"><button class="btn acc full" onclick="tab('home')">Retour</button></div>`}};
let tcat='Tout';
V.btechs=()=>({title:'Techniques',body:`<div class="big">Techniques</div><div class="chips">${['Tout',...TCATS].map(c=>`<button class="chip ${c===tcat?'on':''}" onclick="tcat='${c}';render()">${c}</button>`).join('')}</div>
 ${Object.entries(TECH).filter(([id,t])=>tcat==='Tout'||t.cat===tcat).map(([id,t])=>`<div class="card tap exrow" onclick="go('btech','${id}')">${figSVG(id)}<div class="info"><b>${esc(t.n)}</b><span class="tag">${t.cat}</span></div><span class="chev">›</span></div>`).join('')}`});
V.btech=(id)=>{const t=TECH[id];return{title:t.n,body:`<div style="margin:6px 12px">${figSVG(id,'figbig')}</div><div class="big" style="font-size:28px">${esc(t.n)}</div><div class="sub"><span class="tag y">${t.cat}</span></div>
 <div class="card"><b>Technique</b><ul class="cues">${t.c.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>${t.e.length?`<b style="display:block;margin-top:12px">Erreurs à éviter</b><ul class="cues err">${t.e.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''}</div>
 <div class="card mut sm">La figurine montre le sens du mouvement. Pour la technique fine, filme-toi au sac ou demande à ton ami de regarder tes appuis.</div>`}};
V.bfree=()=>({title:'Minuteur libre',body:`<div class="big">Minuteur</div>
 <div class="card"><div class="row sp"><span>Rounds</span><input id="fr" class="inp" style="width:90px;text-align:center" inputmode="numeric" value="3"></div>
 <div class="row sp" style="margin-top:8px"><span>Durée (min)</span><input id="fd" class="inp" style="width:90px;text-align:center" inputmode="decimal" value="3"></div>
 <div class="row sp" style="margin-top:8px"><span>Repos (min)</span><input id="fp" class="inp" style="width:90px;text-align:center" inputmode="decimal" value="1"></div>
 <div class="row sp" style="margin-top:8px"><span>Combos annoncés</span><select id="fc" class="inp" style="width:170px"><option value="">Aucun</option><option value="n1">Poings simples</option><option value="mix12">Poings avancés</option><option value="mixall">Poings + pieds</option><option value="mixdef">Attaque + défense</option><option value="pieds">Déplacements</option></select></div></div>
 <div style="padding:12px"><button class="btn acc full" onclick="freeStart()">▶ Go</button></div>`});
