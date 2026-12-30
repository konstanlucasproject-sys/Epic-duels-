(()=>{
const $=id=>document.getElementById(id), KEY='epic-duels-save-v3';
const heroes=[
['sigma','Sigma','😎',0,'#20b8d5',1.08,'Сигма-рывок','Сильные выстрелы на 8%'],
['mage','Маг','🧙',300,'#e1a34b',1.12,'Огненная руна','Мощный магический выстрел'],
['violet','Фиолетовый маг','🪄',550,'#a56bff',1.2,'Фиолетовый импульс','Самая сильная магическая стрела'],
['potato','Мистер Потейто','🥔',800,'#c78b4b',1.28,'Картофельный заряд','Тяжёлые и мощные стрелы'],
['rook','Рук','🏹',150,'#25c7f2',1,'Меткий глаз','Сбалансированный боец'],
['ember','Эмбер','🔥',250,'#ff7b45',1.1,'Жаркий выстрел','Урон немного выше'],
['moss','Мох','🌿',400,'#65c879',1.14,'Лесная сила','Сильный и спокойный'],
['shade','Тень','🥷',650,'#9b83ed',1.22,'Теневой рывок','Быстрая стрела'],
['bone','Костяк','💀',900,'#d6d5e0',1.3,'Костяной таран','Очень мощный выстрел'],
['rocket','Ракетчик','🚀',1100,'#ff8b55',1.25,'Ракетный залп','Скорость выше обычной'],
['frost','Ледыш','🧊',1250,'#72d9ff',1.18,'Ледяной болт','Точный ледяной удар'],
['queen','Королева Искр','👑',1450,'#f1c75b',1.32,'Королевский заряд','Сильный королевский выстрел'],
['ninja','Ниндзя Нокс','🥷',1600,'#54617e',1.24,'Тихий бросок','Быстрая атака'],
['blob','Желе','🟣',1800,'#c27aff',1.16,'Прыгучий шар','Необычный магический выстрел'],
['captain','Капитан Бум','🧨',2000,'#e46e54',1.35,'Большой бум','Очень тяжёлый удар'],
['robot','Бип-Боп','🤖',2250,'#8ba8bc',1.28,'Лазерный прицел','Технологичная сила'],
['bee','Пчёлка','🐝',2500,'#e5bf38',1.12,'Жужжащий заряд','Быстрая стрела'],
['dragon','Дракончик','🐲',2800,'#d45c50',1.4,'Дыхание дракона','Огромная сила'],
['ghost','Призрак','👻',3100,'#b8c5e8',1.26,'Призрачный болт','Лёгкий и быстрый'],
['star','Звёздочка','⭐',3500,'#f4d45d',1.45,'Сверхновая','Редкий герой с мощным ударом'],
['king','Король Арены','🦁',4000,'#d89b3c',1.5,'Удар чемпиона','Легендарная сила']
];
let s;try{s=JSON.parse(localStorage.getItem(KEY)||'null')}catch{};s=s||{coins:150,owned:['sigma'],selected:'sigma',free:'',wins:0,spins:0,shots:0,claims:[],unlockedAch:[]};
if(!s.owned.includes('sigma'))s.owned.unshift('sigma');if(!s.owned.includes(s.selected))s.selected='sigma';
const save=()=>{localStorage.setItem(KEY,JSON.stringify(s));$('coins').textContent=s.coins};
const h=id=>heroes.find(x=>x[0]===id)||heroes[0], today=()=>new Date().toISOString().slice(0,10);
function show(id){document.querySelectorAll('.screen').forEach(x=>x.classList.toggle('active',x.id===id));$('result').classList.add('hidden')}
function cards(){$('owned').innerHTML=heroes.filter(x=>s.owned.includes(x[0])).map(x=>'<button class="hero '+(s.selected===x[0]?'selected':'')+'" data-select="'+x[0]+'"><span class="face">'+x[2]+'</span><b>'+x[1]+'</b><small>'+x[5]+'× сила</small><small>'+x[6]+'</small></button>').join('');$('battle').disabled=!s.owned.includes(s.selected)}
function shop(){$('catalog').innerHTML=heroes.map(x=>'<div class="hero"><span class="face">'+x[2]+'</span><b>'+x[1]+'</b><small>'+x[6]+'</small><small>'+(s.owned.includes(x[0])?'Уже открыт':'🪙 '+x[3])+'</small><button data-buy="'+x[0]+'" '+(s.owned.includes(x[0])?'disabled':'')+'>'+(s.owned.includes(x[0])?'Куплен':'Купить')+'</button></div>').join('')}
function quests(){
const tasks=[['win','Победи в одной дуэли',s.wins>=1,100],['shots','Сделай 5 выстрелов',s.shots>=5,75],['spin','Крути рулетку один раз',s.spins>=1,100]];
$('quest-list').innerHTML=tasks.map(([id,name,done,reward])=>'<div class="quest"><b>'+name+'</b><small>'+(done?'Готово!':'Выполни условие')+' · награда '+reward+' 🪙</small><button data-claim="'+id+'" '+(!done||s.claims.includes(id)?'disabled':'')+'>'+(s.claims.includes(id)?'Получено':'Забрать')+'</button></div>').join('');
const ach=[['first','Первая победа',s.wins>=1],['winner5','Пять побед',s.wins>=5],['collector','Коллекционер: 5 героев',s.owned.length>=5],['shooter','Стрелок: 20 выстрелов',s.shots>=20]];
$('achievements').innerHTML=ach.map(([id,name,done])=>'<div class="quest"><b>'+ (done?'🏆 ':'🔒 ')+name+'</b><small>'+(done?'Достижение открыто':'Продолжай играть')+'</small></div>').join('');
}
$('play').onclick=()=>{cards();show('select')};$('shop-open').onclick=()=>{shop();show('shop')};$('wheel-open').onclick=()=>show('roulette');$('quest-open').onclick=()=>{quests();show('quests')};$('home').onclick=()=>show('menu');
document.querySelectorAll('.back').forEach(x=>x.onclick=()=>show('menu'));
$('owned').onclick=e=>{let b=e.target.closest('[data-select]');if(b){s.selected=b.dataset.select;save();cards()}};
$('catalog').onclick=e=>{let b=e.target.closest('[data-buy]');if(!b)return;let x=h(b.dataset.buy);if(!s.owned.includes(x[0])&&s.coins>=x[3]){s.coins-=x[3];s.owned.push(x[0]);save();shop()}};
$('quest-list').onclick=e=>{let b=e.target.closest('[data-claim]');if(!b||s.claims.includes(b.dataset.claim))return;let reward={win:100,shots:75,spin:100}[b.dataset.claim];s.coins+=reward;s.claims.push(b.dataset.claim);save();quests()};
$('spin').onclick=()=>{let free=s.free!==today();if(!free&&s.coins<100){$('wheel-note').textContent='Нужно 100 монет для вращения.';return}if(free)s.free=today();else s.coins-=100;s.spins++;let prizes=[{type:'coins',n:50},{type:'coins',n:75},{type:'coins',n:100},{type:'coins',n:150},{type:'coins',n:250},{type:'coins',n:400},{type:'hero'},{type:'hero'}];let prize=prizes[Math.floor(Math.random()*prizes.length)];if(prize.type==='hero'){let locked=heroes.filter(x=>!s.owned.includes(x[0]));if(locked.length){let gift=locked[Math.floor(Math.random()*locked.length)];prize={type:'hero',gift};}else prize={type:'coins',n:500}}$('wheel').style.transform='rotate('+(1440+Math.random()*720)+'deg)';$('spin').disabled=true;save();setTimeout(()=>{if(prize.type==='hero'){s.owned.push(prize.gift[0]);$('wheel-note').textContent='Редкий приз! Открыт герой '+prize.gift[1]+' '+prize.gift[2]+'!'}else{s.coins+=prize.n;$('wheel-note').textContent='Ты выиграл '+prize.n+' монет!'}save();$('spin').disabled=false},2550)};
const c=$('arena'),ctx=c.getContext('2d'),W=900,H=520,g=430,p={x:150,y:422},enemy={x:750,y:422};
let php,ehp,round,turn,shot,aim,aiming,over,timer;
function reset(){php=ehp=100;round=1;turn='player';shot=null;aim=null;aiming=false;over=false;timer=0;$('pname').textContent=h(s.selected)[1].toUpperCase();$('round').textContent='01';$('php').style.width=$('ehp').style.width='100%';$('message').textContent='Потяни от героя назад и отпусти для выстрела.';$('power').textContent='0%';$('angle').textContent='0°';$('result').classList.add('hidden');draw()}
function line(x,y,a,b,color,w){ctx.strokeStyle=color;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()}
function archer(x,y,color,face,emoji){ctx.save();ctx.translate(x,y);ctx.scale(face,1);ctx.fillStyle='#29465b44';ctx.beginPath();ctx.ellipse(0,3,43,9,0,0,7);ctx.fill();line(-9,-34,-17,-3,'#24334e',12);line(10,-34,20,-3,'#24334e',12);ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(-20,-86,40,58,12);ctx.fill();if(emoji==='🥔'){ctx.fillStyle='#f0c58d';ctx.beginPath();ctx.ellipse(0,-105,23,29,0,0,7);ctx.fill();ctx.fillStyle='#30251f';ctx.beginPath();ctx.arc(-8,-111,2.5,0,7);ctx.arc(8,-111,2.5,0,7);ctx.fill();ctx.strokeStyle='#30251f';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-102,8,.2,2.9);ctx.stroke()}else{ctx.fillStyle='#f4c49b';ctx.beginPath();ctx.arc(0,-104,20,0,7);ctx.fill();ctx.font='25px sans-serif';ctx.textAlign='center';ctx.fillText(emoji,0,-98)}ctx.strokeStyle='#75462e';ctx.lineWidth=5;ctx.beginPath();ctx.arc(30,-70,32,-1.15,1.15);ctx.stroke();line(14,-99,14,-41,'#f5e8cb',1.5);ctx.restore()}
function draw(){let sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#83d7f0');sky.addColorStop(.7,'#d5eff0');sky.addColorStop(1,'#f4d9a1');ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);ctx.fillStyle='#8fc6a7';ctx.beginPath();ctx.moveTo(0,340);ctx.quadraticCurveTo(180,230,340,340);ctx.quadraticCurveTo(520,245,700,330);ctx.lineTo(900,430);ctx.lineTo(0,430);ctx.fill();ctx.fillStyle='#75b88f';ctx.fillRect(0,g,W,90);archer(p.x,p.y,h(s.selected)[4],1,h(s.selected)[2]);archer(enemy.x,enemy.y,'#ff6478',-1,'👹');if(aiming&&aim){let ox=p.x+28,oy=p.y-72,dx=ox-aim.x,dy=oy-aim.y,len=Math.hypot(dx,dy)||1,pow=Math.min(100,Math.round(len/2.5)),speed=Math.min(15,Math.max(5,len/18))*h(s.selected)[5],vx=dx/len*speed,vy=dy/len*speed;$('power').textContent=pow+'%';$('angle').textContent=Math.round(Math.atan2(dy,dx)*180/Math.PI)+'°';ctx.setLineDash([7,9]);ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(ox,oy);for(let t=1;t<=18;t++)ctx.lineTo(ox+vx*t,oy+vy*t+.11*t*t);ctx.stroke();ctx.setLineDash([])}if(shot){ctx.save();ctx.translate(shot.x,shot.y);ctx.rotate(Math.atan2(shot.vy,shot.vx));line(-24,0,20,0,'#70452c',4);ctx.fillStyle='#eee';ctx.beginPath();ctx.moveTo(26,0);ctx.lineTo(14,-6);ctx.lineTo(14,6);ctx.fill();ctx.restore()}}
function pt(e){let r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
function fire(q){let ox=p.x+28,oy=p.y-72,dx=ox-q.x,dy=oy-q.y,len=Math.hypot(dx,dy);if(len<20)return;let speed=Math.min(15,Math.max(5,len/18))*h(s.selected)[5];shot={x:ox,y:oy,vx:dx/len*speed,vy:dy/len*speed,owner:'p'};turn='flight';aiming=false;s.shots++;save();$('message').textContent='Стрела летит!'}
function bot(){let ox=enemy.x-28,oy=enemy.y-72,tx=p.x+8,ty=p.y-58+(Math.random()*65-32),dx=tx-ox,dy=ty-oy,l=Math.hypot(dx,dy);shot={x:ox,y:oy,vx:dx/l*11.5,vy:dy/l*11.5,owner:'e'};turn='flight';$('message').textContent='Соперник атакует!'}
function finish(y,owner){if(owner==='p'){ehp=Math.max(0,ehp-Math.max(12,Math.min(42,Math.round((44-Math.abs(y-(enemy.y-62))*.18)*h(s.selected)[5]))));$('message').textContent='Попадание!'}else{php=Math.max(0,php-Math.max(10,Math.min(38,Math.round(38-Math.abs(y-(p.y-62))*.2))));$('message').textContent='Ты получил урон!'}shot=null;$('php').style.width=php+'%';$('ehp').style.width=ehp+'%';if(!php||!ehp){over=true;let win=ehp<=0;if(win){s.coins+=100;s.wins++;save()}$('emoji').textContent=win?'🏆':'💥';$('result-title').textContent=win?'Победа!':'Поражение';$('result-copy').textContent=win?'Награда за победу: 100 монет!':'Попробуй ещё раз!';$('result').classList.remove('hidden');return}if(owner==='p'){turn='enemy';timer=55}else{turn='player';$('round').textContent=String(++round).padStart(2,'0');$('message').textContent='Твой ход! Прицелься и отпусти.'}}
function update(){if(shot){shot.x+=shot.vx;shot.y+=shot.vy;shot.vy+=.22;let t=shot.owner==='p'?enemy:p;if(Math.hypot(shot.x-t.x,shot.y-(t.y-62))<34)finish(shot.y,shot.owner);else if(shot.x<-30||shot.x>930||shot.y>550||shot.y<-50){let o=shot.owner;shot=null;if(o==='p'){turn='enemy';timer=35;$('message').textContent='Промах! Ход соперника.'}else{turn='player';$('round').textContent=String(++round).padStart(2,'0');$('message').textContent='Соперник промахнулся! Твой ход.'}}}else if(turn==='enemy'&&!over&&--timer<=0)bot()}
function loop(){if($('fight').classList.contains('active')){update();draw()}requestAnimationFrame(loop)}
c.addEventListener('pointerdown',e=>{if(turn!=='player'||shot||over)return;let q=pt(e);if(Math.hypot(q.x-p.x,q.y-(p.y-72))>250&&q.x<330)return;aiming=true;aim=q;c.setPointerCapture(e.pointerId)});
c.addEventListener('pointermove',e=>{if(aiming)aim=pt(e)});c.addEventListener('pointerup',e=>{if(aiming)fire(pt(e))});c.addEventListener('pointercancel',()=>{aiming=false;aim=null});
$('battle').onclick=()=>{reset();show('fight')};$('again').onclick=reset;$('result-back').onclick=()=>show('menu');save();show('menu');loop();
})();