/* ChessValorem – il benvenuto di Leonardo (solo la prima volta) e la pagina «Chi siamo». */
{
const el=i=>document.getElementById(i),W=()=>window.CVWorld,box=el('hello');
// x = punto della piazza verso cui girarsi (coordinate dell'immagine); senza x si guarda il tavolo
const TOUR=[
 {t:'Piacere, io sono Leonardo',m:'calmo',one:1,p:'Questo è il salone della nostra Accademia. Qui si impara a giocare a scacchi, e intanto si scopre l’Italia. Ti accompagno io: ci vuole un minuto.'},
 {t:'Una scuola per tutti',x:890,m:'consiglio',p:'Non hai mai toccato un pezzo? Si comincia dal Pedone, e nessuno ti mette fretta. Ogni lezione ha dieci prove: si impara muovendo i pezzi.'},
 {t:'Un viaggio in Italia',x:590,v:-.08,m:'felice',p:'Qui dentro si studia, là fuori si gioca. Le partite si svolgono nelle piazze delle regioni: sono venti, e ti aspettano tutte.'},
 {t:'Sbagliare fa parte del gioco',x:1232,v:innerWidth>760?-.36:-.46,m:'orgoglio',p:'Sul leggio c’è un trattato di scacchi, ispirato a quello del mio amico Luca Pacioli. Anche i maestri si fermano a pensare: se ti blocchi chiedi aiuto, poi riprova quante volte vuoi.'},
 {t:'La prima lezione ti aspetta',m:'felice',one:1,p:'Puoi cominciare subito, oppure guardarti intorno: trascina per girare il salone e tocca i cerchi per ascoltare le sue storie.',end:1}];
let n=-1;
const seen=()=>{try{return localStorage.getItem('cv-welcome2')}catch{return''}},mark=()=>{try{localStorage.setItem('cv-welcome2','1')}catch{}};
const out=()=>(W()?.env()||'salone')!=='salone';
function plain(){n=-1;box.className='';box.innerHTML='<div class="bub"><p>Trascina per guardarti intorno e tocca i cerchi per scoprire '+(out()?'la piazza':'il salone')+'.</p><div class="go2"><button class="main" id="sit">'+(out()&&W().home()==='salone'?'Torna alla lezione':W()&&W().home()!=='salone'?'Siediti alla scacchiera':'Vai alla lezione')+'</button><button data-giro>'+(out()?'Visita un’altra regione':'Il viaggio in Italia')+'</button></div></div>';el('sit').onclick=()=>W().sit()}
function show(i,focus=true){n=i;const s=TOUR[i];W().turn(s.x,s.v);box.className='tour '+(s.one?(innerWidth>760?'one':'one f'):'f');
 box.innerHTML=`<div class="bub" role="group" aria-label="Benvenuto, ${i+1} di ${TOUR.length}">${s.m?`<div class="face">${Leo(s.m)}</div>`:''}<h2>${s.t}</h2><p>${s.p}</p><div class="go2">${s.end?'<button class="main" data-a="sit">Vai alla prima lezione</button><button data-a="stay">Guardo il salone</button>':`<button class="main" data-a="next">${i?'Avanti':'Cominciamo'}</button>${i?'<button data-a="prev">Indietro</button>':''}<button class="skip" data-a="stay">Salta</button>`}<span>${i+1} di ${TOUR.length}</span></div></div>`;
 if(focus)box.querySelector('.main').focus({preventScroll:true})}
box.addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;if(a==='next')return show(n+1);if(a==='prev')return show(n-1);mark();plain();if(a==='sit')W().sit();else W().turn()});
plain();
const can=()=>!!W()?.has3();
// la prima partita: tre schede brevi, poi si gioca
const GAME=[
 {m:'felice',t:'La tua prima partita vera',p:'Stai per giocare una partita intera contro il computer. Siamo in Toscana, la prima tappa del viaggio: qui si comincia dal livello Facile, senza orologio e senza fretta.'},
 {m:'consiglio',t:'Chiedi pure aiuto',p:'«Suggerimento» ti segna una buona mossa: prima di giocarla, prova a capire il perché. «Torna indietro» annulla la tua ultima mossa. Non è barare: è studiare.'},
 {m:'orgoglio',t:'Si cresce un passo alla volta',p:'Dopo tre vittorie ti proporrò il livello Medio, in Veneto, e poi il Difficile, in Lombardia. E quando vuoi, l’Accademia ti aspetta con la tattica, le aperture, la strategia e i finali.'}];
