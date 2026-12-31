(function(){const $=q=>document.querySelector(q),b=$('.burger'),n=$('header nav');b.onclick=()=>b.setAttribute('aria-expanded',n.classList.toggle('open'));n.addEventListener('click',()=>{n.classList.remove('open');b.setAttribute('aria-expanded',false)});
document.querySelectorAll('[data-inert]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
$('form').addEventListener('submit',e=>{e.preventDefault();$('#sent').textContent='This is a design preview. Please contact Everett’s Clearing & Grading at 252-522-5260.'})})();
