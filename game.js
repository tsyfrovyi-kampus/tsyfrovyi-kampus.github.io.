// Логіка завдань, діалоги, збереження прогресу
{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const KEY='digital-corpus-2',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LOOK={hood:['Синя куртка','Male_Adult_17'],shirt:['Червоний светр','Male_Adult_06'],m10:['Спортивна кофта','Male_Adult_10'],blond:['Зелена футболка','Female_Adult_17'],pink:['Сіра футболка','Female_Adult_08'],f5:['Рожевий жакет','Female_Adult_05']};
const FACE={arch:'p/face_arch.webp',npc:'p/face_npc.webp',chk:'p/face_chk.webp',ment:'p/face_ment.webp',med:'p/face_med.webp',jan:'p/face_jan.webp',stu:'p/face_m12.webp',zav:'p/face_f6.webp',mas:'p/face_m6.webp',sar:'p/face_f1.webp'};for(const k in LOOK)FACE[k]=`p/face_${k}.webp`;
// Комп'ютерний клас: чужі розмови з ШІ-помічником, які можна підгледіти. Кожна дає одну пораду.
const CHATS=[
{t:'План на тиждень',who:'Лаврін готує план',q:'Залік за 6 днів, а в мене 5 лекцій. Можу вчитися по годині ввечері. Склади план і лиши час на повторення.',a:'Пропоную так: дні 1–5 по одній лекції, день 6 на повторення.\nЩовечора: 35 хвилин на матеріал, 15 хвилин на питання без конспекту, 10 хвилин на помилки.\nНадішліть мені теми лекцій. Важчі поставимо раніше, щоб на них лишився запас часу.',tip:'Опишіть свої умови: скільки є часу, що вже знаєте, що має вийти.'},
{t:'Де моя помилка',who:'Юстина перевіряє розв’язок',q:'Переводжу 1011 з двійкової. Вийшло 13. Не кажи відповідь, підкажи, де я помиляюся.',a:'Добре, без відповіді. Підпишіть ваги над цифрами справа наліво: 1, 2, 4, 8.\nТепер подивіться, під якою вагою стоїть нуль. Здається, ви додали саме її, а пропустили сусідню.\nСпробуйте ще раз і напишіть, що вийшло.',tip:'Покажіть власний розв’язок і попросіть підказку, а не готову відповідь.'},
{t:'Пам’ять простими словами',who:'Корній просить аналогію',q:'Чим оперативна пам’ять відрізняється від накопичувача? Поясни на прикладі зі звичайного життя.',a:'Уявіть робочий стіл і шафу.\nНа столі лежить те, з чим ви працюєте зараз: брати швидко, але місця мало. Це оперативна пам’ять.\nУ шафі зберігається все решта: місця багато, але треба встати й дістати. Це накопичувач.\nКоли ви йдете додому, стіл прибирають. Так само без живлення очищується оперативна пам’ять.',tip:'Просіть приклад чи аналогію, а потім перекажіть її своїми словами.'},
{t:'Джерела для реферату',who:'Зоряна шукає джерела',q:'Коли запрацювала МЕСМ? Мені це для реферату.',a:'Регулярно працювати МЕСМ почала наприкінці 1951 року в Києві, а пробний пуск був роком раніше, у 1950-му.\nЯ можу помилятися в деталях, тому для реферату звірте дати з надійним джерелом: книжкою з історії обчислювальної техніки або архівом Інституту кібернетики.\nПосилайтеся на це джерело, а не на мене.',tip:'Дати, числа й цитати звіряйте з першоджерелом.'}];
const tips=()=>CHATS.filter((_,i)=>S.tips>>i&1).length;
// Кімнати за темами силабуса. Щоб відкрити нову, додайте її завдання й open:true.
const ROOMS=[
['Архів',''],
['Музей','Експонати переплутано в часі: МЕСМ стоїть поруч зі смартфоном. Вам треба відновити хронологію.'],
['Лабораторія','Гуде 3D-принтер, на столі розібраний ПК і плата micro:bit. Ви зберете власний пристрій.'],
['Комп\'ютерний клас','На вашому робочому місці безлад у файлах і програма без ліцензії.'],
['Серверна','Мережа зникла, а на вашу пошту надходять підозрілі листи.'],
['Фотостудія','Плакат розмитий, а одне із зображень згенероване. Яке?'],
['Редакція','Одногрупник із порушенням зору не може прочитати ваш документ.'],
['Деканат','Журнал неправильно рахує бали, і ваші теж.'],
['Центр автоматизації','Щодня ті самі сто кліків. Час віддати їх макросу.'],
['Диспетчерська','Макрос зациклився і не зупиняється.'],
['Студія','Фінал: тут ви збираєте все зроблене за семестр і захищаєте підсумковий проєкт.']];
let S={on:false,name:'',group:'',look:'hood',talk:false,need:-1,hot:false,t:[...Array(9)].map(()=>({done:false,tries:0,asks:0,s:0,seen:false})),w:{},pos:'',a:{bits:[0,0,0,0,0,0,0,0]},ep:1,book:{},saved:null,final:'',rest:'',deck:0,tips:0};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(rp?{...S,w:rp.keep}:S))}catch{}};
const raw=s=>new TextEncoder().encode(s);

/* ---------- код прогресу: буква цифра буква цифра ----------
   Сервера немає: код обчислюється з імені, групи й номера пройденого епізоду, тому гра впізнає його на будь-якому пристрої.
   Не змінюйте LET, SALT, keyOf і hash: інакше раніше видані коди перестануть діяти. */
const EPS=7,LET='ABCEHKMPTXY',CYR='АВСЕНКМРТХУ',SALT='digital-corpus',LOOKS={a:'а',b:'в',c:'с',e:'е',h:'н',i:'і',k:'к',m:'м',o:'о',p:'р',t:'т',x:'х',y:'у'};
const keyOf=s=>s.normalize('NFC').toLowerCase().replace(/[abcehikmoptxy]/g,c=>LOOKS[c]).replace(/[^\p{L}\p{N}]/gu,'');
const hash=s=>{let h=2166136261;for(const c of new TextEncoder().encode(s))h=Math.imul(h^c,16777619);h^=h>>>16;h=Math.imul(h,2246822507);h^=h>>>13;h=Math.imul(h,3266489909);return(h^h>>>16)>>>0};
const codes=(name,group)=>{const out=[];for(let n=1;n<=99;n++){let v=hash([SALT,keyOf(name),keyOf(group),n].join('|'))%12100,c;do{c=LET[v/1100|0]+(v/110%10|0)+LET[(v/10|0)%11]+v%10;v=(v+1)%12100}while(out.includes(c));out.push(c)}return out};
const readCode=s=>{const q=[...s.toUpperCase().replace(/[\s.\-–]/g,'')].map((c,i)=>i%2?({O:'0',О:'0',I:'1',І:'1',L:'1',З:'3',B:'8',В:'8'}[c]||c):c=='8'?'B':CYR.includes(c)?LET[CYR.indexOf(c)]:c).join('');const z=q.replace(/^[ДD]/,'D');return new RegExp(`^[D${LET}]\\d[${LET}]\\d$`).test(z)?z:''};
// коди викладача: відкривають епізоди 2–11 будь-кому, хто пропустив попередні; починаються на Д, тож з особистими не збігаються
const TC=[2261368774,863340708,864140169,3191614827,525532532,434693322,2299021833,388594852,331817418,482599075],teach=c=>TC.indexOf(hash(SALT+'|vykl|'+c))+2;
const stamp=()=>new Date().toLocaleString('uk-UA',{dateStyle:'medium',timeStyle:'short'}),fin=()=>S.final?S.ep:S.ep-1,// перші 11 кодів: пройдені епізоди; далі по 8 на епізод: номер першого непройденого квесту (вилучений рахується, щоб старі коди діяли)
 part=()=>S.final?0:Math.min(8,qi()),myCode=()=>part()?codes(S.name,S.group)[10+(S.ep-1)*8+part()]:fin()?codes(S.name,S.group)[fin()-1]:'';
