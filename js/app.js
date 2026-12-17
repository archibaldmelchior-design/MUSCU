/* ===== État (stocké sur le téléphone) ===== */
const K='muscu.v2';
function load(){
 let s=JSON.parse(localStorage.getItem(K)||'null');
 if(!s){const old=JSON.parse(localStorage.getItem('muscu.v1')||'null');
  s={log:[],next:0,cur:null,weights:[{d:'2026-11-30',kg:74.4,bf:14.1}],seed:{marteau:14},goal:5};
  if(old){s.log=(old.log||[]).map(l=>({...l,t0:new Date(l.date).getTime()}));s.next=old.next||0;s.weights=old.weights||s.weights}}
 s.goal=s.goal||5;return s;
}
let st=load();
const save=()=>localStorage.setItem(K,JSON.stringify(st));
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dayKey=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const today=()=>dayKey(Date.now());
const fmt=s=>Math.floor(s/60)+':'+String(Math.max(0,Math.floor(s%60))).padStart(2,'0');
const kgx=v=>v===''||v==null?'':(+v===0?'PDC × ':kgf(v)+' kg × ');
const kgf=v=>v===''||v==null?'':(+v).toLocaleString('fr-FR',{maximumFractionDigits:2});
const fdate=t=>new Date(t).toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'});
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),1800)}

/* ===== Calculs ===== */
const e1rm=s=>(+s.kg||0)*(1+(+s.reps||0)/30);
function perfs(ex){return st.log.map(l=>{const e=l.entries.find(x=>x.ex===ex);return e&&e.sets.length?{t:l.t0||new Date(l.date).getTime(),date:l.date,sets:e.sets}:null}).filter(Boolean)}
function lastPerf(ex){const p=perfs(ex);return p[p.length-1]||null}
function best(ex){let b=null;perfs(ex).forEach(p=>p.sets.forEach(s=>{if(!b||e1rm(s)>e1rm(b))b={...s,date:p.date}}));return b}
function suggest(ex,lo,hi){
 const e=EX[ex],lp=lastPerf(ex);
 if(e.cardio)return{kg:'',txt:`${lo}–${hi} min, rythme soutenu`};
 if(!lp){const s=st.seed[ex];return s?{kg:s,txt:`Départ conseillé : ${kgf(s)} kg`}:{kg:'',txt:'1re fois : choisis une charge où tu finis à 1–2 reps de l’échec'}}
 const done=lp.sets.filter(s=>s.kg!==''),reps=lp.sets.map(s=>s.reps).join('/');
 if(e.inc===0||!done.length)return{kg:'',txt:`Dernière fois ${reps} → vise +1 rep`};
 const kg=Math.max(...done.map(s=>+s.kg||0)),top=done.filter(s=>(+s.kg||0)===kg);
 if(top.length===done.length&&top.every(s=>+s.reps>=hi)){const n=+(kg+e.inc).toFixed(2);return{kg:n,up:1,txt:`Monte à ${kgf(n)} kg : tu as fait ${hi} reps partout`}}
 if(top.filter(s=>+s.reps<lo).length>=2){const n=+(kg*0.9).toFixed(1);return{kg:n,txt:`Allège à ${kgf(n)} kg et reconstruis`}}
 return{kg,txt:`${kgf(kg)} kg · dernière fois ${reps} → bats au moins une série`};
}
function tgtReps(ex,lo,hi,j,sg){const x=EX[ex];if(x.cardio)return String(hi);if(sg.up)return String(lo);const lp=lastPerf(ex),p=lp&&(lp.sets[j]||lp.sets[lp.sets.length-1]);
 if(p&&(x.inc===0||+p.kg===+sg.kg))return String(Math.min(hi,(+p.reps||lo)+1));return String(lo)}
function estMin(s){return Math.round(s.it.reduce((a,[ex,n,lo,hi,r])=>a+(EX[ex].cardio?hi*60:n*(40+r)+60),0)/60)+5}
function weekStart(t){const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()}
function sessionsThisWeek(){const w=weekStart(Date.now());return st.log.filter(l=>(l.t0||0)>=w)}
function muscleSets(logs){const m={};logs.forEach(l=>l.entries.forEach(e=>{const x=EX[e.ex];if(!x)return;x.m.forEach(k=>m[k]=(m[k]||0)+e.sets.length);x.s.forEach(k=>m[k]=(m[k]||0)+e.sets.length*0.5)}));return m}

/* ===== Navigation (pile, avec retour arrière) ===== */
let stack=[{v:'home'}];
const TABS=[['home','Accueil','M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z'],['lib','Exercices','M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11'],['map','Salle','M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15'],['stats','Progrès','M4 20V10M10 20V4M16 20v-7M22 20H2'],['me','Moi','M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM3 21c1.5-4 5-6 9-6s7.5 2 9 6']];
function go(v,a){stack.push({v,a});render(true)}
function back(){if(stack.length>1)stack.pop();render(true)}
function tab(v){stack=[{v}];render(true)}
const cur=()=>stack[stack.length-1];

