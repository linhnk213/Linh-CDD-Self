// Danh sách môn học dùng chung: trang chủ (thẻ dọc) và thanh chọn nhanh ở đầu mọi trang.
// Thêm môn mới: thêm một dòng vào SUBJECTS, tạo thư mục cùng tên với "path",
// rồi đặt <script src="../mon-hoc.js"></script> ngay sau <body> của trang môn đó.
// short: tên ngắn trên thẻ và thanh chọn nhanh, tối đa khoảng 13 ký tự để nằm gọn một hàng;
// count: số câu hỏi; more: ghi chú ngắn, chỉ hiện trên máy tính; color: màu nền chính của môn (chữ trắng phải đọc rõ).
const SUBJECTS = [
  {path:"sinh-hoc-di-truyen/", icon:"🧬", title:"Sinh học và Di truyền", short:"Sinh học", color:"#0e5a3f",
   count:200, more:"5 chương"},
  {path:"vi-sinh-ky-sinh-trung/", icon:"🦠", title:"Vi Sinh – Ký Sinh Trùng", short:"Vi sinh", color:"#0b5470",
   count:259, more:"thực hành 2 bài"},
  {path:"hoa-phan-tich/", icon:"⚗️", title:"Hoá phân tích", short:"Hoá phân tích", color:"#17375e",
   count:250, more:"thực hành 4 bài"},
  {path:"duoc-lieu/", icon:"🌿", title:"Dược liệu", short:"Dược liệu", color:"#6e3f12",
   count:105, more:"thực hành 3 bài"},
  {path:"hoa-duoc-duoc-li-1/", icon:"💊", title:"Hoá dược – Dược lí 1", short:"Hoá dược", color:"#432c80",
   count:166, more:"lý thuyết 3 bài"}
];
(function(){
  const me=document.currentScript, base=new URL('.',me.src).href;
  const here=location.href.split(/[?#]/)[0].replace(/index\.html$/,'');
  const css=document.createElement('style');
  css.textContent=`
.mhbar{position:sticky;top:0;z-index:15;box-sizing:border-box;background:var(--card,var(--surface,#fff));color:var(--ink,#16211b);border-bottom:1px solid var(--line,#dde5df);padding-top:env(safe-area-inset-top,0px);font-family:"Be Vietnam Pro",system-ui,-apple-system,sans-serif}
.mhbar.inset{top:env(safe-area-inset-top,0px);padding-top:0}
.mhbar.flow{position:static}
.mhbar+header{padding-top:20px!important}
.mhrow{display:flex;gap:8px;box-sizing:border-box;max-width:1244px;margin:0 auto;padding:8px max(4vw,14px);overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.mhrow::-webkit-scrollbar{display:none}
.mhrow a{flex:none;display:inline-flex;align-items:center;gap:6px;box-sizing:border-box;min-height:44px;padding:0 14px;border:1.5px solid var(--line,#dde5df);border-radius:999px;color:inherit;font-weight:600;font-size:15.5px;line-height:1;text-decoration:none;white-space:nowrap}
.mhrow a:hover{border-color:currentColor}
.mhrow a:focus-visible{outline:3px solid #ffd54a;outline-offset:1px}
.mhrow a[aria-current]{background:var(--c);border-color:var(--c);color:#fff}
@media (min-width:1024px){.mhrow{flex-wrap:wrap;padding-left:32px;padding-right:32px}}
/* đang mở một bài: ẩn thanh để không che nút Đóng */
body:has(a.close) .mhbar{display:none}
@media print{.mhbar{display:none}}`;
  document.head.appendChild(css);
  const nav=document.createElement('nav');nav.className='mhbar';nav.setAttribute('aria-label','Chọn nhanh môn học');
  const row=document.createElement('div');row.className='mhrow';nav.appendChild(row);
  for(const s of [{path:'',icon:'🏠',short:'Trang chủ',color:'#0e5a3f'},...SUBJECTS]){
    const a=document.createElement('a'),url=base+s.path;
    a.href=url;a.style.setProperty('--c',s.color);
    a.innerHTML=`<span aria-hidden="true">${s.icon}</span>${s.short}`;
    if(s.path?here.startsWith(url):here===url)a.setAttribute('aria-current',here===url?'page':'true');
    row.appendChild(a);
  }
  me.after(nav);
  const setup=()=>{
    // Trang đã tự chừa tai thỏ, hoặc có thanh tab riêng dính ở trên cùng
    if(parseFloat(getComputedStyle(document.documentElement).paddingTop)>0)nav.classList.add('inset');
    if(document.querySelector('body>.bar'))nav.classList.add('flow');
    // Trang có lề ở body: kéo thanh ra sát hai mép màn hình
    const b=getComputedStyle(document.body);
    nav.style.marginLeft='-'+b.paddingLeft;nav.style.marginRight='-'+b.paddingRight;
    const c=row.querySelector('[aria-current]');
    if(c)row.scrollLeft=c.offsetLeft-row.offsetLeft-(row.clientWidth-c.offsetWidth)/2;
  };
  setup();document.addEventListener('DOMContentLoaded',setup);addEventListener('resize',setup);
})();