const skips=()=>Object.keys(S.book).filter(n=>S.book[n].skip);
let rf={};

/* ---------- завдання ---------- */
let W=null;
const touch=matchMedia('(pointer:coarse)').matches;document.body.classList.toggle('touch',touch);
function goal(){if(!S.talk)return['npc','Поговоріть із кураторкою'];if(S.need>=0)return['ment',EP.where+', під лампочкою'];const i=qi();if(i<9)return[loc(),goalText(i)];return S.saved?.ep>=S.ep?['',`Епізод ${S.ep} пройдено на 100%. Звіт у меню`]:['save','Збережіться біля термінала в коридорі, поруч із дверима «Музей»']}
// Уроки Соломії: пояснення, приклад, який можна поклацати, і перевірка себе. Відповідей на самі завдання тут немає.
const hx=b=>[...b].map(x=>x.toString(16).toUpperCase().padStart(2,'0')).join(' '),cp=c=>{for(let i=0;i<256;i++)if(new TextDecoder('windows-1251').decode(new Uint8Array([i]))==c)return i};
const pick=(a,l)=>`<div class="row">${a.map((x,i)=>`<button data-pick="${i}" aria-pressed="${les.s==i}">${l?l[i]:x}</button>`).join('')}</div>`;
let les=null;
// номер поточного квесту: 0–7 завдання, 8 перевірка методиста, 9 епізод пройдено
// повторення складних питань після епізоду: {n: епізод, l: кроки, k: котрий зараз, keep: незавершений крок самої гри}
let rp=null,fv=0,fsel=null,fan=false;
const sumOf=n=>n==S.ep&&S.final?{t:S.t,from:S.from?.ep==S.ep?S.from.q:0,rest:S.rest}:S.book[n]?.res;
const rpEnd=()=>{if(rp){S.w=rp.keep;rp=null;save()}};
const summary=(n,first)=>{$('toast').hidden=true;fv=n;fsel=null;fan=!!first;open('fin');fan=false;if(first)W?.cheer()};
const qi=()=>{const i=S.t.findIndex((t,i)=>!t.done&&!Q[i].off);return i<0?9:i};
// квест із позначкою off вилучено з гри: його місце в нумерації лишається, але гравець його не бачить
const num=(i,q=Q)=>q.slice(0,i+1).filter(x=>!x.off).length,ALLQ=7;
const KIT={esc,raw,hx,cp,pick,save:()=>save(),get S(){return S},get les(){return les},sync:()=>{save();W?.sync()},
 redraw:f=>{save();draw(f)},say:(m,o,f)=>tell(m,o,f),miss:(m,f,o={})=>{if(rp)return tell(m,0,f);const t=S.t[qi()],k=t.s,M=t.m=t.m||{};t.tries++;if(M[k])M[k].n++;else M[k]={n:1,...o};S.hot=true;tell(m,0,f)},take:id=>take(id),pass:m=>{SND.ok();if(rp){const{i,s}=rp.l[rp.k],t=sumOf(rp.n).t[i];(t.fix=t.fix||[]).push(s);S.w.ok=1;return tell(m,1,'[data-rn]')}S.w.ok=1;S.hot=false;S.w.msg=m;tell(m,1,'[data-nx]')}},EPI=[makeEp1(KIT),makeEp2(KIT),makeEp3(KIT),makeEp4(KIT),makeEp5(KIT),makeEp6(KIT),makeEp7(KIT)];
let EP,Q,LES,ART;const setEp=()=>{EP=EPI[S.ep-1];({Q,LES}=EP);ART=Q.slice(0,8).map((q,i)=>({a:q.art,i})).filter(x=>!Q[x.i].off);const o=Q.findIndex(q=>q.off),t=S.t[o];if(t&&!t.done){if(t.seen||t.s){S.w={};S.need=-1;S.hot=false}Object.assign(t,{done:true,seen:true,s:Q[o].steps.length})}
 // фінал скоротився з трьох кроків до двох: старе збереження посеред нього веде до останнього запитання
 const f=S.t[8];if(f&&!f.done&&f.s){f.s=Math.min(f.s,Q[8].steps.length-1);if(S.w.m)S.w={}}};setEp();
