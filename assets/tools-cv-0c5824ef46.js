/* ================= CV Maker Pro (10 templates, AR/EN, AI, PDF/DOCX) ================= */
var CV_TEMPLATES=[
 {id:"executive",ar:"تنفيذي فاخر",en:"Executive Premium",desc:"كحلي وذهبي — مديرون وخبرات كبيرة",color:"#12294d",accent:"#c9a24b"},
 {id:"minimal",ar:"عصري بسيط",en:"Modern Minimal",desc:"مساحات بيضاء وخطوط نظيفة",color:"#0b6e5d",accent:"#0b6e5d"},
 {id:"ats",ar:"ATS احترافي",en:"ATS Professional",desc:"عمود واحد لأنظمة فرز الشركات",color:"#111111",accent:"#111111"},
 {id:"creative",ar:"إبداعي",en:"Creative Designer",desc:"ألوان وبطاقات — مصممون وصنّاع محتوى",color:"#7c3aed",accent:"#f59e0b"},
 {id:"corporate",ar:"شركات أزرق",en:"Corporate Blue",desc:"رسمي — إدارة ومحاسبة وموارد بشرية",color:"#1d4ed8",accent:"#64748b"},
 {id:"sidebar",ar:"عمود جانبي أنيق",en:"Elegant Sidebar",desc:"تواصل ومهارات في عمود جانبي",color:"#0f3d3e",accent:"#e8a13a"},
 {id:"timeline",ar:"خط زمني",en:"Modern Timeline",desc:"خبراتك كتسلسل زمني بصري",color:"#0e7490",accent:"#0e7490"},
 {id:"graduate",ar:"خريج جديد",en:"Fresh Graduate",desc:"تعليم ومشروعات ومهارات أولًا",color:"#059669",accent:"#f59e0b"},
 {id:"international",ar:"دولي إنجليزي",en:"International English",desc:"تنسيق عالمي للشركات متعددة الجنسيات",color:"#1f2937",accent:"#2563eb"},
 {id:"classic",ar:"كلاسيكي راقٍ",en:"Elegant Classic",desc:"خطوط أنيقة — رسمي وتعليمي وهندسي",color:"#5b4636",accent:"#5b4636"}
];
var CV_FONTS=[
 {id:"plex",ar:"IBM Plex عربي",stack:"'IBM Plex Sans Arabic','Segoe UI',Tahoma,Arial,sans-serif"},
 {id:"cairo",ar:"Cairo",stack:"'Cairo','IBM Plex Sans Arabic',Tahoma,Arial,sans-serif"},
 {id:"tajawal",ar:"Tajawal",stack:"'Tajawal','IBM Plex Sans Arabic',Tahoma,Arial,sans-serif"},
 {id:"amiri",ar:"Amiri (كلاسيكي)",stack:"'Amiri','Times New Roman',Georgia,serif"},
 {id:"inter",ar:"Inter (إنجليزي)",stack:"'Inter','Segoe UI',Arial,'IBM Plex Sans Arabic',sans-serif"},
 {id:"georgia",ar:"Georgia (إنجليزي كلاسيكي)",stack:"Georgia,'Times New Roman','Amiri',serif"}
];
var CV_LABELS={
 ar:{summary:"النبذة المهنية",experience:"الخبرات الوظيفية",education:"التعليم",projects:"المشروعات",
  skills:"المهارات",tech:"مهارات تقنية",soft:"مهارات شخصية",languages:"اللغات",
  certificates:"الشهادات المهنية",courses:"الدورات التدريبية",achievements:"الإنجازات",present:"حتى الآن"},
 en:{summary:"Professional Summary",experience:"Work Experience",education:"Education",projects:"Projects",
  skills:"Skills",tech:"Technical Skills",soft:"Soft Skills",languages:"Languages",
  certificates:"Certifications",courses:"Courses & Training",achievements:"Achievements",present:"Present"}
};
var CV_SECTION_DEFS=[
 {id:"summary",ar:"النبذة المهنية"},
 {id:"experience",ar:"الخبرات الوظيفية"},
 {id:"education",ar:"التعليم"},
 {id:"projects",ar:"المشروعات"},
 {id:"skills",ar:"المهارات"},
 {id:"languages",ar:"اللغات"},
 {id:"certificates",ar:"الشهادات المهنية"},
 {id:"courses",ar:"الدورات التدريبية"},
 {id:"achievements",ar:"الإنجازات"},
 {id:"custom",ar:"أقسام إضافية"}
];
function cvDefaultState(){
 return {
  lang:"ar",template:"executive",color:"",font:"plex",fontSize:14.5,spacing:1,showPhoto:true,orderCustom:false,
  order:CV_SECTION_DEFS.map(function(s){return s.id;}),
  personal:{name:"",title:"",email:"",phone:"",city:"",linkedin:"",portfolio:"",photo:""},
  summary:"",
  experience:[{role:"",org:"",start:"",end:"",current:false,desc:""}],
  education:[{degree:"",org:"",start:"",end:"",desc:""}],
  projects:[{name:"",link:"",desc:""}],
  skillsTech:"",skillsSoft:"",
  languages:[{name:"",level:"جيد جدًا"}],
  certificates:[{name:"",org:"",year:""}],
  courses:[{name:"",org:"",year:""}],
  achievements:"",
  custom:[]
 };
}
function cvSampleState(lang){
 var s=cvDefaultState();s.lang=lang||"ar";
 if(s.lang==="en"){
  s.personal={name:"Ahmed Mohamed",title:"Senior Financial Accountant",email:"ahmed.mohamed@email.com",
   phone:"+20 100 123 4567",city:"Cairo, Egypt",linkedin:"linkedin.com/in/ahmedmohamed",portfolio:"",photo:""};
  s.summary="Financial accountant with 7+ years of experience in general ledger, monthly closing and financial reporting for trading and services companies. Known for accurate reconciliations, faster closing cycles and clear reports that help management decide with confidence.";
  s.experience=[
   {role:"Senior Accountant",org:"Al Noor Trading Co.",start:"2021",end:"",current:true,
    desc:"Lead monthly closing for 3 branches and cut closing time from 9 to 5 days\nPrepare income statement and balance sheet reports for management\nReconcile bank, suppliers and customers accounts with zero unresolved differences"},
   {role:"Accountant",org:"Delta Services",start:"2018",end:"2021",current:false,
    desc:"Recorded daily journal entries and managed accounts payable/receivable\nSupported external audit with organized schedules and documentation"}];
  s.education=[{degree:"BSc in Commerce — Accounting",org:"Cairo University",start:"2013",end:"2017",desc:"Graduated with Very Good grade"}];
  s.projects=[{name:"Monthly Closing Checklist",link:"",desc:"Built an Excel closing checklist adopted by the whole finance team"}];
  s.skillsTech="Excel, SAP, QuickBooks, Financial Reporting, Bank Reconciliation, VAT";
  s.skillsSoft="Attention to detail, Teamwork, Time management, Communication";
  s.languages=[{name:"Arabic",level:"Native"},{name:"English",level:"Very good"}];
  s.certificates=[{name:"IFRS Diploma",org:"ACCA",year:"2022"}];
  s.courses=[{name:"Advanced Excel for Accountants",org:"Online",year:"2023"}];
  s.achievements="Employee of the Quarter — Q2 2023\nReduced supplier payment errors by 40%";
 }else{
  s.personal={name:"أحمد محمد",title:"محاسب مالي أول",email:"ahmed.mohamed@email.com",
   phone:"0100 123 4567",city:"القاهرة، مصر",linkedin:"linkedin.com/in/ahmedmohamed",portfolio:"",photo:""};
  s.summary="محاسب مالي بخبرة أكثر من 7 سنوات في الحسابات العامة والإقفال الشهري والتقارير المالية لشركات تجارية وخدمية. أتميز بدقة التسويات وسرعة الإقفال وتقارير واضحة تساعد الإدارة على اتخاذ قرارات واثقة.";
  s.experience=[
   {role:"محاسب أول",org:"شركة النور للتجارة",start:"2021",end:"",current:true,
    desc:"قيادة الإقفال الشهري لثلاثة فروع وتقليل مدته من 9 أيام إلى 5 أيام\nإعداد تقارير قائمة الدخل والميزانية للإدارة\nتسوية حسابات البنوك والموردين والعملاء دون فروق معلقة"},
   {role:"محاسب",org:"دلتا للخدمات",start:"2018",end:"2021",current:false,
    desc:"تسجيل القيود اليومية وإدارة حسابات الدائنين والمدينين\nدعم المراجعة الخارجية بجداول ومستندات منظمة"}];
  s.education=[{degree:"بكالوريوس تجارة — محاسبة",org:"جامعة القاهرة",start:"2013",end:"2017",desc:"تقدير عام جيد جدًا"}];
  s.projects=[{name:"قائمة تحقق الإقفال الشهري",link:"",desc:"بنيت قائمة تحقق على Excel اعتمدها فريق المالية بالكامل"}];
  s.skillsTech="Excel، SAP، QuickBooks، تقارير مالية، تسويات بنكية، ضريبة القيمة المضافة";
  s.skillsSoft="الدقة، العمل الجماعي، إدارة الوقت، التواصل";
  s.languages=[{name:"العربية",level:"اللغة الأم"},{name:"الإنجليزية",level:"جيد جدًا"}];
  s.certificates=[{name:"دبلومة المعايير الدولية IFRS",org:"ACCA",year:"2022"}];
  s.courses=[{name:"Excel متقدم للمحاسبين",org:"أونلاين",year:"2023"}];
  s.achievements="موظف الربع الثاني 2023\nتقليل أخطاء مدفوعات الموردين بنسبة 40%";
 }
 return s;
}
var cvState=cvDefaultState();
function cvTpl(){return CV_TEMPLATES.filter(function(t){return t.id===cvState.template;})[0]||CV_TEMPLATES[0];}
function cvColor(){return cvState.color||cvTpl().color;}
function cvFontStack(){var f=CV_FONTS.filter(function(x){return x.id===cvState.font;})[0]||CV_FONTS[0];return f.stack;}
function cvLines(t){return String(t||"").split("\n").map(function(x){return x.trim();}).filter(Boolean);}
function cvSplitList(t){return String(t||"").split(/[,،\n]/).map(function(x){return x.trim();}).filter(Boolean);}
function cvDateRange(it,L){
 var a=(it.start||"").trim(),b=it.current?L.present:(it.end||"").trim();
 if(a&&b)return a+" – "+b;return a||b||"";
}
function cvContactItems(p){
 return [p.phone,p.email,p.city,p.linkedin,p.portfolio].filter(function(x){return (x||"").trim();});
}

