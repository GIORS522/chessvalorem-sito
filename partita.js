/* ChessValorem – «Scegli la tua partita»: le tre tappe, quale conviene, e lo stato sempre visibile accanto alla scacchiera. */
{
const $=i=>document.getElementById(i),box=$('scelta'),st=$('stato'),place=$('place');
const T=[null,
 {n:'Facile',r:'toscana',t:'Prima tappa',p:'Il computer sbaglia spesso, e a volte non vede nemmeno il matto. Giusto se hai appena imparato le mosse.'},
 {n:'Medio',r:'veneto',t:'Seconda tappa',p:'Prende i pezzi lasciati soli, ma non guarda lontano. Giusto se conosci un po’ di tattica.'},
 {n:'Difficile',r:'lombardia',t:'Terza tappa',p:'Pensa molte mosse avanti e non regala niente. Giusto se giochi da tempo.'}];
const nome=k=>[...place.options].find(o=>o.value===k).text,inn=k=>k==='marche'?'nelle Marche':k==='lazio'?'nel Lazio':k==='molise'?'in Molise':'in '+nome(k);
const corso=()=>CVGame.count()>1&&!CVGame.ended(),vit=k=>k===1?'1 vittoria':k+' vittorie';
/* La tappa consigliata: si sale con tre vittorie. */
const adatta=w=>w[3]||w[2]>=3?3:w[2]||w[1]>=3?2:1;
let side=1,where='',skip=false,back=null;
const punti=k=>`<span class="pt" aria-hidden="true">${[0,1,2].map(i=>`<i class="${i<k?'si':''}"></i>`).join('')}</span>`;
function draw(){const {level,wins}=CVGame.info(),c=adatta(wins),on=corso();
 box.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Scegli la tua partita"><div class="gh"><h2>Scegli la tua partita</h2><button data-x>Chiudi</button></div>
 <div class="sl"><span>${Leo('consiglio')}</span><p>Si gioca contro il computer, in tre tappe. <b>Si comincia in Toscana, dal livello Facile.</b> Con tre vittorie sei pronto per la tappa dopo, ma se vuoi una partita più difficile puoi sceglierla subito: sono tutte aperte.</p></div>
 ${on?`<button class="sc" data-x><b>Continua la partita in corso</b><span>Livello ${T[level].n}, ${inn(place.value)}</span></button>`:''}
 <div class="st">${[1,2,3].map(l=>{const k=where||T[l].r,w=wins[l];return `<section class="${l===c?'si':''}"><div class="im"><img src="img/t-${k}.webp" alt="">${l===c?'<em>Consigliata per te</em>':''}</div><small>${T[l].t}</small><h3>${T[l].n}<span>${inn(k)}</span></h3><p>${T[l].p}</p><div class="vi">${punti(w)}<span>${l<3?(w>=3?`${vit(w)}: tappa superata`:`${vit(w)} su 3`):w?vit(w):'Ancora nessuna vittoria'}</span></div><button class="${l===c?'main':''}" data-l="${l}">Gioca: ${T[l].n}</button></section>`}).join('')}</div>
 <div class="so"><div role="group" aria-label="Con quali pezzi giochi"><b>Giochi con</b><span><button data-s="1" aria-pressed="${side===1}">Bianco</button><button data-s="-1" aria-pressed="${side===-1}">Nero</button></span></div><select id="dove" aria-label="In quale piazza"><option value="">In quale piazza?</option>${[...place.options].map(o=>`<option value="${o.value}"${o.value===where?' selected':''}>${o.text}</option>`).join('')}</select></div>
 <p class="sn">La piazza cambia solo il panorama, non la difficoltà. Durante la partita puoi sempre chiedere un suggerimento o tornare indietro di una mossa.</p>${on?'<p class="sn">Se cominci una partita nuova, quella in corso si chiude.</p>':''}</div>`;
 $('dove').onchange=e=>{where=e.target.value;const y=box.scrollTop;draw();box.scrollTop=y;$('dove').focus({preventScroll:true})}}
function open(){if(!box.hidden)return;back=document.activeElement;side=CVGame.info().side;where='';draw();box.hidden=false;box.scrollTop=0;document.documentElement.style.overflow='hidden';box.querySelector('.sc,section.si button').focus({preventScroll:true})}
const shut=()=>{box.hidden=true;document.documentElement.style.overflow='';if(back?.isConnected)back.focus?.({preventScroll:true})};
box.onclick=e=>{const b=e.target.closest('button');if(e.target===box||b&&'x' in b.dataset)return shut();if(!b)return;
 if(b.dataset.s){side=+b.dataset.s;const y=box.scrollTop;draw();box.scrollTop=y;box.querySelector(`[data-s="${side}"]`).focus({preventScroll:true})}
 else if(b.dataset.l){const l=+b.dataset.l;shut();CVGame.begin(l,side,where||T[l].r);if(document.body.dataset.look==='piazza')CVWorld.look('tavolo',true)}};
box.onkeydown=e=>{if(e.key==='Escape')shut();if(e.key==='Tab'){const F=[...box.querySelectorAll('button,select')],a=F[0],z=F[F.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}};
/* Accanto alla scacchiera: livello, piazza e quanto manca per salire. */
function stato(){const {level:l,wins}=CVGame.info(),w=wins[l];st.innerHTML=`<b>Livello ${T[l].n}</b><span>${inn(place.value)}</span>${punti(w)}<small>${l<3?(w>=3?`${vit(w)}: sei pronto per il livello ${T[l+1].n}`:`${vit(w)} su 3 per salire al livello ${T[l+1].n}`):w?`${vit(w)} al livello più alto`:'Il livello più alto'}</small>`}
place.addEventListener('change',stato);$('new').onclick=open;stato();
window.CVScelta={open,stato,corso,salta(){skip=true},auto(){if(skip){skip=false;return}if(!corso())open()}};
}
