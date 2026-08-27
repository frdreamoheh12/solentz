document.documentElement.classList.add("js");
window.addEventListener("load",()=>setTimeout(()=>document.body.classList.add("loaded"),700));
const menu=document.querySelector(".menu-btn"),mobile=document.querySelector(".mobile-menu");
if(menu)menu.addEventListener("click",()=>mobile.classList.toggle("open"));
document.querySelectorAll(".mobile-menu a").forEach(a=>a.addEventListener("click",()=>mobile.classList.remove("open")));
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(e=>io.observe(e));
document.querySelectorAll(".plugin-card,.feature-grid article,.mini-card,.contact-card").forEach((el,i)=>{
 el.style.opacity="0";el.style.transform="translateY(16px)";
 el.style.transition="opacity .65s ease,transform .65s ease,border-color .25s ease,background .25s ease";
 el.style.transitionDelay=(i%8)*45+"ms";
});
const cards=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.style.opacity="1";e.target.style.transform="translateY(0)";cards.unobserve(e.target)}
}),{threshold:.1});
document.querySelectorAll(".plugin-card,.feature-grid article,.mini-card,.contact-card").forEach(e=>cards.observe(e));
