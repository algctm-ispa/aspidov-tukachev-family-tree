'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pic=n=>(window.IMG&&window.IMG[n])||`img/${n}.jpg`;
const ph=(n,a)=>`<img class="ph" src="${pic(n)}" alt="${a}">`;
const icon={
 song:'<svg viewBox="0 0 60 60"><path d="M22 46V14l28-6v32" fill="none" stroke="#8e1c2c" stroke-width="5"/><circle cx="16" cy="46" r="8" fill="#8e1c2c"/><circle cx="44" cy="40" r="8" fill="#8e1c2c"/></svg>',
 mand:'<svg viewBox="0 0 60 60"><circle cx="30" cy="34" r="22" fill="#ee7d22"/><path d="M30 14c2-9 12-12 20-9-2 8-10 13-20 9z" fill="#24594d"/><g fill="#d46513"><circle cx="20" cy="34" r="1.6"/><circle cx="30" cy="42" r="1.6"/><circle cx="40" cy="32" r="1.6"/><circle cx="28" cy="28" r="1.6"/></g></svg>',
 clock:'<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" fill="#fffaf0" stroke="#8e1c2c" stroke-width="5"/><path d="M30 32V12M30 32 26 17" stroke="#22303b" stroke-width="4" stroke-linecap="round"/></svg>',
 pairs:'<svg viewBox="0 0 60 60"><rect x="8" y="14" width="26" height="34" rx="4" fill="#24594d" transform="rotate(-10 21 31)"/><rect x="26" y="13" width="26" height="34" rx="4" fill="#fffaf0" stroke="#8e1c2c" stroke-width="3" transform="rotate(8 39 30)"/><path d="M39 38c-9-6-8-13-3-13 2 0 3 2 3 3 1-2 2-3 4-2 5 1 4 8-4 12z" fill="#8e1c2c"/></svg>'
};
let stop=[];               // что остановить при закрытии окошка
const every=(f,ms)=>{const t=setInterval(f,ms);stop.push(()=>clearInterval(t))};

function slides(box,list){
  box.innerHTML=`<div class="show">${list.map(([n,,w])=>`<div>${w?`<img class="bg" src="${pic(n)}" alt="">`:''}<img class="fg ${w?'wide':''}" src="${pic(n)}" alt=""></div>`).join('')}</div>
  <div class="bar" aria-hidden="true">${list.map(()=>'<i></i>').join('')}</div><p class="cap" aria-live="polite"></p>
  <div class="nav"><button class="btn alt">Назад</button><button class="btn">Дальше</button></div>`;
  const d=$$('.show>div',box),b=$$('.bar i',box),[back,next]=$$('.nav .btn',box);let i=0,auto=!calm;
  const go=k=>{i=(k+list.length)%list.length;d.forEach((e,j)=>e.classList.toggle('on',j===i));b.forEach((e,j)=>e.classList.toggle('on',j<=i));$('.cap',box).textContent=list[i][1];next.textContent=i===list.length-1?'Смотреть сначала':'Дальше'};
  back.onclick=()=>{auto=false;go(i-1)};next.onclick=()=>{auto=false;go(i+1)};go(0);
  every(()=>{if(auto&&i<list.length-1)go(i+1)},7000);
}

/* Музыкальная шкатулка: «В лесу родилась ёлочка» (Л. Бекман, 1905). */
let ac;
function musicBox(done){
  ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();
  const G=392,C=523.25,D=587.33,E=659.25,F=698.46,A=880,g5=783.99;
  const m=[[g5,1],[E*2,1],[E*2,1],[D*2,1],[E*2,1],[C*2,1],[g5,1],[g5,2],[g5,1],[E*2,1],[E*2,1],[F*2,1],[D*2,1],[g5,3],[g5,1],[A,1],[A,1],[F*2,1],[F*2,1],[E*2,1],[D*2,1],[C*2,2],[g5,1],[E*2,1],[E*2,1],[D*2,1],[E*2,1],[C*2,4]];
  const out=ac.createGain();out.gain.value=.5;out.connect(ac.destination);let t=ac.currentTime+.1;
  for(let r=0;r<2;r++)for(const[f,l]of m){[[1,.5],[2,.16],[4,.05]].forEach(([k,v])=>{const o=ac.createOscillator(),a=ac.createGain();o.frequency.value=f*k;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v,t+.008);a.gain.exponentialRampToValueAtTime(.001,t+1.3);o.connect(a).connect(out);o.start(t);o.stop(t+1.35)});t+=l*.36}
  const id=setTimeout(done,(t-ac.currentTime)*1000);
  return()=>{clearTimeout(id);out.disconnect()};
}