/* ---------- CV document builder (preview iframe + print/PDF share this) ---------- */
function cvEntryHtml(title,org,date,descLines){
 var h='<div class="entry"><div class="entry-top"><div class="entry-title">'+esc(title||"")
  +(org?' <span class="entry-org">'+esc(org)+"</span>":"")+"</div>"
  +(date?'<div class="entry-date">'+esc(date)+"</div>":"")+"</div>";
 if(descLines&&descLines.length===1)h+='<p class="entry-desc">'+esc(descLines[0])+"</p>";
 else if(descLines&&descLines.length)h+='<ul class="bullets">'+descLines.map(function(l){
   return "<li>"+esc(l.replace(/^[-•*]\s*/,""))+"</li>";}).join("")+"</ul>";
 return h+"</div>";
}
function cvSectionBody(id,s,L){
 var en=s.lang==="en";
 if(id==="summary")return s.summary.trim()?'<p class="summary">'+esc(s.summary.trim())+"</p>":"";
 if(id==="experience"){
  var items=s.experience.filter(function(e){return (e.role+e.org+e.desc).trim();});
  if(!items.length)return "";
  return items.map(function(e){return cvEntryHtml(e.role,e.org,cvDateRange(e,L),cvLines(e.desc));}).join("");
 }
 if(id==="education"){
  var ed=s.education.filter(function(e){return (e.degree+e.org+e.desc).trim();});
  if(!ed.length)return "";
  return ed.map(function(e){return cvEntryHtml(e.degree,e.org,cvDateRange(e,L),cvLines(e.desc));}).join("");
 }
 if(id==="projects"){
  var pr=s.projects.filter(function(e){return (e.name+e.desc).trim();});
  if(!pr.length)return "";
  return pr.map(function(e){return cvEntryHtml(e.name,e.link,"",cvLines(e.desc));}).join("");
 }
 if(id==="skills"){
  var tech=cvSplitList(s.skillsTech),soft=cvSplitList(s.skillsSoft);
  if(!tech.length&&!soft.length)return "";
  function group(label,arr){
   if(!arr.length)return "";
   return '<div class="skill-group">'+(tech.length&&soft.length?'<b>'+esc(label)+":</b> ":"")
    +'<span class="chips">'+arr.map(function(x){return '<span class="chip">'+esc(x)+"</span>";}).join("")+"</span></div>";
  }
  return group(L.tech,tech)+group(L.soft,soft);
 }
 if(id==="languages"){
  var lg=s.languages.filter(function(e){return (e.name||"").trim();});
  if(!lg.length)return "";
  return '<div class="langs">'+lg.map(function(e){
   return '<div class="lang"><b>'+esc(e.name)+'</b>'+(e.level?' <span class="lang-level">'+esc(e.level)+"</span>":"")+"</div>";
  }).join("")+"</div>";
 }
 if(id==="certificates"||id==="courses"){
  var arr=(id==="certificates"?s.certificates:s.courses).filter(function(e){return (e.name+e.org).trim();});
  if(!arr.length)return "";
  return arr.map(function(e){
   return cvEntryHtml(e.name,e.org,(e.year||"").trim(),[]);
  }).join("");
 }
 if(id==="achievements"){
  var ac=cvLines(s.achievements);
  if(!ac.length)return "";
  return '<ul class="bullets">'+ac.map(function(l){return "<li>"+esc(l.replace(/^[-•*]\s*/,""))+"</li>";}).join("")+"</ul>";
 }
 if(id==="custom"){
  var cu=s.custom.filter(function(e){return (e.title+e.body).trim();});
  if(!cu.length)return "";
  return cu.map(function(e){
   var lines=cvLines(e.body);
   return '<div class="custom-sec">'+(e.title?'<h3 class="custom-title">'+esc(e.title)+"</h3>":"")
    +(lines.length>1?'<ul class="bullets">'+lines.map(function(l){return "<li>"+esc(l)+"</li>";}).join("")+"</ul>"
      :'<p class="entry-desc">'+esc(e.body)+"</p>")+"</div>";
  }).join("");
 }
 return "";
}
function cvSectionTitle(id,L){
 if(id==="custom")return "";
 return L[id]||"";
}
function cvOrderedSections(s){
 var order=s.order.slice();
 if(s.template==="graduate"&&!s.orderCustom)
  order=["summary","education","projects","skills","experience","languages","certificates","courses","achievements","custom"];
 return order;
}
function cvDocCss(s){
 var tpl=cvTpl(),c=cvColor(),acc=tpl.accent,en=s.lang==="en";
 var fs=Number(s.fontSize)||14.5,sp=Number(s.spacing)||1;
 var lh=en?1.55:1.78;
 var css="*{box-sizing:border-box}html,body{margin:0;padding:0}"
  +"body{font-family:"+cvFontStack()+";font-size:"+fs+"px;line-height:"+lh+";color:#1c2430;background:#e8ecea;"
  +"-webkit-print-color-adjust:exact;print-color-adjust:exact}"
  +".page{width:210mm;min-height:296mm;margin:0 auto;background:#fff;position:relative;overflow:hidden}"
  +".pad{padding:"+(13*sp)+"mm "+(15*sp)+"mm}"
  +"h1{margin:0;line-height:1.25}h2{margin:0}.summary{margin:0;text-align:justify}"
  +".entry{margin-bottom:"+(11*sp)+"px;break-inside:avoid}"
  +".entry-top{display:flex;justify-content:space-between;gap:14px;align-items:baseline}"
  +".entry-title{font-weight:800}.entry-org{font-weight:600;color:#5b6675}"
  +".entry-org::before{content:'— '}.entry-date{color:#5b6675;font-size:.88em;white-space:nowrap;font-weight:700;direction:ltr;unicode-bidi:isolate}.contact bdi{unicode-bidi:isolate}.contact span{display:inline-block}"
  +".entry-desc{margin:2px 0 0}.bullets{margin:3px 0 0;padding-inline-start:19px}"
  +".bullets li{margin-bottom:2px}.sec{margin-top:"+(15*sp)+"px;break-inside:auto}"
  +".sec>h2{break-after:avoid}.chip{display:inline-block;margin:0 0 6px;margin-inline-end:6px}"
  +".skill-group{margin-bottom:5px}.langs{display:flex;flex-wrap:wrap;gap:8px 26px}"
  +".lang-level{color:#5b6675}.custom-title{margin:8px 0 3px;font-size:1.02em}"
  +".photo{object-fit:cover}.contact{font-size:.92em}"
  +"@media print{@page{size:A4;margin:0}body{background:#fff}.page{width:auto;min-height:auto;margin:0;overflow:visible}"
  +".sec>h2{break-after:avoid}.entry{break-inside:avoid}}";
 var T=s.template;
 if(T==="executive"){
  css+=".head{background:linear-gradient(135deg,"+c+","+c+"dd);color:#fff;padding:"+(15*sp)+"mm "+(15*sp)+"mm "+(11*sp)+"mm;"
   +"border-bottom:4px solid "+acc+";display:flex;gap:20px;align-items:center}"
   +".head h1{font-size:2.15em;font-weight:900}.head .role{color:"+acc+";font-weight:800;font-size:1.18em;margin-top:3px}"
   +".head .contact{color:#dbe4f0;margin-top:9px}.head .contact span{margin-inline-end:16px}"
   +".photo{width:104px;height:104px;border-radius:50%;border:3px solid "+acc+"}"
   +".sec>h2{font-size:1.12em;color:"+c+";letter-spacing:"+(en?".14em":"0")+";text-transform:"+(en?"uppercase":"none")+";"
   +"border-bottom:2px solid "+acc+";padding-bottom:5px;margin-bottom:11px}"
   +".entry-date{color:"+acc+"}.chip{border:1.5px solid "+c+"55;color:"+c+";border-radius:999px;padding:2px 12px;font-weight:700}";
 }else if(T==="minimal"){
  css+=".pad{padding:"+(17*sp)+"mm "+(18*sp)+"mm}.head{margin-bottom:8px}"
   +".head h1{font-size:2.5em;font-weight:800;color:#111}.head .role{color:"+c+";font-weight:700;font-size:1.2em;margin-top:2px}"
   +".head .contact{color:#6b7280;margin-top:10px}.head .contact span{margin-inline-end:18px}"
   +".photo{width:92px;height:92px;border-radius:50%;float:inline-end;margin-inline-start:18px}"
   +".sec{display:grid;grid-template-columns:128px 1fr;gap:20px;margin-top:"+(20*sp)+"px}"
   +".sec>h2{font-size:.86em;color:"+c+";text-transform:"+(en?"uppercase":"none")+";letter-spacing:"+(en?".12em":"0")+";padding-top:3px}"
   +".chip{margin-inline-end:14px;font-weight:600}.chip::after{content:' ·';color:#9ca3af}.chip:last-child::after{content:''}";
 }else if(T==="ats"){
  css+="body{font-family:Arial,'IBM Plex Sans Arabic',Tahoma,sans-serif;color:#000}"
   +".pad{padding:14mm 16mm}.head{text-align:center;border-bottom:1.5px solid #000;padding-bottom:10px}"
   +".head h1{font-size:1.9em}.head .role{font-weight:700;font-size:1.12em;margin-top:2px}"
   +".head .contact{margin-top:6px}.head .contact span{margin:0 8px}.photo{display:none}"
   +".sec>h2{font-size:1.08em;text-transform:uppercase;border-bottom:1px solid #000;padding-bottom:3px;margin-bottom:9px}"
   +".entry-org{color:#000}.entry-date{color:#000}.chip{margin-inline-end:10px}.chip::after{content:','}.chip:last-child::after{content:''}"
   +".summary{text-align:start}.lang-level{color:#000}";
 }else if(T==="creative"){
  css+=".head{background:linear-gradient(120deg,"+c+","+acc+");color:#fff;padding:"+(14*sp)+"mm "+(15*sp)+"mm;"
   +"border-radius:0 0 34px 34px;display:flex;gap:20px;align-items:center}"
   +".head h1{font-size:2.3em;font-weight:900}.head .role{font-weight:800;font-size:1.18em;opacity:.95}"
   +".head .contact{margin-top:9px;opacity:.95}.head .contact span{margin-inline-end:15px}"
   +".photo{width:112px;height:112px;border-radius:26px;border:4px solid #ffffff88;transform:rotate(-2deg)}"
   +".sec{background:#faf8ff;border:1.5px solid "+c+"30;border-radius:18px;padding:15px 18px}"
   +".sec>h2{color:"+c+";font-size:1.16em;margin-bottom:10px}.sec>h2::before{content:'◆ ';color:"+acc+"}"
   +".chip{background:"+c+";color:#fff;border-radius:999px;padding:3px 13px;font-weight:700}"
   +".entry-date{background:"+acc+"33;color:#7c4a03;border-radius:999px;padding:1px 11px}";
 }else if(T==="corporate"){
  css+=".head{background:"+c+";color:#fff;padding:"+(12*sp)+"mm "+(15*sp)+"mm;display:flex;gap:20px;align-items:center}"
   +".head h1{font-size:2.05em;font-weight:900}.head .role{font-size:1.14em;font-weight:700;color:#dbeafe}"
   +".head .contact{margin-top:8px;color:#e0eaff}.head .contact span{margin-inline-end:16px}"
   +".photo{width:96px;height:96px;border-radius:12px;border:3px solid #ffffff66}"
   +".sec>h2{font-size:1.1em;color:"+c+";background:"+c+"12;border-inline-start:5px solid "+c+";"
   +"padding:5px 12px;margin-bottom:12px}"
   +".chip{background:#eef2f7;border:1px solid #cbd5e1;border-radius:8px;padding:2px 11px;font-weight:700;color:#334155}"
   +".entry{border-bottom:1px solid #e5eaf1;padding-bottom:9px}.entry:last-child{border-bottom:0}";
 }else if(T==="sidebar"){
  var sideW="33%";
  css+=".page{background:linear-gradient(to "+(en?"right":"left")+","+c+" 0 "+sideW+",#fff "+sideW+")}"
   +".layout{display:grid;grid-template-columns:"+sideW+" 1fr;min-height:296mm}"
   +(en?"":".layout{direction:rtl}")
   +".side{color:#fff;padding:"+(14*sp)+"mm "+(8*sp)+"mm}.main{padding:"+(14*sp)+"mm "+(11*sp)+"mm}"
   +".side .photo{width:128px;height:128px;border-radius:50%;border:4px solid "+acc+";display:block;margin:0 auto 14px}"
   +".side h1{font-size:1.72em;text-align:center;font-weight:900}.side .role{text-align:center;color:"+acc+";font-weight:800;margin-top:4px}"
   +".side .contact{margin-top:16px;line-height:2;word-break:break-word}.side .contact div{margin-bottom:4px}"
   +".side .sec>h2{color:"+acc+";font-size:1.05em;border-bottom:1.5px solid #ffffff44;padding-bottom:5px;margin-bottom:10px}"
   +".side .chip{display:block;margin:0 0 7px;font-weight:600}.side .chip::before{content:'▪ ';color:"+acc+"}"
   +".side .lang-level{color:#cbd5e1}.side .langs{display:block}.side .lang{margin-bottom:7px}.side .entry-top{display:block}.side .entry-org{color:#cbd5e1}.side .entry-date{color:#f3c877;display:block;margin-top:2px}.side .entry{margin-bottom:13px}"
   +".main .sec:first-child{margin-top:0}.main .sec>h2{color:"+c+";font-size:1.18em;margin-bottom:11px;"
   +"border-bottom:2.5px solid "+acc+";padding-bottom:5px}"
   +"@media print{.layout{min-height:auto}}";
 }else if(T==="timeline"){
  css+=".head{display:flex;gap:20px;align-items:center;border-bottom:3px solid "+c+";padding-bottom:14px}"
   +".head h1{font-size:2.2em;font-weight:900;color:"+c+"}.head .role{font-weight:800;color:#475569;font-size:1.16em}"
   +".head .contact{color:#64748b;margin-top:7px}.head .contact span{margin-inline-end:16px}"
   +".photo{width:100px;height:100px;border-radius:50%;border:3px solid "+c+"}"
   +".sec>h2{color:"+c+";font-size:1.16em;margin-bottom:14px}.sec>h2::after{content:'';display:block;height:3px;width:56px;"
   +"background:"+c+";border-radius:9px;margin-top:5px}"
   +".sec .entry{position:relative;padding-inline-start:26px;border-inline-start:2.5px solid "+c+"44;margin-inline-start:7px;padding-bottom:6px}"
   +".sec .entry::before{content:'';position:absolute;inset-inline-start:-8.5px;top:6px;width:14px;height:14px;"
   +"border-radius:50%;background:#fff;border:3.5px solid "+c+"}"
   +".entry-date{background:"+c+";color:#fff;border-radius:999px;padding:1px 12px}"
   +".chip{border:1.5px solid "+c+";color:"+c+";border-radius:999px;padding:2px 12px;font-weight:700}";
 }else if(T==="graduate"){
  css+=".head{background:"+c+"14;border:2px solid "+c+"33;border-radius:22px;padding:20px 24px;"
   +"display:flex;gap:20px;align-items:center;margin-bottom:6px}"
   +".head h1{font-size:2.25em;font-weight:900;color:"+c+"}.head .role{font-weight:800;font-size:1.16em;color:#334155}"
   +".head .contact{color:#52606d;margin-top:7px}.head .contact span{margin-inline-end:15px}"
   +".photo{width:104px;height:104px;border-radius:20px;border:3px solid "+c+"}"
   +".sec>h2{color:"+c+";font-size:1.18em;margin-bottom:11px;display:flex;align-items:center;gap:10px}"
   +".sec>h2::after{content:'';flex:1;height:2px;background:"+c+"33;border-radius:9px}"
   +".chip{background:"+acc+"2b;color:#7c4a03;border:1.5px solid "+acc+"88;border-radius:999px;padding:3px 13px;font-weight:800}"
   +".entry{background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:14px;padding:12px 15px}";
 }else if(T==="international"){
  css+="body{font-family:'Inter','Segoe UI',Arial,'IBM Plex Sans Arabic',sans-serif;color:#111827}"
   +".pad{padding:"+(15*sp)+"mm "+(17*sp)+"mm}.head{border-bottom:2.5px solid #111827;padding-bottom:13px}"
   +".head h1{font-size:2.1em;font-weight:800;letter-spacing:"+(en?".04em":"0")+";text-transform:"+(en?"uppercase":"none")+"}"
   +".head .role{color:"+acc+";font-weight:700;font-size:1.14em;margin-top:3px}"
   +".head .contact{color:#4b5563;margin-top:9px}.head .contact span{margin-inline-end:10px}"
   +".head .contact span+span::before{content:'| ';color:#9ca3af}.photo{display:none}"
   +".sec>h2{font-size:1.02em;letter-spacing:"+(en?".16em":"0")+";text-transform:"+(en?"uppercase":"none")+";"
   +"display:flex;align-items:center;gap:14px;margin-bottom:12px}"
   +".sec>h2::after{content:'';flex:1;height:1.5px;background:#d1d5db}"
   +".chip{margin-inline-end:12px;font-weight:600}.chip::before{content:'— ';color:"+acc+"}"
   +".entry-date{color:#374151}";
 }else{ /* classic */
  css+="body{font-family:'Amiri',Georgia,'Times New Roman',serif;color:#2b2118}"
   +".pad{padding:"+(15*sp)+"mm "+(17*sp)+"mm}.head{text-align:center;border-bottom:4px double "+c+";padding-bottom:15px}"
   +".head h1{font-size:2.35em;font-weight:700;color:"+c+"}.head .role{font-size:1.22em;font-style:italic;color:#6b5847;margin-top:3px}"
   +".head .contact{color:#6b5847;margin-top:9px}.head .contact span{margin:0 10px}"
   +".photo{width:104px;height:104px;border-radius:50%;border:2.5px solid "+c+";display:block;margin:0 auto 12px}"
   +".sec>h2{text-align:center;color:"+c+";font-size:1.24em;margin-bottom:12px;"
   +"display:flex;align-items:center;gap:16px}.sec>h2::before,.sec>h2::after{content:'';flex:1;height:1px;background:"+c+"77}"
   +".chip{margin-inline-end:14px}.chip::after{content:' ✦';color:"+c+"88}.chip:last-child::after{content:''}"
   +".summary{text-align:center}";
 }
 return css;
}
function cvBuildDoc(s){
 var en=s.lang==="en",L=CV_LABELS[s.lang],p=s.personal;
 var showPhoto=s.showPhoto&&p.photo&&s.template!=="ats"&&s.template!=="international";
 var contact=cvContactItems(p);
 var order=cvOrderedSections(s);
 var sideIds=["skills","languages","certificates","courses"];
 function secHtml(id){
  var body=cvSectionBody(id,s,L);
  if(!body)return "";
  var title=cvSectionTitle(id,L);
  return '<section class="sec sec-'+id+'">'+(title?"<h2>"+esc(title)+"</h2>":"")+'<div class="sec-body">'+body+"</div></section>";
 }
 var inner="";
 if(s.template==="sidebar"){
  var sideSecs=order.filter(function(id){return sideIds.indexOf(id)>=0;}).map(secHtml).join("");
  var mainSecs=order.filter(function(id){return sideIds.indexOf(id)<0;}).map(secHtml).join("");
  inner='<div class="layout"><aside class="side">'
   +(showPhoto?'<img class="photo" src="'+p.photo+'" alt="">':"")
   +"<h1>"+esc(p.name||(en?"Your Name":"اسمك"))+"</h1>"
   +(p.title?'<div class="role">'+esc(p.title)+"</div>":"")
   +(contact.length?'<div class="contact">'+contact.map(function(x){return '<div><bdi>'+esc(x)+'</bdi></div>';}).join("")+"</div>":"")
   +sideSecs+'</aside><main class="main">'+mainSecs+"</main></div>";
 }else{
  var head='<header class="head">'
   +(showPhoto?'<img class="photo" src="'+p.photo+'" alt="">':"")
   +'<div class="head-tx"><h1>'+esc(p.name||(en?"Your Name":"اسمك"))+"</h1>"
   +(p.title?'<div class="role">'+esc(p.title)+"</div>":"")
   +(contact.length?'<div class="contact">'+contact.map(function(x){return '<span><bdi>'+esc(x)+'</bdi></span>';}).join("")+"</div>":"")
   +"</div></header>";
  var secs=order.map(secHtml).join("");
  if(s.template==="executive"||s.template==="creative"||s.template==="corporate")
   inner=head+'<div class="pad" style="padding-top:'+(8*(Number(s.spacing)||1))+'mm">'+secs+"</div>";
  else inner='<div class="pad">'+head+secs+"</div>";
 }
 var fname=((p.name||"CV").trim()||"CV")+" - CV";
 return "<!doctype html><html lang='"+s.lang+"' dir='"+(en?"ltr":"rtl")+"'><head><meta charset='utf-8'>"
  +"<title>"+esc(fname)+"</title>"
  +"<link rel='preconnect' href='https://fonts.googleapis.com'><link rel='preconnect' href='https://fonts.gstatic.com' crossorigin>"
  +"<link href='https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Tajawal:wght@400;500;700;800&family=Amiri:ital,wght@0,400;0,700;1,400&family=Inter:wght@400;600;700;800&display=swap' rel='stylesheet'>"
  +"<style>"+cvDocCss(s)+"</style></head><body><div class='page'>"+inner+"</div></body></html>";
}

