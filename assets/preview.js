(()=>{
const titles={"general": ["表紙", "目次", "五十縄鑑定の考え方", "知・徳・体と和", "総合鑑定", "人物特性の一覧", "宿命と本質", "才能と資質", "心と精神", "人との結び", "社会との結び", "財と生活", "心身の調和", "人生の巡り", "年間運勢", "年間運勢グラフ", "第1か月　2027年1月", "第2か月　2027年2月", "第3か月　2027年3月", "第4か月　2027年4月", "第5か月　2027年5月", "第6か月　2027年6月", "第7か月　2027年7月", "第8か月　2027年8月", "第9か月　2027年9月", "第10か月　2027年10月", "第11か月　2027年11月", "第12か月　2027年12月", "意志と運命", "総括", "詳細相談"], "individual": ["表紙", "目次", "四柱推命", "四柱推命　個別鑑定", "九星気学", "九星気学　個別鑑定", "西洋占星術", "西洋占星術　個別鑑定", "宿曜占星術", "宿曜占星術　個別鑑定", "言霊学", "言霊学　個別鑑定", "姓名判断", "姓名判断　個別鑑定", "陰陽五行", "六術比較・総括"]};
const root=document.querySelector('#preview'),get=s=>root.querySelector(s);
const sheet=get('.sheet'),img=get('img'),select=get('select'),counts=get('output');
const books=root.querySelectorAll('[data-book]'),turns=root.querySelectorAll('[data-step]');
let book='general',scale=1,start=null;
const pages={general:1,individual:1};
function zoom(step){
 scale=step?Math.max(1,Math.min(3,scale+step*.5)):1;
 root.classList.toggle('magnified',scale>1);
 fit();
 img.style.height='auto';
 if(scale===1)sheet.scrollTo(0,0);
 get('[data-zoom="0"]').textContent=scale*100+'%';
 get('[data-zoom="-1"]').disabled=scale===1;
 get('[data-zoom="1"]').disabled=scale===3;
}
function show(n){
 const list=titles[book];
 if(n<1||n>list.length)return;
 pages[book]=n;
 select.value=n;
 img.alt=(book==='general'?'総合鑑定書':'個別占術鑑定書')+' 見本 '+n+'ページ '+list[n-1];
 img.src='./assets/samples/'+book+'-'+n+'.webp?v=4';
 counts.textContent=n+' / '+list.length;
 turns[0].disabled=n===1;turns[1].disabled=n===list.length;
 sheet.scrollTo(0,0);
}
function choose(key){
 book=key;
 books.forEach(b=>b.setAttribute('aria-pressed',b.dataset.book===key));
 select.replaceChildren(...titles[key].map((t,i)=>new Option((i+1)+'　'+t,i+1)));
 zoom(0);show(pages[key]);
}
books.forEach(b=>b.onclick=()=>choose(b.dataset.book));
turns.forEach(b=>b.onclick=()=>show(pages[book]+Number(b.dataset.step)));
root.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>zoom(Number(b.dataset.zoom)));
select.onchange=()=>show(Number(select.value));
sheet.onkeydown=e=>{
 if(scale===1&&['ArrowLeft','ArrowRight'].includes(e.key)){
 e.preventDefault();show(pages[book]+(e.key==='ArrowLeft'?-1:1))
 }
};
sheet.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
sheet.addEventListener('touchend',e=>{
 if(!start||scale!==1)return;
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
 if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy))show(pages[book]+(dx<0?1:-1));
 start=null;
},{passive:true});
function fit(){
 const side=getComputedStyle(root).display==='grid';
 const controls=side?0:get('.books').offsetHeight+get('.tools').offsetHeight+get('.turn').offsetHeight;
 const h=Math.max(80,window.innerHeight-controls-48);
 const width=Math.min(sheet.clientWidth,Math.floor(h*1340/1895));
 root.style.setProperty('--page-height',Math.ceil(width*1895/1340)+'px');
 img.style.width=Math.floor(width*scale)+'px';
}
function center(){
 root.scrollIntoView({block:'center',behavior:'instant'});
}
function jump(){
 if(['#samples','#preview'].includes(location.hash)){fit();center()}
}
root.hidden=false;choose(book);fit();
new ResizeObserver(fit).observe(root);
window.addEventListener('resize',()=>{const b=root.getBoundingClientRect();fit();if(b.top<innerHeight/2&&b.bottom>innerHeight/2)center()});
window.addEventListener('load',()=>{jump();document.fonts.ready.then(()=>requestAnimationFrame(()=>requestAnimationFrame(jump))) });
window.addEventListener('hashchange',jump);
document.querySelectorAll('a[href="#samples"],a[href="./divination.html#samples"]').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();history.pushState(null,'','#preview');center()
}));
root.addEventListener('click',e=>{
 if(e.target.closest('button')){
 const b=root.getBoundingClientRect();
 if(b.top<0||b.bottom>innerHeight)center()
 }
});
})();
