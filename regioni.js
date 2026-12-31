/* ChessValorem – «Il viaggio in Italia»: il filmato delle venti piazze e il quadro per entrarci. */
{
const $=i=>document.getElementById(i),box=$('giro'),film=$('film'),N={valle:'Valle d’Aosta',friuli:'Friuli Venezia Giulia',emilia:'Emilia-Romagna',trentino:'Trentino-Alto Adige'},nome=k=>N[k]||k[0].toUpperCase()+k.slice(1);
const Z={Nord:['valle','piemonte','liguria','lombardia','trentino','veneto','friuli','emilia'],Centro:['toscana','umbria','marche','lazio'],'Sud e isole':['abruzzo','molise','campania','puglia','basilicata','calabria','sardegna','sicilia']};
const lock=o=>document.documentElement.style.overflow=o?'hidden':'';
const trap=(el,e)=>{if(e.key!=='Tab')return;const F=[...el.querySelectorAll('button')].filter(x=>x.offsetParent),a=F[0],z=F[F.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}};
/* Il filo tra Italia e scacchi: chi sono i protagonisti, in ordine di tempo, e la riga che accompagna ogni piazza nel filmato. */
const CHI=[['piemonte','Verso il 1300','Iacopo da Cessole','Racconta la vita e i suoi valori attraverso i pezzi degli scacchi.'],['toscana','Verso il 1500','Luca Pacioli','Matematico, amico di Leonardo, scrive un trattato con oltre cento problemi.'],['calabria','1575','Leonardo da Cutro','Vince a Madrid, davanti al re di Spagna.'],['sicilia','1575','Paolo Boi','«Il Siracusano»: a Madrid batte anche lui i campioni spagnoli.'],['abruzzo','Fine Cinquecento','Giulio Cesare Polerio','Riempie quaderni di aperture, che girano l’Europa.'],['campania','Seicento','Alessandro Salvio','Apre a Napoli un’accademia di scacchi, come questa.'],['calabria','Seicento','Gioachino Greco','«Il Calabrese»: le sue trappole si studiano ancora oggi.'],['emilia','Settecento','I tre maestri di Modena','Del Rio, Lolli e Ponziani scrivono i libri della scuola italiana.']];
const RIGA={valle:'Qui giocò un Carlsen dodicenne',piemonte:'Torino, le Olimpiadi degli scacchi del 2006',liguria:'Sanremo 1930, il trionfo di Alekhine',lombardia:'Leonardo e Pacioli, amici a Milano',trentino:'Merano, il nome di un’apertura',veneto:'Marostica, gli scacchi viventi',friuli:'Trieste, un circolo nato nel 1904',emilia:'Modena, la scuola dei tre maestri',toscana:'Luca Pacioli e il suo trattato di scacchi',umbria:'Spoleto, 1480 ragazzi alla scacchiera',marche:'Porto San Giorgio, il festival degli scacchi',lazio:'Roma 1560, la sfida con Ruy López',abruzzo:'Polerio, il maestro di Lanciano',molise:'Venafro, scacchi di mille anni fa',campania:'Napoli, l’accademia di Salvio',puglia:'Castel del Monte, otto torri come otto colonne',basilicata:'La logica degli scacchi all’università',calabria:'Gioachino Greco, «il Calabrese»',sardegna:'Cagliari, i campionati italiani del 2022',sicilia:'Paolo Boi, «il Siracusano»'};
let back=null;
const shut=()=>{box.hidden=true;lock(false);window.CVMusica?.force('');const b=back?.isConnected?back:document.querySelector('#hello [data-giro]');b?.focus({preventScroll:true})};
window.CVGiro=()=>{back=document.activeElement;const e=document.body.classList.contains('in')?CVWorld.env():'',gioco=location.hash==='#gioca';
 box.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Il viaggio in Italia"><div class="gh"><h2>Il viaggio in Italia</h2><div class="gn">${CVMusica.btn()}<button data-vai="scuola">Accademia</button><button data-vai="gioco">Gioca</button><button data-x>Chiudi</button></div></div>
 <button class="gf" data-film><img src="img/v-sicilia.webp" alt=""><span><b>Guarda il filmato</b><i>Venti regioni in due minuti, dalle Alpi alla Sicilia</i></span></button>
 <button class="pb" data-pass><span>${Seal(art(6),true)}</span><span><b>Il tuo passaporto</b>${(c=>`${c.t} ${c.t===1?'timbro':'timbri'} e ${c.s} ${c.s===1?'sigillo d’oro':'sigilli d’oro'} su 20`)(CVPass.conta())}</span></button>
 <div class="filo"><div class="fl"><span>${Leo('calmo')}</span><div><h3>Venti regioni, una sola scacchiera</h3><p>Gli scacchi arrivarono in Italia da lontano, e qui trovarono casa. Il mio amico Luca Pacioli ne scrisse un trattato. Poi, nel 1575, un calabrese e un siciliano andarono fino a Madrid e batterono i campioni di Spagna. Ancora oggi, in tutto il mondo, una delle aperture più amate si chiama <b>Italiana</b>.</p><p>Per questo qui si viaggia e si impara insieme: ogni piazza custodisce una storia di scacchi.</p></div></div>
 <h4>I protagonisti</h4><ol>${CHI.map(([k,q,n,p])=>`<li><button data-r="${k}"><small>${q}</small><b>${n}</b>${p}<i>${nome(k)}</i></button></li>`).join('')}</ol></div>
 <p>${gioco?'Tocca un quadro per entrare nella piazza. Se ti siedi alla scacchiera, giochi lì.':'Tocca un quadro per entrare nella piazza. Sono tutte aperte, e sotto ognuna trovi la sua storia di scacchi.'}</p>${!gioco&&e&&e!=='salone'?'<button data-r="salone" class="sal">Torna nel salone</button>':''}
 ${Object.entries(Z).map(([z,l])=>`<h3>${z}</h3><div class="gg">${l.map(k=>`<button data-r="${k}"${k===e?' aria-current="true"':''}><img src="img/t-${k}.webp" alt="" loading="lazy" width="600" height="300"><b>${nome(k)}${k===e?' <em>Sei qui</em>':''}</b><span>${CVWorld.info(k)[4]}</span></button>`).join('')}</div>`).join('')}</div>`;
 box.hidden=false;box.scrollTop=0;lock(true);window.CVMusica?.force('vivaldi');box.querySelector('[data-film]').focus({preventScroll:true})};
const vai=k=>{stop();shut();CVWorld.visit(k)};
box.onclick=e=>{const b=e.target.closest('button');if(e.target===box||b&&'x' in b.dataset)return shut();if(b&&'film' in b.dataset)return start();if(b?.dataset.r)vai(b.dataset.r)};
box.onkeydown=e=>{if(e.key==='Escape')shut();trap(box,e)};
document.addEventListener('click',e=>{if(e.target.closest('[data-giro]'))CVGiro()});

/* Il filmato. draw(t) disegna qualunque istante: così pausa, avanti e indietro sono sempre precisi. */
const G=Object.values(Z).flat(),D=5.6,X=1.1,END=G.length*D,calm=matchMedia('(prefers-reduced-motion:reduce)');
let t=0,run=false,raf=0,prev=0,shown=-1,hide=0;const I=[];
const ease=x=>x*x*(3-2*x);
function layer(i){if(!I[i]){const m=new Image();m.src=`img/v-${G[i]}.webp`;m.alt='';I[i]=m;film.querySelector('.scr').append(m)}return I[i]}
function draw(){const i=Math.min(G.length-1,Math.floor(t/D)),u=t-i*D,W=innerWidth,H=innerHeight,end=t>=END;
 I.forEach((m,j)=>{if(m)m.style.opacity=0});
 for(const j of [i-1,i]){if(j<0||(j<i&&u>X))continue;const m=layer(j),p=calm.matches?.5:Math.min(1,(t-j*D)/(D+X)),z=j%3===2?1.13-.09*p:1.04+.09*p,s=Math.max(W/1774,H/887)*z,w=1774*s,h=887*s,go=Math.min(w-W,Math.max(W*.8,(w-W)*.0)),dir=j%2?-1:1;
  m.style.width=w+'px';m.style.height=h+'px';m.style.transform=`translate(${(W-w)/2+dir*go/2*(1-2*p)}px,${(H-h)*(.5+(j%3-1)*.25)}px)`;m.style.opacity=j===i?(i?Math.min(1,u/X):1):1;m.style.zIndex=j===i?2:1}
 if(i+1<G.length)layer(i+1);
 const c=film.querySelector('.cap'),k=G[i];if(shown!==i){shown=i;c.innerHTML=`<img src="img/nome-${k}.webp" alt="${nome(k)}"><span>${RIGA[k]}</span>`;film.querySelector('[data-f=entra]').textContent='Entra: '+nome(k)}
 const a=Math.min(1,Math.max(0,(u-.5)/.8)),o=end?0:Math.min(a,Math.max(0,(D-u)/.5));c.style.opacity=ease(Math.max(0,o));c.style.transform=calm.matches?'':`translateY(${(1-ease(a))*18}px)`;
 film.querySelector('.corsa i').style.width=100*Math.min(1,t/END)+'%';film.querySelector('.fine').hidden=!end}
function loop(n){raf=requestAnimationFrame(loop);const dt=Math.min(.1,(n-prev)/1000);prev=n;const i=Math.min(G.length-1,Math.floor(t/D));if(!run||document.hidden)return;if(!layer(i).complete)return;t=Math.min(END,t+dt);draw();if(t>=END){run=false;tasti();film.querySelector('.fine .main').focus({preventScroll:true})}}
const tasti=()=>{film.classList.toggle('fin',t>=END);film.classList.remove(run?'x':'quiet');film.querySelector('[data-f=pausa]').textContent=run?'Pausa':t>=END?'Rivedi':'Riprendi'};
const sveglia=()=>{film.classList.remove('quiet');clearTimeout(hide);hide=setTimeout(()=>{if(run&&!film.querySelector('.ctl').contains(document.activeElement))film.classList.add('quiet')},2600)};
function start(){t=0;run=true;shown=-1;I.length=0;film.innerHTML=`<div class="scr"></div><div class="top">${CVMusica.btn()}<button data-vai="scuola">Accademia</button><button data-vai="gioco">Gioca</button><button data-f="chiudi">Esci</button></div><div class="cap"></div><div class="fine" hidden><div>${Leo('felice')}<div><h2>Venti piazze, una scacchiera</h2><p>Ogni regione ha la sua piazza e le sue lezioni. Da dove vuoi cominciare?</p><div class="cb"><button class="main" data-f="quadro">Scegli una piazza</button><button data-f="scuola">Entra in Accademia</button><button data-f="pausa2">Rivedi il filmato</button></div></div></div></div><div class="ctl"><div class="corsa"><i></i></div><div class="cb"><button data-f="indietro" aria-label="Regione precedente">Indietro</button><button data-f="pausa">Pausa</button><button data-f="avanti" aria-label="Regione successiva">Avanti</button><button data-f="entra"></button></div></div>`;
 film.hidden=false;lock(true);window.CVMusica?.force('vivaldi',true);draw();tasti();sveglia();prev=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);film.focus({preventScroll:true})}
function stop(){if(film.hidden)return;run=false;cancelAnimationFrame(raf);film.hidden=true;film.innerHTML='';I.length=0;window.CVMusica?.force(box.hidden?'':'vivaldi')}
const salta=d=>{const i=Math.min(G.length-1,Math.floor(t/D));t=Math.max(0,Math.min(G.length-1,i+d))*D+(d?X*.99:0);if(t<X)t=0;draw();sveglia()};
const act=a=>{if(a==='chiudi'||a==='quadro'){stop();lock(true);box.querySelector(a==='quadro'?'.gg button':'[data-film]')?.focus({preventScroll:a!=='quadro'})}
 else if(a==='pausa'||a==='pausa2'){if(t>=END){t=0;run=true;shown=-1;draw();window.CVMusica?.force('vivaldi',true)}else run=!run;tasti();sveglia()}
 else if(a==='avanti')salta(1);else if(a==='indietro')salta(-1);
 else if(a==='entra')vai(G[Math.min(G.length-1,Math.floor(t/D))]);
 else if(a==='scuola')verso('scuola')};
/* Dal filmato e dal viaggio si va dritti alle lezioni o al gioco. */
function verso(v){stop();shut();const gia=document.body.classList.contains('in');let visto='';try{visto=localStorage.getItem('cv-welcome2')}catch{}CVWorld.enter(v==='gioco'?'gioca':'toscana');if(v==='scuola'&&(gia||visto))CVWorld.look('tavolo',true);scrollTo(0,0)}
document.addEventListener('click',e=>{const v=e.target.closest('[data-vai]')?.dataset.vai;if(v)verso(v)});
film.onclick=e=>{const a=e.target.closest('[data-f]')?.dataset.f;if(a)return act(a);if(!e.target.closest('.ctl,.fine,.top')){if(film.classList.contains('quiet'))sveglia();else act('pausa')}};
film.onpointermove=()=>sveglia();
film.onkeydown=e=>{sveglia();if(e.key==='Escape')act('chiudi');else if(e.key==='ArrowRight')act('avanti');else if(e.key==='ArrowLeft')act('indietro');else if(e.key===' '&&e.target===film){e.preventDefault();act('pausa')}trap(film,e)};
addEventListener('resize',()=>film.hidden||draw());
window.CVFilm={ferma:stop,at(x){run=false;t=x;draw();tasti()},state:()=>({t,run,i:shown}),len:END};
}
