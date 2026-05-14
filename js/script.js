const heroImages = [
'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1200&auto=format&fit=crop',
'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop',
'https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=1200&auto=format&fit=crop',
'https://images.unsplash.com/photo-1494412651409-8963ce7935a7?q=80&w=1200&auto=format&fit=crop',
'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?q=80&w=1200&auto=format&fit=crop'
];
let currentHero = 0;
function setHeroImage(index){currentHero=index;const hero=document.getElementById('heroImage');hero.src=heroImages[index];document.getElementById('zoomPreview').style.backgroundImage=`url(${heroImages[index]})`;}
function changeHeroImage(direction){currentHero=(currentHero+direction+heroImages.length)%heroImages.length;setHeroImage(currentHero);}

function showProductBreadcrumb(event, productName){
  event.preventDefault();
  document.getElementById('breadcrumbCurrent').textContent = productName;
  window.scrollTo({top: document.querySelector('.hero').offsetTop - 100, behavior:'smooth'});
}

let lastScroll=0;
const header=document.querySelector('header');
const firstFold=window.innerHeight*0.8;
window.addEventListener('scroll',()=>{
  const currentScroll=window.pageYOffset;
  if(currentScroll>firstFold){
    header.classList.add('show');
  }else{
    header.classList.remove('show');
  }
  lastScroll=currentScroll;
});
function scrollApps(direction){const slider=document.querySelector('.app-grid');slider.scrollBy({left:direction*340,behavior:'smooth'});} 
const processSteps=[{title:'High-Grade Raw Material Selection',desc:'Premium PE100 raw material is carefully selected for durability and performance.',img:'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1000&auto=format&fit=crop',points:['PE100 grade material','Optimal molecular distribution']},{title:'Precision Extrusion Process',desc:'Advanced extrusion technology ensures consistent pipe wall thickness and strength.',img:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop',points:['Controlled extrusion pressure','Uniform shaping process']},{title:'Controlled Cooling',desc:'Cooling tanks stabilize pipe dimensions and maintain structural integrity.',img:'https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=1000&auto=format&fit=crop',points:['Gradual cooling system','Stress reduction process']},{title:'Accurate Sizing',desc:'Precision calibration ensures exact dimensions for every pipe.',img:'https://images.unsplash.com/photo-1494412651409-8963ce7935a7?q=80&w=1000&auto=format&fit=crop',points:['Diameter accuracy','Wall thickness control']},{title:'Quality Control',desc:'Each pipe undergoes strict testing before approval.',img:'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?q=80&w=1000&auto=format&fit=crop',points:['Pressure testing','Material inspection']},{title:'Product Marking',desc:'Detailed identification markings are applied for traceability.',img:'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1000&auto=format&fit=crop',points:['Batch tracking','Compliance labeling']},{title:'Precision Cutting',desc:'Automated cutting ensures clean, accurate lengths.',img:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop',points:['Custom sizing','Smooth finishing']},{title:'Secure Packaging',desc:'Finished pipes are packed safely for transport.',img:'https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=1000&auto=format&fit=crop',points:['Damage protection','Dispatch readiness']}];
function showProcess(index,el){document.getElementById('processTitle').textContent=processSteps[index].title;document.getElementById('processDesc').textContent=processSteps[index].desc;document.getElementById('processImage').src=processSteps[index].img;document.getElementById('processList').innerHTML=processSteps[index].points.map(p=>`<li>${p}</li>`).join('');document.querySelectorAll('.process-tab').forEach(tab=>tab.classList.remove('active'));el.classList.add('active');}

function openDatasheetModal(){document.getElementById('datasheetModal').classList.add('show');}
function closeDatasheetModal(){document.getElementById('datasheetModal').classList.remove('show');}
var datasheetModal = document.getElementById('datasheetModal');
if (datasheetModal) {
  datasheetModal.addEventListener('click', function(e){
    if (e.target === this) closeDatasheetModal();
  });
}
function openQuoteModal(){document.getElementById('quoteModal').classList.add('show');}
function closeQuoteModal(){document.getElementById('quoteModal').classList.remove('show');}
var quoteModal = document.getElementById('quoteModal');
if (quoteModal) {
  quoteModal.addEventListener('click', function(e){
    if (e.target === this) closeQuoteModal();
  });
}
const mainImage=document.getElementById('mainImage');
const heroImage=document.getElementById('heroImage');
const zoomPreview=document.getElementById('zoomPreview');
zoomPreview.style.backgroundImage=`url(${heroImages[0]})`;
zoomPreview.style.backgroundSize='200%';
mainImage.addEventListener('mousemove',function(e){
 const rect=heroImage.getBoundingClientRect();
 const x=((e.clientX-rect.left)/rect.width)*100;
 const y=((e.clientY-rect.top)/rect.height)*100;
 mainImage.classList.add('zoom-active');
 zoomPreview.style.backgroundPosition=`${x}% ${y}%`;
});
mainImage.addEventListener('mouseleave',function(){mainImage.classList.remove('zoom-active');});