/* ===== Chrono de repos ===== */
let restEnd=0,restLen=0,ti=null,beeped=false,actx=null,nextTxt='';
function audio(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume()}catch(e){}}
function beep(){try{audio();[0,.22,.44].forEach(t=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=t>.4?1320:880;o.connect(g);g.connect(actx.destination);g.gain.setValueAtTime(.35,actx.currentTime+t);g.gain.exponentialRampToValueAtTime(.01,actx.currentTime+t+.18);o.start(actx.currentTime+t);o.stop(actx.currentTime+t+.2)})}catch(e){}if(navigator.vibrate)navigator.vibrate([200,100,200])}
function startRest(sec,nx){if(!sec)return;audio();restOn=true;restLen=sec;restEnd=Date.now()+sec*1000;beeped=false;nextTxt=nx||'';const t=$('#timer');t.classList.remove('done');clearInterval(ti);ti=setInterval(tick,200);setTimeout(tick,0)}
let restOn=false;
function tick(){const r=(restEnd-Date.now())/1000,t=$('#timer'),p=Math.max(0,Math.min(1,r/restLen)),big=$('#bigrest');
 if(big&&cur().v==='session'){t.style.display='none';big.style.display='flex';const ctl=document.querySelector('.ctl');if(ctl)ctl.style.display='none';
  big.innerHTML=`<div class="caps mut">Repos</div><div class="rt">${r>0?fmt(Math.ceil(r)):'GO'}</div><div class="rb"><i style="width:${p*100}%"></i></div><div class="mut">${esc(nextTxt)}</div>
  <div class="row" style="gap:8px;margin-top:10px"><button class="btn s" onclick="addRest(-15)">−15 s</button><button class="btn s" onclick="addRest(15)">+15 s</button><button class="btn s acc" onclick="stopRest()">Passer ›</button></div>`;
  if(r<=0&&!beeped){beeped=true;beep();setTimeout(()=>{if(beeped)stopRest()},1500)}return}
 t.style.display='flex';
 t.innerHTML=`<svg class="ring" viewBox="0 0 54 54"><circle cx="27" cy="27" r="23" fill="none" stroke="#ffffff22" stroke-width="5"/><circle cx="27" cy="27" r="23" fill="none" stroke="${r>0?'#ff1f3d':'#111'}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(2*Math.PI*23).toFixed(1)}" stroke-dashoffset="${(2*Math.PI*23*(1-p)).toFixed(1)}" transform="rotate(-90 27 27)"/></svg>
 <div style="flex:1;min-width:0"><div class="t">${r>0?fmt(Math.ceil(r)):'C’est reparti'}</div><div class="nx">${esc(nextTxt)}</div></div>
 <button class="btn s" onclick="addRest(-15)">−15</button><button class="btn s" onclick="addRest(15)">+15</button><button class="btn s" onclick="stopRest()">✕</button>`;
 if(r<=0&&!beeped){beeped=true;t.classList.add('done');beep();setTimeout(()=>{if(beeped)stopRest()},5000)}}
function addRest(s){restEnd+=s*1000;restLen=Math.max(restLen,(restEnd-Date.now())/1000);beeped=false;$('#timer').classList.remove('done');tick()}
function stopRest(){restOn=false;clearInterval(ti);$('#timer').style.display='none';if(cur().v==='session'&&st.cur)render()}
/* écran allumé pendant la séance */
let wl=null;async function wake(on){try{if(on&&!wl&&navigator.wakeLock){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>wl=null)}if(!on&&wl){wl.release();wl=null}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&st.cur)wake(true)});

/* ===== Actions séance ===== */
function startSession(i){
 const s=S[i];
 st.cur={si:i,date:today(),t0:Date.now(),pos:0,entries:s.it.map(([ex,sets,lo,hi,rest])=>{const sg=suggest(ex,lo,hi);return{ex,lo,hi,rest,sets:Array.from({length:sets},(_,j)=>({kg:sg.kg,reps:tgtReps(ex,lo,hi,j,sg),done:false}))}})};
 save();wake(true);stack=[{v:'home'},{v:'session'}];render(true);
}
function askStart(i){
 if(st.cur&&st.cur.si!==i)return sheet(`<h3>Une séance ${esc(S[st.cur.si].n)} est déjà en cours</h3><p class="mut">Tu peux la reprendre ou l’abandonner pour démarrer ${esc(S[i].n)}.</p>
  <button class="btn acc full" onclick="closeModal();stack=[{v:'home'},{v:'session'}];render(true)">Reprendre ${esc(S[st.cur.si].n)}</button><div style="height:8px"></div>
  <button class="btn danger full" onclick="closeModal();st.cur=null;save();startSession(${i})">Abandonner et démarrer ${esc(S[i].n)}</button>`);
 if(st.cur){stack=[{v:'home'},{v:'session'}];return render(true)}
 startSession(i);
}
function swapEx(k,ex){const e=st.cur.entries[k],sg=suggest(ex,e.lo,e.hi);e.ex=ex;e.sets.forEach((s,j)=>{if(!s.done){s.kg=sg.kg;s.reps=tgtReps(ex,e.lo,e.hi,j,sg)}});save();closeModal();render();toast('Exercice remplacé')}
function altMenu(k){const e=st.cur.entries[k],c=EX[e.ex];
 sheet(`<h3 style="margin:0 0 4px">Machine prise ?</h3><p class="mut" style="margin:0 0 8px">Remplace « ${esc(c.n)} » par :</p>`+
 (c.alt.length?c.alt.map(a=>`<div class="opt exrow" onclick="swapEx(${k},'${a}')">${figSVG(a)}<div class="info"><b>${esc(EX[a].n)}</b><span class="mut">${ZONES[EX[a].z]}</span></div></div>`).join(''):'<p class="mut">Pas d’alternative : attends ou passe à l’exercice suivant.</p>')+
 `<div style="height:10px"></div><button class="btn full" onclick="closeModal();moveLater(${k})">Le faire plus tard dans la séance</button>`)}
