/* ChessValorem – «Porta i tuoi progressi»: un codice da copiare su un altro dispositivo. Niente passa da noi: i dati stanno tutti nel codice.
   Dentro (versione 1): prove superate, lezioni riconosciute dall'esame, timbri, partite vinte, nome e data del diploma.
   ID e TIMBRI fissano l'ordine dei bit: si può solo aggiungere in fondo, mai spostare, altrimenti i vecchi codici direbbero cose false. */
{
const $=i=>document.getElementById(i),box=$('esame');
const ID='1.0 1.1 1.2 1.3 1.4 1.5 1.6 1.7 1.8 1.9 1.10 1.13 1.11 1.14 1.12 2.1 2.2 2.3 2.4 2.5 2.6 2.7 2.8 2.9 3.1 3.2 3.3 3.4 3.5 3.6 3.7 3.8 4.1 4.2 4.3 4.4 4.5 4.6 4.7 4.8 5.1 5.2 5.3 5.4 5.5 5.6 5.7 5.8'.split(' ');
const TIMBRI='valle piemonte liguria lombardia trentino veneto friuli emilia toscana umbria marche lazio abruzzo molise campania puglia basilicata calabria sardegna sicilia'.split(' ');
const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',ZERO=Date.UTC(2026,0,1),G=864e5;
const somma=b=>{let h=2166136261;for(const x of b){h^=x;h=Math.imul(h,16777619)>>>0}return h};
const read=k=>{try{return localStorage.getItem(k)||''}catch{return''}},write=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const pl=(k,a,b)=>`${k} ${k===1?a:b}`,esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);

/* I bit in fila, poi gli zeri di seguito stretti: chi è all'inizio ha un codice corto. */
function crea(){const S=CVLesson.stato(),P=CVPass.timbri(),W=CVGame.info().wins,bit=[];
 for(const l of ID)for(let i=0;i<10;i++)bit.push(S.done.includes(l+'-'+i)?1:0);
 for(const l of ID)bit.push(S.ok[l]?1:0);
 const a=[];for(let i=0;i<bit.length;i+=8)a.push(bit.slice(i,i+8).reduce((q,x,j)=>q|x<<j,0));
 for(const k of TIMBRI){const g=P[k]?Math.max(1,Math.min(65535,Math.round((Date.parse(P[k])-ZERO)/G)+1)):0;a.push(g>>8,g&255)}
 for(let i=1;i<4;i++)a.push(Math.min(255,W[i]||0));
 a.push(...new TextEncoder().encode(JSON.stringify([read('cv-name').slice(0,40),read('cv-dip'),S.esame?[S.esame.g,S.esame.t,S.esame.d]:0])));
 const z=[1];for(let i=0;i<a.length;i++){z.push(a[i]);if(!a[i]){let k=1;while(k<255&&a[i+k]===0)k++;z.push(k);i+=k-1}}
 const h=somma(z);z.push(h>>>24,h>>>16&255,h>>>8&255);
 let o='',v=0,n=0;for(const x of z){v=v<<8|x;n+=8;while(n>=5){n-=5;o+=A[v>>n&31]}v&=(1<<n)-1}if(n)o+=A[v<<5-n&31];
 return 'CHESS'+o}

