/* ChessValorem – «Benvenuto in Accademia»: come funziona e i cinque passi. Si apre da sola la prima volta, poi dal suo pulsante. */
{
const $=i=>document.getElementById(i),box=$('acc'),B=document.body;
const D={1:['La scacchiera, i pezzi, lo scacco matto e la prima partita','Pazienza',1],2:['I colpi per vincere pezzi, senza perdere i tuoi','Attenzione',2],3:['Come cominciare bene una partita, capendo le idee','Curiosità',3],4:['Come fare un piano e scegliere i cambi giusti','Responsabilità',4],5:['I finali, il calcolo, il tempo e il tuo primo torneo','Umiltà',5]};
let back=null;
function open(){if(!box.hidden)return;back=document.activeElement;try{localStorage.setItem('cv-acc','1')}catch{}
 const S=CVLesson.schools(),h=CVLesson.here(),{ok,all}=CVLesson.count(),qui=S.find(s=>s.here).k,fine=ok===all;
 box.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Benvenuto in Accademia"><div class="gh"><h2>Benvenuto in Accademia</h2><button data-x>Chiudi</button></div>
 <div class="sl"><span>${Leo('calmo')}</span><p>${fine?'Hai già fatto tutta la strada: bravo! Ecco i cinque passi, se vuoi ripassarne uno.':'Si impara in <b>cinque passi</b>, dal primo pezzo al primo torneo. Vai con calma: riparti sempre da dove eri rimasto.'}</p></div>
 ${CVLesson.serve()?'<div class="ae"><p><b>Sai già giocare? Prima passa l’esame!</b>Sono 15 esercizi brevi, nessuna partita: quello che sai già non lo rifai.</p><button data-es>Fai l’esame d’ingresso</button></div>':''}
 <ul class="ar"><li><b>10 prove</b> per ogni lezione, tutte brevi: con 7 è conquistata.</li><li><b>Se sbagli, riprovi</b> quanto vuoi. «Aiuto» ti indica la strada.</li><li><b>Ogni regione</b> conquistata completa la tua Italia.</li></ul>
 <ol class="ap">${S.map(s=>`<li><button data-k="${s.k}" class="${s.k===qui&&!fine?'si':''}"><span class="as">${Seal(art(D[s.k][2]),s.ok===s.all)}</span><span class="at"><small>Passo ${s.k}${s.k===qui&&!fine?' <em>Sei qui</em>':''}</small><b>${s.name}</b>${D[s.k][0]}.<i>Il valore: ${D[s.k][1].toLowerCase()}. Regioni: ${s.regs.join(', ')}.</i></span><span class="an"><b>${s.ok}</b> su ${s.all}<small>lezioni</small></span></button></li>`).join('')}</ol>
 <div class="ab"><button class="main" data-x>${CVLesson.here().any?'Riprendi':'Comincia'}: ${h.num} ${h.name}</button>${CVLesson.fondamenta()||CVLesson.serve()?'':'<button data-es>So già giocare: fai l’esame</button>'}<button data-k="${qui}">Vedi tutte le ${all} lezioni</button></div></div>`;
 box.hidden=false;box.scrollTop=0;document.documentElement.style.overflow='hidden';box.querySelector('.main').focus({preventScroll:true})}
const shut=()=>{box.hidden=true;document.documentElement.style.overflow='';if(back?.isConnected)back.focus?.({preventScroll:true})};
box.onclick=e=>{const b=e.target.closest('button');if(e.target===box||b&&'x' in b.dataset)return shut();if(b&&'es' in b.dataset){shut();return CVLesson.esame()}if(b?.dataset.k){shut();$('cambia').click();const g=document.querySelector('[data-v=scuole]');if(g?.getAttribute('aria-pressed')==='false')g.click();$('qs'+b.dataset.k)?.scrollIntoView({block:'start'})}};
box.onkeydown=e=>{if(e.key==='Escape')shut();if(e.key==='Tab'){const F=[...box.querySelectorAll('button')],a=F[0],z=F[F.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}};
function prima(){let v='';try{v=localStorage.getItem('cv-acc')}catch{}if(v||B.classList.contains('esame')||!B.classList.contains('in')||B.dataset.sec!=='scuola'||B.dataset.look!=='tavolo'||location.hash==='#gioca')return;if(['title','film','giro','pass','about','quadro','party','dipl','esame'].some(i=>$(i)&&!$(i).hidden))return;open()}
new MutationObserver(prima).observe(B,{attributes:true,attributeFilter:['class','data-sec','data-look']});
$('acchi').onclick=open;window.CVAccademia={open};
}
