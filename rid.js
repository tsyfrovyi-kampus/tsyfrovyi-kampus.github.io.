// ID звіту: 5 випадкових букв + 7 букв, порахованих з усього тексту звіту. Змінили у звіті хоч слово, і друга частина вже не збігається.
const RID=(()=>{const AB='abcdefghkmnprstuvwxyz',LINE=/^[ \t]*ID звіту:[ \t]*([a-z]{5})-?([a-z]{7})[ \t]*$/m;
 const h=(s,k)=>{let h=2166136261^k;for(const c of new TextEncoder().encode(s))h=Math.imul(h^c,16777619);h^=h>>>16;h=Math.imul(h,2246822507);h^=h>>>13;h=Math.imul(h,3266489909);return(h^h>>>16)>>>0};
 // рахуємо лише букви й цифри: переноси рядків і лапки месенджери часто міняють самі
 const core=t=>t.replace(LINE,'').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
 const sig=(t,n)=>{const s='digital-corpus|zvit|'+n+'|'+core(t),a=h(s,0),b=h(s,97531);let r='';for(let v=a,i=0;i<4;i++,v=v/21|0)r+=AB[(v>>>0)%21];for(let v=b>>>1,i=0;i<3;i++,v=v/21|0)r+=AB[v%21];return r};
 return{nonce:()=>[...crypto.getRandomValues(new Uint32Array(5))].map(v=>AB[v%21]).join(''),
  add(t,n){const i=t.indexOf('\n');return t.slice(0,i)+`\nID звіту: ${n}-${sig(t,n)}`+t.slice(i)},
  has:t=>LINE.test(t),read(t){const m=t.match(LINE);return m?{id:m[1]+'-'+m[2],ok:sig(t,m[1])==m[2]}:null}}})();