function fireworks(cv){
  const x=cv.getContext('2d'),W=cv.width=cv.clientWidth*2,H=cv.height=cv.clientHeight*2;let p=[],on=true,n=0;
  const col=['#ffd27a','#ff7d8c','#8fe3c8','#9fd0ff','#fff'];
  const f=()=>{if(!on)return;x.fillStyle='rgba(12,29,44,.2)';x.fillRect(0,0,W,H);
    if(n++%34===0){const a=W*(.15+Math.random()*.7),b=H*(.15+Math.random()*.4),c=col[Math.random()*5|0];for(let i=0;i<60;i++){const q=Math.random()*6.28,v=1+Math.random()*5;p.push([a,b,Math.cos(q)*v,Math.sin(q)*v,1,c])}}
    p=p.filter(q=>q[4]>0);for(const q of p){q[0]+=q[2];q[1]+=q[3];q[3]+=.045;q[4]-=.014;x.globalAlpha=Math.max(q[4],0);x.fillStyle=q[5];x.fillRect(q[0],q[1],5,5)}x.globalAlpha=1;requestAnimationFrame(f)};
  f();stop.push(()=>on=false);
}

const W=[
{t:'Привет из Аланьи!',i:'dinner',r(b){b.innerHTML=ph('dinner','Макс, папа, мама и Алла за столом')+`<p>Мама, папа, здравствуйте!</p><p>Аланья от вас далеко, поэтому мы построили дом, который помещается в телефоне. В нём всегда горит свет, и вас там всегда ждут.</p><p>За каждым окошком спрятан маленький подарок. Открывайте в любом порядке, торопиться некуда.</p><p class="hand">Обнимаем вас, Алла и Макс</p>`}},
{t:'Старый снимок',i:'carpet',r(b){b.innerHTML=`<img class="ph dev" src="${pic('carpet')}" alt="Мама, папа и маленькая Алла на фоне ковра"><button class="btn">Проявить снимок</button><div class="fade"><p>Пермь, конец восьмидесятых. Ковёр на стене, папины очки, мамин белый свитер и я с игрушкой в руках.</p><p>Я этот день не помню. Зато вижу, как крепко вы меня держите.</p><p>Прошло много лет, я выросла и живу у моря, но это чувство никуда не делось: пока вы есть, меня держат.</p><p class="hand">Спасибо вам за это</p></div>`;$('.btn',b).onclick=e=>{$('.dev',b).classList.add('done');$('.fade',b).classList.add('on');e.target.remove()}}},
{t:'Чаще вас обнимать',s:'song',r(b){
  const box=()=>{b.innerHTML=`<div class="disc"></div><p>Музыкальная шкатулка знает одну мелодию, и вы её тоже знаете. Сделайте звук погромче и подпевайте.</p><button class="btn">Завести шкатулку</button>`;let off=null;const d=$('.disc',b),u=$('.btn',b);const end=()=>{off&&off();off=null;d.classList.remove('spin');u.textContent='Завести шкатулку'};u.onclick=()=>{if(off)return end();off=musicBox(end);d.classList.add('spin');u.textContent='Остановить'};stop.push(()=>off&&off())};
  b.innerHTML='<div class="disc"></div>';
  const a=new Audio();a.controls=true;a.preload='metadata';let live=true;stop.push(()=>{live=false;a.pause()});
  a.onerror=()=>live&&box();
  a.onloadedmetadata=()=>{if(!live)return;b.innerHTML=`<div class="disc"></div><p>Это песня про нас. Второй такой нет на свете. Сделайте звук погромче и нажмите кнопку.</p><button class="btn">Включить песню</button>`;$('.btn',b).before(a);const d=$('.disc',b),u=$('.btn',b);u.onclick=()=>a.paused?a.play():a.pause();a.onplay=()=>{d.classList.add('spin');u.textContent='Пауза'};a.onpause=()=>{d.classList.remove('spin');u.textContent='Включить песню'}};
  a.src=window.SONG||'song.mp3'}},
{t:'Сорок лет вместе',i:'wedding',r(b){slides(b,[
  ['wedding','6 сентября 1986 года. Вы ещё не знаете, что впереди Москва, море и сорок лет вместе. Но уже стоите рядом.'],
  ['carpet','В 1987 году вас стало трое. Привет, это я.'],
  ['studio','Прошли годы, а вы хоть сейчас на обложку журнала.'],
  ['costume','Иногда вы заглядываете и в восемнадцатый век. Он вам к лицу.'],
  ['selfie','Вам и вдвоём никогда не скучно.'],
  ['bikes','Папа на велосипеде, мама на самокате. Попробуй догони.'],
  ['bouquet','А тут я стою между вами. Моё любимое место на любой фотографии.'],
  ['bridge','Июнь 2026 года. Сорок лет спустя вы стоите так же, плечом к плечу. Пусть так будет всегда.']])}},
{t:'Лето, когда вы приехали',i:'arms',r(b){slides(b,[
  ['cable','Начали с высоты. Канатная дорога, море внизу и мы втроём.'],
  ['fortress','Крепость, закат и море до самого горизонта.'],
  ['arms','Вот так выглядит счастье, если забраться повыше.'],
  ['canyon','Каньон старался, но главные на снимке всё равно вы.'],
  ['zip','Каски, страховка, руки вверх. Кто сказал, что родители должны отдыхать спокойно?'],
  ['raft','Мама показывает, что всё отлично. Папа гребёт за всю команду.'],
  ['lunch','После сплава рыба вкуснее раз в десять.',1],
  ['withmax','Макс тоже был очень рад. Это видно.'],
  ['bridge','Пальмы уже скучают. Мы тоже. Приезжайте ещё!']])}},
{t:'Мамочка, это тебе',i:'mama',r(b){b.innerHTML=ph('mama','Мама')+`<p>Мама, у тебя самая спокойная улыбка на свете. Стоит мне её увидеть, и любая беда становится вполовину меньше.</p><p>А ещё ты смелее всех нас. Самокат, горная река, страховка над каньоном: ты просто берёшь и делаешь.</p><p>Пусть в новом году у тебя будет много сил, лёгких дней и поводов смеяться. И пусть всё, о чём ты тихо мечтаешь, сбудется вслух.</p><p class="hand">Люблю тебя, мамочка</p>`}},
{t:'Папа, это тебе',i:'papa',r(b){b.innerHTML=ph('papa','Папа машет рукой')+`<p>Папа, я заметила одну вещь. Почти за каждым столом, где мы вместе, ты поднимаешь руку и машешь в камеру.</p><p>Я смотрю на эти снимки, когда скучаю, и каждый раз машу в ответ.</p><p>Пусть новый год будет к тебе добрым. Крепкого здоровья, хорошей дороги и интересных дел. И маши нам почаще.</p><p class="hand">Люблю тебя, папа</p>`}},
{t:'Мандарины с предсказаниями',s:'mand',r(b){
  const f=['В новом году вас ждёт дорога к морю. Чемодан лучше не убирать далеко.','Кто съест этот мандарин, тот весь год будет смеяться громче всех.','Вас ждёт хорошая новость. Она придёт в обычный вторник, когда вы меньше всего ждёте.','Все потерянные очки найдутся. Скорее всего, на лбу.','Вам позвонит дочь. Потом ещё раз. И ещё. Предсказание сбудется точно.','В этом году у вас получится то, что вы давно откладывали. Начните с приятного.'].sort(()=>Math.random()-.5);
  b.innerHTML=`<p>Выберите мандарин. Лучше по очереди, чтобы никому не было обидно.</p><div class="mands">${f.map((_,i)=>`<button class="mand" aria-label="Мандарин ${i+1}">${icon.mand}</button>`).join('')}</div><div class="fort" aria-live="polite"></div>`;
  $$('.mand',b).forEach((m,i)=>m.onclick=()=>{m.classList.add('used');$('.fort',b).textContent=f[i];$('.fort',b).scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})})}},
{t:'Москва в снежном шаре',i:'snow',r(b){
  b.innerHTML=`<div class="globe"><div class="ball"><img src="${pic('snow')}" alt="Мама и папа у собора Василия Блаженного"><canvas width="320" height="320"></canvas></div><div class="base"></div></div><button class="btn">Встряхнуть шар</button><p style="margin-top:16px">У нас в Аланье зимой растут апельсины, а снега нет. Поэтому я храню этот снежный день у Кремля: мороз, ярмарка, флажки и вы под руку.</p>`;
  const cv=$('canvas',b),x=cv.getContext('2d'),p=Array.from({length:130},()=>[Math.random()*320,250+Math.random()*70,0,0,1+Math.random()*2.6]);let on=true;stop.push(()=>on=false);
  const sh=()=>{const g=$('.globe',b);g.classList.remove('shake');void g.offsetWidth;g.classList.add('shake');p.forEach(q=>{q[2]=(Math.random()-.5)*9;q[3]=-3-Math.random()*9})};
  $('.btn',b).onclick=$('.globe',b).onclick=sh;
  (function f(){if(!on)return;x.clearRect(0,0,320,320);x.fillStyle='#fff';for(const q of p){q[2]=q[2]*.97+(Math.random()-.5)*.12;q[3]=Math.min(q[3]*.97+.045,.9);q[0]=(q[0]+q[2]+320)%320;q[1]+=q[3];if(q[1]>316){q[1]=316;q[2]=0}if(q[1]<0)q[1]=0;x.beginPath();x.arc(q[0],q[1],q[4],0,7);x.fill()}requestAnimationFrame(f)})();setTimeout(sh,500)}},
{t:'Рецепт хорошего года',i:'dance',r(b){b.innerHTML=ph('dance','Папа, Алла и мама танцуют на траве')+`<ul class="rec"><li><b>Триста шестьдесят пять</b> свежих дней</li><li><b>Большая горсть</b> здоровья, не жалеть</li><li><b>Два билета</b> к морю</li><li><b>Смех</b> по вкусу, лучше с горкой</li><li><b>Одна щепотка</b> глупостей каждый день</li></ul><p>Всё смешать, выйти на траву, взяться за руки и поднять ногу повыше, как на фотографии. Подавать тёплым, в кругу семьи.</p>`}},
{t:'Найдите пары',s:'pairs',r(b){
  const n=['dance','moscow','pond','raft','costume','sofa'];
  const go=()=>{const c=[...n,...n].map(v=>[Math.random(),v]).sort((a,z)=>a[0]-z[0]).map(v=>v[1]);let o=[],k=0,lock=false;
    b.innerHTML=`<p>Под карточками спрятаны наши фотографии. Открывайте по две и ищите одинаковые.</p><div class="pairs">${c.map((v,i)=>`<button class="pair" data-n="${v}" aria-label="Карточка ${i+1}"><img src="${pic(v)}" alt=""></button>`).join('')}</div><div aria-live="polite" class="win-msg"></div>`;
    $$('.pair',b).forEach(e=>e.onclick=()=>{if(lock||e.classList.contains('up'))return;e.classList.add('up');o.push(e);if(o.length<2)return;const[a,z]=o;o=[];if(a.dataset.n===z.dataset.n){a.classList.add('ok');z.classList.add('ok');if(++k===6){$('.win-msg',b).innerHTML='<p class="hand">Все пары на месте. Как и вы двое!</p><button class="btn">Сыграть ещё раз</button>';$('.win-msg .btn',b).onclick=go}}else{lock=true;setTimeout(()=>{a.classList.remove('up');z.classList.remove('up');lock=false},1100)}})};go()}},
{t:'Полночь',s:'clock',r(b){
  const T=Date.parse('2027-01-01T00:00:00+03:00');
  const letter=`<p>Мама, папа, с Новым годом!</p><p>Спасибо вам за дом, в котором всегда горел свет. За то, что научили меня не бояться дороги и всегда ждали обратно.</p><p>Пусть 2027 год принесёт вам здоровье, покой и много радостных дней. Пусть мы чаще сидим за одним столом. А когда мы далеко, пусть этот дом светится вместо нас.</p><p class="hand">Мы вас очень любим!<br>Ваши Алла и Макс</p>`;
  const fire=()=>{b.innerHTML='<canvas class="sky" aria-label="Салют"></canvas>'+letter;fireworks($('.sky',b))};
  if(Date.now()>=T)return fire();
  b.innerHTML=`<p>До Нового года по Москве осталось:</p><div class="clock"><div><b></b><span>часов</span></div><div><b></b><span>минут</span></div><div><b></b><span>секунд</span></div></div><p>Заходите сюда ровно в полночь, начнётся салют. А если ждать невмоготу, можно и сейчас.</p><button class="btn">Запустить салют</button>`;
  let done=false;const tick=()=>{if(done)return;const s=Math.floor((T-Date.now())/1000);if(s<0){done=true;return fire()}[s/3600|0,(s/60|0)%60,s%60].forEach((v,i)=>$$('.clock b',b)[i].textContent=String(v).padStart(2,'0'))};tick();every(tick,500);
  $('.btn',b).onclick=()=>{done=true;fire()}}}
];

