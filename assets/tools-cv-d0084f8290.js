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
 {id:"classic",ar:"كلاسيكي راقٍ",en:"Elegant Classic",desc:"خطوط أنيقة — رسمي وتعليمي وهندسي",color:"#5b4636",accent:"#5b4636"},
 {id:"ats2027",ar:"ATS 2027 النقي",en:"ATS Pure 2027",desc:"عمود واحد وعناوين قياسية — الأقوى لأنظمة فرز 2027",color:"#111111",accent:"#111111",layout:"plain",nophoto:1},
 {id:"atsaccent",ar:"ATS بخط مميز",en:"ATS Accent Line",desc:"آمن للفرز مع لمسة لون خفيفة",color:"#0f4c81",accent:"#0f4c81",layout:"plain",nophoto:1},
 {id:"hybrid",ar:"هجين: مهارات أولًا",en:"Hybrid Skills-First",desc:"ملخص ومهارات في المقدمة — تغيير مجال وفجوات",color:"#155e63",accent:"#e8a13a",layout:"plain"},
 {id:"techpro",ar:"تقني احترافي",en:"Tech Professional",desc:"برمجة وتقنية — مهارات ومشروعات بارزة",color:"#0b3b5e",accent:"#06b6d4",layout:"band",nophoto:1},
 {id:"boardroom",ar:"مجلس الإدارة",en:"Boardroom",desc:"قيادات تنفيذية — داكن وذهبي رفيع",color:"#1a1d24",accent:"#c9a24b",layout:"band"},
 {id:"finance",ar:"مالي ومصرفي",en:"Finance & Banking",desc:"محاسبة وبنوك — دقيق ومحافظ",color:"#102a4c",accent:"#7aa5c4",layout:"plain",nophoto:1},
 {id:"healthcare",ar:"طبي ورعاية صحية",en:"Healthcare",desc:"أطباء وتمريض — نظيف وموثوق",color:"#0e7c7b",accent:"#35b5b2",layout:"plain"},
 {id:"engineering",ar:"هندسي",en:"Engineering",desc:"مهندسون — شبكي واضح بلمسة برتقالية",color:"#334155",accent:"#ea580c",layout:"plain"},
 {id:"academic",ar:"أكاديمي",en:"Academic",desc:"جامعات وبحث علمي — كلاسيكي رصين",color:"#3f3d56",accent:"#8b87b8",layout:"plain",nophoto:1},
 {id:"legal",ar:"قانوني",en:"Legal",desc:"محاماة واستشارات — رسمي فاخر",color:"#5b1f2e",accent:"#b08d57",layout:"plain"},
 {id:"sales",ar:"مبيعات وتسويق",en:"Sales & Marketing",desc:"إنجازات وأرقام في الواجهة",color:"#9d174d",accent:"#f59e0b",layout:"band"},
 {id:"hr",ar:"موارد بشرية",en:"Human Resources",desc:"دافئ ومهني — توظيف وتطوير",color:"#6d28d9",accent:"#c4b5fd",layout:"plain"},
 {id:"hospitality",ar:"ضيافة وسياحة",en:"Hospitality",desc:"فنادق وخدمة عملاء — أنيق وهادئ",color:"#5f6c37",accent:"#c9a24b",layout:"plain"},
 {id:"gulf",ar:"خليجي رسمي",en:"Gulf Formal",desc:"أخضر وذهبي — شركات الخليج والحكومي",color:"#064e3b",accent:"#c9a24b",layout:"band"},
 {id:"euro",ar:"أوروبي منظم",en:"European Structured",desc:"بأسلوب Europass — عمود معلومات فاتح",color:"#1e40af",accent:"#93c5fd",layout:"side",sidelight:1},
 {id:"nordic",ar:"اسكندنافي",en:"Nordic Minimal",desc:"مساحات واسعة وبساطة قصوى",color:"#374151",accent:"#9ca3af",layout:"plain",nophoto:1},
 {id:"swiss",ar:"سويسري شبكي",en:"Swiss Grid",desc:"عناوين جانبية وشبكة دقيقة",color:"#b91c1c",accent:"#111827",layout:"plain",nophoto:1},
 {id:"darkside",ar:"عمود جانبي داكن",en:"Dark Sidebar",desc:"لإرسال مباشر لشخص — لا لبوابات الفرز",color:"#23272f",accent:"#e8a13a",layout:"side"},
 {id:"lightside",ar:"عمود جانبي فاتح",en:"Light Sidebar",desc:"لإرسال مباشر لشخص — هادئ وأنيق",color:"#eef2f7",accent:"#0f4c81",layout:"side",sidelight:1},
 {id:"onepage",ar:"صفحة واحدة",en:"One Page Compact",desc:"مضغوط ذكي — خبرة قصيرة وحديثة",color:"#0b6e5d",accent:"#0b6e5d",layout:"plain",nophoto:1}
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
 if(s.template==="hybrid"&&!s.orderCustom)
  order=["summary","skills","experience","projects","education","certificates","courses","languages","achievements","custom"];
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
 function bandHead(bg,fg,roleC,contactC,radius){
  return ".head{background:"+bg+";color:"+fg+";padding:"+(13*sp)+"mm "+(15*sp)+"mm "+(10*sp)+"mm;"
   +(radius?"border-radius:0 0 "+radius+"px "+radius+"px;":"")
   +"display:flex;gap:20px;align-items:center}"
   +".head h1{font-size:2.15em;font-weight:900}.head .role{color:"+roleC+";font-weight:800;font-size:1.16em;margin-top:3px}"
   +".head .contact{color:"+contactC+";margin-top:9px}.head .contact span{margin-inline-end:16px}"
   +".photo{width:102px;height:102px;border-radius:50%;border:3px solid "+acc+"}";
 }
 function plainHead(nameC,roleC,align,rule){
  return ".head{"+(align?"text-align:center;":"")+(rule?"border-bottom:"+rule+";padding-bottom:13px;":"margin-bottom:6px;")+"}"
   +".head h1{font-size:2.2em;font-weight:900;color:"+nameC+"}"
   +".head .role{color:"+roleC+";font-weight:800;font-size:1.16em;margin-top:3px}"
   +".head .contact{color:#5b6675;margin-top:8px}.head .contact span{margin-inline-end:16px}"
   +(align?".head .contact span{margin:0 9px}":"")
   +".photo{width:100px;height:100px;border-radius:50%;border:3px solid "+c+";"
   +(align?"display:block;margin:0 auto 12px":"float:inline-end;margin-inline-start:18px")+"}";
 }
 function secRule(col,accC,w){
  return ".sec>h2{font-size:1.12em;color:"+col+";text-transform:"+(en?"uppercase":"none")+";letter-spacing:"+(en?".1em":"0")
   +";border-bottom:"+(w||2)+"px solid "+accC+";padding-bottom:5px;margin-bottom:11px}";
 }
 function secLabel(col){
  return ".sec{display:grid;grid-template-columns:132px 1fr;gap:20px;margin-top:"+(19*sp)+"px}"
   +".sec>h2{font-size:.88em;color:"+col+";text-transform:"+(en?"uppercase":"none")+";letter-spacing:"+(en?".1em":"0")+";padding-top:3px}";
 }
 function secCard(bg,bd,col){
  return ".sec{background:"+bg+";border:1.5px solid "+bd+";border-radius:16px;padding:14px 17px}"
   +".sec>h2{color:"+col+";font-size:1.14em;margin-bottom:10px}";
 }
 var chipOutline=".chip{border:1.5px solid "+c+"55;color:"+c+";border-radius:999px;padding:2px 12px;font-weight:700}";
 var chipFill=".chip{background:"+c+";color:#fff;border-radius:999px;padding:3px 13px;font-weight:700}";
 var chipSoft=".chip{background:"+c+"14;border:1px solid "+c+"33;color:"+c+";border-radius:8px;padding:2px 11px;font-weight:700}";
 var chipPlain=".chip{margin-inline-end:11px;font-weight:600}.chip::after{content:','}.chip:last-child::after{content:''}";
 function sideCss(bg,fg,accC,light){
  var sideW="33%",muted=light?"#5b6675":"#cbd5e1";
  return ".page{background:linear-gradient(to "+(en?"right":"left")+","+bg+" 0 "+sideW+",#fff "+sideW+")}"
   +".layout{display:grid;grid-template-columns:"+sideW+" 1fr;min-height:296mm}"
   +(en?"":".layout{direction:rtl}")
   +".side{color:"+fg+";padding:"+(14*sp)+"mm "+(8*sp)+"mm}.main{padding:"+(14*sp)+"mm "+(11*sp)+"mm}"
   +".side .photo{width:126px;height:126px;border-radius:50%;border:4px solid "+accC+";display:block;margin:0 auto 14px}"
   +".side h1{font-size:1.7em;text-align:center;font-weight:900}.side .role{text-align:center;color:"+accC+";font-weight:800;margin-top:4px}"
   +".side .contact{margin-top:16px;line-height:2;word-break:break-word}.side .contact div{margin-bottom:4px}"
   +".side .sec>h2{color:"+accC+";font-size:1.05em;border-bottom:1.5px solid "+(light?"#cbd5e1":"#ffffff44")+";padding-bottom:5px;margin-bottom:10px}"
   +".side .chip{display:block;margin:0 0 7px;font-weight:600}.side .chip::before{content:'▪ ';color:"+accC+"}"
   +".side .lang-level{color:"+muted+"}.side .langs{display:block}.side .lang{margin-bottom:7px}"
   +".side .entry-top{display:block}.side .entry-org{color:"+muted+"}.side .entry-date{color:"+accC+";display:block;margin-top:2px}"
   +".side .entry{margin-bottom:13px}.main .sec:first-child{margin-top:0}"
   +".main .sec>h2{color:"+(light?accC:bg)+";font-size:1.16em;margin-bottom:11px;border-bottom:2.5px solid "+accC+";padding-bottom:5px}"
   +"@media print{.layout{min-height:auto}}";
 }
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
 }else if(T==="ats2027"){
  css+="body{font-family:Arial,'IBM Plex Sans Arabic',Tahoma,sans-serif;color:#000}"
   +".pad{padding:14mm 16mm}"+plainHead("#000","#000",1,"1.5px solid #000")
   +".photo{display:none}"+secRule("#000","#000",1)
   +".entry-org{color:#000}.entry-date{color:#000}.lang-level{color:#000}"+chipPlain;
 }else if(T==="atsaccent"){
  css+="body{font-family:Arial,'IBM Plex Sans Arabic',Tahoma,sans-serif;color:#14202e}"
   +plainHead(c,c,0,"3px solid "+c)+".photo{display:none}"+secRule(c,c+"44",1.5)+chipPlain
   +".entry-date{color:"+c+"}";
 }else if(T==="hybrid"){
  css+=plainHead(c,acc,0,"")+".head{border-bottom:3px solid "+acc+";padding-bottom:12px}"
   +secRule(c,acc,2)+chipSoft+".sec-skills{background:"+c+"0d;border:1.5px solid "+c+"2b;border-radius:14px;padding:13px 16px}"
   +".sec-skills>h2{border-bottom:0;margin-bottom:7px;padding-bottom:0}";
 }else if(T==="techpro"){
  css+=bandHead("linear-gradient(120deg,"+c+",#06283f)","#fff",acc,"#c7e7f5",0)
   +".head{border-bottom:3px solid "+acc+"}"+secRule(c,acc,2)+chipSoft
   +".entry-date{color:"+c+";font-weight:800}.sec-projects .entry{background:#f4f9fc;border-inline-start:4px solid "+acc+";padding:10px 13px;border-radius:8px}";
 }else if(T==="boardroom"){
  css+=bandHead(c,"#fff",acc,"#d6d9e0",0)+".head{border-bottom:4px solid "+acc+"}"
   +secRule("#1a1d24",acc,2)+chipOutline.replace(c,"#1a1d24")+".entry-date{color:#8a6d2f}";
 }else if(T==="finance"){
  css+=plainHead(c,c,0,"2.5px solid "+c)+".photo{display:none}"+secRule(c,acc,1.5)+chipPlain
   +".entry{border-bottom:1px solid #e2e8f0;padding-bottom:8px}.entry:last-child{border-bottom:0}";
 }else if(T==="healthcare"){
  css+=plainHead(c,c,0,"")+".head{background:"+c+"12;border:1.5px solid "+c+"33;border-radius:18px;padding:18px 22px;margin-bottom:8px}"
   +".photo{float:none;margin:0}"+secRule(c,acc,2)+chipSoft;
 }else if(T==="engineering"){
  css+=plainHead("#111827",acc,0,"3px solid #111827")+secLabel(acc)+chipSoft
   +".entry-date{background:#111827;color:#fff;border-radius:6px;padding:1px 10px}";
 }else if(T==="academic"){
  css+="body{font-family:'Amiri',Georgia,'Times New Roman',serif;color:#232136}"
   +plainHead(c,c,1,"1.5px solid "+c)+".photo{display:none}"
   +".sec>h2{text-align:center;color:"+c+";font-size:1.2em;margin-bottom:11px;display:flex;align-items:center;gap:16px}"
   +".sec>h2::before,.sec>h2::after{content:'';flex:1;height:1px;background:"+c+"55}"+chipPlain;
 }else if(T==="legal"){
  css+="body{font-family:'Amiri',Georgia,serif;color:#2a1a1e}"
   +plainHead(c,acc,1,"4px double "+c)+secRule(c,acc,1.5)+chipPlain+".summary{text-align:center}";
 }else if(T==="sales"){
  css+=bandHead("linear-gradient(120deg,"+c+",#70163c)","#fff","#ffd9a8","#ffe4ef",26)
   +secCard("#fff7fa",c+"30",c)+chipFill+".entry-date{background:"+acc+"33;color:#7c4a03;border-radius:999px;padding:1px 11px}";
 }else if(T==="hr"){
  css+=plainHead(c,c,0,"")+".head{background:linear-gradient(120deg,"+c+"14,"+acc+"33);border-radius:18px;padding:18px 22px;margin-bottom:8px}"
   +".photo{float:none;margin:0}"+secRule(c,acc,2)+chipSoft;
 }else if(T==="hospitality"){
  css+=plainHead(c,acc,1,"1.5px solid "+acc)+secRule(c,acc,1.5)+chipOutline+".summary{text-align:center}";
 }else if(T==="gulf"){
  css+=bandHead("linear-gradient(135deg,"+c+",#04392a)","#fff",acc,"#d3e8dd",0)
   +".head{border-bottom:4px solid "+acc+"}"+secRule(c,acc,2)+chipOutline+".entry-date{color:#8a6d2f}";
 }else if(T==="euro"){
  css+=sideCss("#e8eefb","#1e293b",c,1);
 }else if(T==="nordic"){
  css+=".pad{padding:"+(19*sp)+"mm "+(20*sp)+"mm}"+plainHead("#111827","#6b7280",0,"")
   +".photo{display:none}.sec{margin-top:"+(22*sp)+"px}"
   +".sec>h2{font-size:.92em;color:#6b7280;text-transform:"+(en?"uppercase":"none")+";letter-spacing:"+(en?".14em":"0")+";margin-bottom:10px}"
   +chipPlain+".entry-org{color:#6b7280}";
 }else if(T==="swiss"){
  css+=plainHead("#111827",c,0,"4px solid #111827")+".photo{display:none}"+secLabel(c)+chipPlain
   +".entry-date{color:"+c+"}";
 }else if(T==="darkside"){
  css+=sideCss(c,"#fff",acc,0);
 }else if(T==="lightside"){
  css+=sideCss(c,"#1e293b",acc,1);
 }else if(T==="onepage"){
  css+="body{font-size:"+(fs*0.92)+"px;line-height:"+(en?1.42:1.6)+"}"
   +".pad{padding:10mm 12mm}"+plainHead(c,c,0,"2.5px solid "+c)+".photo{display:none}"
   +".head h1{font-size:1.9em}.sec{margin-top:10px}"+secRule(c,c+"55",1.5)
   +".entry{margin-bottom:7px}"+chipPlain;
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
 var tplDef=cvTpl();
 var showPhoto=s.showPhoto&&p.photo&&!tplDef.nophoto&&s.template!=="ats"&&s.template!=="international";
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
 if(s.template==="sidebar"||tplDef.layout==="side"){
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
  if(s.template==="executive"||s.template==="creative"||s.template==="corporate"||tplDef.layout==="band")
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
 else if(t.layout==="band")inner='<div style="height:26px;background:'+c+';border-bottom:3px solid '+a+'"></div>';
 else if(t.layout==="side")inner='<div style="position:absolute;inset-inline-start:0;top:0;bottom:0;width:34%;background:'+c+'"></div><div style="position:absolute;inset-inline-start:8%;top:8px;width:18px;height:18px;border-radius:50%;background:'+a+'"></div>';
 else if(t.nophoto)inner='<div style="height:8px;width:45%;background:'+c+';margin:10px auto"></div><div style="height:2px;background:'+a+';margin:6px 10px"></div>';
 else inner='<div style="height:9px;width:50%;background:'+c+';margin:11px auto"></div><div style="height:4px;border-top:3px double '+c+';margin:4px 12px"></div>';
 var lines='<div style="padding:8px 10px">'+[92,78,85,60].map(function(w){
   return '<div style="height:4px;background:#d7dee6;border-radius:9px;margin-bottom:6px;width:'+w+'%"></div>';}).join("")+"</div>";
 if(t.layout==="side")lines='<div style="position:absolute;inset-inline-start:40%;top:10px;inset-inline-end:10px">'
   +[92,78,85,60].map(function(w){return '<div style="height:4px;background:#d7dee6;border-radius:9px;margin-bottom:6px;width:'+w+'%"></div>';}).join("")+"</div>";
 return '<div class="sw">'+inner+lines+"</div>";
}

function cvPhotoHidden(s){
 var t=cvTpl();
 return !!(t.nophoto||s.template==="ats"||s.template==="international");
}
function cvPhotoNoteHtml(s){
 var p=s.personal;
 if(!p.photo)return '<p class="cv-note">الصورة اختيارية — هتظهر في التصاميم اللي بتدعمها وتنزل معاك في PDF و DOCX.</p>';
 if(cvPhotoHidden(s))return '<p class="cv-note" style="color:#b45309;font-weight:700">التصميم ده آمن للفرز فبيخفي الصورة — صورتك محفوظة، اختار تصميم تاني لو عايزها تظهر وتنزل في الملف.</p>';
 if(!s.showPhoto)return '<p class="cv-note" style="color:#b45309;font-weight:700">الصورة مخفية من اختيار «إظهار الصورة» — فعّله عشان تظهر وتنزل في الملف.</p>';
 return '<p class="cv-note" style="color:#0b6e5d;font-weight:700">الصورة هتظهر في التصميم ده وتنزل معاك في PDF و DOCX ✓</p>';
}
function cvPhotoRowHtml(s,surface){
 var p=s.personal;
 return '<div class="cv-photo-row">'
  +(p.photo?'<img src="'+p.photo+'" alt="صورتك">':"")
  +'<label class="btn ghost" style="cursor:pointer">'+(p.photo?"غيّر الصورة":"أضف صورة")+' (اختياري)'
  +'<input type="file" class="cv-photo-input" accept="image/jpeg,image/png,image/webp,image/*" style="display:none"></label>'
  +(p.photo?'<button type="button" class="cv-mini danger" data-act="delphoto">احذف الصورة</button>':"")
  +(surface?"":'<label class="cv-check"><input type="checkbox" data-bind="showPhoto" '+(s.showPhoto?"checked":"")+'> إظهار الصورة في السيرة</label>')
  +"</div>"+cvPhotoNoteHtml(s);
}

var cvAdvancedOpen=false;
function cvEditorHtml(){
 var s=cvState,p=s.personal;
 var quick='<div class="cv-card" id="cv-quick" style="border:2px solid var(--accent)">'
  +'<h3>اكتب كل معلوماتك هنا… والذكاء الاصطناعي هيقسمها ويظبطها</h3>'
  +'<p class="cv-sub">اكتب بكلامك العادي: اسمك، شغلك، خبراتك، تعليمك، مهاراتك، لغاتك، شهاداتك — '
  +'أو الصق سيرتك القديمة كلها. الذكاء هيقسمها لأقسام مظبوطة ويعبّي السيرة تلقائيًا، وتشوف النتيجة على طول.</p>'
  +'<div class="cv-grid">'+cvField("كل معلوماتك في مكان واحد","__freetext",s.__freetext||"",
     "مثال: أنا أحمد محمد، محاسب من القاهرة، خبرة 7 سنين في شركة… معايا بكالوريوس تجارة، بعرف Excel و SAP، إنجليزي جيد جدًا، تليفوني 0100…","textarea",true)+"</div>"
  +'<div style="height:11px"></div><div class="actions">'
  +'<button type="button" class="btn" data-ai="extract" style="font-size:1.05rem;padding:13px 26px">✨ قسّمها وعبّي سيرتي تلقائيًا</button></div>'
  +'<p class="cv-note">النص بيتبعت لخدمة الذكاء الاصطناعي بس عشان يتقسم ويتظبط. مش هنخترع خبرات مش عندك، '
  +'وتقدر تراجع وتعدّل أي حاجة بعدها من «تعديل يدوي متقدم» تحت.</p>'
  +'<div class="cv-ai-out" id="cvAiOut"><div class="tx" id="cvAiTx"></div>'
  +'<div class="actions" style="margin-top:11px">'
  +'<button type="button" class="btn ghost" id="cvAiUndoBtn">تراجع عن آخر تعديل</button>'
  +'<button type="button" class="btn ghost" id="cvAiClose">تمام، إغلاق</button></div></div></div>';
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
  +'<div style="height:12px"></div>'+cvPhotoRowHtml(s,false)+"</div>";
 var langTpl='<div class="cv-card" id="cv-template"><h3>٢) اللغة والقالب</h3>'
  +'<p class="cv-sub">بدّل القالب أو اللغة في أي وقت — بياناتك مش هتضيع.</p>'
  +'<div class="cv-lang-toggle">'
  +'<button type="button" data-act="lang" data-v="ar" class="'+(s.lang==="ar"?"on":"")+'">عربي (يمين لشمال)</button>'
  +'<button type="button" data-act="lang" data-v="en" class="'+(s.lang==="en"?"on":"")+'">English (LTR)</button></div>'
  +'<div class="cv-tpls" style="max-height:430px;overflow:auto;padding:4px">'
  +CV_TEMPLATES.map(function(t){
    return '<button type="button" class="cv-tpl '+(s.template===t.id?"on":"")+'" data-act="tpl" data-v="'+t.id+'">'
     +cvTplSwatch(t)+"<b>"+esc(t.ar)+"</b><small>"+esc(t.en)+" — "+esc(t.desc)+"</small></button>";
   }).join("")
  +"</div>"+cvPhotoRowHtml(s,true)+"</div>";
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
  +'<p class="cv-sub">أي زر هنا نتيجته بتتعبّى في سيرتك تلقائيًا على طول، وتشوفها في المعاينة. '
  +'لو معجبتكش، زر التراجع بيرجع اللي قبلها. ومش هنخترع خبرات مش عندك.</p>'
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
  +'</div>';
 var manage='<div class="cv-card"><h3>بياناتك وخصوصيتك</h3>'
  +'<p class="cv-sub">الحفظ التلقائي على جهازك فقط (متصفحك) — مش بيتبعت لخادم. الصورة كمان على جهازك.</p>'
  +'<div class="actions"><button type="button" class="btn ghost" data-act="sample">عبّي بيانات تجريبية للتجربة</button>'
  +'<button type="button" class="btn ghost" data-act="clear">امسح كل بياناتي وابدأ من جديد</button></div></div>';
 var advanced='<div class="cv-card" style="text-align:center">'
  +'<button type="button" class="btn ghost" data-act="advanced">'
  +(cvAdvancedOpen?"إخفاء التعديل اليدوي المتقدم ▲":"تعديل يدوي متقدم (اختياري) ▼")+"</button>"
  +'<p class="cv-note" style="margin-top:8px">كل خانات الأقسام وأزرار الذكاء الإضافية مستخبية هنا — '
  +'افتحها بس لو عايز تعدّل حاجة بإيدك.</p></div>'
  +'<div id="cvAdvanced" style="display:'+(cvAdvancedOpen?"block":"none")+'">'
  +personal+sections+customize+ai+manage+"</div>";
 return quick+langTpl+advanced;
}

function cvAppHtml(){
 return '<div class="cvapp" id="cvApp">'
  +'<div class="cv-steps">'
  +'<button type="button" data-goto="cv-quick"><b>١</b>اكتب معلوماتك</button>'
  +'<button type="button" data-goto="cv-template"><b>٢</b>اختار التصميم</button>'
  +'<button type="button" data-goto="cv-preview"><b>٣</b>النتيجة والتحميل</button></div>'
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
 document.querySelectorAll(".cv-photo-input").forEach(function(inp){
  inp.addEventListener("change",function(){
   var f=inp.files&&inp.files[0];if(!f)return;
   function done(src,w,h){
    var side=Math.min(w,h),out=Math.min(480,side);
    var cv=document.createElement("canvas");cv.width=out;cv.height=out;
    cv.getContext("2d").drawImage(src,(w-side)/2,(h-side)/2,side,side,0,0,out,out);
    cvState.personal.photo=cv.toDataURL("image/jpeg",0.87);
    cvState.showPhoto=true;
    cvRefresh(true);
    toast(cvPhotoHidden(cvState)?"اتحفظت صورتك — بس التصميم الحالي آمن للفرز وبيخفيها":"اتضافت صورتك وهتنزل معاك في PDF و DOCX ✓");
   }
   function fallback(){
    var img=new Image(),url=URL.createObjectURL(f);
    img.onload=function(){done(img,img.naturalWidth,img.naturalHeight);URL.revokeObjectURL(url);};
    img.onerror=function(){URL.revokeObjectURL(url);showError("تعذّرت قراءة الصورة دي — جرّب صورة JPG أو PNG تانية.");};
    img.src=url;
   }
   if(window.createImageBitmap){
    createImageBitmap(f,{imageOrientation:"from-image"}).then(function(bm){done(bm,bm.width,bm.height);})
     .catch(function(){fallback();});
   }else fallback();
  });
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
  if(e.target.id==="cvAiClose"){$("cvAiOut").className="cv-ai-out";return;}
  if(e.target.id==="cvAiUndoBtn"){
   if(cvAiUndo){cvState=JSON.parse(cvAiUndo);cvAiUndo=null;cvRefresh(true);
    $("cvAiTx").textContent="رجعنا للي قبل آخر تعديل ذكاء اصطناعي ✓";}
   return;
  }
  var btn=e.target.closest("[data-act]");if(!btn)return;
  var act=btn.getAttribute("data-act"),sec=btn.getAttribute("data-sec"),
      i=Number(btn.getAttribute("data-i")),v=btn.getAttribute("data-v");
  if(act==="tpl"){
   if(v==="international"&&cvState.lang!=="en"){cvState.__langBeforeIntl=cvState.lang;cvState.lang="en";}
   else if(v!=="international"&&cvState.__langBeforeIntl){cvState.lang=cvState.__langBeforeIntl;cvState.__langBeforeIntl="";}
   cvState.template=v;
   cvRefresh(true);
  }else if(act==="lang"){cvState.lang=v;cvRefresh(true);}
  else if(act==="color"){cvState.color=v;cvRefresh(true);}
  else if(act==="colorreset"){cvState.color="";cvRefresh(true);}
  else if(act==="advanced"){cvAdvancedOpen=!cvAdvancedOpen;cvRefresh(true);
   if(cvAdvancedOpen){var av=$("cvAdvanced");if(av)av.scrollIntoView({behavior:"smooth",block:"start"});}}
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
  return "أنت خبير سير ذاتية و ATS. قارن السيرة التالية بوصف الوظيفة ورد بـJSON فقط (من غير أي نص بره الـJSON) بالشكل ده:\n"
   +'{\"summary\":\"نبذة مهنية محسّنة لهذه الوظيفة من بيانات السيرة فقط، 3-5 أسطر بال'+langName+'\",'
   +'\"keywords\":[\"كلمات مفتاحية من الوصف موجودة فعلًا في خبرة صاحب السيرة\"],'
   +'\"gaps\":[\"نواقص حقيقية ينتبه لها قبل التقديم — لا تقترح خبرات لا يملكها\"]}\n\n'
   +"السيرة:\n"+cvPlainText(s)+"\n\nوصف الوظيفة:\n"+job+"\n"+CV_AI_GUARD;
 }
 if(kind==="extract"){
  var free=(s.__freetext||"").trim();
  if(free.length<30)throw "اكتب معلوماتك الأول في المربع اللي فوق — الاسم والشغل والخبرة والتعليم والمهارات، بكلامك العادي.";
  return "أنت خبير سير ذاتية. المستخدم كتب كل معلوماته بكلام حر تحت. قسّمها ونظّمها واصقل صياغتها مهنيًا "
   +"(نقاط خبرة قوية تبدأ بأفعال، نبذة مهنية 3-5 أسطر لو تقدر تستنتجها من كلامه) ورد بـJSON فقط "
   +"(من غير أي نص بره الـJSON) بالشكل ده بالضبط:\n"
   +'{\"lang\":\"ar أو en حسب لغة كلامه الغالبة\",'
   +'\"personal\":{\"name\":\"\",\"title\":\"المسمى الوظيفي المستهدف\",\"email\":\"\",\"phone\":\"\",\"city\":\"\",\"linkedin\":\"\",\"portfolio\":\"\"},'
   +'\"summary\":\"\",'
   +'\"experience\":[{\"role\":\"\",\"org\":\"\",\"start\":\"\",\"end\":\"\",\"current\":false,\"desc\":\"كل إنجاز أو مسؤولية في سطر منفصل\\nبينهم\\n\"}],'
   +'\"education\":[{\"degree\":\"\",\"org\":\"\",\"start\":\"\",\"end\":\"\",\"desc\":\"\"}],'
   +'\"projects\":[{\"name\":\"\",\"link\":\"\",\"desc\":\"\"}],'
   +'\"skillsTech\":\"مهارات تقنية مفصولة بفواصل\",\"skillsSoft\":\"مهارات شخصية مفصولة بفواصل\",'
   +'\"languages\":[{\"name\":\"\",\"level\":\"ممتاز أو جيد جدًا أو جيد أو متوسط أو أساسي\"}],'
   +'\"certificates\":[{\"name\":\"\",\"org\":\"\",\"year\":\"\"}],'
   +'\"courses\":[{\"name\":\"\",\"org\":\"\",\"year\":\"\"}],'
   +'\"achievements\":\"كل إنجاز في سطر\"}\n'
   +"اكتب المحتوى بنفس لغة المستخدم الغالبة. أي معلومة مش موجودة في كلامه سيبها فاضية أو قائمة فاضية. "
   +"التواريخ زي ما ذكرها. رتّب الخبرات من الأحدث للأقدم لو التواريخ واضحة.\n\nكلام المستخدم:\n"+free+"\n"+CV_AI_GUARD;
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
   +" ورد بـJSON فقط (من غير أي نص بره الـJSON) بنفس الشكل ده بالضبط:\n"
   +'{\"personal\":{\"name\":\"\",\"title\":\"\",\"city\":\"\"},\"summary\":\"\",'
   +'\"experience\":[{\"role\":\"\",\"org\":\"\",\"desc\":\"كل نقطة في سطر\\n\"}],'
   +'\"education\":[{\"degree\":\"\",\"org\":\"\",\"desc\":\"\"}],'
   +'\"projects\":[{\"name\":\"\",\"desc\":\"\"}],'
   +'\"skillsTech\":\"مفصولة بفواصل\",\"skillsSoft\":\"مفصولة بفواصل\",'
   +'\"languages\":[{\"name\":\"\",\"level\":\"\"}],'
   +'\"certificates\":[{\"name\":\"\",\"org\":\"\"}],'
   +'\"courses\":[{\"name\":\"\",\"org\":\"\"}],'
   +'\"achievements\":\"كل إنجاز في سطر\"}\n'
   +"حافظ على نفس عدد العناصر ونفس ترتيبها في كل قائمة. اترك البريد والروابط وأرقام الهاتف بره الترجمة أصلًا:\n"
   +cvPlainText(s)+"\n"+CV_AI_GUARD;
 }
 throw "طلب غير معروف.";
}
var cvAiUndo=null;
function cvGotoResult(){
 var pv=$("cv-preview");
 if(pv)setTimeout(function(){pv.scrollIntoView({behavior:"smooth",block:"start"});},120);
}
function cvRunAi(kind,btn){
 var prompt;
 try{prompt=cvAiPrompt(kind);}catch(err){showError(err);return;}
 var out=$("cvAiOut"),tx=$("cvAiTx");
 out.className="cv-ai-out show";
 tx.textContent=kind==="extract"
  ?"الذكاء الاصطناعي بيقسم معلوماتك ويظبطها ويعبّي سيرتك… ثواني وتشوف النتيجة."
  :"جاري التفكير بالذكاء الاصطناعي… ممكن ياخد ثواني.";
 var undoBtn=$("cvAiUndoBtn");if(undoBtn)undoBtn.style.display="none";
 btn.disabled=true;
 var ctrl=(typeof AbortController!=="undefined")?new AbortController():null;
 var timer=ctrl?setTimeout(function(){ctrl.abort();},90000):null;
 aiPost(prompt,ctrl?ctrl.signal:null)
 .then(function(res){return res.text().then(function(body){
   var data=null;try{data=JSON.parse(body);}catch(e){}
   if(!res.ok)throw new Error(aiFail(res.status,data&&(data.error||data.message)));
   var text=data&&typeof data.text==="string"?data.text.trim():"";
   if(!text)throw new Error("خدمة الذكاء رجّعت رد فاضي، جرّب تاني.");
   var apply=cvAiApplyFn(kind,text);
   if(apply){
    cvAiUndo=JSON.stringify(cvState);
    var note=apply();
    cvRefresh(true);
    var out2=$("cvAiOut"),tx2=$("cvAiTx");
    if(out2&&tx2){out2.className="cv-ai-out show";
     tx2.textContent="اتعبّت في سيرتك تلقائيًا ✓ شوف النتيجة تحت، وعدّل أي حاجة من «تعديل يدوي متقدم»."
      +(note?"\n\n"+note:"");}
    var ub=$("cvAiUndoBtn");if(ub)ub.style.display="";
    toast("اتعبّت سيرتك تلقائيًا ✓");
    cvGotoResult();
   }else{
    tx.textContent=text+"\n\n(النتيجة دي للمراجعة — ما اتطبقتش تلقائيًا عشان ما نبوّظش بياناتك.)";
   }
 });})
 .catch(function(err){
  var rbtn=document.createElement("button");rbtn.type="button";rbtn.className="btn";
  rbtn.textContent="جرّب تاني";rbtn.style.cssText="display:block;margin-top:10px";
  rbtn.addEventListener("click",function(){rbtn.remove();cvRunAi(kind,btn);});
  out.appendChild(rbtn);
  tx.textContent=(err&&err.name==="AbortError")
   ?"الخدمة أخدت وقت طويل ومردّتش، جرّب تاني."
   :(err&&err.message?err.message:"مش قادرين نوصل لخدمة الذكاء دلوقتي، تأكد من الإنترنت وجرّب تاني.");
 })
 .then(function(){btn.disabled=false;if(timer)clearTimeout(timer);});
}
function cvParseJsonLoose(text){
 var m=String(text||"").match(/\{[\s\S]*\}/);
 if(!m)return null;
 try{return JSON.parse(m[0]);}catch(e){}
 try{return JSON.parse(m[0].replace(/,\s*([}\]])/g,"$1"));}catch(e){return null;}
}
function cvStr(v,max){return typeof v==="string"?v.trim().slice(0,max||2000):"";}
function cvArr(v,max){return Array.isArray(v)?v.slice(0,max||12):[];}
function cvApplyExtracted(d){
 var s=cvState;
 if(d.lang==="ar"||d.lang==="en")s.lang=d.lang;
 var p=d.personal||{};
 ["name","title","email","phone","city","linkedin","portfolio"].forEach(function(k){
  var v=cvStr(p[k],200);if(v)s.personal[k]=v;
 });
 if(cvStr(d.summary,3000))s.summary=cvStr(d.summary,3000);
 var ex=cvArr(d.experience).map(function(e){return{role:cvStr(e&&e.role,200),org:cvStr(e&&e.org,200),
  start:cvStr(e&&e.start,40),end:cvStr(e&&e.end,40),current:!!(e&&e.current),desc:cvStr(e&&e.desc,4000)};})
  .filter(function(e){return(e.role+e.org+e.desc).trim();});
 if(ex.length)s.experience=ex;
 var ed=cvArr(d.education).map(function(e){return{degree:cvStr(e&&e.degree,200),org:cvStr(e&&e.org,200),
  start:cvStr(e&&e.start,40),end:cvStr(e&&e.end,40),desc:cvStr(e&&e.desc,2000)};})
  .filter(function(e){return(e.degree+e.org).trim();});
 if(ed.length)s.education=ed;
 var pr=cvArr(d.projects).map(function(e){return{name:cvStr(e&&e.name,200),link:cvStr(e&&e.link,300),
  desc:cvStr(e&&e.desc,2000)};}).filter(function(e){return(e.name+e.desc).trim();});
 if(pr.length)s.projects=pr;
 if(cvStr(d.skillsTech,1500))s.skillsTech=cvStr(d.skillsTech,1500);
 if(cvStr(d.skillsSoft,1500))s.skillsSoft=cvStr(d.skillsSoft,1500);
 var levels=["ممتاز","جيد جدًا","جيد","متوسط","أساسي"];
 var lg=cvArr(d.languages).map(function(e){
  var lv=cvStr(e&&e.level,40);
  if(levels.indexOf(lv)<0)lv=/native|fluent|ممتاز/i.test(lv)?"ممتاز":/good|جيد/i.test(lv)?"جيد":"جيد جدًا";
  return{name:cvStr(e&&e.name,80),level:lv};}).filter(function(e){return e.name;});
 if(lg.length)s.languages=lg;
 ["certificates","courses"].forEach(function(k){
  var arr=cvArr(d[k]).map(function(e){return{name:cvStr(e&&e.name,200),org:cvStr(e&&e.org,200),
   year:cvStr(e&&e.year,40)};}).filter(function(e){return e.name;});
  if(arr.length)s[k]=arr;
 });
 if(cvStr(d.achievements,3000))s.achievements=cvStr(d.achievements,3000);
}
function cvAiApplyFn(kind,text){
 var s=cvState;
 if(kind==="summary")return function(){s.summary=text.trim();};
 if(kind==="extract"){
  var d=cvParseJsonLoose(text);
  if(!d||typeof d!=="object")return null;
  return function(){cvApplyExtracted(d);};
 }
 if(kind==="tailor"){
  var td=cvParseJsonLoose(text);
  if(!td)return null;
  return function(){
   if(cvStr(td.summary,3000))s.summary=cvStr(td.summary,3000);
   var cur=cvSplitList(s.skillsTech);
   cvArr(td.keywords,30).forEach(function(x){x=cvStr(x,80);
    if(x&&cur.indexOf(x)<0)cur.push(x);});
   s.skillsTech=cur.join(s.lang==="en"?", ":"، ");
   var gaps=cvArr(td.gaps,10).map(function(g){return cvStr(g,300);}).filter(Boolean);
   return gaps.length?"انتبه قبل التقديم:\n"+gaps.map(function(g){return"• "+g;}).join("\n"):"";
  };
 }
 if(kind==="translate"){
  var tr=cvParseJsonLoose(text);
  if(!tr)return null;
  return function(){
   var p=tr.personal||{};
   if(cvStr(p.name,200))s.personal.name=cvStr(p.name,200);
   if(cvStr(p.title,200))s.personal.title=cvStr(p.title,200);
   if(cvStr(p.city,200))s.personal.city=cvStr(p.city,200);
   if(cvStr(tr.summary,3000))s.summary=cvStr(tr.summary,3000);
   function mergeList(key,fields){
    cvArr(tr[key]).forEach(function(e,i){
     if(!s[key][i])return;
     fields.forEach(function(f){var v=cvStr(e&&e[f],4000);if(v)s[key][i][f]=v;});
    });
   }
   mergeList("experience",["role","org","desc"]);
   mergeList("education",["degree","org","desc"]);
   mergeList("projects",["name","desc"]);
   mergeList("languages",["name","level"]);
   mergeList("certificates",["name","org"]);
   mergeList("courses",["name","org"]);
   if(cvStr(tr.skillsTech,1500))s.skillsTech=cvStr(tr.skillsTech,1500);
   if(cvStr(tr.skillsSoft,1500))s.skillsSoft=cvStr(tr.skillsSoft,1500);
   if(cvStr(tr.achievements,3000))s.achievements=cvStr(tr.achievements,3000);
   s.lang=s.lang==="en"?"ar":"en";
  };
 }
 if(kind==="improve"||kind==="proof"){
  var parts=text.split(/\n\s*---\s*\n/).map(function(x){return x.trim();}).filter(Boolean);
  var targets=[];
  if(kind==="proof"&&(s.summary||"").trim())targets.push("summary");
  s.experience.forEach(function(e,i){if((e.desc||"").trim())targets.push(i);});
  if(!parts.length||!targets.length)return null;
  return function(){
   var n=Math.min(parts.length,targets.length);
   for(var j=0;j<n;j++){
    if(targets[j]==="summary")s.summary=parts[j];else s.experience[targets[j]].desc=parts[j];
   }
   return parts.length!==targets.length
    ?"ملحوظة: اتطبق "+n+" من "+targets.length+" أقسام — راجع الباقي يدويًا.":"";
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
   return text;
  };
 }
 return null;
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
 var tplDef=cvTpl();
 var docxPhoto=(s.showPhoto&&p.photo&&!tplDef.nophoto&&s.template!=="ats"&&s.template!=="international"
  &&p.photo.indexOf("data:image/jpeg;base64,")===0)?p.photo.split(",")[1]:"";
 function photoPara(){
  var emu=1005840;
  return '<w:p><w:pPr>'+(en?"":"<w:bidi/>")+'<w:jc w:val="center"/><w:spacing w:after="140"/></w:pPr><w:r><w:drawing>'
   +'<wp:inline xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" distT="0" distB="0" distL="0" distR="0">'
   +'<wp:extent cx="'+emu+'" cy="'+emu+'"/><wp:docPr id="1" name="Photo"/>'
   +'<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">'
   +'<a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">'
   +'<pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">'
   +'<pic:nvPicPr><pic:cNvPr id="0" name="photo.jpg"/><pic:cNvPicPr/></pic:nvPicPr>'
   +'<pic:blipFill><a:blip r:embed="rIdPhoto" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/>'
   +'<a:stretch><a:fillRect/></a:stretch></pic:blipFill>'
   +'<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="'+emu+'" cy="'+emu+'"/></a:xfrm>'
   +'<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>'
   +'</pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>';
 }
 var body=(docxPhoto?photoPara():"")+para(p.name,{bold:true,size:40,align:"center",color:color,after:30});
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
  +(docxPhoto?'<Default Extension="jpg" ContentType="image/jpeg"/>':"")
  +'<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
 zip.file("_rels/.rels",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
  +'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
  +'<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
 if(docxPhoto){
  zip.file("word/_rels/document.xml.rels",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
   +'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
   +'<Relationship Id="rIdPhoto" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/photo.jpg"/></Relationships>');
  zip.file("word/media/photo.jpg",docxPhoto,{base64:true});
 }
 zip.file("word/document.xml",documentXml);
 return zip.generateAsync({type:"blob",
  mimeType:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
}
CUSTOM_RUN.cv=runCv;
