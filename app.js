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

const heroSlides = [
  {name:'Buletti Soltempra',title:'ماشین افسانه‌ای شهر',category:'EXOTIC VEHICLE',rarity:'EXOTIC',description:'سوپراسپرت کمیاب Buletti؛ یکی از خاص‌ترین وسایل نقلیه ROB RUN.',image:'https://robrun.social/static/vendor/2b/2bd37717b81ef1d724fcc5f1e9ba034f04e90ec0e71c3ca9a59a67c721d0d7de.webp',alt:'Buletti Soltempra'},
  {name:'Settlement Title · Level 3',title:'مالکیت یک منطقه سطح سه',category:'LEGENDARY STRUCTURE',rarity:'LEGENDARY',description:'سند Settlement سطح ۳؛ برای خرید و مالکیت یک Settlement در منطقه سطح سه.',image:'https://robrun.social/static/vendor/61/61c62a830caba2184b75d908037dddb8fe9e5f98a33ea73ba62fdc5669d51ba8.webp',alt:'Settlement Title level 3'},
  {name:'Cash',title:'دسته‌های پول داخل بازی',category:'UNCOMMON VALUABLE',rarity:'UNCOMMON',description:'پول نقدی که در سرقت‌ها و نقاط مختلف شهر به دست می‌آید.',image:'https://robrun.social/static/vendor/66/668eb0ca28e6002271fba7fd46e4b4c86d095f03e3381f7cd450bd6b4b15fb73.webp',alt:'ROB RUN cash'},
  {name:'Jammer',title:'ابزار کمیاب سرقت هتل',category:'EXOTIC SECURITY TOOL',rarity:'EXOTIC',description:'ابزار ویژه برای نفوذ به نمایشگاه Grand Hotel و سرقت Buletti.',image:'https://robrun.social/static/vendor/69/692be335b5c138465d8930174767b050b81dd7d7f74b57202cac2c7e9a718f98.webp',alt:'ROB RUN Jammer'},
  {name:'Drill',title:'دریل گاوصندوق بانک',category:'LEGENDARY HEIST TOOL',rarity:'LEGENDARY',description:'ابزار سنگین موردنیاز برای نفوذ به خزانه بانک؛ آیتمی مهم برای سرقت بزرگ.',image:'https://robrun.social/static/vendor/74/74dd719724f37e7d5eaea17008706719309b96a770e4a7f64e99795a1e146d0e.webp',alt:'ROB RUN Bank Drill'},
  {name:'Glass Cutter',title:'شیشه‌بُر گالری',category:'LEGENDARY HEIST TOOL',rarity:'LEGENDARY',description:'ابزار برش شیشه برای سرقت اثر نمایشی از Art Gallery.',image:'https://robrun.social/static/vendor/59/5993c844375fd96182207354fa62f46aadf2fdc3762f9c5ca8b2000ca2d11752.webp',alt:'ROB RUN Glass Cutter'},
  {name:'Cargo Sheet · Level 3',title:'برگه محموله سطح سه',category:'LEGENDARY CARGO ITEM',rarity:'LEGENDARY',description:'Cargo Sheet تکمیل‌شده سطح سه؛ پس از تحویل محموله‌ها به Smuggler کامل می‌شود.',image:'https://robrun.social/static/vendor/81/81c1b0553bc98a4dbb4bb36fc34897e9c113fad09dfad429366550d18866cc22.webp',alt:'ROB RUN Cargo Sheet level 3'}
];
let heroSlideIndex=0, heroTimer;
const heroImage=document.querySelector('#heroSlideImage');
const heroTitle=document.querySelector('#heroSlideTitle');
const heroDescription=document.querySelector('#heroSlideDescription');
const heroCategory=document.querySelector('#heroSlideCategory');
const heroName=document.querySelector('#heroSlideName');
const heroRarity=document.querySelector('#heroSlideRarity');
const heroIndex=document.querySelector('#heroSlideIndex');
const heroDots=document.querySelector('#heroDots');
function showHeroSlide(index){
  heroSlideIndex=(index+heroSlides.length)%heroSlides.length;
  const item=heroSlides[heroSlideIndex];
  heroImage.classList.add('is-changing');
  window.setTimeout(()=>{
    heroImage.src=item.image;
    heroImage.alt=item.alt;
    heroTitle.textContent=item.title;
    heroDescription.textContent=item.description;
    heroCategory.textContent=item.category;
    heroName.textContent=item.name.toUpperCase();
    heroRarity.textContent=item.rarity;
    heroIndex.textContent=String(heroSlideIndex+1).padStart(2,'0')+' / '+String(heroSlides.length).padStart(2,'0');
    heroImage.classList.remove('is-changing');
  },180);
  heroDots.querySelectorAll('button').forEach((dot,i)=>dot.classList.toggle('active',i===heroSlideIndex));
}
function resetHeroTimer(){
  window.clearInterval(heroTimer);
  heroTimer=window.setInterval(()=>showHeroSlide(heroSlideIndex+1),5200);
}
heroDots.innerHTML=heroSlides.map((_,i)=>'<button type="button" aria-label="نمایش اسلاید '+(i+1)+'" data-slide="'+i+'"></button>').join('');
heroDots.addEventListener('click',e=>{
  const dot=e.target.closest('[data-slide]');if(!dot)return;
  showHeroSlide(Number(dot.dataset.slide));resetHeroTimer();
});
document.querySelector('#heroPrev').addEventListener('click',()=>{showHeroSlide(heroSlideIndex-1);resetHeroTimer();});
document.querySelector('#heroNext').addEventListener('click',()=>{showHeroSlide(heroSlideIndex+1);resetHeroTimer();});
document.querySelector('#featuredSlider').addEventListener('mouseenter',()=>window.clearInterval(heroTimer));
document.querySelector('#featuredSlider').addEventListener('mouseleave',resetHeroTimer);
showHeroSlide(0);resetHeroTimer();

render();
