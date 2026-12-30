/* Gấu sống: chớp mắt, liếc theo chuột/ngón tay, chọc là nói, chọc 5 cái thì mưa gấu.
   Chỉ chạy khi nút Lấp lánh đang bật (html.lap). */
{
const R=document.documentElement,$=s=>document.querySelector(s),bat=()=>R.classList.contains('lap')&&!document.hidden;
const con=()=>[...document.querySelectorAll('.dg,.gau')];
/* liếc */
let x=0,y=0,cho=0;
function liec(){cho=0;for(const g of con()){const r=g.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)continue;
  const to=g.classList.contains('gau'),cx=r.left+r.width/2,cy=r.top+r.height*(to?.43:.67),dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/160)*(to?11:23);
  g.querySelector('.mm').style.transform=`translate(${dx/d*k}px,${dy/d*k*.8}px)`}}
const nhin=(a,b)=>{x=a;y=b;if(bat()&&!cho)cho=requestAnimationFrame(liec)};
addEventListener('pointermove',e=>nhin(e.clientX,e.clientY),{passive:true});
addEventListener('touchmove',e=>nhin(e.touches[0].clientX,e.touches[0].clientY),{passive:true});
/* chớp: mỗi con một nhịp */
setInterval(()=>{if(!bat())return;for(const g of con())if(Math.random()<.17){g.classList.add('nham');setTimeout(()=>g.classList.remove('nham'),Math.random()<.2?620:150)}},520);
/* điện thoại không có chuột thì gấu tự nhìn quanh */
if(matchMedia('(hover:none)').matches)setInterval(()=>nhin(Math.random()*innerWidth,Math.random()*innerHeight),1700);
/* chọc */
const NOI=['Hello!','Ú òa!','Nhột nha!','Học bài chưa?','Chọc hoài!','Cố lên nha!','Hihi'],gau=$('.gau');let dem=0,t=0,n=0;
const bong=document.createElement('span');bong.className='noi';bong.setAttribute('aria-live','polite');gau.after(bong);
function choc(){bong.textContent=NOI[n++%NOI.length];bong.classList.add('ra');clearTimeout(t);t=setTimeout(()=>{bong.classList.remove('ra');dem=0},1900);
  gau.classList.add('nham');setTimeout(()=>gau.classList.remove('nham'),700);if(++dem===5&&bat()){dem=0;bong.textContent='Mưa gấu!';mua()}}
gau.addEventListener('click',choc);gau.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choc()}});
function mua(){for(let i=0;i<34;i++){const m=new Image();m.src='assets/st/dau-nho.webp';m.alt='';m.className='muagau';const w=34+Math.random()*52;m.style.cssText=`left:${Math.random()*100}vw;width:${w}px;animation-duration:${1.5+Math.random()*1.4}s;animation-delay:${Math.random()*1.1}s`;m.onanimationend=()=>m.remove();document.body.append(m)}}
/* chữ tiêu đề nhún từng chữ cái */
const c=$('#chu');let i=0;for(const nut of [...c.childNodes])if(nut.nodeType===3)nut.replaceWith(...[...nut.textContent].map(k=>{if(k===' ')return ' ';const s=document.createElement('span');s.textContent=k;s.style.animationDelay=(i++*.09)+'s';s.setAttribute('aria-hidden','true');return s}));
/* folder nảy vào khi cuộn tới */
const io=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){io.unobserve(e.target);if(bat()){e.target.classList.add('nay');setTimeout(()=>e.target.classList.remove('nay'),900)}}},{threshold:.2});
document.querySelectorAll('.fd').forEach((f,i)=>{f.style.setProperty('--tre',i%4*.09+'s');io.observe(f)});
/* máy tắt chuyển động mà chưa chọn: nhắc chỗ bật */
let chon=1;try{chon=localStorage.getItem('bl-lap')}catch(e){}
if(!R.classList.contains('lap')&&!chon){const m=document.createElement('span');m.className='nhac';m.textContent='Bấm để bật hiệu ứng';const b=$('#lapBtn');b.after(m);b.addEventListener('click',()=>m.remove(),{once:true})}
}