/* ---------- CV editor UI ---------- */
var CV_STORE_KEY="iq-cv-maker-v1";
var cvAiApply=null;
function cvField(label,bind,val,ph,type,wide){
 return '<div class="cv-f'+(wide?" wide":"")+'"><label>'+esc(label)+'</label>'
  +(type==="textarea"
    ?'<textarea data-bind="'+bind+'" placeholder="'+esc(ph||"")+'">'+esc(val||"")+"</textarea>"
    :'<input data-bind="'+bind+'" value="'+esc(val||"")+'" placeholder="'+esc(ph||"")+'">')
  +"</div>";
}
function cvItemHead(title,sec,i,total){
 return '<div class="cv-item-head"><b>'+esc(title)+" "+(i+1)+"</b>"
  +'<button type="button" class="cv-mini" data-act="up" data-sec="'+sec+'" data-i="'+i+'" '+(i===0?"disabled":"")+' aria-label="نقل لأعلى">↑</button>'
  +'<button type="button" class="cv-mini" data-act="down" data-sec="'+sec+'" data-i="'+i+'" '+(i===total-1?"disabled":"")+' aria-label="نقل لأسفل">↓</button>'
  +'<button type="button" class="cv-mini danger" data-act="del" data-sec="'+sec+'" data-i="'+i+'">حذف</button></div>';
}
function cvSectionCard(id){
 var s=cvState,def=CV_SECTION_DEFS.filter(function(x){return x.id===id;})[0];
 var idx=s.order.indexOf(id);
 var head='<div class="cv-sec-head"><h3>'+esc(def.ar)+"</h3>"
  +'<button type="button" class="cv-mini" data-act="secup" data-sec="'+id+'" '+(idx===0?"disabled":"")+' aria-label="تقديم القسم">↑</button>'
  +'<button type="button" class="cv-mini" data-act="secdown" data-sec="'+id+'" '+(idx===s.order.length-1?"disabled":"")+' aria-label="تأخير القسم">↓</button></div>';
 var body="";
 if(id==="summary"){
  body='<div class="cv-grid">'+cvField("نبذة مهنية مختصرة (3–5 أسطر)","summary",s.summary,
   "مثال: محاسب بخبرة 7 سنوات في…","textarea",true)+"</div>"
   +'<p class="cv-note">أو خلي الذكاء الاصطناعي يكتبها من بياناتك من قسم «الذكاء الاصطناعي» تحت.</p>';
 }else if(id==="experience"){
  body=s.experience.map(function(e,i){
   return '<div class="cv-item">'+cvItemHead("خبرة","experience",i,s.experience.length)
    +'<div class="cv-grid">'
    +cvField("المسمى الوظيفي","experience."+i+".role",e.role,"محاسب أول")
    +cvField("اسم الشركة","experience."+i+".org",e.org,"شركة…")
    +cvField("من (سنة أو شهر/سنة)","experience."+i+".start",e.start,"2021")
    +cvField("إلى","experience."+i+".end",e.end,"2024")
    +'<div class="cv-f"><label class="cv-check"><input type="checkbox" data-bind="experience.'+i+'.current" '
    +(e.current?"checked":"")+'> ما زلت أعمل هنا</label></div>'
    +cvField("المسؤوليات والإنجازات (كل إنجاز في سطر)","experience."+i+".desc",e.desc,
      "قللت مدة الإقفال من 9 إلى 5 أيام","textarea",true)
    +"</div></div>";
  }).join("")+'<button type="button" class="cv-add" data-act="add" data-sec="experience">+ إضافة خبرة</button>';
 }else if(id==="education"){
  body=s.education.map(function(e,i){
   return '<div class="cv-item">'+cvItemHead("مؤهل","education",i,s.education.length)
    +'<div class="cv-grid">'
    +cvField("المؤهل / التخصص","education."+i+".degree",e.degree,"بكالوريوس تجارة — محاسبة")
    +cvField("الجامعة / الجهة","education."+i+".org",e.org,"جامعة القاهرة")
    +cvField("من","education."+i+".start",e.start,"2013")
    +cvField("إلى","education."+i+".end",e.end,"2017")
    +cvField("تفاصيل (تقدير، مشروع تخرج…)","education."+i+".desc",e.desc,"","textarea",true)
    +"</div></div>";
  }).join("")+'<button type="button" class="cv-add" data-act="add" data-sec="education">+ إضافة مؤهل</button>';
 }else if(id==="projects"){
  body=s.projects.map(function(e,i){
   return '<div class="cv-item">'+cvItemHead("مشروع","projects",i,s.projects.length)
    +'<div class="cv-grid">'
    +cvField("اسم المشروع","projects."+i+".name",e.name,"")
    +cvField("رابط (اختياري)","projects."+i+".link",e.link,"")
    +cvField("وصف المشروع ودورك فيه","projects."+i+".desc",e.desc,"","textarea",true)
    +"</div></div>";
  }).join("")+'<button type="button" class="cv-add" data-act="add" data-sec="projects">+ إضافة مشروع</button>';
 }else if(id==="skills"){
  body='<div class="cv-grid">'
   +cvField("مهارات تقنية (افصل بفاصلة)","skillsTech",s.skillsTech,"Excel، SAP، تقارير مالية","textarea",true)
   +cvField("مهارات شخصية (افصل بفاصلة)","skillsSoft",s.skillsSoft,"الدقة، العمل الجماعي","textarea",true)
   +"</div>";
 }else if(id==="languages"){
  var levels=["اللغة الأم","ممتاز","جيد جدًا","جيد","متوسط","مبتدئ","Native","Fluent","Very good","Good","Intermediate","Basic"];
  body=s.languages.map(function(e,i){
   return '<div class="cv-item">'+cvItemHead("لغة","languages",i,s.languages.length)
    +'<div class="cv-grid">'
    +cvField("اللغة","languages."+i+".name",e.name,"الإنجليزية")
    +'<div class="cv-f"><label>مستوى الإتقان</label><select data-bind="languages.'+i+'.level">'
    +levels.map(function(l){return '<option '+(e.level===l?"selected":"")+">"+l+"</option>";}).join("")
    +"</select></div></div></div>";
  }).join("")+'<button type="button" class="cv-add" data-act="add" data-sec="languages">+ إضافة لغة</button>';
 }else if(id==="certificates"||id==="courses"){
  var arr=s[id],noun=id==="certificates"?"شهادة":"دورة";
  body=arr.map(function(e,i){
   return '<div class="cv-item">'+cvItemHead(noun,id,i,arr.length)
    +'<div class="cv-grid">'
    +cvField("الاسم",id+"."+i+".name",e.name,"")
    +cvField("الجهة المانحة",id+"."+i+".org",e.org,"")
    +cvField("السنة",id+"."+i+".year",e.year,"2023")
    +"</div></div>";
  }).join("")+'<button type="button" class="cv-add" data-act="add" data-sec="'+id+'">+ إضافة '+noun+"</button>";
 }else if(id==="achievements"){
  body='<div class="cv-grid">'+cvField("إنجازاتك (كل إنجاز في سطر)","achievements",s.achievements,
   "موظف الشهر — 2023","textarea",true)+"</div>";
 }else if(id==="custom"){
  body=s.custom.map(function(e,i){
   return '<div class="cv-item">'+cvItemHead("قسم إضافي","custom",i,s.custom.length)
    +'<div class="cv-grid">'
    +cvField("عنوان القسم","custom."+i+".title",e.title,"العمل التطوعي / الهوايات / العضويات","text",true)
    +cvField("المحتوى (كل نقطة في سطر)","custom."+i+".body",e.body,"","textarea",true)
    +"</div></div>";
  }).join("")+'<button type="button" class="cv-add" data-act="add" data-sec="custom">+ إضافة قسم خاص بيك</button>';
 }
 return '<div class="cv-card" id="cvsec-'+id+'">'+head+'<div style="height:10px"></div>'+body+"</div>";
}
function cvTplSwatch(t){
 var c=t.color,a=t.accent;
 var inner="";
 if(t.id==="executive")inner='<div style="height:26px;background:'+c+';border-bottom:3px solid '+a+'"></div>';
 else if(t.id==="minimal")inner='<div style="height:8px;width:55%;background:#111;margin:10px"></div><div style="height:4px;width:35%;background:'+c+';margin:0 10px"></div>';
 else if(t.id==="ats")inner='<div style="height:8px;width:45%;background:#000;margin:10px auto"></div><div style="height:2px;background:#000;margin:6px 10px"></div>';
 else if(t.id==="creative")inner='<div style="height:30px;background:linear-gradient(120deg,'+c+','+a+');border-radius:0 0 16px 16px"></div>';
 else if(t.id==="corporate")inner='<div style="height:24px;background:'+c+'"></div><div style="height:9px;background:'+c+'22;border-inline-start:4px solid '+c+';margin:8px"></div>';
 else if(t.id==="sidebar")inner='<div style="position:absolute;inset-inline-start:0;top:0;bottom:0;width:34%;background:'+c+'"></div><div style="position:absolute;inset-inline-start:8%;top:8px;width:18px;height:18px;border-radius:50%;background:'+a+'"></div>';
 else if(t.id==="timeline")inner='<div style="position:absolute;inset-inline-start:16px;top:8px;bottom:8px;width:3px;background:'+c+'55"></div><div style="position:absolute;inset-inline-start:11px;top:14px;width:11px;height:11px;border-radius:50%;border:3px solid '+c+';background:#fff"></div><div style="position:absolute;inset-inline-start:11px;top:38px;width:11px;height:11px;border-radius:50%;border:3px solid '+c+';background:#fff"></div>';
 else if(t.id==="graduate")inner='<div style="height:28px;background:'+c+'18;border:2px solid '+c+'44;border-radius:10px;margin:7px"></div><div style="height:10px;width:40%;background:'+a+'66;border-radius:99px;margin:0 10px"></div>';
 else if(t.id==="international")inner='<div style="height:9px;width:60%;background:#111827;margin:10px"></div><div style="height:2.5px;background:#111827;margin:0 10px"></div>';
 else inner='<div style="height:9px;width:50%;background:'+c+';margin:11px auto"></div><div style="height:4px;border-top:3px double '+c+';margin:4px 12px"></div>';
 var lines='<div style="padding:8px 10px">'+[92,78,85,60].map(function(w){
   return '<div style="height:4px;background:#d7dee6;border-radius:9px;margin-bottom:6px;width:'+w+'%"></div>';}).join("")+"</div>";
 if(t.id==="sidebar")lines='<div style="position:absolute;inset-inline-start:40%;top:10px;inset-inline-end:10px">'
   +[92,78,85,60].map(function(w){return '<div style="height:4px;background:#d7dee6;border-radius:9px;margin-bottom:6px;width:'+w+'%"></div>';}).join("")+"</div>";
 return '<div class="sw">'+inner+lines+"</div>";
}
function cvEditorHtml(){
 var s=cvState,p=s.personal;
 var personal='<div class="cv-card" id="cv-personal"><h3>١) بياناتك الأساسية</h3>'
  +'<p class="cv-sub">اكتب وهنشوف المعاينة بتتحدث وانت بتكتب. بياناتك بتتحفظ على جهازك بس.</p>'
  +'<div class="cv-grid">'
  +cvField("الاسم بالكامل","personal.name",p.name,"أحمد محمد")
  +cvField("المسمى الوظيفي المستهدف","personal.title",p.title,"محاسب مالي أول")
  +cvField("البريد الإلكتروني","personal.email",p.email,"name@email.com")
  +cvField("رقم الهاتف","personal.phone",p.phone,"0100 000 0000")
  +cvField("المدينة والدولة","personal.city",p.city,"القاهرة، مصر")
  +cvField("رابط LinkedIn (اختياري)","personal.linkedin",p.linkedin,"linkedin.com/in/…")
  +cvField("رابط أعمالك / موقعك (اختياري)","personal.portfolio",p.portfolio,"","text",true)
  +"</div>"
  +'<div style="height:12px"></div><div class="cv-photo-row">'
  +(p.photo?'<img src="'+p.photo+'" alt="صورتك">':"")
  +'<label class="btn ghost" style="cursor:pointer">اختار صورة شخصية (اختياري)'
  +'<input type="file" id="cvPhoto" accept="image/*" style="display:none"></label>'
  +(p.photo?'<button type="button" class="cv-mini danger" data-act="delphoto">احذف الصورة</button>':"")
  +'<label class="cv-check"><input type="checkbox" data-bind="showPhoto" '+(s.showPhoto?"checked":"")+'> إظهار الصورة في السيرة</label>'
  +"</div>"
  +'<p class="cv-note">قالبا ATS والدولي بيخفوا الصورة تلقائيًا لأنه الأفضل لأنظمة الفرز والشركات العالمية.</p></div>';
 var langTpl='<div class="cv-card" id="cv-template"><h3>٢) اللغة والقالب</h3>'
  +'<p class="cv-sub">بدّل القالب أو اللغة في أي وقت — بياناتك مش هتضيع.</p>'
  +'<div class="cv-lang-toggle">'
  +'<button type="button" data-act="lang" data-v="ar" class="'+(s.lang==="ar"?"on":"")+'">عربي (يمين لشمال)</button>'
  +'<button type="button" data-act="lang" data-v="en" class="'+(s.lang==="en"?"on":"")+'">English (LTR)</button></div>'
  +'<div class="cv-tpls">'
  +CV_TEMPLATES.map(function(t){
    return '<button type="button" class="cv-tpl '+(s.template===t.id?"on":"")+'" data-act="tpl" data-v="'+t.id+'">'
     +cvTplSwatch(t)+"<b>"+esc(t.ar)+"</b><small>"+esc(t.en)+" — "+esc(t.desc)+"</small></button>";
   }).join("")
  +"</div></div>";
 var sections=s.order.map(cvSectionCard).join("");
 var colors=["#0b6e5d","#12294d","#1d4ed8","#0e7490","#7c3aed","#9d174d","#b45309","#374151","#111111","#5b4636"];
 var customize='<div class="cv-card" id="cv-customize"><h3>٣) تخصيص التصميم</h3>'
  +'<p class="cv-sub">اللون والخط والحجم — بحدود مدروسة تحافظ على الاحترافية.</p>'
  +'<div class="cv-f"><label>اللون الرئيسي</label><div class="cv-swatches">'
  +colors.map(function(c){return '<button type="button" class="cv-sw '+(cvColor()===c?"on":"")
    +'" style="background:'+c+'" data-act="color" data-v="'+c+'" aria-label="لون '+c+'"></button>';}).join("")
  +'<input type="color" id="cvColorPick" value="'+cvColor()+'" style="width:44px;height:40px;border:0;background:none;cursor:pointer" aria-label="لون مخصص">'
  +'<button type="button" class="cv-mini" data-act="colorreset">لون القالب الأصلي</button></div></div>'
  +'<div style="height:12px"></div><div class="cv-grid">'
  +'<div class="cv-f"><label>الخط</label><select data-bind="font">'
  +CV_FONTS.map(function(f){return '<option value="'+f.id+'" '+(s.font===f.id?"selected":"")+">"+esc(f.ar)+"</option>";}).join("")
  +"</select></div>"
  +'<div class="cv-f"><label>حجم الخط: <span id="cvFsVal">'+s.fontSize+"</span></label>"
  +'<div class="cv-range"><input type="range" min="13" max="16.5" step="0.5" data-bind="fontSize" value="'+s.fontSize+'"></div></div>'
  +'<div class="cv-f"><label>المسافات والهوامش</label><div class="cv-range">'
  +'<input type="range" min="0.8" max="1.25" step="0.05" data-bind="spacing" value="'+s.spacing+'"></div></div>'
  +"</div></div>";
 var ai='<div class="cv-card" id="cv-ai"><h3>٤) مساعد الذكاء الاصطناعي</h3>'
  +'<p class="cv-sub">عند الضغط على أي زر هنا، النص المطلوب بس بيتبعت لخدمة الذكاء الاصطناعي عشان يتحسّن. '
  +'الذكاء ممكن يغلط — راجع النتيجة قبل اعتمادها، ومش هنخترع خبرات مش عندك.</p>'
  +'<div class="cv-grid">'+cvField("وصف الوظيفة اللي هتقدم عليها (اختياري — لتحسين السيرة لها واستخراج الكلمات المفتاحية)",
     "__jobdesc",cvState.__jobdesc||"","الصق إعلان الوظيفة هنا…","textarea",true)+"</div>"
  +'<div style="height:11px"></div><div class="cv-ai-btns">'
  +'<button type="button" data-ai="summary">اكتب لي نبذة مهنية من بياناتي</button>'
  +'<button type="button" data-ai="improve">حسّن صياغة خبراتي وإنجازاتي</button>'
  +'<button type="button" data-ai="proof">صحّح الأخطاء اللغوية والإملائية</button>'
  +'<button type="button" data-ai="tailor">حسّن سيرتي للوظيفة دي + كلمات ATS</button>'
  +'<button type="button" data-ai="keywords">استخرج مهارات وكلمات مفتاحية من الوصف</button>'
  +'<button type="button" data-ai="translate">ترجم سيرتي '+(s.lang==="ar"?"للإنجليزية":"للعربية")+" ترجمة مهنية</button>"
  +"</div>"
  +'<div class="cv-ai-out" id="cvAiOut"><div class="tx" id="cvAiTx"></div>'
  +'<div class="actions" style="margin-top:11px"><button type="button" class="btn" id="cvAiApply">اعتمد النتيجة في سيرتي</button>'
  +'<button type="button" class="btn ghost" id="cvAiDiscard">تجاهل</button></div></div></div>';
 var manage='<div class="cv-card"><h3>بياناتك وخصوصيتك</h3>'
  +'<p class="cv-sub">الحفظ التلقائي على جهازك فقط (متصفحك) — مش بيتبعت لخادم. الصورة كمان على جهازك.</p>'
  +'<div class="actions"><button type="button" class="btn ghost" data-act="sample">عبّي بيانات تجريبية للتجربة</button>'
  +'<button type="button" class="btn ghost" data-act="clear">امسح كل بياناتي وابدأ من جديد</button></div></div>';
 return personal+langTpl+sections+customize+ai+manage;
}

