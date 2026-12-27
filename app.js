// ROBRUN YAR — frontend demo data. Prices and delivery estimates are illustrative.
const rarityMeta = {
  Common: {fa:'معمولی', cls:'common'},
  Uncommon: {fa:'غیرمعمول', cls:'uncommon'},
  Epic: {fa:'حماسی', cls:'epic'},
  Legendary: {fa:'افسانه‌ای', cls:'legendary'},
  Exotic: {fa:'اگزوتیک', cls:'exotic'}
};

const categories = [
  {en:'Loot',fa:'غنیمت‌ها',icon:'✦',color:'#b7ff55'},
  {en:'Cargo',fa:'محموله‌ها',icon:'▣',color:'#e9c65b'},
  {en:'Weapons',fa:'سلاح‌ها',icon:'⚔',color:'#ff795f'},
  {en:'Ammo and grenades',fa:'مهمات و نارنجک‌ها',icon:'◉',color:'#f3a75d'},
  {en:'Body armor and plates',fa:'زره و صفحات محافظ',icon:'⬡',color:'#66b8ff'},
  {en:'Medical',fa:'تجهیزات پزشکی',icon:'✚',color:'#62e8d1'},
  {en:'Breaking tools',fa:'ابزارهای نفوذ',icon:'⌁',color:'#b58aff'},
  {en:'Self-filling items',fa:'اقلام خودپرشونده',icon:'◌',color:'#ff9ac7'},
  {en:'Keys and cards',fa:'کلیدها و کارت‌ها',icon:'⚿',color:'#f5d76e'},
  {en:'Documents',fa:'مدارک',icon:'▤',color:'#8cb8ff'},
  {en:'Vehicles',fa:'وسایل نقلیه',icon:'▰',color:'#ff684d'},
  {en:'Car parts',fa:'قطعات خودرو',icon:'⚙',color:'#9bdbff'},
  {en:'Production',fa:'تولید',icon:'⌘',color:'#d2a4ff'},
  {en:'Base and building',fa:'پایگاه و ساختمان',icon:'⌂',color:'#a6c58a'},
  {en:'Upgrades, slots and stats',fa:'ارتقا، اسلات و آمار',icon:'↗',color:'#7ce0cb'},
  {en:'Police',fa:'پلیس',icon:'✥',color:'#75a8ff'},
  {en:'Containers and lootables',fa:'ظروف و جعبه‌های غنیمت',icon:'▣',color:'#d6a86a'},
  {en:'Characters',fa:'شخصیت‌ها',icon:'♟',color:'#d4a0ff'},
  {en:'Tattoos',fa:'خالکوبی‌ها',icon:'✺',color:'#ff8eaa'}
];

const products = [
  {id:1,name:'Buletti Soltempra',fa:'بولتی سولتمپرا · خودروی اسپرت',category:'Vehicles',rarity:'Exotic',price:4850000,delivery:'۳۰ تا ۶۰ دقیقه',icon:'https://robrun.social/static/vendor/2b/2bd37717b81ef1d724fcc5f1e9ba034f04e90ec0e71c3ca9a59a67c721d0d7de.webp',fresh:1,featured:true},
  {id:2,name:'Bank Money Bag',fa:'کیسه پول بانک',category:'Cargo',rarity:'Legendary',price:690000,delivery:'۱۵ تا ۳۰ دقیقه',icon:'https://robrun.social/static/vendor/66/668eb0ca28e6002271fba7fd46e4b4c86d095f03e3381f7cd450bd6b4b15fb73.webp',fresh:2},
  {id:3,name:'Gold Bar',fa:'شمش طلا',category:'Loot',rarity:'Legendary',price:920000,delivery:'۱۵ تا ۳۰ دقیقه',icon:'https://robrun.social/static/vendor/8e/8e47e58f8d3d4fb8683150313bf959d1cb8142dc69249b5e3375522fe696f487.webp',fresh:3},
  {id:4,name:'Pit Bull Bobblehead',fa:'مجسمه سگ پیت‌بول',category:'Loot',rarity:'Legendary',price:1250000,delivery:'حداکثر ۱ ساعت',icon:'https://robrun.social/static/vendor/c0/c0f33334bd1d9ea494046cf3f7017af5f104304581252eccd03f0fbf5a19ac63.webp',fresh:4}
];

const categoryMap = Object.fromEntries(categories.map(c=>[c.en,c]));
let activeCategory='all';
const grid=document.querySelector('#productGrid');
const search=document.querySelector('#searchInput');
const sort=document.querySelector('#sortSelect');
const raritySelect=document.querySelector('#raritySelect');
const empty=document.querySelector('#emptyState');
const count=document.querySelector('#resultCount');
const money=n=>new Intl.NumberFormat('fa-IR').format(n);