function moveLater(k){const e=st.cur.entries.splice(k,1)[0];st.cur.entries.push(e);const ni=st.cur.entries.findIndex(x=>x.sets.some(y=>!y.done));st.cur.pos=ni<0?0:ni;save();render();toast('Déplacé en fin de séance')}
/* ---- Mode un geste par série ---- */
function curSet(){const c=st.cur,e=c.entries[c.pos];return{e,j:e.sets.findIndex(s=>!s.done)}}
function step(f,d){const{e,j}=curSet();if(j<0)return;const s=e.sets[j],x=EX[e.ex];
 if(f==='kg'){const inc=x.inc||1;let v=Math.max(0,+((+s.kg||0)+d*inc).toFixed(2));if(/assistance/.test(x.c[0]))v=+((+s.kg||0)+d*inc).toFixed(2);e.sets.forEach((y,i)=>{if(i>=j&&!y.done)y.kg=v})}
 else s.reps=String(Math.max(0,(+s.reps||0)+d));
 save();render()}
function editVal(f){const{e,j}=curSet();if(j<0)return;const s=e.sets[j];
 sheet(`<h3 style="margin:0 0 10px">${f==='kg'?'Charge (kg)':'Répétitions'}</h3><input id="ev" class="inp" style="font-size:28px;text-align:center" inputmode="${f==='kg'&&/assistance/.test(EX[e.ex].c[0])?'text':'decimal'}" value="${f==='kg'?kgf(s.kg):esc(s.reps)}"><div style="height:10px"></div><button class="btn acc full" onclick="setVal('${f}')">OK</button>`);
 setTimeout(()=>{const i=$('#ev');i.focus();i.select()},50)}
function setVal(f){const{e,j}=curSet(),v=$('#ev').value.replace(',','.').trim();closeModal();if(j<0||v==='')return;
 if(f==='kg')e.sets.forEach((y,i)=>{if(i>=j&&!y.done)y.kg=+v});else e.sets[j].reps=v;save();render()}
function validate(){
 const c=st.cur,{e,j}=curSet();if(j<0)return;const s=e.sets[j];
 if(s.reps==='')s.reps=String(e.lo);
 const b=best(e.ex),pr=b&&s.kg!==''&&+s.kg>0&&e1rm(s)>e1rm(b)+0.01;
 s.done=true;
 const more=e.sets.some(x=>!x.done);
 if(more){const n=e.sets.find(x=>!x.done);startRest(e.rest,`Série suivante : ${kgx(n.kg)}${n.reps}`)}
 else{const ni=c.entries.findIndex((x,i)=>i!==c.pos&&x.sets.some(y=>!y.done));
  if(ni>=0){c.pos=ni;startRest(Math.max(e.rest,90),`Ensuite : ${EX[c.entries[ni].ex].n}`)}else{stopRest();toast('Séance bouclée 💥')}}
 save();if(pr)toast('🏆 Nouveau record !');render();
}
function undo(k,j){const s=st.cur.entries[k].sets[j];s.done=false;st.cur.pos=k;save();render()}
function goEx(k){st.cur.pos=k;save();render()}
function skipEx(){const c=st.cur,ni=c.entries.findIndex((x,i)=>i>c.pos&&x.sets.some(y=>!y.done));const n2=ni>=0?ni:c.entries.findIndex((x,i)=>i!==c.pos&&x.sets.some(y=>!y.done));if(n2>=0){c.pos=n2;save();render()}else toast('C’était le dernier exercice')}
function addSet(){const e=st.cur.entries[st.cur.pos],l=e.sets[e.sets.length-1];e.sets.push({kg:l?l.kg:'',reps:l?l.reps:String(e.lo),done:false});save();render()}
function finishAsk(){
 const c=st.cur,n=c.entries.reduce((a,e)=>a+e.sets.filter(s=>s.done).length,0),tot=c.entries.reduce((a,e)=>a+e.sets.length,0);
 if(!n)return sheet(`<h3>Aucune série validée</h3><p class="mut">Abandonner la séance ? Rien ne sera enregistré.</p><button class="btn danger full" onclick="closeModal();st.cur=null;save();wake(false);stopRest();tab('home')">Abandonner</button><div style="height:8px"></div><button class="btn full" onclick="closeModal()">Continuer la séance</button>`);
 sheet(`<h3>Terminer la séance ?</h3><p class="mut">${n} série${n>1?'s':''} validée${n>1?'s':''} sur ${tot}. Les séries non cochées ne sont pas enregistrées.</p><button class="btn acc full" onclick="closeModal();finish()">Terminer et enregistrer</button><div style="height:8px"></div><button class="btn full" onclick="closeModal()">Continuer</button>`);
}
function finish(){
 const c=st.cur,before={};c.entries.forEach(e=>{before[e.ex]=best(e.ex)});
 const log={date:c.date,t0:c.t0,si:c.si,min:Math.max(1,Math.round((Date.now()-c.t0)/60000)),entries:c.entries.map(e=>({ex:e.ex,sets:e.sets.filter(s=>s.done).map(({kg,reps})=>({kg,reps}))}))};
 log.prs=log.entries.filter(e=>{const b=before[e.ex];return EX[e.ex].inc>0&&e.sets.some(s=>s.kg!==''&&(!b||e1rm(s)>e1rm(b)+0.01))&&b}).map(e=>e.ex);
 st.log.push(log);st.next=(c.si+1)%S.length;st.cur=null;save();stopRest();wake(false);
 stack=[{v:'home'},{v:'summary',a:st.log.length-1}];render(true);
}