function cvAppHtml(){
 return '<div class="cvapp" id="cvApp">'
  +'<div class="cv-steps">'
  +'<button type="button" data-goto="cv-personal"><b>١</b>البيانات</button>'
  +'<button type="button" data-goto="cv-template"><b>٢</b>اللغة والقالب</button>'
  +'<button type="button" data-goto="cv-customize"><b>٣</b>التخصيص والذكاء</button>'
  +'<button type="button" data-goto="cv-preview"><b>٤</b>المعاينة والتحميل</button></div>'
  +'<div class="cv-layout"><div id="cvEditor">'+cvEditorHtml()+'</div>'
  +'<div class="cv-preview-wrap" id="cv-preview"><div class="cv-card" style="margin:0">'
  +'<h3>المعاينة المباشرة</h3><p class="cv-sub">ده الشكل النهائي تقريبًا — صفحة A4 كاملة، ولو المحتوى طويل هيكمل صفحات تانية تحت.</p>'
  +'<div class="cv-paper-outer" id="cvPaperOuter"><div class="cv-scaler" id="cvScaler">'
  +'<iframe id="cvFrame" title="معاينة السيرة الذاتية" width="794"></iframe></div></div>'
  +'<div class="cv-dl"><button type="button" class="btn" id="cvDlPdf">نزّل PDF</button>'
  +'<button type="button" class="btn ghost" id="cvDlDocx">نزّل DOCX قابل للتعديل</button></div>'
  +'<p class="cv-note">PDF: هيتفتح مربع الطباعة — اختار «حفظ بتنسيق PDF / Save as PDF» وفعّل «رسومات الخلفية» لو ظهرت ألوان ناقصة. '
  +'نص PDF قابل للنسخ والبحث. DOCX بيفتح في Word للتعديل بنفس ترتيب الأقسام.</p>'
  +"</div></div></div></div>";
}
var cvPreviewTimer=null,cvSaveTimer=null;
function cvSave(){
 clearTimeout(cvSaveTimer);
 cvSaveTimer=setTimeout(function(){
  try{localStorage.setItem(CV_STORE_KEY,JSON.stringify(cvState));}catch(e){}
 },400);
}
function cvLoad(){
 try{
  var raw=localStorage.getItem(CV_STORE_KEY);
  if(!raw)return false;
  var s=JSON.parse(raw),d=cvDefaultState();
  Object.keys(d).forEach(function(k){if(s[k]!==undefined)d[k]=s[k];});
  d.personal=Object.assign(cvDefaultState().personal,s.personal||{});
  if(!Array.isArray(d.order)||d.order.length!==CV_SECTION_DEFS.length)d.order=cvDefaultState().order;
  cvState=d;return true;
 }catch(e){return false;}
}
function cvUpdatePreview(){
 clearTimeout(cvPreviewTimer);
 cvPreviewTimer=setTimeout(function(){
  var fr=$("cvFrame");if(!fr)return;
  fr.srcdoc=cvBuildDoc(cvState);
 },220);
}
function cvFitPreview(){
 var outer=$("cvPaperOuter"),scaler=$("cvScaler"),fr=$("cvFrame");
 if(!outer||!scaler||!fr)return;
 var avail=outer.clientWidth-28;
 var scale=Math.min(1,avail/794);
 var h=1123;
 try{
  var doc=fr.contentDocument;
  if(doc&&doc.body)h=Math.max(1123,doc.documentElement.scrollHeight);
 }catch(e){}
 fr.style.width="794px";fr.style.height=h+"px";
 fr.style.transform="scale("+scale+")";
 scaler.style.width=(794*scale)+"px";
 scaler.style.height=(h*scale)+"px";
}
function cvRefresh(structural){
 if(structural){
  var ed=$("cvEditor");
  if(ed)ed.innerHTML=cvEditorHtml();
  cvBindPhoto();
 }
 cvSave();cvUpdatePreview();
}
function cvSetPath(path,val){
 var parts=path.split("."),o=cvState;
 for(var i=0;i<parts.length-1;i++)o=o[parts[i]];
 o[parts[parts.length-1]]=val;
}
function cvBindPhoto(){
 var inp=$("cvPhoto");
 if(!inp)return;
 inp.addEventListener("change",function(){
  var f=inp.files&&inp.files[0];if(!f)return;
  var img=new Image(),url=URL.createObjectURL(f);
  img.onload=function(){
   var max=480,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
   var cv=document.createElement("canvas");
   cv.width=Math.round(img.naturalWidth*scale);cv.height=Math.round(img.naturalHeight*scale);
   cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
   cvState.personal.photo=cv.toDataURL("image/jpeg",0.85);
   cvState.showPhoto=true;
   URL.revokeObjectURL(url);
   cvRefresh(true);
  };
  img.src=url;
 });
}
var CV_BLANKS={
 experience:function(){return{role:"",org:"",start:"",end:"",current:false,desc:""};},
 education:function(){return{degree:"",org:"",start:"",end:"",desc:""};},
 projects:function(){return{name:"",link:"",desc:""};},
 languages:function(){return{name:"",level:"جيد جدًا"};},
 certificates:function(){return{name:"",org:"",year:""};},
 courses:function(){return{name:"",org:"",year:""};},
 custom:function(){return{title:"",body:""};}
};
function cvInitApp(){
 var mount=$("cvAppMount");
 if(mount&&!$("cvApp"))mount.outerHTML=cvAppHtml();
 var app=$("cvApp");if(!app||app.dataset.ready)return;
 app.dataset.ready="1";
 cvLoad();
 var ed=$("cvEditor");if(ed)ed.innerHTML=cvEditorHtml();
 cvBindPhoto();
 app.addEventListener("input",function(e){
  var el=e.target,bind=el.getAttribute&&el.getAttribute("data-bind");
  if(!bind)return;
  var val=el.type==="checkbox"?el.checked:el.value;
  if(bind==="fontSize"||bind==="spacing")val=Number(val);
  cvSetPath(bind,val);
  if(bind==="fontSize"){var v=$("cvFsVal");if(v)v.textContent=val;}
  cvSave();cvUpdatePreview();
 });
 app.addEventListener("change",function(e){
  var el=e.target,bind=el.getAttribute&&el.getAttribute("data-bind");
  if(bind==="font"||bind==="showPhoto"||/\.current$|\.level$/.test(bind||""))cvRefresh(bind==="showPhoto");
 });
 app.addEventListener("click",function(e){
  var goto=e.target.closest("[data-goto]");
  if(goto){var t=$(goto.getAttribute("data-goto"));if(t)t.scrollIntoView({behavior:"smooth",block:"start"});return;}
  var aiBtn=e.target.closest("[data-ai]");
  if(aiBtn){cvRunAi(aiBtn.getAttribute("data-ai"),aiBtn);return;}
  if(e.target.id==="cvDlPdf"){cvDownloadPdf();return;}
  if(e.target.id==="cvDlDocx"){cvDownloadDocx();return;}
  if(e.target.id==="cvAiDiscard"){$("cvAiOut").className="cv-ai-out";cvAiApply=null;return;}
  if(e.target.id==="cvAiApply"){
   if(cvAiApply){cvAiApply();cvAiApply=null;$("cvAiOut").className="cv-ai-out";cvRefresh(true);
    toast("اتطبقت النتيجة على سيرتك ✓ راجعها في المعاينة");}
   return;
  }
  var btn=e.target.closest("[data-act]");if(!btn)return;
  var act=btn.getAttribute("data-act"),sec=btn.getAttribute("data-sec"),
      i=Number(btn.getAttribute("data-i")),v=btn.getAttribute("data-v");
  if(act==="tpl"){
   cvState.template=v;
   if(v==="international"&&cvState.lang!=="en")cvState.lang="en";
   cvRefresh(true);
  }else if(act==="lang"){cvState.lang=v;cvRefresh(true);}
  else if(act==="color"){cvState.color=v;cvRefresh(true);}
  else if(act==="colorreset"){cvState.color="";cvRefresh(true);}
  else if(act==="delphoto"){cvState.personal.photo="";cvRefresh(true);}
  else if(act==="add"){cvState[sec].push(CV_BLANKS[sec]());cvRefresh(true);}
  else if(act==="del"){cvState[sec].splice(i,1);cvRefresh(true);}
  else if(act==="up"&&i>0){var a=cvState[sec];var t=a[i-1];a[i-1]=a[i];a[i]=t;cvRefresh(true);}
  else if(act==="down"&&i<cvState[sec].length-1){var a2=cvState[sec];var t2=a2[i+1];a2[i+1]=a2[i];a2[i]=t2;cvRefresh(true);}
  else if(act==="secup"||act==="secdown"){
   var order=cvOrderedSections(cvState).slice();
   var j=order.indexOf(sec),k=act==="secup"?j-1:j+1;
   if(k<0||k>=order.length)return;
   var tmp=order[j];order[j]=order[k];order[k]=tmp;
   cvState.order=order;cvState.orderCustom=true;cvRefresh(true);
  }
  else if(act==="sample"){
   var keep={template:cvState.template,color:cvState.color,font:cvState.font};
   cvState=cvSampleState(cvState.lang);
   Object.assign(cvState,keep);cvRefresh(true);
   toast("اتعبّت بيانات تجريبية — عدّلها ببياناتك الحقيقية");
  }
  else if(act==="clear"){
   if(!confirm("متأكد؟ هيتمسح كل اللي كتبته في السيرة من جهازك."))return;
   try{localStorage.removeItem(CV_STORE_KEY);}catch(err){}
   cvState=cvDefaultState();cvRefresh(true);
  }
 });
 var pick=app.querySelector("#cvColorPick");
 app.addEventListener("input",function(e){
  if(e.target.id==="cvColorPick"){cvState.color=e.target.value;cvSave();cvUpdatePreview();}
 });
 var fr=$("cvFrame");
 if(fr)fr.addEventListener("load",function(){cvFitPreview();setTimeout(cvFitPreview,350);});
 window.addEventListener("resize",cvFitPreview);
 cvUpdatePreview();
}
function runCv(){
 var app=$("cvApp");
 if(app){app.scrollIntoView({behavior:"smooth",block:"start"});cvUpdatePreview();}
 var pv=$("cv-preview");
 if(pv)setTimeout(function(){pv.scrollIntoView({behavior:"smooth",block:"start"});},80);
}

