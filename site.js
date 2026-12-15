{
document.documentElement.classList.add('js');
for(const m of document.querySelectorAll('figure img,.tile img')){const on=()=>m.classList.add('on');if(m.complete)on();else{m.onload=on;m.onerror=on}}
const menu=document.querySelector('.menu');
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});
const b=[...document.querySelectorAll('[data-full]')];
if(b.length){
 const d=document.createElement('dialog');d.setAttribute('aria-label','Photograph');
 d.innerHTML='<img alt=""><div><p aria-live="polite"></p><button data-s="-1">Previous</button><button data-s="1">Next</button><button data-s="0">Close</button></div>';
 document.body.append(d);let i=0,t;const im=d.querySelector('img'),p=d.querySelector('p');
 im.onload=im.onerror=()=>im.classList.remove('wait');
 const show=(n,first)=>{i=(n+b.length)%b.length;p.textContent=`${b[i].dataset.sec}  ${i+1} / ${b.length}`;im.classList.add('wait');clearTimeout(t);
  t=setTimeout(()=>{im.alt=b[i].dataset.cap;const u=b[i].dataset.full;if(im.getAttribute('src')===u)im.classList.remove('wait');else im.src=u},first?0:220)};
 b.forEach((x,n)=>x.onclick=()=>{show(n,1);d.showModal()});
 d.onclick=e=>{const s=e.target.dataset.s;if(s==='0'||e.target===im)d.close();else if(s)show(i+ +s)};
 d.onkeydown=e=>{if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)};
 d.onclose=()=>b[i].focus();
 let x0=0;d.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});d.addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-x0;if(Math.abs(x)>50){e.preventDefault();show(i+(x<0?1:-1))}});
}
}