const I=el('intro');let gi=0;
const gseen=()=>{try{return localStorage.getItem('cv-play')}catch{return''}},gmark=()=>{try{localStorage.setItem('cv-play','1')}catch{}};
const green=()=>{try{return (JSON.parse(localStorage.getItem('cv-l3'))?.done||[]).length<30}catch{return true}};
function card(i){gi=i;const s=GAME[i],end=i===GAME.length-1,on=window.CVGame.count()>0&&!window.CVGame.ended();I.hidden=false;
 I.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Prima di giocare, ${i+1} di ${GAME.length}"><div class="face">${Leo(s.m)}</div><h2>${s.t}</h2><p>${s.p}${end&&green()?' Se non conosci ancora tutti i pezzi, passa prima dalle lezioni: giocherai più contento.':''}</p><div class="go">${end?`<button class="main" data-g="easy">${on?'Nuova partita facile':'Comincia, livello Facile'}</button>${green()?'<button data-g="school">Prima le lezioni</button>':''}<button data-g="me">${on?'Continuo la mia partita':'Scegli il livello'}</button>`:`<button class="main" data-g="next">Avanti</button>${i?'<button data-g="prev">Indietro</button>':''}<button data-g="me">Salta</button>`}<span>${i+1} di ${GAME.length}</span></div></div>`;
 I.querySelector('.main').focus({preventScroll:true})}
