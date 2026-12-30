/* ChessValorem – disegni dei pezzi, originali, condivisi da lezione e partita. */
const $=i=>document.getElementById(i),VALUE=[0,1,3,3,5,9,0],NAMES=['','pedone','Cavallo','Alfiere','Torre','Donna','Re'];
const foot='<path d="M10 41h25v-3c0-3-3-4-5-5H15c-2 1-5 2-5 5z"/>',SHAPE=['',
'<path d="M17 20.500h11l-1.500 2.500c0 5 1.500 8 4.500 11H14c3-3 4.500-6 4.500-11z"/><circle cx="22.500" cy="14.500" r="6"/>'+foot,
'<path d="M14 34c0-8 7-10 7-15l-6 4.500-5-3.500 1.500-5L18 8l1-5 4.500 4C31 7 35 13 35 24c0 4-1 7-3 10z"/><circle class="e" cx="19" cy="13" r="1.300"/>'+foot,
'<path d="M22.500 9c6 4 8 8 8 12 0 3-2 5-4 6l2.500 7H16l2.500-7c-2-1-4-3-4-6 0-4 2-8 8-12z"/><circle cx="22.500" cy="6.500" r="2.800"/><path class="s" d="M22.500 14.500v8M18.800 18.500h7.400"/>'+foot,
'<path d="M11 7h5.500v4h3.500V7h5v4h3.500V7H34v9l-3.500 3 1 15h-18l1-15-3.500-3z"/><path class="s" d="M14.500 19h16"/>'+foot,
'<path d="M8 13l6 8 1-12 5 11 2.500-13L25 20l5-11 1 12 6-8-5 15-1.500 6h-16L13 28z"/><circle cx="8" cy="11.500" r="2.200"/><circle cx="15" cy="7.500" r="2.200"/><circle cx="22.500" cy="5.500" r="2.200"/><circle cx="30" cy="7.500" r="2.200"/><circle cx="37" cy="11.500" r="2.200"/>'+foot,
'<path d="M22.500 3v10M18.500 6.500h8" style="stroke-width:3"/><path d="M15 34c-1-6-6-8-6-14 0-7 9-8 13.500-2C27 12 36 13 36 20c0 6-5 8-6 14z"/><path class="s" d="M22.500 18v10"/>'+foot];
const art=p=>{const w=p>0;return `<svg viewBox="0 0 45 45" fill="${w?'#fffdf9':'#16272b'}" stroke="${w?'#16272b':'#0a1417'}" stroke-width="1.600" stroke-linejoin="round" stroke-linecap="round"><style>.s{fill:none}</style><g ${w?'':'style="--k:#cfe0d8"'}>${SHAPE[Math.abs(p)].replaceAll('class="s"',`fill="none" stroke="${w?'#16272b':'#cfe0d8'}"`).replaceAll('class="e"',`fill="${w?'#16272b':'#cfe0d8'}" stroke="none"`)}</g></svg>`.replace('<style>.s{fill:none}</style>','')};
