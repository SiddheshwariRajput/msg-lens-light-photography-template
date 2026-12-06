const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(menuButton&&nav) menuButton.addEventListener('click',()=>nav.classList.toggle('open'));

const slides=[...document.querySelectorAll('.hero-slide')];
const dots=[...document.querySelectorAll('.hero-dots button')];
let slideIndex=0, slideTimer;
function showSlide(index){
 if(!slides.length)return;
 slideIndex=(index+slides.length)%slides.length;
 slides.forEach((s,i)=>s.classList.toggle('active',i===slideIndex));
 dots.forEach((d,i)=>d.classList.toggle('active',i===slideIndex));
}
function startSlides(){if(slides.length>1)slideTimer=setInterval(()=>showSlide(slideIndex+1),5500)}
if(slides.length){showSlide(0);startSlides();const hero=document.querySelector('.hero');hero?.addEventListener('mouseenter',()=>clearInterval(slideTimer));hero?.addEventListener('mouseleave',startSlides)}
dots.forEach((dot,i)=>dot.addEventListener('click',()=>{clearInterval(slideTimer);showSlide(i);startSlides()}));

const filterButtons=[...document.querySelectorAll('[data-filter]')];
const photos=[...document.querySelectorAll('.photo[data-category]')];
filterButtons.forEach(button=>button.addEventListener('click',()=>{
 filterButtons.forEach(b=>b.classList.remove('active'));button.classList.add('active');
 const category=button.dataset.filter;
 photos.forEach(photo=>photo.hidden=category!=='all'&&photo.dataset.category!==category);
}));

const lightbox=document.querySelector('.lightbox');
const lbImage=lightbox?.querySelector('img');
const lbCount=lightbox?.querySelector('.lb-count');
let currentPhoto=0;
function visiblePhotos(){return photos.filter(p=>!p.hidden)}
function openLightbox(photo){
 const list=visiblePhotos();currentPhoto=list.indexOf(photo);if(currentPhoto<0)currentPhoto=0;
 lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');updateLightbox();document.body.style.overflow='hidden';
}
function updateLightbox(){
 const list=visiblePhotos();if(!list.length)return;
 const img=list[currentPhoto].querySelector('img');lbImage.src=img.dataset.full||img.src;lbImage.alt=img.alt;
 lbCount.textContent=`${currentPhoto+1} / ${list.length}`;
}
function moveLightbox(step){const list=visiblePhotos();currentPhoto=(currentPhoto+step+list.length)%list.length;updateLightbox()}
function closeLightbox(){lightbox?.classList.remove('open');lightbox?.setAttribute('aria-hidden','true');document.body.style.overflow=''}
photos.forEach(photo=>photo.addEventListener('click',()=>openLightbox(photo)));
lightbox?.querySelector('.lb-close')?.addEventListener('click',closeLightbox);
lightbox?.querySelector('.lb-prev')?.addEventListener('click',()=>moveLightbox(-1));
lightbox?.querySelector('.lb-next')?.addEventListener('click',()=>moveLightbox(1));
lightbox?.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener('keydown',e=>{if(!lightbox?.classList.contains('open'))return;if(e.key==='Escape')closeLightbox();if(e.key==='ArrowLeft')moveLightbox(-1);if(e.key==='ArrowRight')moveLightbox(1)});
// A small swipe gesture makes the viewer nicer on phones.
let touchX=0;lightbox?.addEventListener('touchstart',e=>touchX=e.changedTouches[0].screenX,{passive:true});
lightbox?.addEventListener('touchend',e=>{const dx=e.changedTouches[0].screenX-touchX;if(Math.abs(dx)>55)moveLightbox(dx<0?1:-1)},{passive:true});

const bookingForm=document.querySelector('#booking-form');
bookingForm?.addEventListener('submit',e=>{
 e.preventDefault();
 if(!bookingForm.reportValidity())return;
 const message=document.querySelector('#form-message');
 if(message)message.textContent='Thanks — your enquiry is ready. This demo form does not send email yet.';
 bookingForm.reset();
});
