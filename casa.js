/* ChessValorem – Home, musica sì/no e uscita. Il tasto Indietro del telefono riporta alla Home, e dalla Home si esce. */
{
const $=i=>document.getElementById(i),B=document.body,T=$('title'),qui=location.pathname+location.search;
let passi=0,salto=false;
const segna=()=>{try{history.replaceState({cv:passi},'')}catch{}};
/* Si parte sempre dalla Home: così ogni sezione aperta dopo è un passo da cui si può tornare indietro. */
try{history.replaceState({cv:0},'',qui)}catch{}
function chiudi(){for(const i of ['film','pass','giro','italia2','about','quadro','esame','acc','scelta','intro','party','dipl','timbro','avviso']){const e=$(i);if(!e||e.hidden)continue;
  if(i==='film')CVFilm.ferma();else e.hidden=true}
 document.documentElement.style.overflow='';window.CVMusica?.force('')}
function mostra(){chiudi();CVLesson.ferma();B.classList.remove('in');T.hidden=false;CVWelcome.home();T.scrollTop=0}
function home(){mostra();if(!passi)return;const d=passi;passi=0;salto=true;try{history.go(-d)}catch{salto=false}}
$('casa').onclick=home;const h=document.querySelector('header h1');h.onclick=home;h.title='Torna alla Home';
addEventListener('hashchange',()=>{const s=history.state;if(s&&'cv' in s)passi=s.cv;else{passi++;segna()}});
addEventListener('popstate',e=>{if(salto){salto=false;passi=0;return}
 const s=e.state;if(!s||!('cv' in s))return;passi=s.cv;if(!location.hash){if(T.hidden)mostra()}else if(!T.hidden)CVWorld.enter(location.hash==='#gioca'?'gioca':'toscana')});
/* Chi entra senza cambiare indirizzo (per esempio visitando una piazza) lascia comunque un passo. */
new MutationObserver(()=>{if(T.hidden&&!location.hash)try{passi=1;history.pushState({cv:1},'',qui+'#toscana')}catch{}}).observe(T,{attributes:true,attributeFilter:['hidden']});
/* Un clic sulla nota dice sempre che cosa è successo: in lezione la musica tace, e altrimenti sembrerebbe rotta. */
const av=$('avviso');let via=0;
document.addEventListener('click',e=>{if(!e.target.closest('#mus,[data-mus]')||!$('film').hidden)return;const on=CVMusica.state().on;
 av.textContent=on?'Musica accesa. '+(B.classList.contains('in')&&B.dataset.sec==='scuola'&&B.dataset.look!=='piazza'?'In lezione c’è silenzio: la senti nelle piazze e nelle partite.':B.classList.contains('in')?'':'La senti nelle piazze e nelle partite.'):'Musica spenta.';
 av.hidden=false;clearTimeout(via);via=setTimeout(()=>{av.hidden=true},3500)});
window.CVCasa={home};
}