let opened=new Set();try{opened=new Set(JSON.parse(localStorage.getItem('ng2027')||'[]'))}catch(e){}
const save=()=>{try{localStorage.setItem('ng2027',JSON.stringify([...opened]))}catch(e){}};
const grid=$('#grid'),dlg=$('#dlg');let last;
$('#lights').innerHTML=W.map((_,i)=>`<i style="--c:${['#ffd27a','#ff8896','#8fe3c8'][i%3]}"></i>`).join('');
W.forEach((w,i)=>{const e=document.createElement('button');e.className='win';e.innerHTML=`<span class="in">${w.i?`<img src="${pic(w.i)}" alt="">`:icon[w.s]}</span><span class="sh l"></span><span class="sh r"></span><span class="num">${i+1}</span>`;e.onclick=()=>open(i,e);grid.append(e)});
function paint(){$$('.win').forEach((e,i)=>{const o=opened.has(i);e.classList.toggle('open',o);e.setAttribute('aria-label',`Окошко ${i+1}${o?', открыто: '+W[i].t:''}`)});$$('#lights i').forEach((e,i)=>e.classList.toggle('on',i<opened.size));
  const all=opened.size===12;$('#house').classList.toggle('all',all);$('#final').hidden=!all;$('#reset').hidden=!all;$('#count').textContent=all?'Все двенадцать окошек открыты':opened.size?`Открыто ${opened.size} из 12`:'Ставни пока закрыты';}
