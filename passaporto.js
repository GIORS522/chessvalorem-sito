/* ChessValorem – il passaporto: un timbro per ogni piazza visitata, un sigillo d'oro per ogni regione conquistata.
   I timbri stanno in cv-pass: {regione: 'AAAA-MM-GG'}. I sigilli si leggono dalle lezioni. */
{
const $=i=>document.getElementById(i),box=$('pass'),toast=$('timbro'),B=document.body;
const {P,NAME}=window.CVItalia,ORD=['valle','piemonte','liguria','lombardia','trentino','veneto','friuli','emilia','toscana','umbria','marche','lazio','abruzzo','molise','campania','puglia','basilicata','calabria','sardegna','sicilia'];
const INK=['#1f4f8f','#9c2f3a','#1d6b4f','#6a3f8a'],GIRO=[-9,6,-4,11,-13,4,8],calm=matchMedia('(prefers-reduced-motion:reduce)');
let S={};try{S=JSON.parse(localStorage.getItem('cv-pass'))||{}}catch{}
const read=k=>{try{return localStorage.getItem(k)||''}catch{return''}},write=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const oggi=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-')};
const data=(s,o={day:'numeric',month:'short',year:'numeric'})=>{const [a,m,g]=s.split('-').map(Number);return new Date(a,m-1,g).toLocaleDateString('it-IT',o)};
const reg=()=>CVLesson.regions(),oro=r=>!!r&&r.length>0&&r.every(x=>x.ok),conta=()=>{const R=reg();return {t:ORD.filter(k=>S[k]).length,s:ORD.filter(k=>oro(R[k])).length}};
/* Il timbro: doppio anello, sagoma della regione, nome in giro e data al centro. */
function stamp(k){const i=ORD.indexOf(k),c=INK[i%4],[x,y,w,h]=P[k].i,z=Math.min(92/w,72/h),n=NAME[k].toUpperCase(),q=n.length>16?11.5:n.length>11?14:16.5;
 return `<svg viewBox="0 0 200 200" aria-hidden="true" style="transform:rotate(${GIRO[i%7]}deg)"><defs><path id="ga-${k}" d="M100 100m-74 0a74 74 0 0 1 148 0"/><path id="gb-${k}" d="M100 100m-85 0a85 85 0 0 0 170 0"/></defs><g fill="none" stroke="${c}"><circle cx="100" cy="100" r="95" stroke-width="5"/><circle cx="100" cy="100" r="64" stroke-width="2.5"/></g><path d="${P[k].d}" fill="${c}" opacity=".8" transform="translate(${100-(x+w/2)*z} ${88-(y+h/2)*z}) scale(${z})"/><g fill="${c}" font-family="Figtree,Arial,sans-serif" font-weight="700" text-anchor="middle"><text font-size="${q}" letter-spacing="1.5"><textPath href="#ga-${k}" startOffset="50%">${n}</textPath></text><text font-size="12.5" letter-spacing="1.5"><textPath href="#gb-${k}" startOffset="50%">CHESSVALOREM</textPath></text><text x="100" y="146" font-size="14.5">${data(S[k]||oggi(),{day:'2-digit',month:'2-digit',year:'numeric'})}</text></g></svg>`}
const grado=c=>c.t===20&&c.s===20?'Ambasciatore dell’Accademia':c.s===20?'Maestro dell’Accademia':c.t===20?'Viaggiatore d’Italia':'';
const dice=c=>c.t===20&&c.s===20?'Hai visto tutta l’Italia e hai imparato tutto quello che avevo da insegnarti. Adesso porta gli scacchi a qualcun altro.':c.t===20?'Venti piazze, venti timbri: l’hai girata tutta! Ora le lezioni ti aspettano, per i sigilli d’oro.':c.s===20?`Hai tutti i sigilli d’oro, complimenti! ${c.t?`Ti ${20-c.t===1?'manca un timbro':'mancano '+(20-c.t)+' timbri'}`:'Adesso prenditi il tempo di visitare le piazze'}: ogni regione ha qualcosa da raccontare.`:c.t+c.s===0?'Ogni viaggio comincia con un passo. Scegli una piazza e prendi il tuo primo timbro.':`Buon viaggio! Ti ${20-c.t===1?'manca un timbro':'mancano '+(20-c.t)+' timbri'} e ${20-c.s===1?'un sigillo':20-c.s+' sigilli'}.`;
let back=null;
const lock=o=>document.documentElement.style.overflow=o?'hidden':'';
function open(){back=document.activeElement;const R=reg(),c=conta(),g=grado(c);
 box.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Il tuo passaporto"><div class="pc"><div class="pe">${Seal(art(6),true)}</div><div><h2>Passaporto</h2><p>del viaggio in Italia</p></div><button data-x>Chiudi</button></div>
 <div class="pi"><div class="pf">${Leo(g?'orgoglio':'felice')}</div><div><label>Intestato a<input id="pnome" maxlength="40" autocomplete="name" placeholder="Il tuo nome"></label>${g?`<b class="gr">${g}</b>`:''}<p>${dice(c)}</p></div><dl><div><dt>Timbri</dt><dd>${c.t}<small> su 20</small></dd></div><div><dt>Sigilli d’oro</dt><dd>${c.s}<small> su 20</small></dd></div></dl></div>
 <p class="pq">Il timbro si prende visitando la piazza, il sigillo d’oro conquistando le lezioni della regione.</p>
 <div class="pg">${ORD.map((k,i)=>{const r=R[k]||[],w=oro(r),f=r.filter(x=>x.ok).length;return `<section><h3>${NAME[k]}</h3><div><button data-v="${k}" aria-label="${S[k]?`${NAME[k]}, timbro del ${data(S[k])}. Torna nella piazza`:`Visita la piazza: ${NAME[k]}`}"><span class="${S[k]?'':'vuoto'}">${S[k]?stamp(k):'Visita la piazza'}</span><small>${S[k]?data(S[k]):'Timbro da prendere'}</small></button><button data-l="${k}" aria-label="${w?`${NAME[k]}, sigillo d’oro conquistato. Ripassa le lezioni`:`Vai alle lezioni: ${NAME[k]}`}"><span class="${w?'':'vuoto'}">${w?Seal(art(i%6+1),true):'Vai alle lezioni'}</span><small>${w?r.some(x=>x.es)?'Conquistata per esame':'Conquistata':`${f} ${f===1?'lezione':'lezioni'} su ${r.length}`}</small></button></div></section>`}).join('')}</div></div>`;
 const n=$('pnome');n.value=read('cv-name');n.oninput=()=>write('cv-name',n.value.trim());
 box.hidden=false;box.scrollTop=0;lock(true);toast.hidden=true;box.querySelector('[data-x]').focus({preventScroll:true})}
const shut=()=>{box.hidden=true;lock(!$('giro').hidden);if(back?.isConnected)back.focus?.({preventScroll:true})};
const chiudiGiro=()=>{$('giro').hidden=true;lock(false);window.CVMusica?.force('')};
box.onclick=e=>{const b=e.target.closest('button');if(e.target===box||b&&'x' in b.dataset)return shut();if(!b)return;
 if(b.dataset.v){shut();chiudiGiro();return CVWorld.visit(b.dataset.v)}
 if(b.dataset.l){const r=reg()[b.dataset.l],x=r.find(y=>!y.ok)||r[0];shut();chiudiGiro();if(location.hash==='#gioca')location.hash='toscana';else{$('title').hidden=true;B.classList.add('in')}CVLesson.go(x.id);setTimeout(()=>{CVWorld.sit();scrollTo(0,0)},0)}};
box.onkeydown=e=>{if(e.key==='Escape')return shut();if(e.key!=='Tab')return;const F=[...box.querySelectorAll('button,input')],a=F[0],z=F[F.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}};
/* Si entra in una piazza nuova: il timbro cade sul foglietto, poi se ne va da solo. */
let via=0;
function bolla(){const k=B.dataset.env;if(!B.classList.contains('in')||B.dataset.look!=='piazza'||!$('title').hidden||!P[k]||S[k])return;
 S[k]=oggi();write('cv-pass',JSON.stringify(S));const c=conta();
 toast.innerHTML=`<button data-pass aria-label="Apri il passaporto"><span>${stamp(k)}</span><span><b>${NAME[k]}</b>${c.t===20?'Venti timbri: hai girato tutta l’Italia!':`Timbro numero ${c.t} nel tuo passaporto`}<u>Apri il passaporto</u></span></button>`;toast.hidden=false;
 if(!calm.matches)toast.querySelector('svg').animate([{opacity:0,transform:'scale(2.4) rotate(14deg)'},{opacity:1,transform:'scale(.94) rotate(-6deg)',offset:.7},{opacity:1}],{duration:480,delay:500,easing:'cubic-bezier(.5,0,.9,.6)',fill:'backwards'});
 clearTimeout(via);via=setTimeout(()=>toast.hidden=true,c.t===20?12000:6500)}
new MutationObserver(()=>{if(B.dataset.look!=='piazza')toast.hidden=true;bolla()}).observe(B,{attributes:true,attributeFilter:['class','data-env','data-look']});
document.addEventListener('click',e=>{if(e.target.closest('[data-pass]'))open()});
window.CVPass={conta,open,timbri:()=>({...S}),unisci(t){for(const k in t)if(ORD.includes(k)&&(!S[k]||t[k]<S[k]))S[k]=t[k];write('cv-pass',JSON.stringify(S))}};
}