// епізод пройдено й збережено: звіт кладемо в залікову, відчиняємо наступні двері
const advance=()=>{if(!S.final||S.ep>=EPS)return false;S.book[S.ep]={at:S.final,rest:!!S.rest,rep:report(),res:S.rest?null:{t:S.t.map(({tries,asks,m,fix})=>({tries,asks,m,fix})),from:S.from?.ep==S.ep?S.from.q:0}};S.ep++;S.t=FRESH().t;S.w={};S.pos='';S.final=S.rest='';S.need=-1;S.hot=false;setEp();return true};
const stepOf=i=>Q[i].steps[Math.min(S.t[i].s,Q[i].steps.length-1)],loc=()=>{const i=qi();if(i>8)return'';if(!S.t[i].seen)return Q[i].at;const s=stepOf(i);return s.kind=='find'?left(s)[0]?.[0]||'':s.at||Q[i].at};const lesson=i=>{les={i,k:0,s:0,b:[0,1,0,1],a:-1}};
// речі, які треба зібрати: які ще лишилися, що зараз у руці
const left=s=>s.ids.filter(x=>!S.w.f?.[x[0]]),finding=()=>{const i=qi();return i<8&&S.talk&&S.t[i].seen&&stepOf(i).kind=='find'?stepOf(i):null};
const goalText=i=>{if(!S.t[i].seen)return Q[i].g;const s=stepOf(i);if(s.kind!='find')return s.g||Q[i].g;const l=left(s);return`${l[0]?.[2]||''} (${s.ids.length-l.length} з ${s.ids.length})`};
const held=()=>{const i=qi();if(!S.on||!S.talk||i>8)return'';if(!S.t[i].seen)return Q[i].hold||'';const s=stepOf(i);if(s.kind!='find')return s.hold||'';const f=Object.keys(S.w.f||{});return f.length&&s.hold?s.hold+'|'+f.join():''};
let toastT=0,chipY=0;const toast=m=>{const e=$('toast');e.textContent=m;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>e.hidden=true,4200)};
function take(id){const s=finding(),x=s&&left(s).find(x=>x[0]==id);if(!x)return;const f=S.w.f=S.w.f||{};f[id]=1;const n=left(s).length;if(n)toast(`${x[1]}: зібрано ${s.ids.length-n} з ${s.ids.length}`);else{S.t[qi()].s++;S.w={};toast(s.win)}save();W?.sync();hud();if(cur=='q')n?draw('[data-e]:not(:disabled)'):hide()}
// далеко від архіву по пояснення не бігають, а телефонують
const far=()=>W&&!EP.near.includes(W.zone());
const ask=i=>S.w.ok||i>7||stepOf(i).kind=='find'?'':`<button class="ask ${S.hot?'on':''}" ${far()?'data-call':'data-ask'}="${i}"><img alt="" src="${FACE.ment}"><span>${S.hot?'Не виходить? ':''}${far()?'Зателефонувати Соломії':'Запитати Соломію'}<small>${far()?'Вона далеко, але на зв\'язку':EP.where.replace(/^Соломія /,'Вона ')}</small></span></button>`;
// Артефакти епізоду: кожен видається лише за виконане завдання
const got=i=>S.t[i].done,arts=()=>ART.filter(x=>got(x.i)).length;
const bag=()=>`<ul class="bag">${ART.map(({a,i})=>`<li${got(i)?' class="ok"':''}><b>${got(i)?a[0]:'Ще не знайдено'}</b><small>${got(i)?a[1]:`квест ${num(i)}`}</small></li>`).join('')}</ul>`;
let qv=0;
let cur='',msg='',ok=false,tab=0;
const fb=()=>msg?`<div class="fb ${ok?'ok':''}" role="status">${msg}</div>`:'';
const H=t=>`<h2 id="pt">${t}</h2>`;
const rpStep=()=>{const{i,s}=rp.l[rp.k];return EPI[rp.n-1].Q[i].steps[s]};
const next='<button class="go" data-x>Повернутися до гри</button>';
const V={
q:()=>{const i=qv,x=Q[i],t=S.t[i];if(t.done)return H(x.n)+`<div class="prize"><small>Артефакт ${num(i)} з ${ALLQ}</small><b>${x.art[0]}</b><span>${x.art[1]}</span></div><p><b>Що запам'ятати.</b> ${x.sum}</p>${next}`;const n=x.steps.length,s=stepOf(i);return H(x.n)+`<small class="stp">${i<8?`Квест ${num(i)} з ${ALLQ}`:'Фінал епізоду'}, крок ${t.s+1} з ${n}<i>${x.steps.map((_,j)=>`<u${j<t.s||j==t.s&&S.w.ok?' class="d"':''}></u>`).join('')}</i></small>${s.r()}${msg?fb():S.w.ok?`<div class="fb ok">${S.w.msg}</div>`:''}${S.w.ok?`<button class="go" data-nx>${t.s+1<n?'Далі':i<8?'Забрати артефакт':'Отримати печатку'}</button>`:ask(i)}`},
fin:()=>{const n=fv||S.ep,r=sumOf(n);if(!r||r.rest)return H(`Епізод ${S.ep} пройдено`)+`<p class="say">${EP.fin}</p>${bag()}<p>Артефакти зібрано: <b>${ALLQ} з ${ALLQ}</b>. Скопіюйте звіт для викладача, а потім збережіться біля термінала в коридорі: він дасть код, щоб продовжити на іншому пристрої${S.ep<EPS?', і відчинить наступні двері':''}.</p><details><summary>Текст звіту</summary><textarea class="rep" id="rep" readonly aria-label="Звіт">${esc(report())}</textarea></details><div class="row"><button class="go" data-copy>Скопіювати звіт</button></div>${fb()}`;
 return EPSUM.view({E:EPI[n-1],n,r,sel:fsel,anim:fan})+fb()+`<details><summary>Текст звіту</summary><textarea class="rep" id="rep" readonly aria-label="Звіт">${esc(report(n))}</textarea></details>${n==S.ep&&S.saved?.ep<S.ep||n==S.ep&&!S.saved?`<p class="mut">Далі збережіться біля термінала в коридорі: він дасть код${S.ep<EPS?' і відчинить наступні двері':''}.</p>`:''}`},
rp:()=>{const s=rpStep();return H(`Повторення: ${rp.k+1} з ${rp.l.length}`)+`<p class="mut">«${EPI[rp.n-1].Q[rp.l[rp.k].i].n}». Кількість помилок у звіті від цього не зміниться.</p>`+s.r()+fb()+(S.w.ok?`<button class="go" data-rn>${rp.k+1<rp.l.length?'Наступне питання':'До підсумку'}</button>`:'')},
save:()=>H('Точка збереження')+`<p>Гру можна зберегти тут або продовжити ту, яку ви почали на іншому пристрої.</p><div class="opts big"><button data-sv><b>Зберегтися</b><small>${myCode()?'і подивитися свій код':'щоб продовжити з цього місця'}</small></button><button data-rs><b>Відновити гру</b><small>за кодом з іншого пристрою</small></button></div>`,
saved:()=>{const f=fin(),q=part(),fresh=f&&S.ep==f+1&&!q,rst=S.final?S.rest:S.book[f]?.rest,c=myCode();return H('Точку збережено')+(c?`<p>${q?`Пройдено квестів епізоду ${S.ep}: ${arts()} з ${ALLQ}.`:`${S.book[f]?.skip?`Епізод ${f} пропущено з дозволу викладача.`:`Епізод ${f} пройдено на 100%.`}${fresh?` Кімнату «${ROOMS[f][0]}» відчинено!`:''}`} Ваш код:</p><div class="code">${[...c].map(c=>`<span>${c}</span>`).join('')}</div><p>Сфотографуйте або запишіть його. На іншому пристрої, наприклад удома, підійдіть до такого самого термінала й оберіть «Відновити гру».</p><p>Код діє лише для гравця: <b>${esc(S.name)}</b>, група <b>${esc(S.group)}</b>.</p>${q||rst?'':'<p>Звіт у код не вміщається: скопіюйте його зараз, якщо ще не зробили цього.</p>'}${fb()}<div class="row">${q||rst?'':`<button data-copy="${f}">Скопіювати звіт епізоду ${f}</button>`}<button class="go" data-x>${fresh?`До епізоду ${S.ep}`:'Повернутися до гри'}</button></div>`:`<p class="say">На цьому пристрої гра продовжиться з цього місця.</p><p>Код для іншого пристрою з'явиться тут, щойно пройдете перший квест.</p><small>Збережено ${S.saved?.at||''}.</small><button class="go" data-x>Повернутися до гри</button>`)},
rest:()=>H('Відновити гру')+`<p>Введіть код, який термінал показав після «Зберегтися», і ті самі ім'я та групу, з якими грали.</p><div class="nums one"><label>Код<input id="rc" data-r="c" class="cin" maxlength="7" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(rf.c)}"></label><label>Ім'я та прізвище<input data-r="n" maxlength="80" autocomplete="off" value="${esc(rf.n)}"></label><label>Група<input data-r="g" maxlength="30" autocomplete="off" value="${esc(rf.g)}"></label></div>${fb()}<div class="row"><button data-go="save">Назад</button><button class="go" data-rok>Відновити</button></div>`,
rested:()=>H(S.tc?'Код викладача прийнято':'Гру відновлено')+`<p class="say">Вітаю, ${esc(S.name)}! ${S.tc?S.tc<S.ep||part()||S.final?`Епізод ${S.tc} у вас уже відкрито, ваш прогрес лишився на місці.`:`Викладач відкрив вам епізод ${S.tc}.`:part()?`Епізод ${S.ep}, пройдено квестів: ${arts()} з ${ALLQ}.`:`Пройдено епізодів: ${fin()} з 11.`}</p>${S.final||part()?bag():''}<p>${S.final?`Епізод ${S.ep+1} відчиниться, коли буде готовий.`:part()?'Червоне коло покаже, куди йти далі.':`Епізод ${S.ep} чекає: кімнату «${EP.room}» відчинено.`}</p><button class="go" data-x>До гри</button>`,
th:()=>{const L=LES[les.i],n=L.p.length,q=les.k==n;return H(L.n)+`<div class="mentor"><img alt="" src="${FACE.ment}"><span><b>Соломія</b><br>${q?'Перевірте себе':`Крок ${les.k+1} з ${n}`}</span></div>`+(q?`<p>${L.q[0]}</p><div class="opts">${L.q[1].map((x,i)=>`<button data-qa="${i}" aria-pressed="${les.a==i}">${x}</button>`).join('')}</div>${les.a<0?'':`<div class="fb ${les.a==L.q[2]?'ok':''}" role="status">${les.a==L.q[2]?L.q[3]:L.q[4]}</div>`}`:L.p[les.k]())+`<div class="row">${les.k?'<button data-lk="-1">Назад</button>':''}${q?les.a==L.q[2]?`<button class="go" data-lend>${S.t[les.i].done?'Дякую':'Дякую, спробую'}</button>`:'':'<button class="go" data-lk="1">Далі</button>'}</div>`},
ths:()=>H('Про що розповісти?')+`<div class="opts">${LES.map((l,i)=>`<button data-les="${i}">${l.n}</button>`).join('')}</div>`,
ward:()=>H('Шафка з одягом')+`<p>Оберіть, у чому ходити корпусом. Перевдягнутися можна будь-коли.</p><div class="cl"><div class="skins">${Object.entries(LOOK).map(([k,v])=>`<button data-skin="${k}" aria-pressed="${S.look==k}" aria-label="${v[0]}"><img alt="" src="${FACE[k]}"></button>`).join('')}</div></div><div class="cr"><b>Колір скейта</b><div class="row decks">${W?W.X.DECK.map((c,i)=>{const no=i==5&&tips()<4;return`<button data-deck="${i}" aria-pressed="${S.deck==i}" ${no?'disabled':''} aria-label="${['Червоний','Синій','Жовтий','Зелений','Фіолетовий','Золотий'][i]}" style="background:${c}">${no?'?':''}</button>`}).join(''):''}</div>${W?`<svg viewBox="0 0 320 74" role="img" aria-label="Ваша дошка" style="display:block;width:100%;max-width:320px"><g fill="${W.X.DECK[S.deck||0]}"><rect x="62" y="2" width="26" height="70" rx="9"/><rect x="232" y="2" width="26" height="70" rx="9"/><rect x="4" y="9" width="312" height="56" rx="28"/></g><path d="M52 13H268V61H52Z" fill="#1b1c1f"/><path d="M146 13h28v48h-28zM134 13h5v48h-5zM181 13h5v48h-5z" fill="${W.X.DECK[S.deck||0]}"/></svg>`:''}<small>${tips()<4?`Золота дошка для тих, хто зібрав усі поради в комп'ютерному класі. Зараз у вас ${tips()} з 4.`:'Усі поради зібрано, золота дошка ваша.'} Скейти, велосипеди й самокати стоять на велопарковках біля обох корпусів.</small></div><button class="go" data-x>Готово</button>`,
...Object.fromEntries(CHATS.map((c,i)=>['cl'+i,()=>H(c.who)+`<div class="chat"><p class="me">${c.q}</p><p>${c.a.replace(/\n/g,'<br>')}</p></div><div class="fb ok"><b>Порада ${i+1}.</b> ${c.tip}</div><small>Поради зібрано: ${tips()} з 4. Це не впливає на епізод, але за всі чотири є нагорода в шафці з одягом.</small><button class="go" data-x>Повернутися до гри</button>`])),
menu:()=>H('Меню')+`<div class="tabs" role="group" aria-label="Розділи меню">${['Артефакти','Залікова','Завдання','Керування'].map((t,i)=>`<button data-tab="${i}" aria-pressed="${tab==i}">${t}</button>`).join('')}</div>`+[()=>`<p><b>${esc(S.name)}</b>, ${esc(S.group)}</p><b>Артефакти епізоду ${S.ep}: ${arts()} з ${ALLQ}</b>${bag()}<div class="reps">${[...Object.keys(S.book).filter(n=>!S.book[n].rest),...S.final&&!S.rest?[S.ep]:[]].map(n=>sumOf(n)?`<button data-fin="${n}">Підсумок епізоду ${n}</button>`:`<button data-copy="${n}">Скопіювати звіт епізоду ${n}</button>`).join('')}</div>${fb()}`,()=>`<b>Залікова книжка: ${fin()-skips().length} з 11 епізодів</b><div class="bk">${[['Локація 1. Головний корпус, перший поверх',0,5],['Локація 2. Головний корпус, другий поверх, ліфтом',5,8],['Локація 3. Другий корпус, через двір',8,11]].map(([t,a,b])=>`<div><small>${t}</small><ol class="book" start="${a+1}">${ROOMS.slice(a,b).map((q,i)=>`<li${a+i<fin()&&!S.book[a+i+1]?.skip?' class="ok"':''}>${q[0]}<span>${S.book[a+i+1]?.skip?'пропущено':a+i<fin()?'пройдено':a+i<S.ep?'триває':'зачинено'}</span></li>`).join('')}</ol></div>`).join('')}</div>`,()=>`<b>Відкрити завдання без ходьби</b><div class="opts">${[['npc','Кураторка',S.talk],['ment','Соломія: пояснення теорії',false],...Q.map((x,i)=>['q'+i,i<8?`${num(i)}. ${x.n}`:x.n,S.t[i].done]).filter((_,i)=>!Q[i].off),['save','Точка збереження',false],['ward','Шафка з одягом',false]].map(([i,n,d])=>`<button data-go="${i}" ${/^q\d$/.test(i)&&(!S.talk||+i[1]>qi())?'disabled':''}>${n}${d?' (виконано)':''}</button>`).join('')}</div>`,()=>`<button data-snd aria-pressed="${SND.on}">Звук: ${SND.on?'увімкнено':'вимкнено'}</button><p><b>Керування.</b> WASD або стрілки, Shift для бігу, E для дії. Камера сама йде за вами; щоб роззирнутися, потягніть мишкою. На велосипеді, самокаті й скейті: W розгін, S гальмо, A і D поворот, E зійти. Самокат і скейт стрибають: пробіл. Ще один пробіл у польоті робить трюк. На телефоні: джойстик ліворуч, роззиратися пальцем по екрану.</p><small>Прогрес зберігається в цьому браузері. Щоб продовжити на іншому пристрої, візьміть код у терміналі збереження після пройденого епізоду.</small><small>Меблі, матеріали й панорама: Poly Haven (CC0). Люди та рухи: Microsoft Rocketbox (MIT, © 2020 Microsoft).</small><div><button data-reset>${wipe?'Точно стерти весь прогрес':'Почати спочатку'}</button></div>`][tab]()};
// панель сама добирає розмір, щоб не гортати: стисліше, ширше, у дві колонки, дрібніше; у межах одного кроку лише зростає
let fk='',fl=0;
function fit(){const P=$('panel'),B=$('body'),W0=innerWidth,H0=innerHeight,k=[cur,qv,S.t[qv]?.s,S.t[qv]?.done,les?.i,les?.k,rp?.k,tab,W0,H0].join();if(k!=fk){fk=k;fl=0}const L=W0<=760?['','f1','f1 f4']:cur=='fin'?['','f1','f1 f4']:['','f1','f1 f2','f1 f2 f3','f1 f2 f3 f4'],pad=cur=='q'&&!S.w.ok&&!msg?84:0;
 for(;;fl++){P.classList.remove('f1','f2','f3','f4');if(L[fl])P.classList.add(...L[fl].split(' '));split(B,/f3/.test(L[fl])&&(cur=='q'||cur=='rp'),/f4/.test(L[fl]));const c=getComputedStyle(P),max=parseFloat(c.maxHeight)||P.offsetHeight;if(fl>=L.length-1||B.offsetHeight+pad+parseFloat(c.paddingTop)+parseFloat(c.paddingBottom)<=max)break}more()}
