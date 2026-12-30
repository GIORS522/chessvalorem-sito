/* ChessValorem – finali perfetti: Re e Torre, oppure Re e pedone in colonna e, contro Re.
   Scritto da zero. Calcola tutte le posizioni una volta sola e sa sempre la mossa migliore, per il Nero e per l'Aiuto. */
(function(root){'use strict';
const D=[-9,-8,-7,-1,1,7,8,9],near=(a,b)=>Math.max(Math.abs((a&7)-(b&7)),Math.abs((a>>3)-(b>>3)))<=1;
const KM=Array.from({length:64},(_,s)=>D.map(d=>s+d).filter(t=>t>=0&&t<64&&t!==s&&near(s,t)));
const LINE=(r,s,wk)=>{if(r===s)return false;const f=r&7,q=r>>3,F=s&7,Q=s>>3;if(f!==F&&q!==Q)return false;const d=f===F?(Q>q?8:-8):(F>f?1:-1);for(let t=r+d;t!==s;t+=d)if(t===wk)return false;return true};
const IX=(w,b,x)=>(w*64+b)*64+x,memo={};
// Per la Torre basta il Re nero in un ottavo di scacchiera: gli altri casi sono la stessa cosa allo specchio.
const canon=(w,b,x)=>{const fl=(s,k)=>{let f=s&7,r=s>>3;if(k&1)f=7-f;if(k&2)r=7-r;if(k&4)[f,r]=[r,f];return r*8+f};let k=((b&7)>3?1:0)|((b>>3)>3?2:0);const c=fl(b,k);if((c>>3)>(c&7))k|=4;return IX(fl(w,k),fl(b,k),fl(x,k))};
function solve(T){if(memo[T])return memo[T];const R=T==='R',W=new Uint8Array(262144),B=new Uint8Array(262144),key=R?canon:IX;
 const hits=(w,b,x)=>R?LINE(x,b,w):(b>>3)===(x>>3)+1&&Math.abs((b&7)-(x&7))===1;
 const bm=(w,b,x)=>KM[b].filter(t=>!near(t,w)&&(t===x?!near(w,x):!(R?LINE(x,t,w):hits(w,t,x))));
 const wm=(w,b,x)=>{const o=KM[w].filter(t=>t!==x&&!near(t,b)).map(t=>[t,x]);if(R){for(const d of[-8,8,-1,1])for(let p=x,t=x+d;t>=0&&t<64&&(d===8||d===-8||t>>3===p>>3);p=t,t+=d){if(t===w||t===b)break;o.push([w,t])}}
  else{if(x+8!==w&&x+8!==b){o.push([w,x+8]);if(x>>3===1&&x+16!==w&&x+16!==b)o.push([w,x+16])}}return o};
 const queen=(w,b,x)=>{if(near(b,x)&&!near(w,x))return false;const at=s=>{const df=Math.abs((s&7)-(x&7)),dr=Math.abs((s>>3)-(x>>3));if(s===x)return near(w,x);if(!(df===0||dr===0||df===dr))return false;const sf=Math.sign((s&7)-(x&7)),sr=Math.sign((s>>3)-(x>>3));for(let t=x+sr*8+sf;t!==s;t+=sr*8+sf)if(t===w)return false;return true};return at(b)||KM[b].some(t=>!near(t,w)&&!at(t))};
 let lw=[],lb=[];for(let b=0;b<64;b++){if(R&&((b&7)>3||(b>>3)>(b&7)))continue;for(let w=0;w<64;w++){if(near(w,b))continue;for(const x of R?KM.keys():[12,20,28,36,44,52]){if(x===w||x===b)continue;const p={i:IX(w,b,x)};
   const m=bm(w,b,x);if(!m.length){if(hits(w,b,x))B[p.i]=1}else if(!m.includes(x)){p.n=m.map(t=>key(w,t,x));lb.push(p)}
   if(!hits(w,b,x)){const q={i:p.i,n:[]};for(const [a,c] of wm(w,b,x)){if(!R&&c>55){if(queen(a,b,c))W[q.i]=2}else q.n.push(key(a,b,c))}if(!W[q.i])lw.push(q)}}}}
 for(let d=1,go=true,idle=0;idle<3&&d<250;d++){go=false;if(d%2){lw=lw.filter(p=>{if(!p.n.some(k=>B[k]&&B[k]<=d))return true;W[p.i]=d+1;go=true;return false})}else lb=lb.filter(p=>{if(!p.n.every(k=>W[k]&&W[k]<=d))return true;B[p.i]=d+1;go=true;return false});idle=go?0:idle+1}
 return memo[T]={W,B,key,wm,bm,queen,R}}
const read=g=>{let x=-1,T='';for(let s=0;s<120;s++)if(!(s&136)&&(g.b[s]===4||g.b[s]===1)){x=(s>>4)*8+(s&7);T=g.b[s]===4?'R':'P'}return{w:(g.king[0]>>4)*8+(g.king[0]&7),b:(g.king[1]>>4)*8+(g.king[1]&7),x,T}};
const nm=s=>'abcdefgh'[s&7]+((s>>3)+1);
/* best: mossa migliore di chi deve muovere; won: il Bianco vince ancora? */
root.Finali={best(g){const{w,b,x,T}=read(g);if(x<0)return'';const S=solve(T);
  if(g.turn>0){let u='',top=999;for(const[a,c]of S.wm(w,b,x)){const v=c>55&&!S.R?(S.queen(a,b,c)?1:0):S.B[S.key(a,b,c)];if(v&&v<top){top=v;u=c===x?nm(w)+nm(a):nm(x)+nm(c)+(c>55&&!S.R?'q':'')}}return u}
  let u='',top=-1;for(const t of S.bm(w,b,x)){const v=t===x?999:S.W[S.key(w,t,x)]||500;if(v>top){top=v;u=nm(b)+nm(t)}}return u},
 won(g){const{w,b,x,T}=read(g);if(x<0)return false;const S=solve(T);return !!(g.turn>0?S.W:S.B)[S.key(w,b,x)]},
 dist(g){const{w,b,x,T}=read(g),S=solve(T);return(g.turn>0?S.W:S.B)[S.key(w,b,x)]},wins(g){const o=[];for(const m of g.legal()){g.make(m);if(CV.promo(m)||this.won(g))o.push(CV.uci(m));g.undo()}return o}}})(typeof window==='undefined'?globalThis:window);
