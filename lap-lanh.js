/* Lấp lánh: đuôi chuột, nổ sao khi bấm, sao nháy trên nền, miếng vải lóe sáng.
   Muốn tắt hết thì xóa dòng <script src="lap-lanh.js"> trong index.html. */
{
/* máy đang bật "giảm chuyển động" thì mặc định tắt, bấm nút Lấp lánh là bật lại */
const R=document.documentElement,nho=v=>{try{return v===undefined?localStorage.getItem('bl-lap'):localStorage.setItem('bl-lap',v)}catch(e){return null}};
const nghi={matches:nho()?nho()==='0':matchMedia('(prefers-reduced-motion:reduce)').matches};
const nut=document.getElementById('lapBtn');let roi;
function dat(){R.classList.toggle('lap',!nghi.matches);nut.setAttribute('aria-pressed',!nghi.matches);nut.setAttribute('aria-label',nghi.matches?'Bật lấp lánh':'Tắt lấp lánh');
  nut.innerHTML='<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0-10Q1.500-1.500 10 0 1.500 1.500 0 10-1.500 1.500-10 0-1.500-1.500 0-10Z" fill="#FF9CC8" stroke="#4F1730" stroke-width="2.500" stroke-linejoin="round"/></svg><span>'+(nghi.matches?'Bật':'Tắt')+'<i> lấp lánh</i></span>';
  if(roi){roi.remove();roi=0}if(nghi.matches)return;
  /* mưa đầu gấu, tim, sao, bàn chân rơi sau lưng trang */
  roi=document.createElement('div');roi.id='roi';roi.setAttribute('aria-hidden','true');const L=['st/dau-nho','ic/heart','ic/star','ic/paw'],n=innerWidth>700?22:12;
  for(let i=0;i<n;i++){const im=new Image();im.src='assets/'+L[i%4]+'.webp';im.alt='';const w=(i%4?24:38)+Math.random()*14,t=11+Math.random()*10;im.style.cssText=`left:${(i+Math.random()*.7)/n*100}%;width:${w}px;animation-duration:${t}s;animation-delay:-${Math.random()*t}s`;roi.append(im)}
  document.body.prepend(roi)}
dat();nut.addEventListener('click',()=>{nghi.matches=!nghi.matches;nho(nghi.matches?'0':'1');dat()});
const MAU=['#FFCB45','#FF9CC8','#FFF3DC','#86D3F5','#96DFB4','#FF8577'],VIEN='#4F1730',TOI_DA=170;
const cv=document.createElement('canvas'),g=cv.getContext('2d');cv.id='lapLanh';cv.setAttribute('aria-hidden','true');document.body.append(cv);
let W,H,hat=[],chay=0,truoc=0;
function co(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)}
co();addEventListener('resize',co);
const ng=(a,b)=>a+Math.random()*(b-a),chon=a=>a[Math.random()*a.length|0];
/* sao 4 cánh, sao 5 cánh, trái tim */
const HINH=[
  new Path2D('M0-10Q1.500-1.500 10 0 1.500 1.500 0 10-1.500 1.500-10 0-1.500-1.500 0-10Z'),
  new Path2D('M0-10L2.900-3.700 9.500-3.100 4.500 1.500 6 8.200 0 4.700-6 8.200-4.500 1.500-9.500-3.100-2.900-3.700Z'),
  new Path2D('M0 9C-11 1-10-8-4.500-8-2-8 0-6 0-4 0-6 2-8 4.500-8 10-8 11 1 0 9Z')
];
function them(x,y,o){if(hat.length>=TOI_DA)return;hat.push({x,y,vx:0,vy:0,roi:0,r:ng(5,10),doi:ng(500,900),t:0,q:ng(0,6),xoay:ng(-2,2),m:chon(MAU),h:HINH[Math.random()<.6?0:Math.random()<.5?1:2],...o});
  if(!chay){chay=1;truoc=performance.now();requestAnimationFrame(ve)}}
function ve(n){
  const dt=Math.min(n-truoc,40);truoc=n;g.clearRect(0,0,W,H);
  hat=hat.filter(p=>(p.t+=dt)<p.doi);
  for(const p of hat){const k=p.t/p.doi,s=dt/1000;p.vy+=p.roi*s;p.x+=p.vx*s;p.y+=p.vy*s;p.q+=p.xoay*s;
    const to=p.r/10*Math.sin(Math.PI*Math.min(1,k*.9+.1))*(p.nhay?.75+.25*Math.sin(p.t/70):1);if(to<=.02)continue;
    g.save();g.translate(p.x,p.y);g.rotate(p.nhay?0:p.q);g.scale(to,to);g.lineJoin='round';g.lineWidth=3.4;g.strokeStyle=VIEN;g.stroke(p.h);g.fillStyle=p.m;g.fill(p.h);g.restore()}
  if(hat.length)requestAnimationFrame(ve);else{chay=0;g.clearRect(0,0,W,H)}
}
function no(x,y,n=22){for(let i=0;i<n;i++){const a=i/n*6.283+ng(-.2,.2),v=ng(110,330);them(x,y,{vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,roi:420,r:ng(9,19),doi:ng(700,1200),xoay:ng(-6,6)})}}
let lx=0,ly=0;
addEventListener('pointermove',e=>{if(nghi.matches||e.pointerType!=='mouse')return;const d=Math.hypot(e.clientX-lx,e.clientY-ly);if(d<18)return;lx=e.clientX;ly=e.clientY;
  for(let i=0;i<(d>60?3:2);i++)them(lx+ng(-9,9),ly+ng(4,18),{vx:ng(-25,25),vy:ng(5,45),roi:60,r:ng(7,14)})},{passive:true});