/* ---------- CV AI assistant (existing site AI worker) ---------- */
function cvPlainText(s){
 var L=CV_LABELS[s.lang],p=s.personal,out=[];
 out.push(p.name+" — "+p.title);
 out.push(cvContactItems(p).join(" | "));
 cvOrderedSections(s).forEach(function(id){
  var body="";
  if(id==="summary")body=s.summary;
  else if(id==="experience")body=s.experience.filter(function(e){return(e.role+e.org+e.desc).trim();})
    .map(function(e){return e.role+" @ "+e.org+" ("+cvDateRange(e,L)+")\n"+e.desc;}).join("\n");
  else if(id==="education")body=s.education.filter(function(e){return(e.degree+e.org).trim();})
    .map(function(e){return e.degree+" @ "+e.org+" ("+cvDateRange(e,L)+") "+e.desc;}).join("\n");
  else if(id==="projects")body=s.projects.filter(function(e){return(e.name+e.desc).trim();})
    .map(function(e){return e.name+": "+e.desc;}).join("\n");
  else if(id==="skills")body=[s.skillsTech,s.skillsSoft].filter(Boolean).join("\n");
  else if(id==="languages")body=s.languages.filter(function(e){return e.name;})
    .map(function(e){return e.name+" ("+e.level+")";}).join(", ");
  else if(id==="certificates"||id==="courses")body=s[id].filter(function(e){return e.name;})
    .map(function(e){return e.name+" @ "+e.org+" "+e.year;}).join("\n");
  else if(id==="achievements")body=s.achievements;
  else if(id==="custom")body=s.custom.map(function(e){return e.title+": "+e.body;}).join("\n");
  if(body&&body.trim())out.push("\n## "+(cvSectionTitle(id,L)||"")+"\n"+body.trim());
 });
 return out.join("\n");
}
var CV_AI_GUARD="قاعدة صارمة: لا تخترع أي خبرة أو مؤهل أو شهادة أو رقم أو مهارة غير موجودة في البيانات المعطاة. "
 +"لو معلومة ناقصة تجاهلها ولا تملأها من عندك. رد بالنتيجة فقط من غير مقدمات أو شرح.";