// де все-таки доводиться гортати, унизу видно підказку
const more=()=>{const P=$('panel');P.classList.toggle('mo',P.scrollHeight-P.clientHeight-P.scrollTop>12)};$('panel').addEventListener('scroll',more,{passive:true});
// дві колонки: умова й Соломія ліворуч, відповіді праворуч
function split(B,on,low){const l=B.querySelector(':scope>.cl,:scope>.sg');if(l&&low&&l.matches('.cl')&&cur!='ward')l.append(...B.querySelectorAll('.cr>.fb,.cr>[data-nx],.cr>[data-rn]'));if(!on||l)return;const g=B.querySelectorAll(':scope>.srt');if(g.length>2){const d=document.createElement('div');d.className='sg';g[0].before(d);d.append(...g);return}const t=B.querySelector(':scope>.t');if(!t)return;const a=document.createElement('div'),b=document.createElement('div');a.className='cl';b.className='cr';const rest=[...B.children].slice([...B.children].indexOf(t)+1);if(!rest.some(x=>!x.matches('.ask')))return;B.append(a,b);a.append(t);for(const x of rest)(x.matches('.ask')?a:b).append(x)}
addEventListener('resize',()=>{if(cur&&!$('panel').hidden)fit()});
let wipe=false;function draw(foc){$('body').innerHTML=V[cur]();fit();if(foc)$('body').querySelector(foc)?.focus()}
// діалог: хто, портрет, репліки, що далі
let lines=[],then=null;
function talk(who,face,l,after){W?.clear();lines=l.slice();then=after;$('act').hidden=true;$('who').textContent=who;$('face').hidden=!FACE[face];if(FACE[face])$('face').src=FACE[face];W?.talk(face);$('talk').hidden=false;step()}
function step(){if(!lines.length){$('talk').hidden=true;W?.talk(null);const f=then;then=null;if(f)f();else{hud();$('c').focus({preventScroll:true})}return}$('line').textContent=lines.shift();W?.say?.($('line').textContent.length,$('line').textContent);$('nextB').firstChild.textContent=lines.length||then?'Далі ':'Зрозуміло ';$('nextB').focus({preventScroll:true})}
$('nextB').onclick=step;
const busy=()=>!$('panel').hidden||!$('talk').hidden;
// завдання відкриваються лише по черзі
const LOC=['osq','pc','labpc','nurse','medlog','medrule','disp','cab','safe','jan','b2pc','ring','board','scale','s20','croom','fin','meter','tabl','mech','lov','mesm','gen','npc2','glu','ogas','rack','w3','bench','neum','cnc','cpu','tool','store','shpc','case','chrg','mbit','hood','waste','stu','rule','shelf','eula','mods','free4','osst','xz','post','ph','itu','zav','ipst','cloud','net','wrap','rtr','srvpc','ups','mas','edit','edit2','trip','bez','ban','rgb','prn','boxes','coin','marks','eu','mach','lis','hdr','toc','note','lock','sar','ctr','plan','wai'];
const avail=id=>{if(LOC.includes(id))return S.talk&&S.need<0&&id==loc()||id=='fin'&&!!S.final;if(id[0]=='d'&&/^d\d+$/.test(id))return +id.slice(1)>=S.ep;if(id=='ment')return S.need>=0||S.hot||qi()>8||S.talk&&qi()<8&&S.t[qi()].tries>0;return true};
function show(id){
 if(id=='fin'&&S.final||id=='q8'&&S.final)return summary(S.ep);
 if(LOC.includes(id)||/^q\d$/.test(id)){const i=id[0]=='q'?+id[1]:qi(),t=S.t[i];if(!S.talk||i>qi())return;qv=i;if(t.done||t.seen)return open('q');$('panel').hidden=true;const[a,b,l]=Q[i].say;return talk(a,b,l,()=>{t.seen=true;save();W?.sync();if(id[0]!='q'&&loc()!=id){hide();return toast(goalText(i))}open('q')})}
 if(id=='npc')return $('panel').hidden=true,talk('Кураторка','npc',S.final?[`Епізод ${S.ep} позаду, вітаю!`,S.ep<EPS?'Збережіться біля термінала в коридорі, і відчиняться наступні двері.':'Наступні двері відчиняться, коли курс дійде до теми.']:S.ep>1?[`Вітаю з печаткою, ${S.name}! Тепер відчинено «${EP.room}».`,'Червоне коло покаже, куди йти. А пояснення, як завжди, у Соломії: вона теж туди перебралася.']:[`Вітаю на першому курсі, ${S.name}! Попереду 11 кімнат, по одній на кожну тему. П'ять на цьому поверсі, три на другому, туди їде ліфт у кінці коридору. Останні три в Другому корпусі за двором.`,'Кожна кімната є окремим епізодом: виконуєте завдання по черзі й збираєте артефакти. Коли зберете всі, їх перевірить методист у коридорі.','Почніть з архіву, це перші двері праворуч. Там біда: журнал групи перетворився на закарлючки, а здати його треба до третьої.','Архіваріус збирається набирати все заново. Допоможіть йому, а заодно заберете свою залікову.','Якщо чогось не знаєте, не вгадуйте. Кличте Соломію, вона стоїть в архіві біля стелажів і все пояснить на прикладах.','А в перерві візьміть на велопарковці велосипед, самокат або скейт, випийте кави або зазирніть у комп\'ютерний клас. Це можна робити коли завгодно.','І ще одне: у дворі на лавці біля входу сидить рудий кіт. Він любить, коли його гладять. Підійдіть до нього й натисніть «Погладити».'],S.talk?null:()=>{S.talk=true;save();hud();$('c').focus()});
 if(id[0]=='d'){const q=ROOMS[+id.slice(1)];return talk(`${q[0]}: зачинено`,'',[q[1],`Кімната відчиниться, коли курс дійде до цієї теми.`])}
 if(id=='ward'){open('ward');W?.mirror();return}
 if(id[0]=='c'&&id[1]=='l'){S.tips|=1<<+id[2];save();W?.paint();return open(id)}
 if(id=='ment'){$('panel').hidden=true;const i=S.need>=0?S.need:qi();if(i>7)return talk('Соломія','ment',['Усе вже вийшло! Якщо хочете щось повторити, обирайте тему.'],()=>open('ths'));if(S.need<0&&!S.hot&&!S.t[i].tries)return talk('Соломія','ment',['Привіт! Спершу спробуйте самі: червоне коло на підлозі показує, куди йти.','Якщо не вийде, приходьте. Я завжди в цьому кутку.']);const go=()=>{lesson(i);open('th')};return talk('Соломія','ment',[S.t[i].asks?'Повернімося до цього ще раз, без поспіху.':LES[i].hi],go)}
 open(id)}
