(()=>{
const PARTS={
content:['متصفح المحتوى (Content Browser)','على الشمال. فيه كل حاجة تقدر تحطها في الخريطة، في 9 أقسام: المفضلة، مباني جاهزة، قطع بناء، ديكور، أجهزة لعب، عناصر تفاعلية، عناصر شائعة، Presets مخصصة، ومركز الموارد.'],
scene:['نافذة المشهد (Scene Window)','في النص. هنا بتبني وتعاين الخريطة، وتغير مكان العناصر وحجمها واتجاهها وخاماتها.'],
assets:['لوحة الموارد (Asset Resource)','تبويب بيرتب مواردك في مجلدات: UMG للواجهات، Actor، و Mesh للموديلات. تقدر تعمل مجلدات من عندك.'],
tools:['أدوات التعديل','تحريك، تدوير، وتغيير حجم. اختار العنصر الأول، وبعدين الأداة، واسحب المؤشر اللي هيظهر.'],
lua:['مساعد Lua','من قايمة Lua افتح Lua Development Assistant، ودوس Launch Script Project. هيفتح VS Code ويثبت إضافة WOW Developer Assistant.']};
const info=document.getElementById('partInfo');
const show=k=>{info.innerHTML=`<h3>${PARTS[k][0]}</h3><p>${PARTS[k][1]}</p>`;document.querySelectorAll('[data-part]').forEach(b=>b.classList.toggle('on',b.dataset.part===k))};
document.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>show(b.dataset.part));show('scene');
})();