const shut=()=>{I.hidden=true;gmark()};
I.addEventListener('click',e=>{const a=e.target.closest('[data-g]')?.dataset.g;if(!a)return;if(a==='next')return card(gi+1);if(a==='prev')return card(gi-1);shut();if(a==='easy')window.CVGame.begin();if(a==='me'&&!window.CVScelta.corso())window.CVScelta.open();if(a==='school')location.hash='toscana'});
addEventListener('keydown',e=>{if(I.hidden)return;if(e.key==='Escape')shut();if(e.key==='Tab'){const f=[...I.querySelectorAll('button')],a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
el('how').onclick=()=>card(0);
window.CVWelcome={fresh:()=>{window.CVScelta.salta();return true},play(){window.CVScelta.auto()},plain,first(){if(!seen()&&can())show(0)},show};
// la copertina: Leonardo accoglie chi arriva, chiede se sa già giocare e saluta chi torna
const C=el('cover'),LV=[['2.1','Tattica'],['3.1','Aperture'],['4.1','Strategia'],['5.1','Perfezionamento']];
const nota=()=>{let on=true;try{on=localStorage.getItem('cv-musica')!=='0'}catch{}return `<button class="lk" data-mus aria-pressed="${on}"><span class="s">Musica: sì</span><span class="n">Musica: no</span></button>`};
const inizio=()=>window.CVLesson.here().any||seen()||window.CVGame.count()>0?'torna':'nuovo';
function cover(k,focus){const h=window.CVLesson.here(),{ok,all}=window.CVLesson.count(),game=window.CVGame.count()>0&&!window.CVGame.ended();
 const S={nuovo:['felice','Benvenuto!','Qui impari gli scacchi viaggiando per l’Italia, una regione alla volta. Sai già giocare?',[['zero','No, comincio da zero',1],['so','Sì, so giocare',1]]],
  so:['consiglio','Vuoi saltare le basi? Prima passa l’esame!','Può sembrare una perdita di tempo, ma è importante, ed è <b>nel tuo interesse</b>: anche chi gioca da anni può avere qualche vuoto nelle basi. Sono <b>15 esercizi brevi</b>, nessuna partita da giocare: quello che sai già non lo rifai più.',[['es','Fai l’esame d’ingresso',1],['gioca','Gioca una partita'],['zero','Parto dall’inizio'],['scegli','Vado avanti senza esame'],['su','Indietro']]],
  scegli:['calmo','Va bene, scegli tu','L’esame resta qui, quando vuoi farlo: lo trovi in «I tuoi progressi». Da quale argomento cominci?',[...LV.map(x=>['l'+x[0],x[1]]),['so','Ci ripenso, faccio l’esame']]],
  torna:ok===all?['orgoglio','Bentornato!','Hai conquistato tutte le lezioni e tutta l’Italia. Oggi che cosa facciamo?',[['gioca',game?'Continua la partita':'Gioca una partita',1],['riprendi','Ripassa le lezioni'],['salone','Vai nel salone']]]
   :['felice','Bentornato!',`Ti aspetta la lezione ${h.num}, «${h.name}». Hai conquistato ${ok===1?'1 lezione':ok+' lezioni'} su ${all}.`,[['riprendi','Riprendi la lezione',1],['gioca',game?'Continua la partita':'Gioca una partita'],['salone','Vai nel salone']]],
  fuori:['calmo','Arrivederci!',(ok?'Quello che hai conquistato è al sicuro su questo dispositivo: la prossima volta riparti da qui. ':'Torna quando vuoi: la scacchiera ti aspetta. ')+'Ora puoi chiudere questa pagina.',[['rientra','Resto ancora un po’',1]]]}[k];
 C.className=k==='so'?'on avv':'on';C.innerHTML=`<div class="lf">${Leo(S[0])}</div><h2>${S[1]}</h2><p>${S[2]}</p><div class="cb">${S[3].map(([a,t,m])=>`<button data-c="${a}"${m?' class="main"':a==='su'||a==='scegli'||a==='so'&&k==='scegli'?' class="lk"':''}>${t}</button>`).join('')}${k==='so'||k==='scegli'||k==='fuori'?'':'<button class="lk" data-giro>Il viaggio in Italia</button><button class="lk" data-c="chi">Chi siamo</button>'+nota()+'<button class="lk" data-c="fuori">Esci</button>'}</div>`;
 if(focus)C.querySelector('button').focus({preventScroll:true})}
const tocca=e=>{const a=e.target.closest('[data-c]')?.dataset.c;if(!a)return;if(a==='chi')return open();if(a==='so')return cover('so',true);if(a==='su')return cover('nuovo',true);if(a==='scegli'){window.CVLesson.salta();return cover('scegli',true)}if(a==='fuori'){cover('fuori',true);try{window.close()}catch{}return}if(a==='rientra')return cover(inizio(),true);
 if(a==='zero')window.CVLesson.go('1.0');if(a[0]==='l')window.CVLesson.go(a.slice(1));
 if(a==='gioca')return W().enter('gioca');const via=a[0]==='l'||a==='riprendi'||a==='es';if(via)mark();W().enter('toscana');if(via){W().look('tavolo',true);scrollTo(0,0)}if(a==='es')window.CVLesson.esame()};C.addEventListener('click',tocca);el('patto').addEventListener('click',tocca);
// pagina «Chi siamo»
const A=el('about');let back=null;
const open=()=>{back=document.activeElement;A.hidden=false;A.scrollTop=0;document.documentElement.style.overflow='hidden';A.querySelector('[data-x]').focus({preventScroll:true})};
const close=()=>{A.hidden=true;document.documentElement.style.overflow='';back?.focus?.({preventScroll:true})};
document.querySelectorAll('.who').forEach(b=>b.onclick=open);A.querySelector('[data-x]').onclick=close;
addEventListener('keydown',e=>{if(A.hidden)return;if(e.key==='Escape')close();if(e.key==='Tab'){const f=[...A.querySelectorAll('button:not([hidden]),a[href]')],a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
A.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{close();mark();plain();W().enter(b.dataset.go);W().look('tavolo')});
A.querySelectorAll('[data-giu]').forEach(b=>b.onclick=()=>el(b.dataset.giu).scrollIntoView({behavior:'smooth'}));el('replay').onclick=()=>{close();mark();W().enter('toscana');if(can())show(0)};
cover(inizio());window.CVWelcome.home=()=>cover(inizio(),true);
}
