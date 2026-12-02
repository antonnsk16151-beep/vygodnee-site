const $ = id => document.getElementById(id);
const number = id => Number($(id).value);
const money = n => new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(n) + ' ₽';
function show(id, html, error=false){const el=$(id);el.innerHTML=html;el.classList.add('show');el.classList.toggle('error',error)}
function values(ids){return ids.map(number)}
function validPositive(arr){return arr.every(v=>Number.isFinite(v)&&v>0)}
$('compareBtn').addEventListener('click',()=>{
 const [p1,a1,p2,a2]=values(['price1','amount1','price2','amount2']);
 if(!validPositive([p1,a1,p2,a2])) return show('compareResult','Заполни все поля числами больше нуля.',true);
 const unit=number('unit'), c1=p1/a1*unit,c2=p2/a2*unit;
 if(Math.abs(c1-c2)<.000001) return show('compareResult',`Оба варианта стоят одинаково: <strong>${money(c1)}</strong> за выбранную единицу.`);
 const win=c1<c2?'А':'Б', diff=Math.abs(c1-c2), pct=diff/Math.max(c1,c2)*100;
 show('compareResult',`Выгоднее вариант <strong>${win}</strong>. Разница — <strong>${money(diff)}</strong> (${pct.toFixed(1).replace('.',',')}%) на выбранную единицу.`);
});
$('discountBtn').addEventListener('click',()=>{
 const [p,d]=values(['originalPrice','discountPercent']);
 if(!Number.isFinite(p)||p<=0||!Number.isFinite(d)||d<0||d>100) return show('discountResult','Укажи цену больше нуля и скидку от 0 до 100%.',true);
 show('discountResult',`Новая цена: <strong>${money(p*(1-d/100))}</strong><br>Экономия: <strong>${money(p*d/100)}</strong>`);
});
$('hundredBtn').addEventListener('click',()=>{
 const [p,w]=values(['packPrice','packWeight']);
 if(!validPositive([p,w])) return show('hundredResult','Укажи цену и вес больше нуля.',true);
 show('hundredResult',`100 грамм стоят <strong>${money(p/w*100)}</strong>.`);
});
$('deliveryBtn').addEventListener('click',()=>{
 const [g1,s1,g2,s2]=values(['goods1','ship1','goods2','ship2']);
 if(![g1,s1,g2,s2].every(v=>Number.isFinite(v)&&v>=0)||g1+s1===0||g2+s2===0) return show('deliveryResult','Заполни все поля. Значения не могут быть отрицательными.',true);
 const t1=g1+s1,t2=g2+s2;
 if(t1===t2) return show('deliveryResult',`Итоговая стоимость одинаковая: <strong>${money(t1)}</strong>.`);
 const win=t1<t2?'А':'Б',diff=Math.abs(t1-t2);
 show('deliveryResult',`Выгоднее магазин <strong>${win}</strong>. Итоговая экономия — <strong>${money(diff)}</strong>.`);
});
document.querySelectorAll('input').forEach(input=>input.addEventListener('keydown',e=>{if(e.key==='Enter'){const card=e.target.closest('.tool-card');card?.querySelector('.calc-btn')?.click()}}));
