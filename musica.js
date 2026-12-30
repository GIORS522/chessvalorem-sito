/* ChessValorem – la musica: piano nelle piazze e nel salone, più piano in partita, silenzio durante le lezioni.
   Per aggiungere un brano: il file in audio/, una riga in BRANI, e la regione in DOVE (piazze) o in GARA (partite). Le altre regioni usano DOVE.altre. */
{
const BRANI={bach:'audio/bach-preludio.mp3',vivaldi:'audio/vivaldi-primavera.mp3',merula:'audio/merula-lusignuola.mp3',serenata:'audio/mozart-serenata.mp3',rondo:'audio/mozart-rondo.mp3',elisa:'audio/beethoven-elisa.mp3'},DOVE={salone:'bach',altre:'vivaldi'};
for(const k of ['lombardia','piemonte','trentino','emilia','umbria','lazio','molise','campania','calabria','sardegna'])DOVE[k]='merula';
/* In partita, a rotazione secondo la regione. */
const GARA=['serenata','elisa','rondo'],gara=e=>GARA[Math.max(0,[...document.getElementById('place').options].findIndex(o=>o.value===e))%3];
const b=document.getElementById('mus'),A=new Audio();A.loop=true;A.preload='none';
let on=true;try{on=localStorage.getItem('cv-musica')!=='0'}catch{}
let forced='',cur='',unlocked=false,vol=0,timer=0;const at={};
const wish=()=>{if(forced)return {k:forced,v:.75};const B=document.body,m=B.dataset.look;if(!B.classList.contains('in')||!window.CVWorld)return null;
 if(B.dataset.sec!=='gioco'&&m!=='piazza')return null; // in lezione, silenzio
 const e=B.dataset.sec==='gioco'?CVWorld.home():CVWorld.env();return {k:m==='piazza'?DOVE[e]||DOVE.altre:gara(e),v:m==='piazza'?.7:.35}};
function paint(w){b.hidden=!w;b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Spegni la musica':'Accendi la musica');b.title=on?'Spegni la musica':'Accendi la musica'}
function start(w){if(cur!==w.k){if(cur)at[cur]=A.currentTime;cur=w.k;A.src=BRANI[cur];if(at[cur])A.addEventListener('loadedmetadata',()=>{A.currentTime=at[cur]||0},{once:true})}
 A.volume=vol=0;A.play().catch(()=>{})}
/* Ogni decimo di secondo il volume va verso quello giusto; a zero si ferma o cambia brano. */
function tick(){const w=wish(),go=on&&unlocked&&!document.hidden&&!A.error&&w;paint(w);
 const t=go&&(A.paused||cur===w.k)?w.v:0;
 if(go&&A.paused)return start(w);
 if(A.paused)return;
 vol=t>vol?Math.min(t,vol+.05):Math.max(t,vol-.08);A.volume=vol;
 if(vol===0&&t===0){A.pause();if(go)start(w)}}
/* I browser fanno partire l'audio solo dopo un tocco: il primo tocco lo sblocca. */
const unlock=()=>{unlocked=true;tick()};
for(const e of ['click','keydown'])document.addEventListener(e,()=>{if(!unlocked||(on&&A.paused))unlock()});
/* Lo stesso pulsante serve anche nel filmato e nel viaggio: btn() lo disegna, un clic vale ovunque. */
const altri=()=>document.querySelectorAll('[data-mus]').forEach(x=>{x.setAttribute('aria-pressed',on);x.setAttribute('aria-label',on?'Spegni la musica':'Accendi la musica');x.title=on?'Spegni la musica':'Accendi la musica'});
const cambia=()=>{on=!on;try{localStorage.setItem('cv-musica',on?'1':'0')}catch{}unlocked=true;tick();altri()};
b.onclick=e=>{e.stopPropagation();cambia()};document.addEventListener('click',e=>{if(e.target.closest('[data-mus]'))cambia()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)A.pause()});
setInterval(tick,100);paint(wish());
window.CVMusica={btn:()=>`<button data-mus class="nota" aria-pressed="${on}" aria-label="${on?'Spegni':'Accendi'} la musica" title="${on?'Spegni':'Accendi'} la musica">${b.innerHTML}</button>`,force(k,daCapo){forced=k;if(k){if(daCapo){at[k]=0;if(cur===k)A.currentTime=0}unlocked=true}tick()},state:()=>({on,cur,vol:+vol.toFixed(2),paused:A.paused,t:A.currentTime,err:A.error?.code||0})};
}