function cvAiPrompt(kind){
 var s=cvState,en=s.lang==="en",langName=en?"English":"العربية";
 var job=(s.__jobdesc||"").trim();
 if(kind==="summary"){
  if(!(s.personal.title||s.experience.some(function(e){return e.role;})))
   throw "اكتب مسماك الوظيفي وخبرة واحدة على الأقل الأول عشان النبذة تطلع من بياناتك الحقيقية.";
  return "اكتب نبذة مهنية احترافية بال"+langName+" من 3 إلى 5 أسطر لسيرة ذاتية، بصيغة المتكلم أو الغائب المناسبة، "
   +"من البيانات التالية فقط:\n"+cvPlainText(s)+"\n"+CV_AI_GUARD;
 }
 if(kind==="improve"){
  var exps=s.experience.filter(function(e){return(e.desc||"").trim();});
  if(!exps.length)throw "اكتب وصف خبرة واحدة على الأقل الأول.";
  return "حسّن صياغة نقاط الخبرات والإنجازات التالية بال"+langName+" لتصبح نقاط إنجاز قوية تبدأ بأفعال قوية، "
   +"نقطة في كل سطر، وبنفس عدد النقاط ونفس ترتيبها بالضبط (سطر لكل نقطة، وافصل بين كل خبرة والتالية بسطر فيه --- فقط):\n"
   +exps.map(function(e){return e.desc;}).join("\n---\n")+"\n"+CV_AI_GUARD
   +" لا تضف أرقامًا غير موجودة؛ لو نقطة تحتاج رقمًا اترك مكانها [رقم] ليملأه المستخدم.";
 }
 if(kind==="proof"){
  var txt=[s.summary].concat(s.experience.map(function(e){return e.desc;}))
    .filter(function(x){return(x||"").trim();}).join("\n---\n");
  if(!txt)throw "اكتب نبذة أو وصف خبرة الأول عشان نصححه.";
  return "صحّح الأخطاء اللغوية والإملائية وعلامات الترقيم في النص التالي بال"+langName
   +" من غير تغيير المعنى أو إضافة معلومات، وحافظ على نفس الأسطر وفواصل --- كما هي:\n"+txt+"\n"+CV_AI_GUARD;
 }
 if(kind==="tailor"){
  if(!job)throw "الصق وصف الوظيفة الأول في خانة «وصف الوظيفة».";
  return "أنت خبير سير ذاتية وATS. قارن السيرة التالية بوصف الوظيفة، ورد بال"+langName+" في ثلاثة أقسام مرقمة:\n"
   +"1) نبذة مهنية محسّنة لهذه الوظيفة من بيانات السيرة فقط (3-5 أسطر).\n"
   +"2) كلمات مفتاحية مهمة من الوصف موجودة فعلًا في خبرة صاحب السيرة ويجب إبرازها (قائمة بفواصل).\n"
   +"3) نواقص حقيقية يجب أن ينتبه لها قبل التقديم (نقاط قصيرة) — لا تقترح إضافة خبرات لا يملكها.\n\n"
   +"السيرة:\n"+cvPlainText(s)+"\n\nوصف الوظيفة:\n"+job+"\n"+CV_AI_GUARD;
 }
 if(kind==="keywords"){
  if(!job)throw "الصق وصف الوظيفة الأول في خانة «وصف الوظيفة».";
  return "استخرج من وصف الوظيفة التالي: أهم المهارات التقنية، والمهارات الشخصية، والكلمات المفتاحية لأنظمة ATS. "
   +"رد بال"+langName+" في ثلاثة أسطر فقط، كل سطر يبدأ بعنوانه ثم قائمة مفصولة بفواصل. "
   +"لا تضف شيئًا غير موجود في الوصف.\n\n"+job;
 }
 if(kind==="translate"){
  var target=en?"العربية":"English";
  return "ترجم بيانات السيرة الذاتية التالية ترجمة مهنية طبيعية (ليست حرفية) إلى "+target
   +". حافظ على نفس البنية والعناوين ## كما هي، وترجم أسماء الأقسام أيضًا، واترك البريد والروابط وأرقام الهاتف كما هي:\n"
   +cvPlainText(s)+"\n"+CV_AI_GUARD;
 }
 throw "طلب غير معروف.";
}
function cvRunAi(kind,btn){
 var prompt;
 try{prompt=cvAiPrompt(kind);}catch(err){showError(err);return;}
 var out=$("cvAiOut"),tx=$("cvAiTx");
 out.className="cv-ai-out show";tx.textContent="جاري التفكير بالذكاء الاصطناعي… ممكن ياخد ثواني.";
 $("cvAiApply").style.display="none";
 btn.disabled=true;
 var ctrl=(typeof AbortController!=="undefined")?new AbortController():null;
 var timer=ctrl?setTimeout(function(){ctrl.abort();},75000):null;
 fetch(AI_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},
  body:JSON.stringify({prompt:prompt}),signal:ctrl?ctrl.signal:undefined})
 .then(function(res){return res.text().then(function(body){
   var data=null;try{data=JSON.parse(body);}catch(e){}
   if(!res.ok)throw new Error(aiFail(res.status,data&&(data.error||data.message)));
   var text=data&&typeof data.text==="string"?data.text.trim():"";
   if(!text)throw new Error("خدمة الذكاء رجّعت رد فاضي، جرّب تاني.");
   tx.textContent=text;
   cvAiApply=cvAiApplyFn(kind,text);
   $("cvAiApply").style.display=cvAiApply?"":"none";
   if(!cvAiApply)tx.textContent=text+"\n\n(دي نتيجة للمراجعة والنسخ اليدوي — مش هتتطبق تلقائيًا عشان ما نبوّظش بياناتك.)";
 });})
 .catch(function(err){
  tx.textContent=(err&&err.name==="AbortError")
   ?"الخدمة أخدت وقت طويل ومردّتش، جرّب تاني."
   :(err&&err.message?err.message:"مش قادرين نوصل لخدمة الذكاء دلوقتي، تأكد من الإنترنت وجرّب تاني.");
 })
 .then(function(){btn.disabled=false;if(timer)clearTimeout(timer);});
}
function cvAiApplyFn(kind,text){
 var s=cvState;
 if(kind==="summary")return function(){s.summary=text.trim();};
 if(kind==="improve"||kind==="proof"){
  var parts=text.split(/\n\s*---\s*\n/).map(function(x){return x.trim();});
  var targets=[];
  if(kind==="proof"&&(s.summary||"").trim())targets.push("summary");
  s.experience.forEach(function(e,i){if((e.desc||"").trim())targets.push(i);});
  if(parts.length!==targets.length)return null; /* never guess mapping */
  return function(){
   targets.forEach(function(t,j){
    if(t==="summary")s.summary=parts[j];else s.experience[t].desc=parts[j];
   });
  };
 }
 if(kind==="keywords"){
  var techLine=text.split("\n").filter(function(l){return /تقنية|Technical/i.test(l);})[0]||"";
  var skills=techLine.replace(/^[^:：]*[:：]/,"").trim();
  if(!skills)return null;
  return function(){
   var cur=cvSplitList(s.skillsTech);
   cvSplitList(skills).forEach(function(x){if(cur.indexOf(x)<0)cur.push(x);});
   s.skillsTech=cur.join(s.lang==="en"?", ":"، ");
  };
 }
 return null; /* tailor + translate: review & copy manually, never auto-overwrite */
}
/* ---------- CV export: PDF (browser print) + DOCX ---------- */
function cvFileBase(){
 var n=(cvState.personal.name||"").trim().replace(/[\\/:*?"<>|]/g,"").replace(/\s+/g,"-");
 return (n||"CV")+"-CV";
}
function cvDownloadPdf(){
 if(!(cvState.personal.name||"").trim()){showError("اكتب اسمك الأول عشان السيرة تطلع باسمك.");return;}
 var fr=document.createElement("iframe");
 fr.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:0;opacity:0;pointer-events:none";
 fr.srcdoc=cvBuildDoc(cvState);
 document.body.appendChild(fr);
 fr.onload=function(){
  setTimeout(function(){
   try{fr.contentWindow.focus();fr.contentWindow.print();}catch(e){}
   setTimeout(function(){fr.remove();},1500);
  },450);
 };
 toast("هيتفتح مربع الطباعة — اختار «حفظ بتنسيق PDF»");
}
function cvDownloadDocx(){
 if(!(cvState.personal.name||"").trim()){showError("اكتب اسمك الأول عشان السيرة تطلع باسمك.");return;}
 loadLib("jszip").then(function(){return cvMakeDocx(cvState);})
  .then(function(blob){downloadBlob(blob,cvFileBase()+".docx");toast("نزل ملف DOCX ✓");})
  .catch(function(){showError("تعذّر إنشاء DOCX دلوقتي، جرّب PDF أو أعد المحاولة.");});
}
function cvMakeDocx(s){
 if(typeof JSZip==="undefined")return Promise.reject(new Error("jszip"));
 var en=s.lang==="en",L=CV_LABELS[s.lang],p=s.personal;
 var color=cvColor().replace("#","").toUpperCase();
 function rPr(o){
  o=o||{};
  var f=o.font||(en?"Calibri":"Calibri");
  return "<w:rPr><w:rFonts w:ascii=\""+f+"\" w:hAnsi=\""+f+"\" w:cs=\""+f+"\"/>"
   +(o.bold?"<w:b/><w:bCs/>":"")+(o.italic?"<w:i/><w:iCs/>":"")
   +(o.color?'<w:color w:val="'+o.color+'"/>':"")
   +'<w:sz w:val="'+(o.size||22)+'"/><w:szCs w:val="'+(o.size||22)+'"/>'
   +(en?"":"<w:rtl/>")+"</w:rPr>";
 }
 function para(text,o){
  o=o||{};
  var pPr=(en?"":"<w:bidi/>")
   +(o.align?'<w:jc w:val="'+o.align+'"/>':"")
   +'<w:spacing w:after="'+(o.after!=null?o.after:80)+'" w:line="300" w:lineRule="auto"/>'
   +(o.indent?'<w:ind w:'+(en?"left":"right")+'="'+o.indent+'" w:hanging="180"/>':"")
   +(o.border?'<w:pBdr><w:bottom w:val="single" w:sz="8" w:space="4" w:color="'+color+'"/></w:pBdr>':"");
  return "<w:p><w:pPr>"+pPr+"</w:pPr><w:r>"+rPr(o)
   +'<w:t xml:space="preserve">'+xmlEsc(text)+"</w:t></w:r></w:p>";
 }
 function heading(t){return para(t,{bold:true,size:27,color:color,after:110,border:true});}
 function entry(title,org,date,lines){
  var h=para([title,org].filter(Boolean).join(en?" — ":" — "),{bold:true,size:23,after:20});
  if(date)h+=para(date,{italic:true,size:20,color:"5B6675",after:40});
  (lines||[]).forEach(function(l){
   h+=para("•  "+l.replace(/^[-•*]\s*/,""),{size:22,after:30,indent:280});
  });
  return h;
 }
 var body=para(p.name,{bold:true,size:40,align:"center",color:color,after:30});
 if(p.title)body+=para(p.title,{bold:true,size:26,align:"center",after:30});
 var contact=cvContactItems(p).join("  |  ");
 if(contact)body+=para(contact,{size:21,align:"center",color:"444444",after:220});
 cvOrderedSections(s).forEach(function(id){
  var title=cvSectionTitle(id,L),inner="";
  if(id==="summary"&&s.summary.trim())inner=para(s.summary.trim(),{size:22,align:"both",after:140});
  else if(id==="experience")inner=s.experience.filter(function(e){return(e.role+e.org+e.desc).trim();})
    .map(function(e){return entry(e.role,e.org,cvDateRange(e,L),cvLines(e.desc));}).join("");
  else if(id==="education")inner=s.education.filter(function(e){return(e.degree+e.org).trim();})
    .map(function(e){return entry(e.degree,e.org,cvDateRange(e,L),cvLines(e.desc));}).join("");
  else if(id==="projects")inner=s.projects.filter(function(e){return(e.name+e.desc).trim();})
    .map(function(e){return entry(e.name,e.link,"",cvLines(e.desc));}).join("");
  else if(id==="skills"){
   var tech=cvSplitList(s.skillsTech),soft=cvSplitList(s.skillsSoft);
   if(tech.length)inner+=para((soft.length?L.tech+": ":"")+tech.join(en?", ":"، "),{size:22,after:60});
   if(soft.length)inner+=para(L.soft+": "+soft.join(en?", ":"، "),{size:22,after:120});
  }
  else if(id==="languages"){
   var lg=s.languages.filter(function(e){return e.name;});
   if(lg.length)inner=para(lg.map(function(e){return e.name+(e.level?" ("+e.level+")":"");})
     .join(en?", ":"، "),{size:22,after:120});
  }
  else if(id==="certificates"||id==="courses")
   inner=s[id].filter(function(e){return e.name;})
    .map(function(e){return entry(e.name,e.org,(e.year||"").trim(),[]);}).join("");
  else if(id==="achievements"){
   var ac=cvLines(s.achievements);
   if(ac.length)inner=ac.map(function(l){return para("•  "+l,{size:22,after:30,indent:280});}).join("");
  }
  else if(id==="custom")
   inner=s.custom.filter(function(e){return(e.title+e.body).trim();}).map(function(e){
    return (e.title?para(e.title,{bold:true,size:24,after:40}):"")
     +cvLines(e.body).map(function(l){return para("•  "+l,{size:22,after:30,indent:280});}).join("");
   }).join("");
  if(inner)body+=(title?heading(title):"")+inner;
 });
 var documentXml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
  +'<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'
  +body+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/>'
  +'<w:pgMar w:top="900" w:right="1000" w:bottom="900" w:left="1000"/></w:sectPr>'
  +"</w:body></w:document>";
 var zip=new JSZip();
 zip.file("[Content_Types].xml",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
  +'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
  +'<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
  +'<Default Extension="xml" ContentType="application/xml"/>'
  +'<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
 zip.file("_rels/.rels",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
  +'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
  +'<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
 zip.file("word/document.xml",documentXml);
 return zip.generateAsync({type:"blob",
  mimeType:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
}
CUSTOM_RUN.cv=runCv;
