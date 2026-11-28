(function(){
var b=document.querySelector('.burger'),m=document.getElementById('menu');
if(b){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
document.querySelectorAll('.tasma').forEach(function(t){
 var x0,s0,dn=false,ruch=false;
 t.addEventListener('mousedown',function(e){dn=true;ruch=false;x0=e.pageX;s0=t.scrollLeft;t.classList.add('drag');e.preventDefault()});
 window.addEventListener('mousemove',function(e){if(!dn)return;var d=e.pageX-x0;if(Math.abs(d)>3)ruch=true;t.scrollLeft=s0-d});
 window.addEventListener('mouseup',function(){if(!dn)return;dn=false;t.classList.remove('drag')});
});
document.querySelectorAll('.strz').forEach(function(s){
 var t=s.closest('.wrap').querySelector('.tasma');
 s.querySelectorAll('button').forEach(function(btn){btn.addEventListener('click',function(){var f=t.querySelector('figure');t.scrollBy({left:(f?f.offsetWidth+18:300)*btn.dataset.kier,behavior:'smooth'})})});
});
var c=document.getElementById('cookies');
if(c){c.querySelectorAll('button').forEach(function(btn){btn.addEventListener('click',function(){try{localStorage.setItem('bf_cookies',btn.dataset.c)}catch(e){}c.hidden=true})})}
var mb=document.getElementById('mapa-btn');
if(mb){mb.addEventListener('click',function(){var f=document.createElement('iframe');f.src='https://www.google.com/maps?q=ul.+Kr%C3%B3lewska+7%2F9,+26-600+Radom&output=embed';f.title='Mapa: ul. Królewska 7/9, Radom';f.loading='lazy';var m=document.getElementById('mapa');m.innerHTML='';m.appendChild(f)})}
})();