function open(id){if(id!='rp')rpEnd();W?.clear();cur=id;$('panel').classList.toggle('wide',id=='fin');msg='';ok=wipe=false;$('panel').hidden=false;$('act').hidden=true;draw();$('panel').scrollTop=0;$('close').focus({preventScroll:true})}
function hide(){rpEnd();$('panel').classList.remove('wide','f1','f2','f3','f4');$('panel').hidden=true;cur='';hud();$('c').focus({preventScroll:true})}
let seen=false;
function hud(){const g=goal();$('goalT').textContent=g[1];$('goalN').textContent=`Епізод ${S.ep}. Артефакти: ${arts()} з ${ALLQ}`;$('bar').style.width=arts()/ALLQ*100+'%';for(const i of['goal','menuB'])$(i).hidden=!S.on;$('stick').hidden=!S.on||!touch||!W;$('keys').hidden=!S.on||touch||!W||seen||ride;$('start').hidden=S.on}
const compass=(d,a)=>{$('dist').hidden=d<0;if(d>=0){$('distN').textContent=Math.round(d)+' м';$('arrow').style.transform=`rotate(${a}rad)`}};
let mt=0;const moved=()=>{if(!seen&&!mt)mt=setTimeout(()=>{seen=true;hud()},4000)};
const tell=(m,o,f)=>{msg=m;ok=!!o;save();if(!rp){W?.sync();hud()}draw(f);$('body').querySelector('.fb')?.scrollIntoView({block:'nearest'})};
// ID тримається за епізодом, тому повторне копіювання дає той самий ID
const signed=(t,n)=>{S.rid=S.rid||{};if(!S.rid[n]){S.rid[n]=RID.nonce();save()}return RID.add(t,S.rid[n])};
function report(n=S.ep){if(n!=S.ep){const b=S.book[n];if(!b?.rep)return'';if(!RID.has(b.rep)){b.rep=signed(b.rep,n);save()}return b.rep}return signed(plain(),n)}
function plain(){const h=`Цифровий кампус. Базовий курс інформатики. Епізод ${S.ep}, «${EP.room}»\n${S.name}, група ${S.group}\n${skips().length?`Пропущені епізоди, відкрито кодом викладача: ${skips().join(', ')}\n`:''}`;if(S.rest)return h+`Відновлено за кодом ${myCode()}: ${S.rest}\n\nАртефакти: ${ALLQ} з ${ALLQ}\nПомилки й відповідь на відкрите запитання є у звіті з пристрою, на якому епізод пройдено.`;return h+`Завершено на 100%: ${S.final}\n${S.from?.ep==S.ep?`Квести 1–${num(S.from.q-1)} пройдено на іншому пристрої, помилки в них тут не пораховано.\n`:''}\nАртефакти: ${arts()} з ${ALLQ}\n${ART.map(({a,i})=>`${num(i)}. ${a[0]} («${Q[i].n}»): помилок ${S.t[i].tries}, пояснень Соломії ${S.t[i].asks}`).join('\n')}\n${EP.check}: помилок ${S.t[8].tries}${(l=>l.length?`\n\nЩо було складним:\n${l.join('\n')}`:'')(EPSUM.lines(EP,S.t))}\n\n${EP.ask}\nМоя позиція: ${S.pos}`}
$('panel').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(b.id=='close'||'x'in d)return hide();
if(d.go)return show(d.go);
if(d.tab){tab=+d.tab;msg='';wipe=false;draw(`[data-tab="${tab}"]`);return $('panel').scrollTop=0}
if('snd'in d){SND.toggle();return draw('[data-snd]')}
if('sv'in d){const p=W?.me();S.saved={at:stamp(),x:p?.x??0,z:p?.z??5.4,l:W?.lvl()||1,ep:fin(),m:3};if(advance())W?.sync();save();hud();return open('saved')}
if('rs'in d){rf={c:'',n:S.name,g:S.group};open('rest');return $('rc').focus()}
if('rok'in d)return restore();
if(d.skin){S.look=d.skin;save();W?.dress();profs();return draw(`[data-skin="${d.skin}"]`)}
if(d.deck){S.deck=+d.deck;save();W?.paint();return draw(`[data-deck="${d.deck}"]`)}
if(d.ask){S.need=+d.ask;save();if(!W)return show('ment');return hide()}
if(d.call){lesson(+d.call);S.hot=false;save();return open('th')}
if(d.les){lesson(+d.les);return open('th')}
if(d.pick){les.s=+d.pick;return draw(`[data-pick="${d.pick}"]`)}
if(d.lb){les.b[d.lb]^=1;return draw(`[data-lb="${d.lb}"]`)}
if(d.lk){les.k+=+d.lk;les.s=0;les.a=-1;draw(d.lk>0?'[data-lk="1"],[data-qa]':'[data-lk="1"]');return $('panel').scrollTop=0}
if(d.qa){les.a=+d.qa;return draw(les.a==LES[les.i].q[2]?'[data-lend]':`[data-qa="${d.qa}"]`)}
if('lend'in d){S.t[les.i].asks++;S.need=-1;S.hot=false;save();return hide()}
if('nx'in d){const i=qi(),t=S.t[i],x=Q[i],was=loc();S.w={};msg='';t.s++;if(t.s>=x.steps.length){t.done=true;S.need=-1;if(i==8)S.final=stamp();i==8?SND.final():SND.quest();save();W?.sync();hud();if(i==8)summary(S.ep,1);else open('q');return}save();W?.sync();hud();if(loc()!=was){hide();return toast(goal()[1])}draw('#body button:not(:disabled),#body input');return $('panel').scrollTop=0}
if(d.l){const s=stepOf(qi());s.lab(d.l);return tell('',0,`[data-l="${d.l}"]`)}
if(d.st){fsel=+d.st;return draw(`[data-st="${d.st}"]`)}
if(d.fin)return summary(+d.fin);
if(d.rp){const n=+d.rp,l=EPSUM.todo(EPI[n-1],sumOf(n).t).slice(0,3);if(!l.length)return;rp={n,l,k:0,keep:S.w};S.w={};return open('rp')}
if('rn'in d){const n=rp.n;if(++rp.k<rp.l.length){S.w={};return open('rp')}return summary(n)}
if(d.e){return(rp?rpStep():stepOf(qi())).on(d.e)}
if('copy'in d){try{await navigator.clipboard.writeText(report(+d.copy||S.ep));tell('Звіт скопійовано.',1)}catch{const q=$('rep');if(q){q.closest('details').open=true;q.select();q.focus()}else tell('Браузер не дозволив копіювати. Спробуйте ще раз.')}}
if('reset'in d){if(!wipe){wipe=true;return draw('[data-reset]')}try{localStorage.removeItem(KEY)}catch{}boot({S:FRESH()});hide();S.talk=false;W?.home();hud()}});
// якому збереженню відповідає код: точне ім'я, а далі ті самі слова в іншому порядку й група без «гр.»
const perm=a=>a.length<2?[a]:a.flatMap((x,i)=>perm(a.filter((_,j)=>j!=i)).map(r=>[x,...r]));
function findCode(raw,n,g){n=n.trim();g=g.trim();const c=readCode(raw);if(!raw.trim())return{e:'Введіть код.',f:'c'};if(!c)return{e:'Код складається з букви, цифри, букви й цифри. Перевірте, чи нічого не пропущено.',f:'c'};if(!n||!g)return{e:'Заповніть ім\'я та групу.',f:n?'g':'n'};
 if(c[0]=='D'){const k=teach(c);if(k<2)return{e:'Такого коду викладача немає. Перевірте букви й цифри.',f:'c'};if(k>EPS)return{e:`Код правильний, але епізоду ${k} тут ще немає. Оновіть сторінку гри й спробуйте знову.`,f:'c'};return{n,g,E:k-1,qd:0,tc:k}}
 const ws=n.split(/\s+/),ns=ws.length<4?perm(ws).map(a=>a.join(' ')):[n],g2=g.replace(/^(група|групи|гр)[.\s]+/i,'');const hit=[];for(const G1 of g2&&g2!=g?[g,g2]:[g])for(const N1 of ns){const k=codes(N1,G1).slice(0,11+EPS*8).indexOf(c);if(k>=0)hit.push([keyOf(N1)==keyOf(n)&&G1==g?-1:k,k,N1,G1])}hit.sort((a,b)=>a[0]-b[0]);// точний запис важливіший за здогад про інший порядок слів
 for(const[,k,N1,G1]of hit.slice(0,1)){const mid=k>10,E=mid?((k-11)/8|0):k+1,qd=mid?(k-11)%8+1:0;if(E+(mid?1:0)>EPS)return{e:'Код правильний, але цього епізоду тут ще немає. Оновіть сторінку гри й спробуйте знову.',f:'c'};return{n:N1,g:G1,E,qd,mid}}
 return{e:`Для «${n}», група «${g}» такого коду немає. Код не можна вигадати: його показує термінал після «Зберегтися», і він діє лише для того імені й тієї групи, з якими грали. Перевірте, як їх було записано тоді.`,f:'c'}}
