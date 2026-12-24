function num(id){return parseFloat(document.getElementById(id).value)||0;}
function calculate(){const L=num('len'),W=num('wid'),H=num('hei'),doors=num('doors'),wins=num('wins'),
 coats=Math.max(1,num('coats')),cov=Math.max(1,num('cov')),price=num('price'),ceil=document.getElementById('ceil').value==='1';
 const msg=document.getElementById('msg'),res=document.getElementById('result');
 if(L<=0||W<=0||H<=0){msg.textContent='Enter room length, width and height first.';res.innerHTML='';return;}
 const walls=2*(L+W)*H, ceiling=ceil?L*W:0, deduct=doors*1.9+wins*1.5;
 const area=Math.max(0,walls+ceiling-deduct);
 const litres=area*coats/cov*1.10;
 const tins4=Math.ceil(litres/4), cost=litres*price;
 msg.textContent='Paint plan ready.';
 res.innerHTML='<div class="stat"><b>'+area.toFixed(1)+' m2</b><span>Paintable area</span></div>'+
 '<div class="stat"><b>'+litres.toFixed(1)+' L</b><span>Paint needed</span></div>'+
 '<div class="stat"><b>'+tins4+' x 4L</b><span>Tins to buy</span></div>'+
 '<div class="stat"><b>Rs '+Math.round(cost).toLocaleString('en-PK')+'</b><span>Estimated cost</span></div>';}
document.getElementById('calcBtn').onclick=calculate;
document.querySelectorAll('input,select').forEach(i=>i.addEventListener('input',calculate));
calculate();