function renderFilters(){
  const filters=document.querySelector('#filters');
  const mainCats=['all','Loot','Cargo','Weapons','Vehicles','Car parts','Keys and cards','Body armor and plates','Medical','Documents','Breaking tools'];
  filters.innerHTML=mainCats.map(key=>{
    if(key==='all')return '<button class="filter active" data-category="all"><span>ALL</span></button>';
    const c=categoryMap[key];
    return c?'<button class="filter" data-category="'+c.en+'" style="--cat:'+c.color+'"><span>'+c.en.toUpperCase()+'</span></button>':'';
  }).join('');
}
function renderCategories(){
  document.querySelector('#categoryGrid').innerHTML=categories.map(c=>
    '<button class="category-card" style="--cat:'+c.color+'" data-jump="'+c.en+'"><span class="cat-icon">'+c.icon+'</span><b>'+c.en.toUpperCase()+'</b><em>EXPLORE <i>↗</i></em></button>'
  ).join('');
}
function render(){
  const q=search.value.trim().toLowerCase();
  const rarity=raritySelect.value;
  let list=products.filter(p=>(activeCategory==='all'||p.category===activeCategory||p.subtype===activeCategory)&&
    (rarity==='all'||p.rarity===rarity)&&
    (!q||(p.name+' '+p.fa+' '+p.category+' '+(categoryMap[p.category]?.fa||'')+' '+(p.subtype||'')+' '+(p.subtypeFa||'')).toLowerCase().includes(q)));
  if(sort.value==='low')list.sort((a,b)=>a.price-b.price);
  else if(sort.value==='high')list.sort((a,b)=>b.price-a.price);
  else list.sort((a,b)=>a.fresh-b.fresh);
  grid.innerHTML=list.map(p=>{
    const r=rarityMeta[p.rarity],cat=categoryMap[p.category];
    return '<article class="product-card r-'+r.cls+(p.featured?' featured':'')+'">'+
      '<div class="product-art"><span class="rarity-pill"><i></i>'+p.rarity+' <small>ـ '+r.fa+'</small></span>'+
      '<img src="'+p.icon+'" alt="'+p.name+' — '+p.fa+'" loading="lazy" onerror="this.closest(\'.product-art\').classList.add(\'image-missing\')"></div>'+
      '<div class="product-info"><h3 class="product-name-en" dir="ltr">'+p.name+'</h3><p class="product-name-fa">'+p.fa+'</p>'+
      '<div class="product-meta"><span class="category-tag"><b>'+p.category+'</b> <small>· '+(cat?cat.fa:'')+'</small></span>'+
      '<span class="delivery"><i>◷</i> تحویل: '+p.delivery+'</span></div>'+
      '<div class="product-bottom"><span class="price">'+money(p.price)+' <small>تومان</small></span><button class="buy-btn" data-id="'+p.id+'">مشاهده آگهی ↗</button></div></div></article>';
  }).join('');
  empty.hidden=list.length!==0;
  grid.hidden=list.length===0;
  count.textContent=money(list.length);
}
document.querySelector('#filters').addEventListener('click',e=>{
  const b=e.target.closest('[data-category]');if(!b)return;
  activeCategory=b.dataset.category;
  document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));
  render();
});
document.querySelector('#categoryGrid').addEventListener('click',e=>{
  const b=e.target.closest('[data-jump]');if(!b)return;
  activeCategory=b.dataset.jump;
  document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.category===activeCategory));
  render();
  document.querySelector('#market').scrollIntoView({behavior:'smooth'});
});
document.querySelector('.catalog-tabs').addEventListener('click',e=>{
  const b=e.target.closest('[data-tab]');if(!b)return;
  activeCategory=b.dataset.tab;
  document.querySelectorAll('.catalog-tab').forEach(x=>x.classList.toggle('active',x===b));
  document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.category===activeCategory));
  render();
});
document.querySelector('#resetFilters').addEventListener('click',()=>{
  activeCategory='all';search.value='';raritySelect.value='all';sort.value='latest';
  document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.category==='all'));
  document.querySelectorAll('.catalog-tab').forEach(x=>x.classList.toggle('active',x.dataset.tab==='all'));
  render();
});
search.addEventListener('input',render);
sort.addEventListener('change',render);
raritySelect.addEventListener('change',render);
const toast=document.querySelector('#toast');
function notify(msg){toast.textContent=msg;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2500);}
grid.addEventListener('click',e=>{
  const b=e.target.closest('.buy-btn');
  if(b)notify('این آگهی نمونه است؛ ثبت سفارش در مرحله بعد فعال می‌شود.');
});
document.querySelector('#loginBtn').addEventListener('click',()=>notify('ورود و ثبت‌نام در مرحله بعد پیاده‌سازی می‌شود.'));
renderFilters();
renderCategories();
render();