function restore(){const q=findCode(rf.c,rf.n,rf.g);if(q.e)return tell(esc(q.e),0,`[data-r="${q.f}"]`);apply(q)}
function apply({n,g,E,qd,tc}){
 const kw=keyOf(n)+'|'+keyOf(g);if(S.who&&S.who!=kw){try{if(S.talk)localStorage.setItem(KEY+'/'+S.who,JSON.stringify({...S,name:S.own?.[0]||S.name,group:S.own?.[1]||S.group}))}catch{}S={...FRESH(),v:2,on:S.on,look:S.look,deck:S.deck};setEp()}
 S.name=n;S.group=g;S.own=[n,g];S.who=keyOf(n)+'|'+keyOf(g);$('nm').value=n;$('gr').value=g;if(E*9+qd>fin()*9+part()){const at=stamp(),T0=FRESH().t;for(let e=1;e<=E;e++)if(!S.book[e]){if(e==S.ep&&S.final)S.book[e]={at:S.final,rest:!!S.rest,rep:report()};else S.book[e]={at,rest:true,rep:'',skip:!!tc}}S.w={};S.pos='';if(E<EPS){S.ep=E+1;S.t=T0.map((t,i)=>i<qd?{...t,done:true,seen:true}:t);S.from=qd?{ep:S.ep,q:qd,at}:null;S.final=S.rest=''}else{S.ep=E;S.t=T0.map(t=>({...t,done:true,seen:true}));S.final=S.rest=at;delete S.book[E]}setEp()}S.talk=true;S.need=-1;S.hot=false;const p=W?.me();S.saved={at:stamp(),x:p?.x??0,z:p?.z??5.4,l:W?.lvl()||1,ep:fin(),m:3};S.tc=tc||0;save();W?.sync();hud();open('rested')}