/* Legge anche un codice copiato dentro un messaggio, con spazi o a capo; se manca anche una sola lettera se ne accorge. */
function leggi(t){const s=t.toUpperCase().replace(/[^A-Z0-9]/g,''),i=s.lastIndexOf('CHESS');if(i<0)return null;
 const z=[];let v=0,n=0;for(const c of s.slice(i+5)){const k=A.indexOf(c);if(k<0)return null;v=v<<5|k;n+=5;if(n>=8){n-=8;z.push(v>>n&255)}v&=(1<<n)-1}
 if(z.length<8)return null;const f=z.splice(-3),h=somma(z);if(z[0]!==1||f[0]!==h>>>24||f[1]!==(h>>>16&255)||f[2]!==(h>>>8&255))return null;
 const a=[];for(let j=1;j<z.length;j++){if(z[j])a.push(z[j]);else{const k=z[++j];for(let q=0;q<k;q++)a.push(0)}}
 const nb=Math.ceil(ID.length*11/8),b=q=>a[q>>3]>>(q&7)&1,r={done:[],ok:{},timbri:{},wins:[0,0,0,0]};
 ID.forEach((l,x)=>{for(let i=0;i<10;i++)if(b(x*10+i))r.done.push(l+'-'+i);if(b(ID.length*10+x))r.ok[l]=1});
 TIMBRI.forEach((k,x)=>{const g=a[nb+2*x]<<8|a[nb+2*x+1];if(g)r.timbri[k]=new Date(ZERO+(g-1)*G).toISOString().slice(0,10)});
 const q=nb+40;for(let i=1;i<4;i++)r.wins[i]=a[q+i-1]||0;
 try{const [nome,dip,e]=JSON.parse(new TextDecoder().decode(new Uint8Array(a.slice(q+3))));r.nome=String(nome||'').slice(0,40);r.dip=String(dip||'').slice(0,40);r.esame=e?{g:+e[0]||0,t:+e[1]||0,d:String(e[2]).slice(0,40)}:null}catch{return null}
 return r}

const finestra=(t,mood,h,p,resto)=>CVLesson.finestra(t,`<h2>${h}</h2><div class="es1"><span>${Leo(mood)}</span><p>${p}</p></div>${resto}`);
const vuoto=()=>{const s=CVLesson.stato();return !s.done.length&&!Object.keys(s.ok).length&&!Object.keys(CVPass.timbri()).length&&!CVGame.info().wins.some(x=>x>0)};
function apri(){const v=vuoto();finestra('Porta i tuoi progressi','consiglio','Porta i tuoi progressi','Un vero viaggiatore porta con sé il suo quaderno. Il tuo resta su questo dispositivo: se vuoi continuare su un altro telefono o computer, ti do un codice e riparti da dove eri.',
 `<ol class="pp"><li><b>Qui</b> crea il codice e copialo.</li><li><b>Mandalo a te stesso</b>, per esempio con un messaggio o una mail.</li><li><b>Sull’altro dispositivo</b> apri «I tuoi progressi», poi «Porta i tuoi progressi», premi «Ho già un codice» e incollalo.</li></ol><p class="pn">Il codice è la fotografia di questo momento: se vai avanti, creane uno nuovo. Non si perde mai niente, perché i progressi si aggiungono a quelli che hai già. Tienilo per te: dentro ci sono i tuoi progressi e il tuo nome.</p><div class="eb">${v?'':'<button class="main" data-pp="crea">Crea il mio codice</button>'}<button ${v?'class="main" ':''}data-pp="ho">Ho già un codice</button><button data-no>Chiudi</button></div>${v?'<p class="pn">Qui non hai ancora progressi da portare: dopo la prima prova superata potrai creare il tuo codice.</p>':''}`)}
function mio(){const c=crea();finestra('Il tuo codice','felice','Il tuo codice','Eccolo! Copialo tutto e mandalo a te stesso. È lungo, ma non devi scriverlo né impararlo.',
 `<textarea class="pc1" id="pcod" readonly rows="6" aria-label="Il tuo codice" spellcheck="false">${c}</textarea><p class="pn" id="pmsg" role="status"></p><div class="eb"><button class="main" data-pp="copia">Copia il codice</button>${navigator.share?'<button data-pp="invia">Invia</button>':''}<button data-pp="apri">Indietro</button><button data-no>Chiudi</button></div>`)}
function ho(){finestra('Ho già un codice','calmo','Ho già un codice','Incolla qui il codice che hai creato sull’altro dispositivo. Prima di aggiungere qualcosa ti dico che cosa contiene.',
 `<textarea class="pc1" id="pcod" rows="6" aria-label="Incolla qui il codice" placeholder="Incolla qui il codice" autocomplete="off" autocapitalize="characters" spellcheck="false"></textarea><p class="pn" id="pmsg" role="alert"></p><div class="eb"><button class="main" data-pp="leggi">Leggi il codice</button><button data-pp="apri">Indietro</button><button data-no>Chiudi</button></div>`);$('pcod').focus()}
