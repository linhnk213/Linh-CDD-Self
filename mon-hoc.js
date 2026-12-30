// Danh sách môn học dùng chung: trang chủ (thẻ dọc) và danh sách xổ xuống "Chọn môn" ở đầu mọi trang.
// Thêm môn mới: thêm một dòng vào SUBJECTS, tạo thư mục cùng tên với "path",
// rồi đặt <script src="../mon-hoc.js"></script> ngay sau <body> của trang môn đó.
// short: tên ngắn trên thẻ, tối đa khoảng 13 ký tự để nằm gọn một hàng;
// count: số câu hỏi; more: ghi chú ngắn, chỉ hiện trên máy tính; color: màu chính của môn, dùng cho nền hình.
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
.mhrow{display:flex;align-items:center;gap:10px;box-sizing:border-box;max-width:1244px;margin:0 auto;padding:8px max(4vw,14px)}
.mhrow label{flex:none;font-weight:700;font-size:15.5px}
.mhrow select{flex:1 1 auto;width:auto;min-width:0;max-width:420px;min-height:44px;margin:0;padding:0 40px 0 14px;-webkit-appearance:none;appearance:none;border:1.5px solid var(--line,#dde5df);border-radius:12px;background:var(--bg,#f6f8f6) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%237d8a83' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 12px center/20px;color:inherit;font:600 16.5px "Be Vietnam Pro",system-ui,-apple-system,sans-serif;text-overflow:ellipsis;cursor:pointer}
.mhrow option{background:var(--card,var(--surface,#fff));color:var(--ink,#16211b)}
.mhrow select:focus-visible{outline:3px solid #ffd54a;outline-offset:1px}
@media (min-width:1024px){.mhrow{padding-left:32px;padding-right:32px}}
/* đang mở một bài: ẩn thanh để không che nút Đóng */
body:has(a.close) .mhbar{display:none}
@media print{.mhbar{display:none}}`;
  document.head.appendChild(css);
  const nav=document.createElement('nav');nav.className='mhbar';nav.setAttribute('aria-label','Chọn nhanh môn học');
  const row=document.createElement('div');row.className='mhrow';nav.appendChild(row);
  row.innerHTML='<label for="mhsel">Chọn môn</label><select id="mhsel"></select>';
  const sel=row.lastChild,home=here===base;
  sel.add(home?new Option('— Chọn môn học —',''):new Option('🏠 Trang chủ',base));
  for(const s of SUBJECTS)sel.add(new Option(`${s.icon} ${s.title}`,base+s.path));
  const cur=home?'':(SUBJECTS.map(s=>base+s.path).find(u=>here.startsWith(u))||'');
  sel.value=cur;
  sel.onchange=()=>{if(sel.value)location.href=sel.value};
  // bấm Quay lại: danh sách trở về đúng môn đang mở
  addEventListener('pageshow',()=>{sel.value=cur});
  me.after(nav);
  const setup=()=>{
    // Trang đã tự chừa tai thỏ, hoặc có thanh tab riêng dính ở trên cùng
    if(parseFloat(getComputedStyle(document.documentElement).paddingTop)>0)nav.classList.add('inset');
    if(document.querySelector('body>.bar'))nav.classList.add('flow');
    // Trang có lề ở body: kéo thanh ra sát hai mép màn hình
    const b=getComputedStyle(document.body);
    nav.style.marginLeft='-'+b.paddingLeft;nav.style.marginRight='-'+b.paddingRight;
  };
  setup();document.addEventListener('DOMContentLoaded',setup);addEventListener('resize',setup);
})();