$('panel').addEventListener('input',e=>{const i=e.target.dataset.i,q=e.target.dataset.r;if(q)rf[q]=e.target.value;if(i!=null){(S.w.v=S.w.v||[])[i]=e.target.value;save()}});
$('panel').addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.dataset.r){e.preventDefault();return restore()}if(e.key=='Enter'&&e.target.dataset.i!=null)$('body').querySelector('[data-e="ok"]')?.click();
 if(e.key=='Tab'){const f=[...$('panel').querySelectorAll('button:not(:disabled),input,textarea')],a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement==a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement==z){e.preventDefault();a.focus()}}});
addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('panel').hidden)hide();if(e.code=='KeyE'&&!$('talk').hidden&&!e.repeat){e.preventDefault();e.stopImmediatePropagation();step()}},true);
$('menuB').onclick=()=>show('menu');
const profs=()=>$('profs').innerHTML=Object.entries(LOOK).map(([k,v])=>`<button type="button" data-p="${k}" aria-pressed="${S.look==k}" aria-label="${v[0]}"><img alt="" src="${FACE[k]}"><span>${v[0]}</span></button>`).join('');
$('profs').onclick=e=>{const p=e.target.closest('button')?.dataset.p;if(p){S.look=p;profs();save();W?.dress();W?.sync();$('profs').querySelector(`[data-p=${p}]`).focus()}};
$('nm').oninput=e=>{S.name=e.target.value;save()};$('gr').oninput=e=>{S.group=e.target.value;save()};
// комп'ютер у класі спільний: у кожної пари «ім'я + група» своє збереження
function owner(){const k=keyOf(S.name)+'|'+keyOf(S.group);if(!S.who||S.who==k){S.who=k;S.own=[S.name,S.group];return}const n=S.name,g=S.group,look=S.look;let q=null;try{localStorage.setItem(KEY+'/'+S.who,JSON.stringify({...S,name:S.own?.[0]||n,group:S.own?.[1]||g}));q=JSON.parse(localStorage.getItem(KEY+'/'+k))}catch{}
 boot({S:{...(q||FRESH()),name:n,group:g,look:q?.look||look,who:k,own:[n,g],on:true}});W?.home();toast(q?'З поверненням! Гра продовжиться з вашого місця.':'Для вас почато нову гру. Прогрес попереднього гравця збережено.')}