let R=null;
const elenco=r=>[pl(r.done.length,'prova superata','prove superate'),...(Object.keys(r.ok).length?[pl(Object.keys(r.ok).length,'lezione riconosciuta','lezioni riconosciute')+' dall’esame d’ingresso']:[]),...(Object.keys(r.timbri).length?[pl(Object.keys(r.timbri).length,'timbro','timbri')+' sul passaporto']:[]),...(r.wins.some(x=>x)?[pl(r.wins.reduce((a,b)=>a+b),'partita vinta','partite vinte')]:[]),...(r.dip?['il diploma del '+esc(r.dip)]:[])];
function guarda(){R=leggi($('pcod').value);if(!R){$('pmsg').textContent=$('pcod').value.trim()?'Questo codice non è completo, o manca qualche lettera. Torna sull’altro dispositivo, premi «Copia il codice» e incollalo di nuovo tutto intero.':'Prima incolla il codice nel riquadro.';$('pcod').focus();return}
 const io=read('cv-name'),altro=R.nome&&io&&R.nome.toLowerCase()!==io.toLowerCase();
 finestra('Che cosa contiene il codice',altro?'pensa':'felice',R.nome?`Il codice di ${esc(R.nome)}`:'Il codice è giusto',altro?`Attenzione: qui gioca ${esc(io)}, e il codice è di ${esc(R.nome)}. Se siete due persone diverse, i progressi si mescolano e poi non si possono più separare.`:vuoto()?'Ecco che cosa c’è dentro. Lo porto qui?':'Ecco che cosa c’è dentro. Lo aggiungo a quello che hai già qui: non perdi niente.',
 `<ul>${elenco(R).map(x=>`<li>${x}</li>`).join('')}</ul><div class="eb">${altro?'<button class="main" data-no>No, lascia stare</button><button data-pp="si">Aggiungi lo stesso</button>':'<button class="main" data-pp="si">Sì, aggiungi i progressi</button><button data-no>No, lascia stare</button>'}</div>`)}
function unisci(){if(!R)return;const r=R;R=null;CVLesson.unisci(r);CVPass.unisci(r.timbri);CVGame.unisci(r.wins);if(r.nome&&!read('cv-name'))write('cv-name',r.nome);if(r.dip&&!read('cv-dip'))write('cv-dip',r.dip);write('cv-welcome2','1');write('cv-acc','1');CVItalia.aggiorna();
 const {ok,all}=CVLesson.count(),g=Object.values(CVLesson.regions()).filter(x=>x.length&&x.every(y=>y.ok)).length;
 finestra('Progressi aggiunti','orgoglio','Bentornato!','Ho ritrovato il tuo quaderno. Adesso puoi continuare da qui.',`<ul><li><b>${ok}</b> ${ok===1?'lezione conquistata':'lezioni conquistate'} su ${all}</li><li><b>${g}</b> ${g===1?'regione conquistata':'regioni conquistate'} su 20</li><li><b>${CVPass.conta().t}</b> ${CVPass.conta().t===1?'timbro':'timbri'} su 20</li></ul><div class="eb"><button class="main" data-no>Continua</button>${ok===all?'<button data-pp="dip">Guarda il diploma</button>':''}</div>`)}
async function copia(){const t=$('pcod'),m=$('pmsg');let ok=false;try{await navigator.clipboard.writeText(t.value);ok=true}catch{t.focus();t.select();t.setSelectionRange(0,t.value.length);try{ok=document.execCommand('copy')}catch{}}
 m.textContent=ok?'Copiato! Adesso incollalo in un messaggio o in una mail per te.':'Il codice è selezionato: copialo con Ctrl+C, oppure tieni premuto e scegli «Copia».'}
box.addEventListener('click',e=>{const b=e.target.closest('[data-pp]');if(!b)return;const k=b.dataset.pp;
 if(k==='invia'){navigator.share({title:'I miei progressi su ChessValorem',text:$('pcod').value}).catch(()=>{});return}
 if(k==='dip'){box.hidden=true;document.documentElement.style.overflow='';return CVDiploma()}
 ({crea:mio,ho,apri,copia,leggi:guarda,si:unisci})[k]?.()});
window.CVPorta={apri,crea,leggi};
}
