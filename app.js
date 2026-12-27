const products = [
 {id:1,name:'Nightfall Collectible Knife',fa:'چاقوی کلکسیونی نایت‌فال',category:'weapons',rarity:'کمیاب',price:1850000,icon:'https://www.robrunofficial.com/assets/item-art/rr-nightfall-collectible-knife.webp',fresh:1},
 {id:2,name:'Sergeant’s Badge',fa:'نشان گروهبان',category:'valuables',rarity:'ویژه',price:920000,icon:'https://www.robrunofficial.com/assets/item-art/atlas-05-03.webp',fresh:2},
 {id:3,name:'AFAK',fa:'جعبه کمک‌های اولیه',category:'armor',rarity:'معمولی',price:240000,icon:'https://www.robrunofficial.com/assets/item-art/atlas-06-00.webp',fresh:3},
 {id:4,name:'Gold Bar',fa:'شمش طلا',category:'valuables',rarity:'حماسی',price:1250000,icon:'https://www.robrunofficial.com/assets/item-art/gold-bar.webp',fresh:4},
 {id:5,name:'Master Key',fa:'کلید مستر',category:'keys',rarity:'کمیاب',price:740000,icon:'https://www.robrunofficial.com/assets/item-art/atlas-15-08.webp',fresh:5},
 {id:6,name:'Assault Body Armor',fa:'جلیقه ضدگلوله',category:'armor',rarity:'ویژه',price:610000,icon:'https://www.robrunofficial.com/assets/item-art/atlas-10-09.webp',fresh:6},
 {id:7,name:'Cyber Collectible Knife',fa:'چاقوی کلکسیونی سایبر',category:'weapons',rarity:'حماسی',price:2100000,icon:'https://www.robrunofficial.com/assets/item-art/rr-nightfall-collectible-knife.webp',fresh:7},
 {id:8,name:'Yacht Key',fa:'کلید قایق تفریحی',category:'keys',rarity:'کمیاب',price:530000,icon:'https://www.robrunofficial.com/assets/item-art/atlas-05-03.webp',fresh:8}
];
const labels={weapons:'سلاح و تجهیزات',valuables:'اشیای ارزشمند',keys:'کلید و ابزار',armor:'زره و کیف'};
let activeCategory='all';
const grid=document.querySelector('#productGrid'),search=document.querySelector('#searchInput'),sort=document.querySelector('#sortSelect'),empty=document.querySelector('#emptyState');
const money=n=>new Intl.NumberFormat('fa-IR').format(n);
function render(){let q=search.value.trim().toLowerCase();let list=products.filter(p=>(activeCategory==='all'||p.category===activeCategory)&&(!q||(p.name+' '+p.fa).toLowerCase().includes(q)));if(sort.value==='low')list.sort((a,b)=>a.price-b.price);else if(sort.value==='high')list.sort((a,b)=>b.price-a.price);else list.sort((a,b)=>a.fresh-b.fresh);grid.innerHTML=list.map(p=>`<article class="product-card"><div class="product-art"><span class="rarity">${p.rarity}</span><img src="${p.icon}" alt="${p.name}" loading="lazy" onerror="this.style.opacity='.15'"></div><div class="product-info"><h3>${p.fa}</h3><p>${p.name} · ${labels[p.category]}</p><div class="product-bottom"><span class="price">${money(p.price)} <small>تومان</small></span><button class="buy-btn" data-id="${p.id}">مشاهده آگهی</button></div></div></article>`).join('');empty.hidden=list.length!==0;grid.hidden=list.length===0;}
document.querySelector('#filters').addEventListener('click',e=>{let b=e.target.closest('[data-category]');if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));render()});
document.querySelectorAll('[data-jump]').forEach(b=>b.addEventListener('click',()=>{activeCategory=b.dataset.jump;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.category===activeCategory));render();document.querySelector('#market').scrollIntoView({behavior:'smooth'})}));
search.addEventListener('input',render);sort.addEventListener('change',render);
const toast=document.querySelector('#toast');function notify(msg){toast.textContent=msg;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2300)}
grid.addEventListener('click',e=>{if(e.target.matches('.buy-btn'))notify('این بخش در نسخه نمایشی است؛ اتصال سفارش در مرحله بعد انجام می‌شود.')});document.querySelector('#loginBtn').addEventListener('click',()=>notify('ورود و ثبت‌نام در نسخه بعدی فعال می‌شود.'));
render();
