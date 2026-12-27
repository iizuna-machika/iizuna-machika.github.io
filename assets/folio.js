(()=>{
const $=s=>document.querySelector(s),menu=$('dialog'),c=$('canvas'),ctx=c.getContext('2d'),play=$('#motion'),tabs=document.querySelectorAll('.switch button');
$('#open').onclick=()=>menu.showModal();
menu.onclick=e=>{if(e.target===menu&&e.clientX<menu.getBoundingClientRect().left)menu.close()};
if($('#size')){
 const sz=$('#size'),resize=large=>{document.body.classList.toggle('large',large);sz.textContent=large?'標準の文字に戻す':'文字を大きく';sz.setAttribute('aria-pressed',large)};
 sz.onclick=()=>resize(!document.body.classList.contains('large'));
 if(innerWidth<=760)$('aside details').open=false;
}
const {cos,sin,PI}=Math,reduce=matchMedia('(prefers-reduced-motion: reduce)');
let mode=[0,2,0,1,1,0,1,2,0,2][Number(document.body.className.slice(1))]||0;
let t=0,rot=0,prev=0,paused=reduce.matches,visible=true,drag=null;
function draw(){
 let w=c.width,h=c.height,r=Math.min(w,h)/7.75;
 if(!r)return;
 ctx.save();ctx.clearRect(0,0,w,h);ctx.translate(w/2,h/2);
 ctx.lineWidth=1;ctx.strokeStyle='#967a4566';
 for(let i=0;i<3;i++){
 ctx.beginPath();ctx.ellipse(0,0,r*(3.46+i*.06),r*(3.46+i*.06),0,0,2*PI);ctx.stroke()}
 for(let j=0;j<108;j++){
 let a=j*PI/54+.04*t;
 ctx.fillStyle=j%4?'#8d6d43':'#162e31';ctx.save();ctx.rotate(a);ctx.fillRect(0,r*3.46,1.5,j%4?r*.07:r*.2);ctx.restore()
 }
 let paths=[],a=rot+.48*sin(t),b=.34*cos(t*.7),d=.23*t-.32;
 for(let k=0;k<3;k++){
 let old;
 for(let j=0;j<=320;j++){
 let u=2*PI*j/320,v=u*12+k*2*PI/3,R=2+.83*cos(3*u)+.17*cos(v);
 let x=R*sin(2*u),y=-R*cos(2*u),z=sin(3*u)+.19*sin(v);
 if(mode===1){let l=PI*k/3;x=2.95*cos(u);y=1.1*sin(u);z=2*sin(u);[x,y]=[x*cos(l)-y*sin(l),x*sin(l)+y*cos(l)]}
 if(mode===2){x=2.95*sin(u)+.17*cos(v);y=1.65*sin(2*u)+.17*sin(v);z=1.6*cos(u)+.16*sin(v)}
 ;[x,z]=[x*cos(a)-z*sin(a),x*sin(a)+z*cos(a)];
 [y,z]=[y*cos(b)-z*sin(b),y*sin(b)+z*cos(b)];
 let s=r*14/(14-z),p=[(x*cos(d)-y*sin(d))*s,(x*sin(d)+y*cos(d))*s,z];
 if(old)paths.push([old,p,s,k,j]);old=p
 }}
 paths.sort((a,b)=>a[1][2]-b[1][2]);ctx.lineCap='round';
 const inks=[['#0e2629','#183c3d','#305957','#51716a'],['#70411a','#b47836','#dfac56','#fee2a1'],['#78684d','#cdb994','#efe1bc','#fff9dc']];
 for(let [o,p,s,k,j] of paths){
 let dx=p[0]-o[0],dy=p[1]-o[1],len=Math.hypot(dx,dy)||1;
 for(let l=0;l<4;l++){
 let f=(l*.022+.008*sin(j*2))*s;
 ctx.lineWidth=s*[.29,.25,.17,.047][l];ctx.strokeStyle=inks[k][l];
 ctx.beginPath();ctx.moveTo(o[0]+dy*f/len,o[1]-dx*f/len);ctx.lineTo(p[0]+dy*f/len,p[1]-dx*f/len);ctx.stroke()
 }}
 ctx.restore()
}
function controls(){tabs.forEach((x,i)=>x.setAttribute('aria-pressed',i===mode));play.textContent=paused?'▷ 再生':'Ⅱ 静止';draw()}
tabs.forEach((x,i)=>x.onclick=()=>{mode=i;t=rot=0;controls()});
play.onclick=()=>{paused=!paused;controls()};
reduce.onchange=e=>{paused=e.matches;controls()};
new ResizeObserver(()=>{let d=Math.min(devicePixelRatio,1.7);c.width=c.clientWidth*d;c.height=c.clientHeight*d;draw()}).observe(c);
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(c);
c.onpointerdown=e=>{drag=e.clientX;c.setPointerCapture(e.pointerId)};
c.onlostpointercapture=()=>drag=null;
c.onpointermove=e=>{if(drag!==null){rot+=(e.clientX-drag)*.012;drag=e.clientX;draw()}};
function animate(now){if(!paused&&visible&&drag===null&&now-prev>40){t+=Math.min(65,now-prev)*.00049;prev=now;draw()}requestAnimationFrame(animate)}
controls();requestAnimationFrame(animate)
})();
(()=>{
const tools=document.querySelector('.layout>aside');
if(!tools)return;
tools.insertAdjacentHTML('beforeend','<button id="cinema">映像で読む　▷</button>');
const box=document.createElement('dialog');
box.className='reader';
box.setAttribute('aria-label','映像で読む');
box.innerHTML='<form method="dialog"><button>閉じる　×</button></form><article aria-live="polite"></article><nav><button>← 前へ</button><small></small><button>次へ →</button></nav>';
document.body.append(box);
let title=document.querySelector('h1').textContent,index=0;
const frames=[],paper=box.querySelector('article'),[back,next]=box.querySelectorAll('nav button');
for(const el of document.querySelectorAll('.copy :is(h2,h3,p,li,blockquote,.price,.video-card,tr,dt,dd)')){
 if(el.closest('.principles-rail')||el.parentElement.closest('li,blockquote,.video-card,tr,dd'))continue;
 if(/^H/.test(el.tagName)){title=el.textContent;continue}
 if(!el.textContent.trim())continue;
 frames.push([title,el]);
}
function turn(i){
 index=Math.max(0,Math.min(frames.length-1,i));
 const [heading,source]=frames[index],content=source.cloneNode(true),h=document.createElement('h2');
 h.textContent=heading;
 content.querySelectorAll('[id],img').forEach(x=>x.tagName==='IMG'?x.remove():x.removeAttribute('id'));
 content.removeAttribute('id');
 if(source.tagName==='TR')content.textContent=Array.from(source.cells,x=>x.textContent).join('　／　');
 paper.replaceChildren(h,content);paper.scrollTop=0;
 box.querySelector('small').textContent=(index+1)+' / '+frames.length;
 back.disabled=!index;next.disabled=index===frames.length-1;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)paper.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:570});
}
document.querySelector('#cinema').onclick=()=>{box.showModal();turn(index)};
back.onclick=()=>turn(index-1);next.onclick=()=>turn(index+1);
box.onkeydown=e=>{if(e.key==='ArrowRight')turn(index+1);if(e.key==='ArrowLeft')turn(index-1)};
paper.onclick=e=>{if(e.target.closest('a'))box.close()};
})();
document.querySelectorAll('.chapter-return a,a.chapter-return').forEach(a=>a.addEventListener('click',e=>{
 const toc=document.querySelector('.layout>aside details');
 if(!toc)return;
 e.preventDefault();toc.open=true;toc.querySelector('summary').focus();toc.scrollIntoView();
}));
