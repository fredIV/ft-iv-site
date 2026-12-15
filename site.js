{
const b=[...document.querySelectorAll('[data-full]')];
if(b.length){
 const d=document.createElement('dialog');d.setAttribute('aria-label','Photograph');
 d.innerHTML='<img alt=""><div><p aria-live="polite"></p><button data-s="-1">Previous</button><button data-s="1">Next</button><button data-s="0">Close</button></div>';
 document.body.append(d);let i=0;const im=d.querySelector('img'),p=d.querySelector('p');
 const show=n=>{i=(n+b.length)%b.length;im.src=b[i].dataset.full;im.alt=b[i].dataset.cap;p.textContent=`${b[i].dataset.sec}  ${i+1} / ${b.length}`};
 b.forEach((x,n)=>x.onclick=()=>{show(n);d.showModal()});
 d.onclick=e=>{const s=e.target.dataset.s;if(s==='0'||e.target===im)d.close();else if(s)show(i+ +s)};
 d.onkeydown=e=>{if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)};
 d.onclose=()=>b[i].focus();
 let x0=0;d.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});d.addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-x0;if(Math.abs(x)>50){e.preventDefault();show(i+(x<0?1:-1))}});
}
}