$('start').onsubmit=e=>{e.preventDefault();S.name=S.name.trim();S.group=S.group.trim();if(!S.name||!S.group)return $(S.name?'gr':'nm').focus();
 const cd=$('codeL').hidden?'':$('cd').value,err=m=>{$('cdE').textContent=m;$('cdE').hidden=!m;if(m)$('cdE').scrollIntoView({block:'nearest'})};err('');if(cd.trim()){const q=findCode(cd,S.name,S.group);if(q.e){$('cd').focus();return err(q.e)}S.name=q.n;S.group=q.g;owner();S.on=true;$('cd').value='';apply(q);$('toast').hidden=true;return}
 owner();
 const go=()=>{S.on=true;save();if(S.saved)W?.go(S.saved.x,S.saved.z,S.saved.l||1);hud();$('c').focus()};
 // збережена точка може бути в частині кампусу, що ще вантажиться
 if(!W||!S.saved||W.has(S.saved))return go();const b=$('enter');b.disabled=true;b.textContent='Завантажую ваше місце…';const t0=Date.now(),t=setInterval(()=>{if(!W.has(S.saved)){if(Date.now()-t0<45e3)return;Object.assign(S.saved,{x:0,z:5.4,l:1})}clearInterval(t);b.disabled=false;go()},200)};
$('hasC').onclick=()=>{const h=$('codeL').hidden;$('codeL').hidden=!h;$('hasC').setAttribute('aria-expanded',h);$('cdE').hidden=true;if(h)$('cd').focus()};
const ZERO=JSON.stringify(S),FRESH=()=>{const s=JSON.parse(ZERO);s.t.forEach(t=>Object.assign(t,{done:false,seen:false,s:0}));return s};
function boot(d){let q=d?.S;if(!q)try{q=JSON.parse(localStorage.getItem(KEY))}catch{}if(!q)try{const o=JSON.parse(localStorage.getItem('digital-corpus-1'));if(o)q={name:o.name,group:o.group,look:o.look,deck:o.deck,tips:o.tips}}catch{}if(q)S={...FRESH(),...q,a:{...FRESH().a,...q.a},t:FRESH().t.map((t,i)=>({...t,...q.t?.[i]}))};if(S.saved&&!S.saved.m){if(S.saved.z>50)S.saved.z+=46;S.saved.m=2}if(S.saved?.m==2){S.saved.z=CAMPUS.pz(S.saved.z);S.saved.m=3}if(!LOOK[S.look])S.look={f6:'f5',m12:'m10'}[S.look]||'hood';if(S.ep>EPS)S.ep=EPS;setEp();if(S.v!=2){const i=S.t.findIndex(t=>!t.done);if(i>=0){S.t[i].s=0;S.t[i].seen=false;S.w={}}S.v=2}if(!S.who&&S.talk){S.who=keyOf(S.name)+'|'+keyOf(S.group);S.own=[S.name,S.group]}if(S.final&&S.saved?.ep>=S.ep)advance();if(!d?.S)S.on=false;$('enter').textContent=S.talk?'Продовжити гру':'Почати навчання';$('nm').value=S.name;$('gr').value=S.group;profs();
 if(W){W.dress();W.sync()}hud()}
let ride=false,chipT='';
const chip=(t,r)=>{if(t!=chipT){chipT=t;$('chip').textContent=t;$('chip').hidden=!t}if(t){const b=$('goal').hidden?0:$('goal').offsetTop+$('goal').offsetHeight+8;if(b!=chipY){chipY=b;$('chip').style.top=b?b+'px':''}}if(r!=ride){ride=r;$('keys2').hidden=!r||touch;$('pads').hidden=!r||!touch;hud()}};
const G={ep:()=>S.ep,toast:m=>toast(m),quest:i=>Q[i],avail,held,take,finding:()=>finding(),label:id=>{const i=qi();return i<9&&id==loc()?(S.t[i].seen&&(stepOf(i).act||stepOf(i).at)?stepOf(i).act||'Продовжити':Q[i].act):''},CHATS,chip,riding(k){seen=true;$('hopK').hidden=$('jump').hidden=k=='bike';hud()},rode(){},drank(){},
// не більше трьох порцій кави за один квест
pour(){const q=S.ep*10+qi();if(!S.caf||S.caf[0]!=q)S.caf=[q,0];if(S.caf[1]>=3){toast('Надмірне вживання кави обмежено з метою піклування про здоров’я. Нова порція буде в наступному квесті.');return false}S.caf[1]++;save();return true},tips,stuck:()=>S.on&&(S.hot||S.need>=0),$,ROOMS,LOOK,calm,touch,qi,goal,show,busy,compass,moved,get S(){return S},progress:v=>{const n=Math.round(v*100);$('load').firstElementChild.style.width=n+'%';$('load').setAttribute('aria-valuenow',n);$('ldT').textContent=`Завантажуємо кампус… ${n} %`}};
async function start(d){boot(d);try{W=await createWorld(G);window.__W=W;requestAnimationFrame(()=>requestAnimationFrame(()=>$('c').classList.add('on')));profs()}catch(e){console.error(e);$('err').hidden=false}$('load').hidden=$('ldT').hidden=$('ldN').hidden=true;$('enter').disabled=false;hud()}
start();
}