/* điện thoại: vuốt tới đâu lấp lánh tới đó */
addEventListener('touchmove',e=>{if(nghi.matches)return;const c=e.touches[0];if(Math.hypot(c.clientX-lx,c.clientY-ly)<20)return;lx=c.clientX;ly=c.clientY;for(let i=0;i<2;i++)them(lx+ng(-16,16),ly+ng(-16,16),{vx:ng(-40,40),vy:ng(-20,40),roi:60,r:ng(8,15)})},{passive:true});
/* chọc gấu thì gấu nhảy */
const gauEl=document.querySelector('.gau');gauEl.addEventListener('click',e=>{if(nghi.matches)return;gauEl.classList.remove('nhay');void gauEl.offsetWidth;gauEl.classList.add('nhay');setTimeout(()=>gauEl.classList.remove('nhay'),720);for(let i=0;i<12;i++)them(e.clientX+ng(-50,50),e.clientY+ng(-30,30),{h:HINH[2],m:chon(['#FF9CC8','#FF8577','#FFB3D4']),vy:ng(-190,-70),vx:ng(-60,60),r:ng(10,18),doi:ng(900,1500)})});
/* mở cửa sổ: sao tung hai bên */
const ovl=document.getElementById('ov');new MutationObserver(()=>{if(nghi.matches||ovl.hidden)return;const r=document.getElementById('mwin').getBoundingClientRect();no(r.left+r.width*.12,r.top+40,18);no(r.right-r.width*.12,r.top+40,18)}).observe(ovl,{attributes:true,attributeFilter:['hidden']});
const hR=document.documentElement;addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!e.target.closest('input'))hR.classList.add('nhan')},true);for(const t of ['pointerup','pointercancel','blur'])addEventListener(t,()=>setTimeout(()=>hR.classList.remove('nhan'),120),true);
addEventListener('click',e=>{if(!nghi.matches&&(e.clientX||e.clientY))no(e.clientX,e.clientY)},true);
/* sao nháy: chỉ hiện trên nền caro và quanh gấu, né chữ với nút */
const NE='.win,.cong,.find,.fd,.bang,.task,.ov,.gd,#lapBtn,.foot p,.foot .dg,.caiapp,.gs-panel';
setInterval(()=>{if(nghi.matches||document.hidden)return;
  const gau=document.querySelector('.gau').getBoundingClientRect();
  for(let i=0;i<(W>700?6:4);i++){const quanh=i<2&&gau.bottom>0;const x=quanh?ng(gau.left-36,gau.right+24):ng(6,W-6),y=quanh?ng(gau.top-10,gau.bottom-20):ng(6,H-6);
    if(x<4||x>W-4||y<4||y>H-4)continue;const el=document.elementFromPoint(x,y);if(!el||(el.closest(NE)&&!el.closest('.canh'))||el.closest('.chao,#hello')||(el.closest('.gau')&&x>gau.left+gau.width*.12&&x<gau.right-gau.width*.12))continue;
    them(x,y,{nhay:1,h:HINH[0],r:ng(9,23),doi:ng(1100,1900),m:chon(['#FFF3DC','#FFCB45','#FF9CC8','#fff'])})}
},190);
/* thỉnh thoảng một gấu trong folder ló lên ú òa */
setInterval(()=>{if(nghi.matches||document.hidden||!document.getElementById('ov').hidden)return;
  const f=chon([...document.querySelectorAll('.fd:not([hidden])')]),r=f.getBoundingClientRect();if(r.bottom<0||r.top>H)return;
  f.classList.add('loe');setTimeout(()=>f.classList.remove('loe'),1350);
  const ic=f.querySelector('.fold').getBoundingClientRect();for(let i=0;i<8;i++)setTimeout(()=>them(ng(ic.left-4,ic.right+4),ng(ic.top-4,ic.bottom),{nhay:1,h:HINH[0],r:ng(10,18),doi:900,m:'#fff'}),i*110)
},1900);
}
