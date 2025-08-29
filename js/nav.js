const menuBtn=document.getElementById('menu-toggle');
const nav=document.getElementById('site-nav');
if(menuBtn&&nav){
  menuBtn.addEventListener('click',()=>{
    const open=nav.style.display==='flex';
    nav.style.display=open?'none':'flex';
    menuBtn.setAttribute('aria-expanded',String(!open));
  });
}
// current year
document.addEventListener('DOMContentLoaded',()=>{
  const y=document.getElementById('year');
  if(y) y.textContent=String(new Date().getFullYear());
});