/* ===== Vues ===== */
const V={};
V.home=()=>{
 const i=st.next,s=S[i],wk=sessionsThisWeek(),ws=weekStart(Date.now()),days=['L','M','M','J','V','S','D'];
 const doneDays=new Set(st.log.map(l=>dayKey(l.t0||l.date))),bDays=new Set((st.blog||[]).map(l=>dayKey(l.t0))),last=st.log[st.log.length-1];
 const h=new Date().getHours(),hello=h<5?'Bonne nuit':h<12?'Bonjour':h<18?'Bon après-midi':'Bonsoir';
 const seg=`<div class="seg"><button class="${st.mode!=='boxe'?'on':''}" onclick="st.mode='muscu';save();render()">Muscu</button><button class="${st.mode==='boxe'?'on':''}" onclick="st.mode='boxe';save();render()">Boxe</button></div>`;
 const bban=typeof BR!=='undefined'&&BR?`<div class="card hero tap" onclick="go('bsess')"><div class="row sp"><div><div class="tag y">Boxe en cours</div><h3 style="margin:6px 0 2px">${esc(BR.free?'Minuteur':BS[BR.si].n)}</h3></div><span class="btn acc s">Reprendre</span></div></div>`:'';
 const head=`<div class="big">${hello} ${st.mode==='boxe'?'🥊':'👊'}</div><div class="sub">${new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}</div>${seg}${bban}`;
 if(st.mode==='boxe')return{title:'',body:`<div class="bxtop"><div class="logo">LE RING<small>boxe · jardin</small></div>${seg}</div>${bban}`+V.boxe()};
 return{title:'',body:head+`
 ${st.cur?`<div class="card hero tap" onclick="go('session')"><div class="row sp"><div><div class="tag y">En cours</div><h3 style="margin:6px 0 2px">${esc(S[st.cur.si].n)}</h3><div class="mut">Commencée il y a ${Math.round((Date.now()-st.cur.t0)/60000)} min</div></div><span class="btn acc s">Reprendre</span></div></div>`:''}
 <div class="card ${st.cur?'':'hero'} tap" onclick="go('preview',${i})">
  <div class="mut sm">PROCHAINE SÉANCE</div><h2 style="all:unset;display:block;font-family:var(--d);text-transform:uppercase;font-size:38px;font-weight:700;margin:2px 0;text-shadow:var(--glow)">${esc(s.n)}</h2>
  <div class="mut">${esc(s.d)}</div>
  <div class="row" style="margin:12px 0;gap:6px">${s.it.slice(0,4).map(x=>`<svg class="fig" viewBox="0 0 200 180" data-ex="${x[0]}" style="width:25%;height:62px;background:#0e1114aa;border-radius:10px"></svg>`).join('')}</div>
  <div class="mut sm">${s.it.length} exercices · ~${estMin(s)} min</div><div class="row" style="margin-top:10px"><button class="btn ghost" style="flex:1" onclick="event.stopPropagation();go('preview',${i})">Aperçu</button><button class="btn acc" style="flex:2" onclick="event.stopPropagation();askStart(${i})">▶ Go</button></div>
 </div>
 <div class="card"><div class="row sp" style="margin-bottom:8px"><b>Cette semaine</b><span class="${wk.length>=st.goal?'pr':'mut'}">${wk.length} / ${st.goal} séances</span></div>
  <div class="week">${days.map((d,k)=>{const t=ws+k*864e5,key=dayKey(t);return`<div><div class="d">${d}</div><div class="c ${doneDays.has(key)?'on':''} ${bDays.has(key)?'bxd':''} ${key===today()?'today':''}">${new Date(t).getDate()}</div></div>`}).join('')}</div></div>
 ${last?`<div class="card tap" onclick="go('logd',${st.log.length-1})"><div class="row sp"><div><div class="mut sm">DERNIÈRE SÉANCE</div><b>${esc(S[last.si].n)}</b> <span class="mut">· ${fdate(last.t0||last.date)} · ${last.min} min</span></div><span class="chev">›</span></div></div>`:''}
 <h2>Toutes les séances</h2>${S.map((x,k)=>`<div class="card tap row sp" onclick="go('preview',${k})"><div><b>${esc(x.n)}</b>${k===i?' <span class="tag y">suivante</span>':''}<div class="mut">${esc(x.d)} · ~${estMin(x)} min</div></div><span class="chev">›</span></div>`).join('')}`};
};
V.preview=(i)=>{
 const s=S[i],musc=[...new Set(s.it.flatMap(x=>EX[x[0]].m))].filter(m=>m!=='cardio');
 return{title:s.n,body:`<div class="big">${esc(s.n)}</div><div class="sub">${esc(s.d)} · ~${estMin(s)} min · ${s.it.reduce((a,x)=>a+x[1],0)} séries</div>
 <div class="card">${muscleMap(musc,[])}<div class="row" style="flex-wrap:wrap;margin-top:8px">${musc.map(m=>`<span class="tag y">${MUSCLES[m]}</span>`).join('')}</div></div>
 <div class="card"><b>Échauffement (5 min)</b><div class="mut" style="margin-top:4px">3 min de vélo ou rameur facile, puis 2 séries d’approche sur le 1er exercice : 8 reps à ~50 % puis 4 reps à ~75 % de ta charge de travail.</div></div>
 <h2>Exercices</h2>${s.it.map(([ex,n,lo,hi,r],k)=>{const sg=suggest(ex,lo,hi);return`<div class="card tap exrow" onclick="go('ex','${ex}')">${figSVG(ex)}<div class="info"><b>${k+1}. ${esc(EX[ex].n)}</b>
 <span class="mut sm">${n} × ${lo}–${hi}${EX[ex].cardio?' min':''}${r?` · repos ${fmt(r)}`:''}</span><div class="sm" style="color:var(--acc)">${sg.kg!==''?kgf(sg.kg)+' kg':''}${sg.up?' ↑':''}</div><span class="tag">${ZONES[EX[ex].z]}</span></div><span class="chev">›</span></div>`}).join('')}
 <div class="spacer"></div><div class="sticky-b"><button class="btn acc full" onclick="askStart(${i})">${st.cur&&st.cur.si===i?'Reprendre la séance':'Démarrer la séance'}</button></div>`};
};
V.session=()=>{
 const c=st.cur;if(!c){stack=[{v:'home'}];return V.home()}
 if(c.pos==null)c.pos=Math.max(0,c.entries.findIndex(e=>e.sets.some(s=>!s.done)));
 const k=c.pos,e=c.entries[k],x=EX[e.ex],j=e.sets.findIndex(s=>!s.done),cs=e.sets[j],resting=restEnd>Date.now()&&$('#timer').style.display!=='none'||restOn;
 const tot=c.entries.reduce((a,y)=>a+y.sets.length,0),dn=c.entries.reduce((a,y)=>a+y.sets.filter(s=>s.done).length,0),sg=suggest(e.ex,e.lo,e.hi);
 const allDone=dn===tot;
 return{title:S[c.si].n,right:`<button class="act" onclick="finishAsk()">Terminer</button>`,body:`
 <div class="row sp" style="padding:2px 16px 8px"><span class="mut"><span id="elapsed">${fmt((Date.now()-c.t0)/1000)}</span></span><span class="mut">${dn}/${tot} séries</span></div>
 <div class="strip">${c.entries.map((y,i)=>{const d=y.sets.every(s=>s.done);return`<button class="${i===k?'on':''} ${d?'ok':''}" onclick="goEx(${i})"><svg class="fig" viewBox="0 0 200 180" data-ex="${y.ex}" data-static="1"></svg><i>${d?'✓':i+1}</i></button>`}).join('')}</div>
 <div class="focus">
  <div class="mut caps">Exercice ${k+1}/${c.entries.length} · ${ZONES[x.z]}</div>
  <div class="exname">${esc(x.n)}</div>
  <div class="figwrap"><svg class="fig" viewBox="0 0 200 180" data-ex="${e.ex}" onclick="go('ex','${e.ex}')"></svg>
   <div class="figbtns"><button onclick="go('ex','${e.ex}')">ⓘ</button>${x.alt.length?`<button onclick="altMenu(${k})">⇄</button>`:''}</div></div>
  <div class="sets">${e.sets.map((s,i)=>`<div class="sr ${s.done?'d':''} ${i===j?'cur':''}" ${s.done?`onclick="undo(${k},${i})"`:''}><span>${i+1}</span><b>${s.kg!==''&&x.inc>0?(+s.kg===0?'PDC × ':kgf(s.kg)+' kg × '):''}${esc(s.reps||'—')}${x.cardio?' min':''}</b><em>${s.done?'✓':i===j?'◀':''}</em></div>`).join('')}</div>
  <div id="bigrest" class="bigrest" style="display:${resting?'flex':'none'}"></div>
  ${j>=0?`<div class="ctl" style="display:${resting?'none':'block'}">
   <div class="stps">${x.inc>0?`<div class="stp"><div onclick="editVal('kg')"><b>${cs.kg===''?'?':+cs.kg===0?'PDC':kgf(cs.kg)}</b><span>${+cs.kg===0&&cs.kg!==''?'poids du corps':'kg'}</span></div><div class="pm"><button onclick="step('kg',-1)">−</button><button onclick="step('kg',1)">+</button></div></div>`:''}
   <div class="stp"><div onclick="editVal('reps')"><b>${esc(cs.reps)}</b><span>${x.cardio?'min':'reps'}</span></div><div class="pm"><button onclick="step('reps',-1)">−</button><button onclick="step('reps',1)">+</button></div></div></div>
   <button class="go" onclick="validate()">✓ Série ${j+1} faite</button>
   <div class="mut sm" style="text-align:center;margin-top:8px">${esc(sg.txt)}</div>
  </div>`:`<div class="ctl"><div class="mut" style="text-align:center;margin:8px 0">Exercice terminé.</div>${allDone?`<button class="go" onclick="finishAsk()">Terminer la séance</button>`:`<button class="go" onclick="skipEx()">Exercice suivant ›</button>`}</div>`}
  <div class="row" style="justify-content:center;gap:18px;margin-top:12px"><button class="lnk" onclick="addSet()">+ série</button>${!allDone?`<button class="lnk" onclick="skipEx()">Passer l’exercice</button>`:''}<button class="lnk" onclick="tab('home')">Pause</button></div>
 </div><div class="spacer"></div>`};
};
V.summary=(i)=>{
 const l=st.log[i];if(!l)return V.home();
 const sets=l.entries.reduce((a,e)=>a+e.sets.length,0),vol=l.entries.reduce((a,e)=>a+e.sets.reduce((b,s)=>b+(+s.kg||0)*(+s.reps||0),0),0);
 return{title:'Séance terminée',body:`<div class="big">Bien joué 💪</div><div class="sub">${esc(S[l.si].n)} · ${fdate(l.t0)}</div>
 <div class="kpis"><div class="kpi"><b>${l.min}</b><span>minutes</span></div><div class="kpi"><b>${sets}</b><span>séries</span></div><div class="kpi"><b>${Math.round(vol).toLocaleString('fr-FR')}</b><span>kg soulevés</span></div></div>
 ${l.prs&&l.prs.length?`<div class="card hero"><b>🏆 ${l.prs.length} record${l.prs.length>1?'s':''} battu${l.prs.length>1?'s':''}</b><div class="mut">${l.prs.map(x=>esc(EX[x].n)).join(' · ')}</div></div>`:''}
 <div class="card"><b>Prochaine séance : ${esc(S[st.next].n)}</b><div class="mut">${esc(S[st.next].d)}. Récupère, mange tes protéines, dors.</div></div>
 ${logBody(l)}<div style="padding:12px"><button class="btn acc full" onclick="tab('home')">Retour à l’accueil</button></div>`};
};
function logBody(l){return l.entries.filter(e=>e.sets.length).map(e=>`<div class="card tap" onclick="go('ex','${e.ex}')"><div class="row sp"><b>${esc(EX[e.ex].n)}</b>${l.prs&&l.prs.includes(e.ex)?'<span class="pr">🏆 record</span>':''}</div><div class="mut">${e.sets.map(s=>kgx(s.kg)+s.reps).join(' · ')}</div></div>`).join('')}
V.logd=(i)=>{const l=st.log[i];if(!l)return V.home();return{title:S[l.si].n,body:`<div class="big">${esc(S[l.si].n)}</div><div class="sub">${fdate(l.t0||l.date)} · ${l.min} min</div>${logBody(l)}
 <div style="padding:12px"><button class="btn danger full" onclick="delLog(${i})">Supprimer cette séance</button></div>`}};