let busy=false;
function open(i,e){if(busy)return;busy=true;const first=!opened.has(i);opened.add(i);save();paint();last=e;
  setTimeout(()=>{busy=false;$('#dt').textContent=W[i].t;W[i].r($('#body'));dlg.showModal();dlg.scrollTop=0;$('#dt').focus({preventScroll:true});document.documentElement.style.overflow='hidden'},first&&!calm?850:80)}
$('#close').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
dlg.onclose=()=>{stop.forEach(f=>f());stop=[];$('#body').innerHTML='';document.documentElement.style.overflow='';last&&last.focus({preventScroll:true})};
$('#reset').onclick=()=>{opened.clear();save();paint();scrollTo({top:0,behavior:calm?'auto':'smooth'})};
paint();

(function(){const c=$('#snow'),x=c.getContext('2d');let w,h,p;const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight;p=p||Array.from({length:Math.min(90,w/6)},()=>[Math.random()*w,Math.random()*h,.8+Math.random()*2.2,Math.random()*6])};addEventListener('resize',size);size();
  const f=t=>{if(!dlg.open){x.clearRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.8)';for(const q of p){q[1]+=q[2]*.35;q[0]+=Math.sin(t/1600+q[3])*.3;if(q[1]>h){q[1]=-4;q[0]=Math.random()*w}x.beginPath();x.arc(q[0],q[1],q[2],0,7);x.fill()}}if(!calm)requestAnimationFrame(f)};f(0)})();
