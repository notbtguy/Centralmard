(function(){
var d=document,de=d.documentElement,rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
de.classList.add("js");
var h=d.querySelector(".site-header");
addEventListener("scroll",function(){h.classList.toggle("small",scrollY>40)},{passive:true});
var b=d.querySelector(".menu-btn"),n=d.getElementById("nav");
b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o)});
n.addEventListener("click",function(e){if(e.target.tagName==="A"){n.classList.remove("open");b.setAttribute("aria-expanded","false")}});
var items=d.querySelectorAll(".grid4 article,.timeline li,.updates li,.people li,.figures div,.prose");
items.forEach(function(el,i){el.classList.add("rv");el.style.transitionDelay=(i%4*60)+"ms"});
function count(el){var t=+el.dataset.count;if(rm){el.textContent=t;return}var s=null;
function f(ts){s=s||ts;var p=Math.min((ts-s)/900,1);el.textContent=Math.round(t*p);if(p<1)requestAnimationFrame(f)}
requestAnimationFrame(f)}
if("IntersectionObserver" in window){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
e.target.classList.add("in");e.target.querySelectorAll("[data-count]").forEach(count);io.unobserve(e.target)})},{threshold:.15});
items.forEach(function(el){io.observe(el)})
}else{items.forEach(function(el){el.classList.add("in")})}
var f=d.getElementById("sub"),m=d.getElementById("msg");
f.addEventListener("submit",function(e){
var em=f.elements.email;
if(!em.value||!em.checkValidity()){e.preventDefault();m.className="err";m.textContent="Enter a valid email address, for example name@example.com.";em.focus();return}
if(!window.fetch)return;e.preventDefault();m.className="";m.textContent="Sending...";
fetch(f.action,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}}).then(function(r){
if(!r.ok)throw 0;m.className="ok";m.textContent="Check your inbox and confirm your email address to finish subscribing.";em.value=""})
.catch(function(){m.className="err";m.textContent="That did not go through. Your address is still here, so try again."})})
})();
