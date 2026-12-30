/* ChessValorem – il diploma dell'Accademia: disegnato su canvas, si scarica come immagine. */
{const box=document.getElementById('dipl'),img=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const G='#17493d',O='#b8862b',INK='#12302a',SC=[['Fondamenta','Pazienza',1],['Tattica','Attenzione',2],['Aperture','Curiosità',3],['Strategia','Responsabilità',4],['Perfezionamento','Umiltà',5]];
const read=(k,d)=>{try{return localStorage.getItem(k)??d}catch{return d}},write=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
async function paint(name,done,when){
 await Promise.all(['400 60px Marcellus','600 30px Figtree'].map(f=>document.fonts.load(f).catch(()=>0)));
 const W=1600,H=1130,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),T="Marcellus,Georgia,serif",F="Figtree,Arial,sans-serif";
 const bg=x.createRadialGradient(W/2,H/2,200,W/2,H/2,1000);bg.addColorStop(0,'#fffdf7');bg.addColorStop(1,'#f3e6cc');x.fillStyle=bg;x.fillRect(0,0,W,H);
 x.strokeStyle=G;x.lineWidth=22;x.strokeRect(31,31,W-62,H-62);x.strokeStyle=O;x.lineWidth=3;x.strokeRect(54,54,W-108,H-108);x.strokeRect(62,62,W-124,H-124);
 // angoli a scacchiera
 for(const [cx,cy] of [[42,42],[W-138,42],[42,H-138],[W-138,H-138]])for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#f7efdd':G;x.fillRect(cx+i*24,cy+j*24,24,24)}
 const t=(s,y,f,col=INK,cx=W/2)=>{x.font=f;x.fillStyle=col;x.textAlign='center';x.fillText(s,cx,y)};
 t('ChessValorem',142,`46px ${T}`,G);t('Diploma dell’Accademia',240,`84px ${T}`);t('conferito a',300,`600 28px ${F}`,'#4a635b');
 let z=88;const nm=name||'Il tuo nome';do{x.font=`${z}px ${T}`;z-=4}while(x.measureText(nm).width>1100&&z>30);t(nm,400,x.font,name?'#a5343b':'#b9a98a');
 x.strokeStyle=O;x.lineWidth=2;x.beginPath();x.moveTo(380,424);x.lineTo(1220,424);x.stroke();
 ['che ha completato le cinque scuole e le 48 lezioni, e ha ricomposto l’Italia','regione dopo regione, imparando a pensare prima di agire,','a rispettare chi ha di fronte e a ricominciare dopo ogni errore.'].forEach((s,i)=>t(s,482+i*42,`400 30px ${F}`));
 for(let i=0;i<5;i++){const [a,b,p]=SC[i],cx=260+i*270,cy=686;x.fillStyle='#e0ae3c';for(let k=0;k<12;k++){const r=k*Math.PI/6;x.beginPath();x.arc(cx+58*Math.cos(r),cy+58*Math.sin(r),16,0,7);x.fill()}x.beginPath();x.arc(cx,cy,60,0,7);x.fill();x.fillStyle='#fbfaf7';x.strokeStyle=G;x.lineWidth=3;x.beginPath();x.arc(cx,cy,50,0,7);x.fill();x.stroke();
  const v=art(p).replace('<svg ','<svg width="180" height="180" '),q=await img('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(/xmlns=/.test(v)?v:v.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')));if(q)x.drawImage(q,cx-36,cy-36,72,72);t(a,800,`700 26px ${F}`,G,cx);t(b,834,`400 24px ${F}`,'#4a635b',cx)}
 const L=await img('img/leo-orgoglio.webp');if(L){x.save();x.beginPath();x.arc(W/2,966,84,0,7);x.closePath();x.fillStyle='#f3c9bd';x.fill();x.clip();x.drawImage(L,W/2-84,878,168,189);x.restore();x.strokeStyle=O;x.lineWidth=5;x.beginPath();x.arc(W/2,966,84,0,7);x.stroke()}
 t('Leonardo',966,`52px ${T}`,INK,400);t('maestro dell’Accademia',1016,`400 24px ${F}`,'#4a635b',400);t(when,966,`40px ${T}`,INK,1200);t('data',1016,`400 24px ${F}`,'#4a635b',1200);x.strokeStyle='#c9b78f';x.lineWidth=2;for(const cx of [400,1200]){x.beginPath();x.moveTo(cx-170,984);x.lineTo(cx+170,984);x.stroke()}
 if(!done){x.save();x.translate(W/2,H/2);x.rotate(-.42);x.font=`160px ${T}`;x.textAlign='center';x.fillStyle='#b8444a40';x.fillText('ANTEPRIMA',0,50);x.restore()}
 return c.toDataURL('image/png')}
let job=0;async function refresh(){const id=++job,{ok,all}=CVLesson.count(),done=ok===all;let d=read('cv-dip','');if(done&&!d){d=new Date().toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'});write('cv-dip',d)}
 const n=box.querySelector('input').value.trim(),u=await paint(n,done,done?d:'—');if(id!==job)return;box.querySelector('img').src=u;box.querySelector('img').alt=`Diploma dell’Accademia ChessValorem${n?' di '+n:''}${done?'':', anteprima'}`;const a=box.querySelector('a');if(a){a.href=u;a.download='Diploma ChessValorem'+(n?' '+n.replace(/[^\p{L}\p{N} ._-]/gu,''):'')+'.png'}}
window.CVDiploma=()=>{const {ok,all}=CVLesson.count(),done=ok===all,back=document.activeElement;box.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Il tuo diploma"><h2>${done?'Il tuo diploma':'Il diploma ti aspetta'}</h2><p>${done?'Scrivi il tuo nome: comparirà sul diploma.':`Hai completato ${ok} ${ok===1?'lezione':'lezioni'} su ${all}. Ecco come sarà: scrivi il tuo nome e guarda l’effetto.`}</p><label>Il tuo nome<input maxlength="40" autocomplete="name"></label><img alt="" width="1600" height="1130"><div class="row">${done?'<a class="main" href="#">Scarica l’immagine</a>':''}<button data-x>Chiudi</button></div>${done?'<p>Se il pulsante non scarica, tieni premuto sull’immagine (o clic destro) e scegli «Salva immagine».</p>':''}</div>`;
 const i=box.querySelector('input');i.value=read('cv-name','');let w;i.oninput=()=>{write('cv-name',i.value.trim());clearTimeout(w);w=setTimeout(refresh,250)};box.querySelector('[data-x]').onclick=()=>{box.hidden=true;back?.focus?.({preventScroll:true})};box.onkeydown=e=>{if(e.key==='Escape')box.querySelector('[data-x]').click()};box.hidden=false;box.scrollTop=0;i.focus({preventScroll:true});refresh()};
document.getElementById('dip').onclick=()=>window.CVDiploma()}