function delLog(i){sheet(`<h3>Supprimer cette séance ?</h3><p class="mut">Action définitive.</p><button class="btn danger full" onclick="closeModal();st.log.splice(${i},1);save();back()">Supprimer</button><div style="height:8px"></div><button class="btn full" onclick="closeModal()">Annuler</button>`)}
V.ex=(id)=>{
 const x=EX[id],ps=perfs(id),b=best(id),inSess=st.cur&&st.cur.entries.some(e=>e.ex===id);
 return{title:x.n,body:`<div style="margin:6px 12px">${figSVG(id,'figbig')}</div>
 <div class="big" style="font-size:24px">${esc(x.n)}</div><div class="sub"><span class="tag">${ZONES[x.z]}</span>${x.m.filter(m=>m!=='cardio').map(m=>`<span class="tag y">${MUSCLES[m]}</span>`).join('')}</div>
 <div class="card"><b>Technique</b><ul class="cues">${x.c.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>${x.e.length?`<b style="display:block;margin-top:12px">Erreurs à éviter</b><ul class="cues err">${x.e.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''}</div>
 ${x.m[0]!=='cardio'?`<div class="card"><b>Muscles travaillés</b><div style="margin-top:10px">${muscleMap(x.m,x.s)}</div><div class="legend"><span><i style="background:#ff1f3d"></i>Principal</span><span><i style="background:#6e1020"></i>Secondaire</span></div></div>`:''}
 ${x.inc>0?`<div class="card"><b>Ma progression</b>${ps.length?`<div class="row" style="margin:8px 0"><div class="kpi" style="flex:1;background:var(--card2)"><b>${kgf(b.kg)} kg × ${b.reps}</b><span>meilleure série</span></div><div class="kpi" style="flex:1;background:var(--card2)"><b>${Math.round(e1rm(b))} kg</b><span>max estimé (1 rep)</span></div></div>
  <canvas id="ch" width="700" height="360" data-ex="${id}"></canvas>${ps.slice(-5).reverse().map(p=>`<div class="row sp" style="margin-top:6px"><span class="mut">${fdate(p.t)}</span><span>${p.sets.map(s=>kgf(s.kg)+'×'+s.reps).join(' · ')}</span></div>`).join('')}`:'<p class="mut">Pas encore de données. Elles apparaîtront après ta première séance avec cet exercice.</p>'}</div>`:''}
 ${x.alt.length?`<h2>Alternatives</h2>${x.alt.map(a=>`<div class="card tap exrow" onclick="go('ex','${a}')">${figSVG(a)}<div class="info"><b>${esc(EX[a].n)}</b><span class="mut sm">${ZONES[EX[a].z]}</span></div><span class="chev">›</span></div>`).join('')}`:''}
 ${inSess?`<div style="padding:12px"><button class="btn acc full" onclick="back()">Retour à la séance</button></div>`:''}`};
};
let libG='Tout',libQ='';
V.lib=()=>{
 const list=Object.entries(EX).filter(([id,x])=>(libG==='Tout'||x.m.some(m=>GROUPS[libG].includes(m)))&&(!libQ||x.n.toLowerCase().includes(libQ.toLowerCase())));
 return{title:'Exercices',body:`<div class="search">🔍<input placeholder="Rechercher un exercice" value="${esc(libQ)}" oninput="libQ=this.value;renderList()"></div>
 <div class="chips">${['Tout',...Object.keys(GROUPS)].map(g=>`<button class="chip ${g===libG?'on':''}" onclick="libG='${g}';render()">${g}</button>`).join('')}</div><div id="liblist">${libList(list)}</div>`};
};
function libList(list){return list.map(([id,x])=>`<div class="card tap exrow" onclick="go('ex','${id}')">${figSVG(id)}<div class="info"><b>${esc(x.n)}</b><span class="mut sm">${x.m.map(m=>MUSCLES[m]).join(', ')}</span><br><span class="tag">${ZONES[x.z]}</span>${perfs(id).length?`<span class="tag y">${perfs(id).length}× fait</span>`:''}</div><span class="chev">›</span></div>`).join('')||'<div class="empty">Aucun exercice trouvé</div>'}
function renderList(){const list=Object.entries(EX).filter(([id,x])=>(libG==='Tout'||x.m.some(m=>GROUPS[libG].includes(m)))&&(!libQ||x.n.toLowerCase().includes(libQ.toLowerCase())));$('#liblist').innerHTML=libList(list)}
const MAP=[['cardio',0,0,6,1],['libre',0,1,3,2],['rack',3,1,3,1],['poulie',3,2,3,1],['machine',0,3,4,2],['abdos',4,3,2,2]];
let selZone=null;
V.map=()=>{
 const used=st.cur?st.cur.entries.map(e=>EX[e.ex].z):[];
 return{title:'La salle',body:`<div class="card"><b>Plan provisoire</b><div class="mut">Il sera remplacé par le vrai plan du Fitness Park Aix La Pioline, avec tes photos de chaque machine, dès que j’aurai tes vidéos.</div></div>
 <div class="map">${MAP.map(([z,x,y,w,h])=>`<div class="zone ${used.includes(z)||selZone===z?'hi':''}" style="grid-column:${x+1}/span ${w};grid-row:${y+1}/span ${h}" onclick="selZone='${z}';render()">${ZONES[z]}</div>`).join('')}</div>
 ${selZone?`<h2>${ZONES[selZone]}</h2>${Object.entries(EX).filter(([i,e])=>e.z===selZone).map(([id,e])=>`<div class="card tap exrow" onclick="go('ex','${id}')">${figSVG(id)}<div class="info"><b>${esc(e.n)}</b></div><span class="chev">›</span></div>`).join('')}`:`<p class="mut" style="padding:0 16px">Touche une zone pour voir ses exercices.${st.cur?' Les zones de ta séance en cours sont en jaune.':''}</p>`}`};
};
let statEx=null;
V.stats=()=>{
 const wk=sessionsThisWeek(),ms=muscleSets(wk),ws=weekStart(Date.now());
 const weeks=Array.from({length:8},(_,k)=>{const a=ws-(7-k)*7*864e5;return st.log.filter(l=>(l.t0||0)>=a&&(l.t0||0)<a+7*864e5).length});
 const mx=Math.max(st.goal,...weeks);
 const exs=[...new Set(st.log.flatMap(l=>l.entries.filter(e=>e.sets.length).map(e=>e.ex)))].filter(e=>EX[e]&&EX[e].inc>0&&perfs(e).some(p=>p.sets.some(s=>+s.kg>0)));
 if(!statEx||!exs.includes(statEx))statEx=exs[0];
 const grp=Object.entries(GROUPS).filter(([g])=>g!=='Cardio').map(([g,ks])=>[g,Math.round(Math.max(...ks.map(k=>ms[k]||0)))]);
 return{title:'Progrès',body:`
 <div class="kpis"><div class="kpi"><b>${st.log.length}</b><span>séances</span></div><div class="kpi"><b>${wk.length}/${st.goal}</b><span>cette semaine</span></div><div class="kpi"><b>${st.log.reduce((a,l)=>a+(l.prs||[]).length,0)}</b><span>records</span></div></div>
 <div class="card"><b>Séries par muscle cette semaine</b><div class="mut sm">Cible pour progresser : 10 à 20 séries par muscle et par semaine (trait blanc = 10).</div>
 ${grp.map(([g,n])=>`<div class="mbar"><div class="row sp sm"><span>${g}</span><span class="${n>=10?'pr':'mut'}">${n}</span></div><div class="tr"><i style="width:${Math.min(100,n/20*100)}%"></i><em style="left:50%"></em></div></div>`).join('')}</div>
 <div class="card"><b>Séances par semaine</b><div class="bars" style="margin-bottom:20px">${weeks.map((n,k)=>`<div class="${n>=st.goal?'on':''}" style="height:${Math.max(4,n/mx*100)}%"><span>${k===7?'cette':'S-'+(7-k)}</span></div>`).join('')}</div></div>
 <div class="card"><b>Force par exercice</b>${exs.length?`<select class="inp" style="margin-top:8px" onchange="statEx=this.value;render()">${exs.map(e=>`<option value="${e}" ${e===statEx?'selected':''}>${esc(EX[e].n)}</option>`).join('')}</select><canvas id="ch" width="700" height="360" data-ex="${statEx}"></canvas><div class="mut sm">Max estimé sur 1 rep (formule d’Epley), par séance</div>`:'<p class="mut">Termine une séance pour voir tes courbes.</p>'}</div>
 <h2>Historique</h2>${st.log.map((l,i)=>[l,i]).reverse().map(([l,i])=>`<div class="card tap row sp" onclick="go('logd',${i})"><div><b>${esc(S[l.si].n)}</b>${l.prs&&l.prs.length?' <span class="pr">🏆</span>':''}<div class="mut sm">${fdate(l.t0||l.date)} · ${l.min} min · ${l.entries.reduce((a,e)=>a+e.sets.length,0)} séries</div></div><span class="chev">›</span></div>`).join('')||'<div class="empty">Aucune séance pour l’instant.</div>'}`};
};
V.me=()=>{
 const w=st.weights[st.weights.length-1];
 return{title:'Moi',body:`<div class="big">Profil</div>
 <div class="card"><div class="row sp"><span class="mut">Dernière mesure · ${w.d}</span><b>${kgf(w.kg)} kg${w.bf?' · '+kgf(w.bf)+' %':''}</b></div>
 <canvas id="wch" width="700" height="300"></canvas>
 <div class="row" style="margin-top:8px"><input id="wkg" class="inp" inputmode="decimal" placeholder="Poids (kg)"><input id="wbf" class="inp" inputmode="decimal" placeholder="% gras" style="width:110px"><button class="btn acc" onclick="addW()">+</button></div></div>
 <div class="card"><b>Objectif</b><div class="mut" style="margin-top:4px">Sec et musclé, abdos visibles : viser ~10–12 % de masse grasse en gardant (et augmentant) la force. Si tes charges baissent 2 semaines de suite, mange un peu plus.</div></div>
 <div class="card"><b>Séances visées par semaine</b><div class="row" style="margin-top:10px">${[4,5,6].map(n=>`<button class="chip ${st.goal===n?'on':''}" onclick="st.goal=${n};save();render()">${n}</button>`).join('')}</div></div>
 <div class="card"><b>Mes données</b><div class="mut" style="margin:4px 0 10px">Elles sont stockées uniquement sur ce téléphone. Exporte de temps en temps pour ne rien perdre.</div>
 <button class="btn full" onclick="exp()">Exporter (fichier)</button><div style="height:8px"></div><label class="btn full ghost">Importer un fichier<input type="file" accept=".json,application/json" style="display:none" onchange="imp(this)"></label></div>
 <p class="mut sm" style="text-align:center">Muscu v4</p>`};
};
function addW(){const kg=parseFloat($('#wkg').value.replace(',','.')),bf=parseFloat($('#wbf').value.replace(',','.'));if(!kg)return toast('Entre ton poids');st.weights.push({d:today(),kg,bf:isNaN(bf)?null:bf});save();render();toast('Mesure ajoutée')}
function exp(){const b=new Blob([JSON.stringify(st)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='muscu-'+today()+'.json';a.click()}
function imp(inp){const f=inp.files[0];if(!f)return;f.text().then(t=>{try{const d=JSON.parse(t);if(!Array.isArray(d.log))throw 0;st=d;save();render();toast('Données importées')}catch(e){toast('Fichier invalide')}})}

/* ===== Graphiques ===== */
function lineChart(cv,pts,unit){
 const g=cv.getContext('2d'),W=cv.width,H=cv.height;g.clearRect(0,0,W,H);if(!pts.length)return;
 const vs=pts.map(p=>p.v),mn=Math.min(...vs)*0.97,mx=Math.max(...vs)*1.03,X=i=>60+(pts.length<2?(W-80)/2:i*(W-80)/(pts.length-1)),Y=v=>H-40-(v-mn)/((mx-mn)||1)*(H-70);
 g.font='22px -apple-system,system-ui';g.strokeStyle='#262d36';g.fillStyle='#8b95a3';g.lineWidth=1;
 [mn,(mn+mx)/2,mx].forEach(v=>{g.beginPath();g.moveTo(60,Y(v));g.lineTo(W-10,Y(v));g.stroke();g.fillText(Math.round(v),0,Y(v)+7)});
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#ff1f3d55');gr.addColorStop(1,'#ff1f3d00');
 g.beginPath();pts.forEach((p,i)=>i?g.lineTo(X(i),Y(p.v)):g.moveTo(X(i),Y(p.v)));g.lineTo(X(pts.length-1),H-40);g.lineTo(X(0),H-40);g.fillStyle=gr;g.fill();
 g.strokeStyle='#ff1f3d';g.lineWidth=4;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(X(i),Y(p.v)):g.moveTo(X(i),Y(p.v)));g.stroke();
 g.fillStyle='#ff1f3d';pts.forEach((p,i)=>{g.beginPath();g.arc(X(i),Y(p.v),6,0,7);g.fill()});
 g.fillStyle='#8b95a3';g.fillText(new Date(pts[0].t).toLocaleDateString('fr-FR',{day:'numeric',month:'short'}),60,H-8);
 if(pts.length>1){const s=new Date(pts[pts.length-1].t).toLocaleDateString('fr-FR',{day:'numeric',month:'short'});g.fillText(s,W-10-g.measureText(s).width,H-8)}
}
function drawCharts(){
 const c=$('#ch');if(c)lineChart(c,perfs(c.dataset.ex).map(p=>({t:p.t,v:Math.max(...p.sets.map(e1rm))})));
 const w=$('#wch');if(w)lineChart(w,st.weights.map(x=>({t:new Date(x.d).getTime(),v:x.kg})));
}

/* ===== Modale, rendu ===== */
function sheet(h){$('#sheet').innerHTML='<div class="grab"></div>'+h;$('#modal').classList.add('on')}
function closeModal(){$('#modal').classList.remove('on')}
const icon=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
function render(nav){
 const bxm=st.mode==='boxe';document.body.classList.toggle('bx-mode',bxm);figTheme(bxm);document.querySelector('meta[name=theme-color]').content=bxm?'#0c0a07':'#07070a';
 const c=cur(),r=V[c.v](c.a);
 $('#top').innerHTML=`${stack.length>1?`<button class="back" onclick="back()"><svg width="12" height="20" viewBox="0 0 12 20"><path d="M10 2 2 10l8 8" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>Retour</button>`:''}<h1>${stack.length===1||c.v==='session'?esc(r.title):''}</h1>${r.right||''}`;
 $('#app').innerHTML=r.body;
 const root=stack[0].v;
 $('#nav').innerHTML=(bxm&&typeof BTABS!=='undefined'?BTABS:TABS).map(([k,l,d])=>`<button class="${root===k?'on':''}" onclick="tab('${k}')">${icon(d)}${l}</button>`).join('');
 drawCharts();
 document.querySelectorAll('svg.fig').forEach(s=>renderFig(s,0));
 if(nav)window.scrollTo(0,0);
 if(restOn)tick();
 if(c.v==='bsess'&&typeof bPaint==='function')bPaint();
}
addEventListener('scroll',()=>$('#top').classList.toggle('sc',scrollY>4),{passive:true});
setInterval(()=>{const e=$('#elapsed');if(e&&st.cur)e.textContent=fmt((Date.now()-st.cur.t0)/1000)},1000);
addEventListener('DOMContentLoaded',()=>{render();if(st.cur)wake(true)});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
