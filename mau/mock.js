// CHỈ DÙNG CHO BẢN XEM THỬ: giả lập máy chủ Apps Script bằng dữ liệu mẫu. Không ghi gì vào Sheet thật.
(function(){
window.confirm=function(){return true};var kho={};try{kho=sessionStorage}catch(e){}
function luu(){try{kho.setItem('mau.cho',JSON.stringify(CHO))}catch(e){}}
window.alert=function(m){console.log(m)};
var TEN=[];for(var i=1;i<=12;i++)TEN.push('Học sinh mẫu '+(i<10?'0':'')+i);
var TV=TEN.map(function(t,i){return {ten:t,to:(i%4)+1}});
var QD=[{ten:'Điểm 10',diem:2,nhom:'cong',hien:true},{ten:'Giúp bạn',diem:1,nhom:'cong',hien:true},{ten:'Hăng hái phong trào',diem:2,nhom:'cong',hien:true},
{ten:'Đi trễ',diem:2,nhom:'doan',hien:true},{ten:'Sai đồng phục',diem:1,nhom:'doan',hien:true,moTa:'Áo, bảng tên, giày dép'},{ten:'Dùng điện thoại trong giờ',diem:3,nhom:'doan',hien:true,ghiRo:true,moTa:'Ghi rõ tiết nào, môn gì'},
{ten:'Không làm bài',diem:2,nhom:'lop',hien:true},{ten:'Mất trật tự',diem:1,nhom:'lop',hien:true},{ten:'Không trực nhật',diem:2,nhom:'lop',hien:true}];
var CONG=QD.filter(function(x){return x.nhom==='cong'}),TRU=QD.filter(function(x){return x.nhom!=='cong'});
var BASE={quyDinh:QD,cong:CONG,tru:TRU,diemPB:1,diemKVP:2,nen:79,tot:82,kha:65,dat:50,tuan:[10,11,12,13,14,15],tuanGoiY:15};
function XL(t){return t>=82?'TỐT':t>=65?'KHÁ':t>=50?'ĐẠT':'CHƯA ĐẠT'}
function HS(ten,lop){var tu=[10,11,12,13,14,15].map(function(t,i){var g=[84,78,86,80,88,83][i];return {tuan:t,tong:g,xl:XL(g),khen:i%2?'Điểm 10':'Giúp bạn, Điểm 10',diemCong:i%2?2:3,vp:g<82?'Đi trễ':'',diemTru:g<82?2:0,ghiChu:''}});return {ten:ten,lop:lop||'10A1 (mẫu)',ma:'123456',tot:82,kha:65,dat:50,tuans:tu}}
var LOPS=['10A1','10A2','11A1','11B2','12B1','12B3'];
var CHO=[{r:5,tuan:15,to:1,ten:TEN[0],pb:3,cong:['Điểm 10'],tru:[],khac:'',lyDo:'',ghiChu:'',gui:'08:15 13/12'},
{r:6,tuan:15,to:1,ten:TEN[4],pb:0,cong:[],tru:['Đi trễ'],khac:'',lyDo:'',ghiChu:'Bạn đi trễ thứ Hai',gui:'08:15 13/12'},
{r:7,tuan:15,to:2,ten:TEN[1],pb:1,cong:['Giúp bạn'],tru:[],khac:-1,lyDo:'quên áo khoác',ghiChu:'',gui:'09:02 13/12'}];
try{CHO=JSON.parse(kho.getItem('mau.cho'))||CHO}catch(e){}
function tuan(t){return TEN.map(function(n,i){var s=(i*7+t)%5;return {ten:n,pb:s,cong:s>2?['Điểm 10']:[],tru:s===0?['Đi trễ']:[],khac:'',lyDo:'',ghiChu:''}})}
function ext(a,b){for(var k in b)a[k]=b[k];return a}
var API={
 dsLop:function(){return ['10A1 (mẫu)','10A2 (mẫu)','11A1 (mẫu)','12A1 (mẫu)']},
 dangNhap:function(lop,to){return ext({lop:lop,to:Number(to),thanhVien:TV.filter(function(m){return m.to===Number(to)}).map(function(m){return m.ten})},BASE)},
 guiBai:function(l,t,p,tu,ds){var r=CHO.reduce(function(a,x){return Math.max(a,x.r)},4);ds.forEach(function(d){CHO.push(ext({r:++r,tuan:Number(tu),to:Number(t),pb:0,cong:[],tru:[],khac:'',lyDo:'',ghiChu:'',gui:'vừa xong'},d))});luu();return ds.length},
 gvDangNhap:function(lop){return ext({lop:lop,thanhVien:TV.slice(),cho:CHO.slice()},BASE)},
 gvDuyet:function(l,p,rows){CHO=CHO.filter(function(r){return rows.indexOf(r.r)<0});luu();return {cho:CHO.slice(),loi:[]}},
 gvLayTuan:function(l,p,t){return tuan(Number(t))},
 gvNhap:function(l,p,t,ds){return {n:ds.length,loi:[]}},
 gvDsMa:function(){return TV.map(function(m,i){return {ten:m.ten,to:m.to,ma:String(100000+i*137)}})},
 gvHoSo:function(l,p,ten){return HS(ten,l)},
 hsXem:function(l,ma){return HS('Học sinh mẫu 03',l)},
 baoCao:function(){return {head:['Lớp','GVCN','Sĩ số','Tuần nợ','Chờ duyệt','T13','T14','T15'],capNhat:'09:30 13/12 (mẫu)',rows:LOPS.map(function(l,i){var n=i%3===2?1:0,c=i%2;return [l+' (mẫu)','GV mẫu '+(i+1),40,n,c,'✅ 40/40',c?'⏳ 2 tổ':'✅ 39/40',n?'❌':'✅ 40/40']})}},
 lamMoiBaoCao:function(){return API.baoCao()},
 adminDs:function(){return {lops:LOPS.map(function(l,i){return {lop:l,pins:['1111','2222','3333','4444'],pinGV:'9999',url:'#'}}),trangThai:null}},
 adminTrangThai:function(){var tt={};LOPS.forEach(function(l,i){tt[l]=i===4?{siSo:0,coTo:0,gv:'',soTuan:0}:{siSo:40,coTo:i===2?36:40,gv:'GV mẫu '+(i+1),soTuan:6}});return {tt:tt,luc:'10:15 13/12 (mẫu)'}},
 adminDoiPin:function(){return String(Math.floor(1000+Math.random()*9000))},
 gvLuuTo:function(l,p,ds){TV=ds.map(function(m){return {ten:m.ten,to:m.to}});return TV.slice()}
};
function mk(ok,no){var o={withSuccessHandler:function(f){return mk(f,no)},withFailureHandler:function(f){return mk(ok,f)}};
 Object.keys(API).forEach(function(k){o[k]=function(){var a=arguments;setTimeout(function(){try{ok&&ok(API[k].apply(null,a))}catch(e){no&&no(e)}},350)}});return o}
window.google={script:{run:mk()}};
try{['to','gv','hs','bgh','admin'].forEach(function(p){localStorage.setItem('sothidua.'+p+'.A','1');localStorage.setItem('sothidua.'+p+'.B','1')})}catch(e){}
var b=document.createElement('div');b.id='mauBar';b.textContent=/bgh|admin|xem/.test(location.pathname+location.search)?'Bản xem thử · số liệu giả · mã gõ gì cũng vào':'Lớp mẫu · tên và điểm đều là giả';
b.style.cssText='background:#FFF3DC;color:#4F1730;font:600 14px Lexend,sans-serif;text-align:center;padding:6px;border-bottom:3px solid #4F1730';
document.addEventListener('DOMContentLoaded',function(){document.body.insertBefore(b,document.body.firstChild);if(/bgh|admin/.test(location.pathname))return;var n=0,t=setInterval(function(){var l=document.getElementById('lop'),i=document.querySelector('#ma,#pin');if(l&&l.options.length>1){l.selectedIndex=1;l.dispatchEvent(new Event('change'));if(i)i.value='123456';var g=document.querySelector('#toPills .pill');if(g)g.click();clearInterval(t)}if(++n>40)clearInterval(t)},100)});
})();
