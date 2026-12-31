"use strict";
/* ---------- helpers ---------- */
function $(id){return document.getElementById(id);}
function num(v){var n=parseFloat(String(v).replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d);}).replace(/,/g,"."));return isNaN(n)?null:n;}
function fmt(n,d){if(n===null||n===undefined||!isFinite(n))return "—";if(d===undefined)d=(Math.abs(n)>=1000||Number.isInteger(n))?0:2;return n.toLocaleString("ar-EG-u-nu-latn",{minimumFractionDigits:0,maximumFractionDigits:d});}
function rows(list){return "<table>"+list.map(function(r){return "<tr><td>"+r[0]+"</td><td>"+r[1]+"</td></tr>";}).join("")+"</table>";}
function big(t){return '<div class="big">'+t+"</div>";}
function note(t){return '<div class="note">'+t+"</div>";}
function need(v,label){if(v===null)throw "من فضلك دخّل قيمة صحيحة في خانة «"+label+"».";return v;}
function pos(v,label){need(v,label);if(v<0)throw "قيمة «"+label+"» ما ينفعش تكون سالبة.";return v;}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
function gcd(a,b){return b?gcd(b,a%b):a;}

var CATS=[
 {id:"ai",name:"أدوات الذكاء الاصطناعي",desc:"مساعد ذكي، مترجم ومصحح لغوي",icon:'<path d="M12 3l1.7 4.6L18 9l-4.3 1.4L12 15l-1.7-4.6L6 9l4.3-1.4z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/><path d="M5 16l.6 1.6L7.2 18.2l-1.6.6L5 20.4l-.6-1.6L2.8 18.2l1.6-.6z"/>'},
 {id:"money",name:"مال وأدوات إسلامية",desc:"زكاة وميراث ومواقيت صلاة وقبلة وأسعار ذهب",icon:'<path d="M3 7a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v2"/><path d="M3 7v10a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2z"/><circle cx="16.5" cy="14" r="1" fill="currentColor"/>'},
 {id:"time",name:"حاسبات: تواريخ ووحدات وصحة",desc:"العمر والهجري، تحويل الوحدات، السعرات و BMI",icon:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>'},
 {id:"media",name:"وسائط ونصوص يومية",desc:"صور وفيديو وصوت ونصوص و QR وباركود",icon:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'},
 
 {id:"pdf",name:"مستندات و PDF وبيانات",desc:"تحرير وتنظيم وتحويل ومقارنة PDF، و Excel و CSV و Word",icon:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>'},
 {id:"data",name:"بيانات و Excel",desc:"تنظيف ودمج وتحليل Excel و CSV وتحويل البيانات",icon:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/>'},
 {id:"video",name:"فيديو وصوت",desc:"قص فيديو ولقطات وتحويل صيغ، تعديل ودمج صوت، تسجيل ونطق وكتابة بالصوت",icon:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>'},
 {id:"web",name:"إنترنت ومواقع وتقنية",desc:"SEO وروابط وكلمات سر وأدوات مطورين",icon:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>'},
 {id:"business",name:"أعمال وسيرة ذاتية",desc:"سيرة ذاتية وتحليل ATS وخطابات تقديم وأدوات شغل",icon:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 3-3h0a3 3 0 0 1 3 3v2M3 13h18"/>'},
 {id:"advanced",name:"أدوات متقدمة ونادرة بالعربي",desc:"حسابات متخصصة صعب تلاقيها بالعربي",icon:'<path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/>'}
];
function catIcon(id){var c=CATS.filter(function(x){return x.id===id;})[0];return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(c?c.icon:"")+"</svg>";}

var F={
 n:function(k,label,ph,def){return{k:k,label:label,type:"number",ph:ph||"",def:def};},
 t:function(k,label,ph){return{k:k,label:label,type:"text",ph:ph||""};},
 ta:function(k,label,ph){return{k:k,label:label,type:"textarea",ph:ph||"",wide:true};},
 d:function(k,label){return{k:k,label:label,type:"date"};},
 s:function(k,label,opts){return{k:k,label:label,type:"select",opts:opts};}
};

/* --- result delivery that survives browsers refusing blob: navigation ---
   Samsung Internet answers blob: download anchors with «البروتوكول غير
   مدعوم» (protocol not supported) even when nothing intercepts the blob,
   so on Samsung results are delivered without ever navigating to blob: —
   data: URL for reasonably sized files, Web Share with a real File for
   large ones, honest guidance when neither is available. */
var DATA_URL_MAX=16*1024*1024;
function isSamsungBrowser(){return /SamsungBrowser/i.test(navigator.userAgent||"");}
function blobToDataUrl(blob){
  return new Promise(function(resolve,reject){
    var r=new FileReader();
    r.onload=function(){resolve(r.result);};
    r.onerror=function(){reject(r.error||new Error("read"));};
    r.readAsDataURL(blob);
  });
}
function canShareFile(blob,name){
  try{
    return !!(navigator.canShare&&navigator.share&&
      navigator.canShare({files:[new File([blob],name,
        {type:blob.type||"application/octet-stream"})]}));
  }catch(e){return false;}
}
function shareFile(blob,name){
  return navigator.share({files:[new File([blob],name,
    {type:blob.type||"application/octet-stream"})],title:name});
}
function shareOrGuide(blob,name){
  var guide="المتصفح ده مش بيدعم حفظ الملفات الكبيرة من الأدوات — افتح الصفحة في Chrome وجرّب تاني، الملف هيتنزّل على طول.";
  if(canShareFile(blob,name)){
    shareFile(blob,name).catch(function(e){
      if(e&&e.name==="AbortError")return;
      toast(guide);
    });
  }else toast(guide);
}
function anchorDownload(href,name){
  var a=document.createElement("a");a.href=href;a.download=name;
  document.body.appendChild(a);a.click();a.remove();
}
function downloadBlobSafe(blob,name){
  if(isSamsungBrowser()){
    if(blob.size<=DATA_URL_MAX){
      blobToDataUrl(blob).then(function(u){anchorDownload(u,name);})
        .catch(function(){shareOrGuide(blob,name);});
    }else shareOrGuide(blob,name);
    return;
  }
  var url=URL.createObjectURL(blob);
  var a=document.createElement("a");a.href=url;a.download=name;
  document.body.appendChild(a);
  if(!("download" in a)){
    /* no download-attribute support: open the blob so the user can save it */
    window.open(url,"_blank");
  }else{
    a.click();
  }
  a.remove();
  /* keep the URL alive well past slow download starts */
  setTimeout(function(){URL.revokeObjectURL(url);},120000);
}
function downloadBlob(blob,name){return downloadBlobSafe(blob,name);}
/* Phase 2: auto-processed file tools show the result with a download
   button instead of auto-downloading (no surprise/large/multi downloads);
   delivery goes through downloadBlobSafe (Samsung data:/share paths). */
function iqShowDownloadResult(html,blob,name,label){
  showResult(html+'<button type="button" class="btn" id="iqDlResult" style="margin-top:14px">'
    +(label||L("نزّل النتيجة","Download result"))+" ("+fmtSize(blob.size)+")</button>");
  var b=$("iqDlResult");
  if(b)b.addEventListener("click",function(){downloadBlobSafe(blob,name);});
}
function loadImage(file){
  return new Promise(function(resolve,reject){
    var url=URL.createObjectURL(file),img=new Image();
    img.onload=function(){resolve({img:img,url:url});};
    img.onerror=function(){URL.revokeObjectURL(url);reject(new Error("bad image"));};
    img.src=url;
  });
}
function canvasBlob(canvas,type,q){
  return new Promise(function(resolve){canvas.toBlob(resolve,type,q);});
}
function needPdfLib(){
  if(typeof PDFLib==="undefined")throw "مكتبة PDF لسه بتحمّل، استنى ثواني وجرّب تاني.";
}
function xmlEsc(t){return String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;")
  .replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
var TOOLS=[{"id": "zakat", "cat": "money", "title": "حاسبة زكاة المال", "desc": "احسب زكاة مالك (2.5%) واعرف هل بلغ النصاب الشرعي (85 جرام ذهب خالص)، بتحويل سعر جرام عيار 21 لما يعادله خالصاً.", "kw": "زكاة المال نصاب ذهب صدقة", "hot": 1}, {"id": "age", "cat": "time", "title": "حاسبة العمر بالظبط", "desc": "احسب عمرك بالسنين والشهور والأيام، واعرف عيد ميلادك الجاي فاضل عليه قد إيه.", "kw": "حساب العمر سنك كام سنة عيد ميلاد", "hot": 1}, {"id": "datediff", "cat": "time", "title": "الفرق بين تاريخين", "desc": "احسب عدد الأيام والأسابيع والشهور بين أي تاريخين.", "kw": "فرق بين تاريخين عدد الايام مدة"}, {"id": "hijri", "cat": "time", "title": "تحويل ميلادي إلى هجري", "desc": "حوّل أي تاريخ ميلادي لما يقابله في التقويم الهجري (أم القرى).", "kw": "هجري ميلادي تحويل تاريخ اسلامي رمضان", "hot": 1}, {"id": "wordcount", "cat": "text", "title": "عدّاد الكلمات والحروف", "desc": "الصق أي نص واعرف عدد الكلمات والحروف والجمل ووقت القراءة والإلقاء بسرعة تختارها.", "kw": "عد كلمات حروف نص مقال وقت قراءة القاء فيديو سكريبت كلمات دقيقة", "hot": 1}, {"id": "cleantext", "cat": "text", "title": "تنظيف وتنسيق النص", "desc": "شيل المسافات الزيادة والسطور المكررة والفاضية من أي نص بضغطة واحدة.", "kw": "تنظيف نص مسافات زائدة سطور مكررة تنسيق"}, {"id": "password", "cat": "text", "title": "مولّد كلمات سر قوية", "desc": "اعمل كلمة سر عشوائية قوية بطول وأنواع حروف تختارها، بتتولد على جهازك بس.", "kw": "كلمة سر باسورد قوية مولد password", "hot": 1, "runLabel": "توليد كلمة مرور"}, {"id": "imgcompress", "cat": "media", "title": "ضغط الصور", "desc": "قلّل حجم أي صورة بجودة تتحكم فيها، ونزّلها على طول — من غير ما تترفع لأي موقع.", "kw": "ضغط صورة تقليل حجم jpg تصغير", "hot": 1, "custom": "image", "runLabel": "اضغط ونزّل"}, {"id": "imgresize", "cat": "media", "title": "تغيير مقاس وتحويل الصور", "desc": "غيّر أبعاد الصورة بالبكسل وحوّل بين JPG و PNG و WebP.", "kw": "تغيير مقاس صورة تحويل png jpg webp ابعاد", "custom": "image", "runLabel": "حوّل ونزّل"}, {"id": "qr", "cat": "media", "title": "عمل QR Code", "desc": "حوّل أي رابط أو نص أو رقم موبايل لكود QR تقدر تنزّله وتطبعه.", "kw": "qr كيو ار باركود رابط كود", "hot": 1, "custom": "qr", "runLabel": "اعمل الكود"}, {"id": "aspect", "cat": "media", "title": "حاسبة أبعاد ونسبة الشاشة", "desc": "اعرف نسبة العرض للارتفاع (16:9 وغيرها) والمقاس المناسب لأي صورة أو فيديو.", "kw": "ابعاد نسبة شاشة 16:9 فيديو صورة مقاس"}, {"id": "length", "cat": "units", "title": "تحويل الطول", "desc": "حوّل بين المتر والسنتيمتر والكيلومتر والبوصة والقدم والميل.", "kw": "تحويل طول متر قدم بوصة كيلومتر ميل", "hot": 1}, {"id": "weight", "cat": "units", "title": "تحويل الوزن", "desc": "حوّل بين الجرام والكيلو والطن والرطل والأوقية.", "kw": "تحويل وزن كيلو جرام رطل طن"}, {"id": "area", "cat": "units", "title": "تحويل المساحة (فدان وقيراط)", "desc": "حوّل بين الفدان والقيراط والسهم والمتر المربع والهكتار — للأراضي والشقق.", "kw": "مساحة فدان قيراط سهم متر مربع ارض", "hot": 1}, {"id": "temp", "cat": "units", "title": "تحويل الحرارة", "desc": "حوّل بين الدرجة المئوية والفهرنهايت والكلفن.", "kw": "حرارة مئوية فهرنهايت تحويل درجة"}, {"id": "speed", "cat": "units", "title": "تحويل السرعة", "desc": "حوّل بين كم/ساعة ومتر/ثانية وميل/ساعة وعقدة.", "kw": "سرعة كم ساعة ميل عقدة تحويل"}, {"id": "data", "cat": "units", "title": "تحويل حجم البيانات", "desc": "حوّل بين الكيلوبايت والميجا والجيجا والتيرا — للباقات والملفات.", "kw": "بيانات جيجا ميجا باقة انترنت حجم ملف"}, {"id": "volume", "cat": "units", "title": "تحويل الحجم والسعة", "desc": "حوّل بين اللتر والمليلتر والمتر المكعب والجالون.", "kw": "حجم لتر جالون متر مكعب سعة مياه"}, {"id": "bmi", "cat": "health", "title": "حاسبة مؤشر كتلة الجسم BMI", "desc": "اعرف تصنيف وزنك: نحافة، طبيعي، زيادة وزن أو سمنة، ونطاق الوزن الصحي لطولك.", "kw": "كتلة الجسم bmi وزن طول سمنة نحافة", "hot": 1}, {"id": "calories", "cat": "health", "title": "حاسبة السعرات اليومية", "desc": "اعرف جسمك بيحرق كام سعرة في اليوم، وهدفك للتخسيس أو التثبيت أو الزيادة.", "kw": "سعرات حرارية دايت تخسيس حرق bmr", "runLabel": "احسب السعرات"}, {"id": "water", "cat": "health", "title": "حاسبة احتياج الماء", "desc": "اعرف جسمك محتاج كام لتر ماء في اليوم حسب وزنك ونشاطك.", "kw": "ماء شرب لتر احتياج يومي ترطيب"}, {"id": "idealweight", "cat": "health", "title": "حاسبة الوزن المثالي", "desc": "اعرف نطاق وزنك المثالي حسب طولك ونوعك.", "kw": "وزن مثالي طول رشاقة"}, {"id": "inheritance", "cat": "advanced", "title": "حاسبة الميراث والمواريث", "desc": "قسّم تركة بين الزوج أو الزوجة والأب والأم والأبناء والبنات بالأنصبة الشرعية الشائعة.", "kw": "ميراث مواريث تركة تقسيم ورثة فرض نصيب", "hot": 1}, {"id": "zakatgold", "cat": "advanced", "title": "حاسبة زكاة الذهب والفضة بدقة", "desc": "احسب زكاة ذهبك بكل عياراته وفضتك، واعرف هل بلغت النصاب الشرعي.", "kw": "زكاة ذهب فضة عيار 21 24 نصاب جرام"}, {"id": "pressure", "cat": "advanced", "title": "تحويل الضغط", "desc": "حوّل بين البار و PSI والكيلوباسكال والأتموسفير ومتر عمود مياه.", "kw": "ضغط بار psi تحويل كيلوباسكال عمود مياه"}, {"id": "bodyfat", "cat": "advanced", "title": "حاسبة نسبة دهون الجسم", "desc": "قدّر نسبة دهون جسمك بمقاسات الوسط والرقبة (طريقة البحرية الأمريكية).", "kw": "دهون جسم نسبة قياسات وسط رقبة لياقة"}, {"id": "imgeditor", "cat": "media", "title": "محرر صور متقدم", "desc": "عدّل الإضاءة والتباين والتشبع، ودوّر واقلب الصورة، وعاين النتيجة قبل التنزيل.", "kw": "محرر صور تعديل فلاتر اضاءة تدوير قص", "hot": 1, "custom": "editor", "runLabel": "طبّق وعاين"}, {"id": "batchimg", "cat": "media", "title": "تحويل وضغط صور جماعي", "desc": "حوّل واضغط مجموعة صور مرة واحدة لصيغ JPG أو PNG أو WebP، ونزّلها كلها في ملف ZIP واحد.", "kw": "تحويل صور جماعي دفعة ضغط متعدد", "custom": "batch", "runLabel": "حوّل ونزّل الكل"}, {"id": "ocr", "cat": "media", "title": "استخراج نص من صورة OCR", "desc": "حوّل صورة مستند أو لقطة شاشة لنص عربي وإنجليزي قابل للنسخ. أول مرة تنزيل نموذج اللغة (~5.8 ميجا للغتين معاً) وبيتحفظ بعدها.", "kw": "ocr استخراج نص صورة قراءة مستند عربي انجليزي", "hot": 1, "custom": "ocr", "runLabel": "استخرج النص"}, {"id": "pdfmerge", "cat": "pdf", "title": "دمج ملفات PDF", "desc": "ادمج كذا ملف PDF في ملف واحد مرتب بنفس ترتيب اختيارك.", "kw": "دمج pdf تجميع ملفات", "hot": 1, "custom": "pdfmerge", "runLabel": "ادمج ونزّل"}, {"id": "pdfsplit", "cat": "pdf", "title": "تقسيم PDF واستخراج صفحات", "desc": "استخرج نطاق صفحات من أي ملف PDF في ملف جديد.", "kw": "تقسيم pdf استخراج صفحات قص", "custom": "pdfsplit", "runLabel": "استخرج ونزّل"}, {"id": "imgpdf", "cat": "pdf", "title": "تحويل صورة إلى PDF", "desc": "حوّل صورة أو مجموعة صور لملف PDF واحد جاهز للإرسال والطباعة.", "kw": "صورة الى pdf تحويل jpg pdf مستند", "custom": "imgpdf", "runLabel": "اعمل PDF ونزّله"}, {"id": "exceltool", "cat": "data", "title": "Excel و CSV: تنظيف وتحويل بيانات", "desc": "افتح ملف Excel أو CSV، نظّف الصفوف الفاضية والمكررة، ونزّل النتيجة CSV أو JSON.", "kw": "excel csv بيانات تنظيف تحويل جدول xlsx", "hot": 1, "custom": "excel", "runLabel": "عالج الملف"}, {"id": "cvbuilder", "cat": "business", "title": "مولد سيرة ذاتية CV احترافي", "desc": "10 قوالب احترافية مختلفة، عربي وإنجليزي، معاينة مباشرة ومساعد ذكاء اصطناعي، وتحميل PDF و DOCX.", "kw": "سيرة ذاتية cv وظيفة تقديم عمل ats قوالب", "hot": 1, "custom": "cv", "runLabel": "المعاينة والتحميل"}, {"id": "zakattotal", "cat": "advanced", "title": "حاسبة زكاة شاملة", "desc": "زكاة كل أموالك: نقد وذهب وفضة وبضاعة ومبالغ ليك عند الناس، بعد خصم التزاماتك المستحقة.", "kw": "زكاة شاملة مال ذهب بضاعة عروض تجارة"}, {"id": "hijritogreg", "cat": "time", "title": "تحويل هجري إلى ميلادي", "desc": "حوّل أي تاريخ هجري لما يقابله بالميلادي بدقة تقويم أم القرى.", "kw": "هجري الى ميلادي تحويل تاريخ"}, {"id": "extract", "cat": "text", "title": "استخراج إيميلات وأرقام وروابط من نص", "desc": "الصق أي نص طويل واستخرج منه الإيميلات وأرقام الموبايل والروابط من غير تكرار.", "kw": "استخراج ايميلات ارقام موبايل روابط نص بيانات", "hot": 1}, {"id": "sortlines", "cat": "text", "title": "ترتيب السطور وإزالة التكرار", "desc": "رتّب أي قائمة أبجدياً أو رقمياً أو بالطول، وشيل المكرر منها.", "kw": "ترتيب سطور قائمة ابجدي ازالة تكرار فرز"}, {"id": "csvjson", "cat": "data", "title": "تحويل CSV إلى JSON والعكس", "desc": "حوّل بيانات CSV لJSON جاهز للبرمجة، أو العكس، من غير ما ترفع ملفات.", "kw": "csv json تحويل بيانات برمجة"}, {"id": "goldcalc", "cat": "money", "title": "حاسبة سعر الذهب والمصنعية", "desc": "احسب سعر قطعة ذهب بأي عيار من سعر جرام عيار 21، مع المصنعية والدمغة.", "kw": "ذهب عيار 21 18 24 مصنعية سعر جرام شبكة", "hot": 1}, {"id": "findreplace", "cat": "text", "title": "بحث واستبدال متقدم", "desc": "استبدل أي كلمة أو نمط Regex في نص طويل، مع عدّ مرات الاستبدال.", "kw": "بحث استبدال regex نص تعديل", "fresh": 1}, {"id": "seometa", "cat": "web", "title": "مولّد وسوم SEO والمشاركة", "desc": "اعمل وسوم العنوان والوصف و Open Graph جاهزة للنسخ في أي صفحة.", "kw": "seo meta وصف عنوان open graph موقع", "fresh": 1}, {"id": "robotsgen", "cat": "web", "title": "مولّد Robots.txt و Sitemap", "desc": "اعمل ملف robots.txt و sitemap.xml أساسيين لموقعك من قائمة روابطك.", "kw": "robots sitemap موقع جوجل فهرسة", "fresh": 1}, {"id": "schemagen", "cat": "web", "title": "مولّد Schema Markup", "desc": "اعمل بيانات منظمة JSON-LD لنشاطك أو أسئلة شائعة تساعد جوجل يفهم صفحتك.", "kw": "schema json-ld بيانات منظمة جوجل seo", "fresh": 1}, {"id": "utmbuilder", "cat": "web", "title": "منشئ روابط UTM للحملات", "desc": "ابني روابط تتبع للإعلانات والمنشورات عشان تعرف الزيارات جت منين.", "kw": "utm رابط حملة اعلان تتبع تسويق", "fresh": 1}, {"id": "walink", "cat": "web", "title": "منشئ رابط واتساب مباشر", "desc": "اعمل رابط wa.me برقمك ورسالة جاهزة تحطه في صفحتك أو إعلانك.", "kw": "واتساب رابط مباشر wa.me رسالة جاهزة", "hot": 1, "fresh": 1}, {"id": "textdiff", "cat": "web", "title": "مقارنة النصوص والأكواد", "desc": "قارن نصين أو كودين سطراً بسطر واعرف المضاف والمحذوف والمشترك.", "kw": "مقارنة نصوص اكواد فروق diff compare text code", "fresh": 1}, {"id": "urlcheck", "cat": "web", "title": "فحص الروابط المشبوهة", "desc": "حلّل شكل أي رابط قبل ما تدوس عليه: نطاقات مقلدة، روابط مختصرة، وعلامات تصيّد.", "kw": "رابط مشبوه تصيد فحص امان لينك", "fresh": 1}, {"id": "colorconv", "cat": "web", "title": "محول الألوان HEX و RGB و HSL", "desc": "حوّل أي لون بين الصيغ واعمل درجات فاتحة وغامقة منه للتصميم.", "kw": "الوان hex rgb hsl تصميم كود لون", "fresh": 1}, {"id": "jsonfmt", "cat": "web", "title": "تنسيق وفحص JSON", "desc": "نسّق أي JSON واكتشف أخطاء صياغته، أو ضغطه في سطر واحد.", "kw": "json تنسيق فحص برمجة api", "fresh": 1}, {"id": "base64tool", "cat": "web", "title": "تشفير وفك Base64 و URL", "desc": "حوّل أي نص عربي أو إنجليزي لـBase64 أو ترميز روابط، والعكس.", "kw": "base64 url encode decode ترميز تشفير نص", "fresh": 1}, {"id": "regextest", "cat": "web", "title": "اختبار Regex", "desc": "جرّب أي نمط تعبير نمطي على نص وشوف كل المطابقات ومجموعاتها.", "kw": "regex تعبير نمطي اختبار مطابقة برمجة", "fresh": 1}, {"id": "mdhtml", "cat": "web", "title": "تحويل Markdown إلى HTML", "desc": "حوّل ماركداون أساسي (عناوين، قوائم مرقمة ونقطية، روابط وصور، اقتباس، عريض ومائل ومشطوب) لكود HTML — مش دعم كامل لجداول Markdown أو HTML المضمّن.", "kw": "markdown html تحويل نشر مدونة", "fresh": 1}, {"id": "cvanalyze", "cat": "business", "title": "تحليل السيرة الذاتية و ATS", "desc": "الصق سيرتك ووصف الوظيفة، واعرف نسبة تطابق الكلمات المفتاحية ونواقص سيرتك.", "kw": "تحليل سيرة ذاتية ats وظيفة كلمات مفتاحية cv", "hot": 1, "fresh": 1}, {"id": "coverletter", "cat": "business", "title": "منشئ خطاب تقديم Cover Letter", "desc": "اعمل خطاب تقديم مهني مرتبط بالوظيفة والشركة من بياناتك في ثواني.", "kw": "خطاب تقديم cover letter وظيفة تقديم عمل", "fresh": 1}, {"id": "pdfdelete", "cat": "pdf", "title": "حذف صفحات من PDF", "desc": "شيل صفحات محددة من ملف PDF ونزّل النسخة النظيفة.", "kw": "حذف صفحات pdf ازالة", "fresh": 1, "custom": "pdfops", "runLabel": "احذف ونزّل"}, {"id": "pdfrotate", "cat": "pdf", "title": "تدوير صفحات PDF", "desc": "دوّر كل الصفحات أو صفحات محددة 90 أو 180 أو 270 درجة.", "kw": "تدوير pdf صفحات مقلوبة", "fresh": 1, "custom": "pdfops", "runLabel": "دوّر ونزّل"}, {"id": "pdforder", "cat": "pdf", "title": "إعادة ترتيب صفحات PDF", "desc": "رتّب صفحات الملف بالترتيب اللي تكتبه، وكرر أو احذف صفحات براحتك.", "kw": "ترتيب صفحات pdf اعادة تنظيم", "fresh": 1, "custom": "pdfops", "runLabel": "رتّب ونزّل"}, {"id": "pdfwatermark", "cat": "pdf", "title": "علامة مائية على PDF", "desc": "حط اسمك أو شعارك النصي علامة مائية مائلة على كل صفحة، بالعربي أو الإنجليزي.", "kw": "علامة مائية pdf watermark حماية مستند", "fresh": 1, "custom": "pdfwatermark", "runLabel": "حط العلامة ونزّل"}, {"id": "pdfnumbers", "cat": "pdf", "title": "ترقيم صفحات PDF", "desc": "ضيف أرقام صفحات أسفل كل صفحة تلقائياً قبل الطباعة أو التسليم.", "kw": "ترقيم صفحات pdf ارقام طباعة", "fresh": 1, "custom": "pdfnumbers", "runLabel": "رقّم ونزّل"}, {"id": "pdfmeta", "cat": "pdf", "title": "بيانات ملف PDF وتعديلها", "desc": "اعرف عنوان الملف ومؤلفه وصفحاته وحجمه، وعدّل العنوان والمؤلف لو حابب.", "kw": "بيانات pdf metadata عنوان مؤلف معلومات ملف", "fresh": 1, "custom": "pdfmeta", "runLabel": "افحص الملف"}, {"id": "pdfcompress", "cat": "pdf", "title": "ضغط PDF وتقليل حجمه", "desc": "قلّل حجم ملف PDF كبير بجودة تختارها، مناسب للملفات المصورة والممسوحة.", "kw": "ضغط pdf تقليل حجم تصغير ملف كبير", "hot": 1, "fresh": 1, "custom": "pdfcompress", "runLabel": "اضغط ونزّل"}, {"id": "pdf2img", "cat": "pdf", "title": "تحويل PDF إلى صور", "desc": "حوّل كل صفحة في الـPDF لصورة JPG أو PNG منفصلة جاهزة للمشاركة.", "kw": "pdf الى صور jpg png تحويل صفحات", "fresh": 1, "custom": "pdf2img", "runLabel": "حوّل ونزّل الصور"}, {"id": "pdftext", "cat": "pdf", "title": "استخراج النص من PDF", "desc": "طلّع النص المكتوب جوه أي PDF عشان تنسخه أو تنزّله ملف نصي.", "kw": "استخراج نص pdf نسخ كلام مستند", "hot": 1, "fresh": 1, "custom": "pdftext", "runLabel": "استخرج النص"}, {"id": "pdfcompare", "cat": "pdf", "title": "مقارنة نسختين PDF", "desc": "قارن نص نسختين من مستند واعرف السطور المضافة والمحذوفة بينهم.", "kw": "مقارنة pdf نسختين فروق عقد تعديل", "fresh": 1, "custom": "pdfcompare", "runLabel": "قارن النسختين"}, {"id": "pdfsearch", "cat": "pdf", "title": "بحث داخل عدة ملفات PDF", "desc": "دوّر على كلمة أو رقم جوه مجموعة ملفات PDF مرة واحدة واعرف مكانها بالصفحة.", "kw": "بحث pdf ملفات كلمة داخل مستندات", "fresh": 1, "custom": "pdfsearch", "runLabel": "ابحث في الملفات"}, {"id": "textpdf", "cat": "pdf", "title": "تحويل نص عربي إلى PDF", "desc": "حوّل أي نص عربي أو إنجليزي لملف PDF مرتب بعنوان، جاهز للإرسال والطباعة.", "kw": "نص الى pdf عربي مستند طباعة تحويل", "fresh": 1, "custom": "textpdf", "runLabel": "اعمل PDF ونزّله"}, {"id": "docxtext", "cat": "pdf", "title": "استخراج النص من Word", "desc": "طلّع النص من ملف Word ‏(.docx) عشان تنسخه أو تنسخه وتحوّله بأدوات النصوص.", "kw": "word docx استخراج نص تحويل مستند", "fresh": 1, "custom": "docxtext", "runLabel": "استخرج النص"}, {"id": "zipmake", "cat": "pdf", "title": "ضغط ملفات ZIP", "desc": "اجمع أي ملفات في ملف ZIP واحد مضغوط جاهز للإرسال.", "kw": "zip ضغط ملفات تجميع ارشيف", "fresh": 1, "custom": "zipmake", "runLabel": "اضغط ونزّل ZIP"}, {"id": "zipopen", "cat": "pdf", "title": "فك ضغط ZIP واستخراج ملفاته", "desc": "افتح أي ملف ZIP وشوف محتوياته ونزّل اللي تحتاجه منه.", "kw": "zip فك ضغط استخراج ملفات ارشيف", "fresh": 1, "custom": "zipopen", "runLabel": "افتح الأرشيف"}, {"id": "filehash", "cat": "pdf", "title": "بصمة ومعلومات أي ملف", "desc": "احسب بصمة SHA-256 لأي ملف للتأكد إنه ما اتعدّلش، مع حجمه ونوعه.", "kw": "بصمة ملف hash sha256 فحص سلامة", "fresh": 1, "custom": "filehash", "runLabel": "افحص الملف"}, {"id": "imgcrop", "cat": "media", "title": "قص الصور بمقاسات جاهزة", "desc": "قص أي صورة لمقاسات السوشيال ميديا والبروفايل والصورة الشخصية الرسمية.", "kw": "قص صورة مقاس انستجرام تيك توك صورة شخصية باسبور", "hot": 1, "fresh": 1, "custom": "imgcrop", "runLabel": "قص ونزّل"}, {"id": "imgwm", "cat": "media", "title": "علامة مائية على الصور", "desc": "حط اسمك أو اسم صفحتك على صورك قبل النشر عشان تحميها من السرقة.", "kw": "علامة مائية صورة watermark حماية اسم", "fresh": 1, "custom": "imgwm", "runLabel": "حط العلامة ونزّل"}, {"id": "imgbgai", "cat": "media", "title": "إزالة خلفية AI", "desc": "شيل خلفية أي صورة بالذكاء الاصطناعي وخلّيها شفافة PNG — عادةً إزالة فورية على الخادم، ولو خلصت حصتها الشهرية بيتحول لنموذج محلي على جهازك بتنزيل حوالي 56 ميجا أول مرة بس.", "kw": "ازالة خلفية ذكاء اصطناعي ai شيل خلفية صورة شفافة background remove منتج شخص", "hot": 1, "fresh": 1, "custom": "imgbgai", "runLabel": "ابدأ — هيظهر تحذير الحجم الأول"}, {"id": "barcode", "cat": "media", "title": "مولّد باركود المنتجات", "desc": "اعمل باركود CODE128 أو EAN-13 لمنتجاتك ونزّله PNG أو SVG للطباعة.", "kw": "باركود منتج ean code128 طباعة ملصق", "fresh": 1, "custom": "barcode", "runLabel": "اعمل الباركود"}, {"id": "qrscan", "cat": "media", "title": "قراءة QR من صورة", "desc": "ارفع صورة فيها كود QR واعرف محتواه من غير ما تمسحه بكاميرا تانية.", "kw": "قراءة qr مسح كود صورة فك", "fresh": 1, "custom": "qrscan", "runLabel": "اقرأ الكود"}, {"id": "videoframe", "cat": "video", "title": "استخراج صورة من فيديو", "desc": "طلّع لقطة ثابتة من أي فيديو عند ثانية تحددها، للغلاف أو المصغرة.", "kw": "صورة من فيديو لقطة frame مصغرة غلاف", "hot": 1, "fresh": 1, "custom": "videoframe", "runLabel": "استخرج اللقطة"}, {"id": "videotrim", "cat": "video", "title": "قص وتسريع الفيديو", "desc": "قص جزء من فيديو وغيّر سرعته أو شيل صوته، ونزّله WebM من متصفحك.", "kw": "قص فيديو تسريع ابطاء كتم صوت مونتاج", "fresh": 1, "custom": "videotrim", "runLabel": "قص ونزّل"}, {"id": "videocompress", "cat": "video", "title": "ضغط فيديو", "desc": "صغّر حجم أي فيديو مع الحفاظ على جودة معقولة — على جهازك، والصيغ الشائعة مدعومة (يُفضَّل حتى 50 ميجا ودقيقتين لسرعة المعالجة على جهازك).", "kw": "ضغط فيديو تصغير حجم فيديو صغر فيديو تقليل حجم compress video", "hot": 1, "fresh": 1, "custom": "videocompress", "runLabel": "ابدأ — هيظهر تحذير الحجم الأول"}, {"id": "videoconvert", "cat": "video", "title": "تحويل صيغة فيديو", "desc": "حوّل الفيديو بين MP4 و MOV و AVI و WebM — على جهازك، والصيغ الشائعة مدعومة (يُفضَّل حتى 50 ميجا ودقيقتين لسرعة المعالجة على جهازك).", "kw": "تحويل صيغة فيديو mp4 mov avi webm convert video تغيير صيغة", "fresh": 1, "custom": "videoconvert", "runLabel": "ابدأ — هيظهر تحذير الحجم الأول"}, {"id": "videomp3", "cat": "video", "title": "استخراج MP3 من فيديو", "desc": "طلّع الصوت من أي فيديو كملف MP3 — على جهازك وبسرعة، والفيديوهات الكبيرة مدعومة والتحويل بيبدأ على طول.", "kw": "استخراج صوت mp3 من فيديو صوت فيديو اغنية video to mp3 extract audio", "fresh": 1, "custom": "videomp3", "runLabel": "ابدأ — هيظهر تحذير الحجم الأول"}, {"id": "audiotool", "cat": "video", "title": "قص وتعديل الصوت", "desc": "قص أي تسجيل، علّي أو وطّي صوته، وشيل الصمت من أوله وآخره، ونزّله WAV.", "kw": "قص صوت تعديل مستوى صوت تسجيل wav", "fresh": 1, "custom": "audiotool", "runLabel": "عالج ونزّل WAV"}, {"id": "audiomerge", "cat": "video", "title": "دمج ملفات صوتية", "desc": "اجمع كذا تسجيل صوتي في ملف WAV واحد بنفس ترتيب اختيارك.", "kw": "دمج صوت تجميع تسجيلات ملفات صوتية", "fresh": 1, "custom": "audiomerge", "runLabel": "ادمج ونزّل"}, {"id": "voicerecord", "cat": "video", "title": "مسجل صوت من المتصفح", "desc": "سجّل صوتك من مايك جهازك ونزّل التسجيل على طول من غير برامج.", "kw": "تسجيل صوت مايك ريكورد فويس", "fresh": 1, "custom": "voicerecord", "runLabel": "افتح المسجل"}, {"id": "tts", "cat": "video", "title": "تحويل النص إلى صوت", "desc": "اسمع أي نص عربي أو إنجليزي بصوت جهازك، بسرعة وطبقة تتحكم فيهم.", "kw": "نص الى صوت نطق قراءة صوتية عربي tts", "fresh": 1, "custom": "tts", "runLabel": "انطق النص"}, {"id": "stt", "cat": "video", "title": "تحويل الصوت إلى نص", "desc": "اتكلم والمتصفح يكتب كلامك عربي أو إنجليزي لحظة بلحظة لو جهازك يدعمها.", "kw": "صوت الى نص كتابة بالصوت املاء تعرف كلام", "fresh": 1, "custom": "stt", "runLabel": "ابدأ الكلام"}, {"id": "excelmerge", "cat": "data", "title": "دمج ملفات Excel و CSV", "desc": "اجمع صفوف كذا ملف Excel أو CSV في ملف Excel واحد مرتب.", "kw": "دمج excel csv ملفات تجميع بيانات", "fresh": 1, "custom": "excelmerge", "runLabel": "ادمج ونزّل Excel"}, {"id": "exceldash", "cat": "data", "title": "تحليل بيانات Excel ولوحة ملخص", "desc": "ارفع ملف بيانات واعرف النواقص وإحصاءات الأعمدة الرقمية وأكتر القيم تكراراً.", "kw": "تحليل بيانات excel احصاء dashboard ملخص تقرير", "hot": 1, "fresh": 1, "custom": "exceldash", "runLabel": "حلّل البيانات"}, {"id": "cvimprove", "cat": "business", "title": "تحسين صياغة خبرات السيرة الذاتية", "desc": "حوّل جمل خبراتك الضعيفة لنقاط قوية بأفعال إنجاز وتنبيه لإضافة أرقام، بقواعد واضحة على جهازك.", "kw": "تحسين سيرة ذاتية صياغة خبرات افعال انجاز cv", "fresh": 1}, {"id": "cvextract", "cat": "business", "title": "استخراج بيانات سيرة ذاتية قديمة", "desc": "الصق نص سيرتك القديمة وطلّع منه الاسم والتواصل والمهارات والخبرات مرتبة عشان تنقلها لقالب جديد.", "kw": "استخراج بيانات سيرة قديمة تحويل قالب cv parse", "fresh": 1}, {"id": "aiassistant", "cat": "ai", "title": "مساعد ذكي عام", "desc": "اسأل أي سؤال وخد إجابة واضحة بالعربي في ثواني — شرح، نصيحة، صياغة أو حل مشكلة.", "kw": "ذكاء اصطناعي مساعد ذكي شات اسال ai chat", "hot": 1, "fresh": 1, "custom": "ai", "runLabel": "اسأل المساعد"}, {"id": "aitranslate", "cat": "ai", "title": "مترجم بالذكاء الاصطناعي", "desc": "ترجمة طبيعية دقيقة بتراعي المعنى والسياق، مش ترجمة حرفية كلمة كلمة.", "kw": "ترجمة مترجم انجليزي عربي فرنساوي ذكاء اصطناعي translate", "fresh": 1, "custom": "ai", "runLabel": "ترجم"}, {"id": "aiproof", "cat": "ai", "title": "مصحح لغوي بالذكاء الاصطناعي", "desc": "صحّح الإملاء والنحو وعلامات الترقيم في أي نص عربي، مع الحفاظ على أسلوبك.", "kw": "تصحيح لغوي املاء نحو تدقيق نص عربي ذكاء اصطناعي", "fresh": 1, "custom": "ai", "runLabel": "صحّح النص"}, {"id": "aicv", "cat": "ai", "title": "كاتب سيرة ذاتية بالذكاء الاصطناعي", "desc": "اكتب بياناتك وخبراتك بأسلوبك، والذكاء يرتبها في سيرة ذاتية احترافية جاهزة للنسخ.", "kw": "سيرة ذاتية cv كتابة وظيفة خبرات ذكاء اصطناعي", "fresh": 1, "custom": "ai", "runLabel": "اكتب السيرة الذاتية"}, {"id": "pdfsign", "cat": "pdf", "title": "توقيع PDF بصورة توقيعك", "desc": "حط صورة توقيعك (PNG أو JPG) على صفحة من ملف PDF في المكان والحجم اللي تختاره، ونزّل النسخة الموقّعة.", "kw": "توقيع pdf امضاء مستند عقد sign signature", "fresh": 1, "custom": "pdfsign", "runLabel": "وقّع ونزّل"}, {"id": "excelcompare", "cat": "data", "title": "مقارنة ملفي Excel أو CSV", "desc": "قارن ملفين واعرف الصفوف المضافة والمحذوفة والمشتركة، ونزّل تقرير الفروق CSV.", "kw": "مقارنة excel csv فروق ملفين بيانات compare", "fresh": 1, "custom": "excelcompare", "runLabel": "قارن دلوقتي"}, {"id": "videoresize", "cat": "video", "title": "تغيير أبعاد الفيديو", "desc": "غيّر عرض الفيديو لأبعاد جاهزة (1920 أو 1280 أو 854 أو 640) مع الحفاظ على النسبة، على جهازك. الصيغ الشائعة مدعومة (يُفضَّل حتى 50 ميجا ودقيقتين لسرعة المعالجة على جهازك).", "kw": "ابعاد فيديو تغيير مقاس resize scale عرض جودة", "fresh": 1, "custom": "videoresize", "runLabel": "غيّر الأبعاد"}, {"id": "audioconvert", "cat": "video", "title": "تحويل صيغة الصوت", "desc": "حوّل أي ملف صوتي إلى MP3 أو OGG أو WAV أو M4A على جهازك. الصيغ الشائعة مدعومة (يُفضَّل حتى 50 ميجا ودقيقتين لسرعة المعالجة على جهازك) والتحويل بيبدأ على طول.", "kw": "تحويل صوت mp3 ogg wav m4a صيغة audio convert", "fresh": 1, "custom": "audioconvert", "runLabel": "حوّل الصوت"}, {"id": "prayer", "cat": "time", "title": "مواقيت الصلاة واتجاه القبلة", "desc": "مواقيت الصلوات الخمس والشروق لمدينتك مع عدّ تنازلي للصلاة التالية واتجاه القبلة بالدرجات وبوصلة — حساب فلكي محلي على جهازك.", "kw": "مواقيت الصلاة اذان قبلة اتجاه القبلة فجر ظهر عصر مغرب عشاء prayer qibla", "hot": 1, "fresh": 1, "custom": "prayer", "runLabel": "احسب المواقيت والقبلة"}, {"id": "doctran", "cat": "ai", "title": "ترجمة مستندات بتنسيقها", "desc": "ارفع مستند TXT أو Word أو PDF نصي وترجمه بالذكاء الاصطناعي مع الحفاظ على ترتيب الفقرات والعناوين، ونزّله ملف Word جاهز.", "kw": "ترجمة مستند ملف وورد pdf ترجمة مستندات document translation docx", "fresh": 1, "custom": "doctran", "runLabel": "ترجم ونزّل Word"}];
TOOLS.forEach(function(t){t.fields=[];});
/* ===== Fix27 (2026-12-31): tab-bloat reduction 99 -> 57 composite tabs.
   Each composite tab hosts its former tabs behind one mode selector and
   delegates to the original tool engine; old #tool=<id> links open the
   composite in that mode. Nothing is deleted silently: every former
   function remains reachable inside its composite. ===== */
var IQ_COMPOSITES={
 ageall:{cat:"time",title:"حاسبة العمر والفرق بين تاريخين",desc:"احسب عمرك بالظبط أو عدد الأيام والشهور بين أي تاريخين.",subs:["age", "datediff"],section:null},
 hijri2:{cat:"time",title:"محول التاريخ الهجري والميلادي",desc:"حوّل بين الميلادي والهجري في الاتجاهين بزر تبديل الاتجاه، حسب تقويم أم القرى.",subs:["hijri", "hijritogreg"],section:null},
 unitsall:{cat:"time",title:"محول الوحدات الشامل",desc:"حوّل الطول والوزن والمساحة (فدان وقيراط وسهم) والحرارة والسرعة والبيانات والحجم والضغط من مكان واحد.",subs:["area", "length", "weight", "temp", "speed", "data", "volume", "pressure"],section:null},
 bodyall:{cat:"time",title:"كتلة الجسم والوزن المثالي ودهون الجسم",desc:"مؤشر كتلة الجسم BMI ونطاق الوزن الصحي والوزن المثالي ونسبة دهون الجسم من نفس المدخلات.",subs:["bmi", "idealweight", "bodyfat"],section:null},
 calwater:{cat:"time",title:"السعرات اليومية واحتياج الماء",desc:"احسب سعراتك اليومية حسب نشاطك وهدفك، واحتياج جسمك من الماء يومياً.",subs:["calories", "water"],section:null},
 imgall:{cat:"media",title:"ضغط وتغيير مقاس وتحويل الصور",desc:"اضغط صورة أو غيّر مقاسها وحوّل صيغتها، أو عالج مجموعة صور دفعة واحدة، مع حاسبة أبعاد ونسبة العرض للارتفاع.",subs:["imgcompress", "imgresize", "batchimg", "aspect"],section:"صور"},
 imgeditor2:{cat:"media",title:"محرر الصور والقص والعلامة المائية",desc:"عدّل الإضاءة والتباين والتشبع والحدة، قصّ الصورة بمقاسات جاهزة، أو حط علامة مائية عليها.",subs:["imgeditor", "imgcrop", "imgwm"],section:"صور"},
 videoall:{cat:"media",title:"مونتاج وتحويل وضغط الفيديو",desc:"قصّ الفيديو وسرّعه، أو حوّل صيغته واضغط حجمه وغيّر أبعاده بنفس المحرك على جهازك.",subs:["videotrim", "videoconvert", "videocompress", "videoresize"],section:"فيديو وصوت"},
 videoextract:{cat:"media",title:"استخراج صوت MP3 أو صورة من فيديو",desc:"طلّع صوت أي فيديو كملف MP3 أو لقطة ثابتة منه للغلاف والمصغرة.",subs:["videomp3", "videoframe"],section:"فيديو وصوت"},
 audioall:{cat:"media",title:"تحويل وتعديل ودمج وتسجيل الصوت",desc:"سجّل من الميكروفون، أو حوّل صيغة الصوت وقصّه وعدّله وادمج ملفات صوتية.",subs:["voicerecord", "audioconvert", "audiotool", "audiomerge"],section:"فيديو وصوت"},
 speechall:{cat:"media",title:"النص إلى صوت والعكس",desc:"اسمع أي نص بصوت عربي أو إنجليزي، أو املِ بصوتك ويتحول لنص مكتوب.",subs:["tts", "stt"],section:"فيديو وصوت"},
 textclean:{cat:"media",title:"تنسيق وتنظيف النصوص وعدّ الكلمات",desc:"عدّ الكلمات والحروف تلقائياً، نظّف المسافات والسطور المكررة، رتّب وابحث واستبدل واستخرج الروابط والإيميلات والأرقام و OCR.",subs:["cleantext", "sortlines", "findreplace", "extract", "ocr"],section:"نصوص و QR"},
 qrall:{cat:"media",title:"QR والباركود ومسحهما",desc:"اعمل QR Code أو باركود لأي نص أو رابط، أو امسح كوداً من صورة واقرأ محتواه.",subs:["qr", "barcode", "qrscan"],section:"نصوص و QR"},
 pdforganize:{cat:"pdf",title:"تنظيم وتعديل صفحات PDF",desc:"ادمج ملفات PDF أو استخرج صفحاتها أو احذفها أو دوّرها أو أعد ترتيبها.",subs:["pdfmerge", "pdfsplit", "pdfdelete", "pdfrotate", "pdforder"],section:"أدوات PDF"},
 pdfimg:{cat:"pdf",title:"تحويل بين PDF والصور ⇄",desc:"حوّل صوراً إلى ملف PDF واحد أو صفحات PDF إلى صور JPG و PNG.",subs:["imgpdf", "pdf2img"],section:"أدوات PDF"},
 pdfmark:{cat:"pdf",title:"علامة مائية وترقيم PDF",desc:"أضف علامة مائية نصية أو أرقام صفحات لأي ملف PDF.",subs:["pdfwatermark", "pdfnumbers"],section:"أدوات PDF"},
 pdftextall:{cat:"pdf",title:"استخراج النص والبحث (PDF و Word)",desc:"استخرج نص PDF أو Word لنسخه، ابحث داخل ملفات PDF، أو حوّل نصاً عربياً إلى PDF.",subs:["pdftext", "pdfsearch", "docxtext", "textpdf"],section:"أدوات PDF"},
 zipall:{cat:"pdf",title:"ضغط وفك ZIP",desc:"اضغط ملفاتك في أرشيف ZIP واحد أو افتح أرشيفاً واعرض محتوياته ونزّلها.",subs:["zipmake", "zipopen"],section:"مستندات و ZIP"},
 excelall:{cat:"data",title:"معالج وتحويل Excel و CSV و JSON",desc:"نظّف وحوّل وادمج وقارن وحلّل بيانات Excel و CSV و JSON من مكان واحد.",subs:["exceltool", "excelmerge", "excelcompare", "csvjson", "exceldash"],section:"Excel وبيانات"},
 zakattotal2:{cat:"money",title:"حاسبة الزكاة الشاملة",desc:"زكاة المال والذهب والفضة بكل العيارات وعروض التجارة والأسهم والديون في حاسبة واحدة مع النصاب.",subs:["zakattotal", "zakat", "zakatgold"],section:null},
 seoall:{cat:"web",title:"وسوم SEO و Robots و Schema",desc:"اعمل وسوم Meta و Open Graph وملف robots.txt وبيانات Schema منظمة لموقعك.",subs:["seometa", "robotsgen", "schemagen"],section:null},
 devall:{cat:"web",title:"أدوات المطورين",desc:"حوّل الألوان، نسّق JSON، شفّر Base64 والروابط، اختبر Regex، وحوّل Markdown إلى HTML.",subs:["colorconv", "jsonfmt", "base64tool", "regextest", "mdhtml"],section:null},
 linkall:{cat:"web",title:"منشئ روابط الحملات وواتساب",desc:"ابني روابط UTM لتتبع الحملات أو رابط واتساب مباشر برسالة جاهزة.",subs:["utmbuilder", "walink"],section:null},
 cvreview:{cat:"business",title:"تحليل السيرة وتحسين صياغتها",desc:"حلّل سيرتك بنظام ATS مقابل الوصف الوظيفي، وحسّن صياغة نقاط خبراتك بأفعال قوية.",subs:["cvanalyze", "cvimprove"],section:null},
 cvextract2:{cat:"business",title:"استخراج وكتابة السيرة بالذكاء الاصطناعي",desc:"استخرج بيانات سيرة قديمة منظمة، أو اكتب سيرة كاملة بالذكاء الاصطناعي من بياناتك.",subs:["cvextract", "aicv"],section:null},
 pdfedit:{cat:"pdf",title:"محرر وتنظيم PDF",desc:"ادمج ونظّم صفحات PDF واحذفها ودوّرها ورتّبها، علامة مائية وترقيم وضغط وتوقيع.",subs:["pdfmerge","pdfsplit","pdfdelete","pdfrotate","pdforder","pdfwatermark","pdfnumbers","pdfcompress","pdfsign"],section:"أدوات PDF"},
 pdfconvert:{cat:"pdf",title:"تحويل PDF والمستندات",desc:"حوّل بين PDF والصور والنصوص و Word، واستخرج النص وترجم المستندات.",subs:["imgpdf","pdf2img","pdftext","docxtext","textpdf","doctran"],section:"أدوات PDF"},
 pdfcompare2:{cat:"pdf",title:"مقارنة وبحث PDF",desc:"قارن نسختين من مستند أو ابحث عن كلمة داخل ملفات PDF.",subs:["pdfcompare","pdfsearch"],section:"أدوات PDF"},
 imgstudio:{cat:"media",title:"استوديو الصور",desc:"ضغط وتغيير مقاس وتحرير وقص وعلامة مائية وإزالة خلفية و OCR للصور.",subs:["imgcompress","imgresize","batchimg","aspect","imgeditor","imgcrop","imgwm","imgbgai","ocr"],section:"صور"},
 videostudio:{cat:"media",title:"استوديو الفيديو والصوت",desc:"مونتاج وتحويل وضغط فيديو واستخراج MP3 ولقطات، وتسجيل وتحويل وتعديل ودمج صوت.",subs:["videotrim","videoconvert","videocompress","videoresize","videomp3","videoframe","voicerecord","audioconvert","audiotool","audiomerge"],section:"فيديو وصوت"},
 textstudio:{cat:"media",title:"مركز النصوص والنطق",desc:"عدّ الكلمات وتنظيف وتنسيق النصوص واستخراج البيانات، وتحويل النص إلى صوت والعكس.",subs:["cleantext","sortlines","findreplace","extract","tts","stt"],section:"نصوص و QR"},
 dateall:{cat:"time",title:"التواريخ والعمر والهجري",desc:"حاسبة العمر والفرق بين تاريخين والتحويل بين الهجري والميلادي.",subs:["age","datediff","hijri","hijritogreg"],section:null},
 healthall:{cat:"time",title:"الحاسبة الصحية الشاملة",desc:"السعرات واحتياج الماء ومؤشر كتلة الجسم والوزن المثالي ودهون الجسم.",subs:["calories","water","bmi","idealweight","bodyfat"],section:null},
 seolinks:{cat:"web",title:"حزمة SEO والروابط",desc:"وسوم SEO و Robots و Schema وروابط الحملات وواتساب.",subs:["seometa","robotsgen","schemagen","utmbuilder","walink"],section:null},
 cvreview2:{cat:"business",title:"تحليل السيرة وخطاب التقديم",desc:"تحليل ATS وتحسين صياغة الخبرات وإنشاء خطاب تقديم.",subs:["cvanalyze","cvimprove","coverletter"],section:null},
 aimodes:{cat:"ai",title:"مركز الذكاء الاصطناعي",desc:"مساعد ذكي ومترجم ومصحح لغوي في شاشة واحدة بأوضاع.",subs:["aiassistant","aitranslate","aiproof"],section:null},
};
var IQ_SUB2COMP={wordcount:"textclean"};
Object.keys(IQ_COMPOSITES).forEach(function(cid){IQ_COMPOSITES[cid].subs.forEach(function(s){IQ_SUB2COMP[s]=cid;});});
/* fix32 mega: old composite ids open mega tab */
var IQ_OLD2MEGA={pdforganize:"pdfedit",pdfmark:"pdfedit",pdfimg:"pdfconvert",pdftextall:"pdfconvert",imgall:"imgstudio",imgeditor2:"imgstudio",videoall:"videostudio",videoextract:"videostudio",audioall:"videostudio",speechall:"textstudio",textclean:"textstudio",ageall:"dateall",hijri2:"dateall",calwater:"healthall",bodyall:"healthall",seoall:"seolinks",linkall:"seolinks",cvreview:"cvreview2",zipall:"pdfconvert"};
Object.keys(IQ_OLD2MEGA).forEach(function(o){IQ_SUB2COMP[o]=IQ_OLD2MEGA[o];});
(function(){
  var byId={};TOOLS.forEach(function(t){byId[t.id]=t;});
  Object.keys(IQ_COMPOSITES).forEach(function(cid){
    var c=IQ_COMPOSITES[cid];
    var kw=c.subs.map(function(s){var t=byId[s];return t?(t.title+" "+(t.kw||"")+" "+s):s;}).join(" ");
    TOOLS.push({id:cid,cat:c.cat,title:c.title,desc:c.desc,kw:kw,
      custom:"composite",runLabel:"ابدأ",fields:[],composite:c.subs,section:c.section});
  });
})();
var MERGE_GROUPS=[
 {id:"zakathub",cat:"money",title:"المركز الإسلامي: الزكاة والميراث والصلاة",desc:"حاسبة الزكاة الشاملة وزكاة الذهب والفضة، وحاسبة الميراث والمواريث، ومواقيت الصلاة واتجاه القبلة بالبوصلة — اختار التبويب المناسب.",members:["zakattotal2", "inheritance", "prayer"]},
 
 
 
 
 {id:"datehub",cat:"time",title:"مركز الحاسبات: التواريخ والوحدات والصحة",desc:"العمر بالظبط والفرق بين تاريخين والتحويل الهجري والميلادي، وتحويل الطول والوزن والمساحة والحرارة والسرعة والبيانات والحجم والضغط، والسعرات والماء ومؤشر كتلة الجسم والوزن المثالي ودهون الجسم.",members:["dateall", "unitsall", "healthall"]},

 

 {id:"imagehub",hot:1,cat:"media",title:"أدوات الوسائط والنصوص اليومية: صور وفيديو وصوت و QR",desc:"صور: ضغط وتحرير وقص وإزالة خلفية و OCR. فيديو وصوت: تحويل وضغط وقص واستخراج MP3 وتسجيل ونطق. نصوص و QR: عدّ كلمات وتنظيف نصوص وعمل ومسح QR وباركود.",members:["imgstudio", "videostudio", "textstudio", "qrall"]},

 
 
 
 
 {id:"pdfhub",hot:1,cat:"pdf",title:"مركز المستندات و PDF والبيانات",desc:"دمج وتنظيم وضغط وتحويل واستخراج ومقارنة وتوقيع في PDF، وترجمة مستندات و Word، وتنظيف ودمج ومقارنة وتحليل Excel و CSV وتحويل CSV إلى JSON — كلها بتبويبات.",members:["pdfedit", "pdfconvert", "pdfcompare2", "excelall"]},

 {id:"seohub",cat:"web",title:"المركز التقني: SEO والمطورين",desc:"وسوم SEO و Robots و Schema وروابط UTM وواتساب، وأدوات مطورين ومولّد كلمات سر قوية.",members:["seolinks", "devall", "password"]},

 {id:"cvhub",fresh:1,cat:"business",title:"أدوات السيرة الذاتية",desc:"مولّد CV بتصميمات، تحليل ATS وتحسين الصياغة، استخراج وكتابة السيرة بالذكاء الاصطناعي، وخطاب تقديم.",members:["cvbuilder", "cvreview2"]},
 


 {id:"aiassistant",fresh:1,cat:"ai",title:"مركز الذكاء الاصطناعي",desc:"مساعد ذكي عام يجيب ويشرح ويصيغ، ومترجم طبيعي يراعي المعنى والسياق، ومصحح لغوي للإملاء والنحو والترقيم — ثلاث وظائف بتبويبات.",members:["aimodes"]}
];
/* fix32: pdfhub visual groups for plain members */
(function(){var S={pdfcompress:"أدوات PDF",pdfcompare:"أدوات PDF",pdfsign:"أدوات PDF",doctran:"مستندات و ZIP"};
TOOLS.forEach(function(t){if(S[t.id])t.section=S[t.id];});})();
var MERGED_TOOLS={weighthub:"datehub",speechhub:"imagehub",passwordhub:"imagehub",devhub:"seohub",doctran:"pdfhub",hijrihub:"datehub",aicv:"cvhub",cvextract2:"cvhub",cvextract:"cvhub",aitranslate:"aiassistant",aiproof:"aiassistant",audiohub:"imagehub",datahub:"pdfhub",inheritance:"zakathub",prayer:"zakathub",videohub:"imagehub",unitshub:"datehub",nutritionhub:"datehub",texthub:"imagehub",qrhub:"imagehub"}; /* merged fix18+fix21+fix23 (2026-12-31): old page/hub id -> merged center id; every function kept as a tab. fix23: unitshub+nutritionhub -> datehub (calculators), texthub+qrhub -> imagehub (media/text/daily). resolveTool checks direct/member tabs first, then this guard, so #tool=<old id>, favorites and recents keep working. */
var TOOL_ALIAS={}; /* old member id -> hub id, so old links/search keep working */
(function(){
  var byId={};
  TOOLS.forEach(function(t){byId[t.id]=t;});
  var grouped={},hubs={};
  MERGE_GROUPS.forEach(function(g){
    var members=g.members.map(function(id){return byId[id];}).filter(Boolean);
    members.forEach(function(m){grouped[m.id]=1;m.hubId=g.id;TOOL_ALIAS[m.id]=g.id;});
    members.forEach(function(m){(m.composite||[]).forEach(function(s){TOOL_ALIAS[s]=g.id;});});
    hubs[g.id]={id:g.id,cat:g.cat,title:g.title,
      desc:g.desc+" ("+(members.length===1?"وظيفة واحدة":members.length===2?"وظيفتان":members.length+" وظائف")+" بتبويبات)",
      kw:members.map(function(m){return m.title+" "+(m.kw||"")+" "+m.id;}).join(" "),
      hot:g.hot?1:undefined,
      fresh:g.fresh?1:undefined,
      tabs:members,fields:[],
      custom:members[0].custom,runLabel:members[0].runLabel};
  });
  var out=[],placed={};
  window.__IQ_ALL_TOOLS=byId;
  TOOLS.forEach(function(t){
    if(IQ_SUB2COMP[t.id])return; /* fix27: former tab, lives inside its composite */
    if(grouped[t.id]){
      var hid=TOOL_ALIAS[t.id];
      if(!placed[hid]){placed[hid]=1;out.push(hubs[hid]);}
    }else out.push(t);
  });
  TOOLS.length=0;
  Array.prototype.push.apply(TOOLS,out);
})();
function resolveTool(id){
  if(id==="wordcount"){var wh=TOOLS.filter(function(x){return x.id==="imagehub";})[0];
    if(wh){window.__iqPendingSub="cleantext";return{tool:wh,tab:wh.tabs.filter(function(m){return m.id==="textstudio";})[0]||wh.tabs[0]};}}
  if(id==="cvextract2"||id==="cvextract"||id==="aicv"){var ch=TOOLS.filter(function(x){return x.id==="cvhub";})[0];
    if(ch){var ct=ch.tabs.filter(function(m){return m.id==="cvextract2";})[0];
      if(!ct){ct=(typeof META_BY_ID!=="undefined"?META_BY_ID.cvextract2:null);if(ct&&ch.tabs.indexOf(ct)<0)ch.tabs.push(ct);}
      window.__iqPendingSub=(id==="aicv"?"aicv":"cvextract");return{tool:ch,tab:ct||ch.tabs[0]};}}
  if(typeof IQ_REMOVED!=="undefined"&&IQ_REMOVED[id]){var rh=TOOLS.filter(function(x){return x.id===IQ_REMOVED[id].hub;})[0];if(rh){window.__iqRemovedMsg=IQ_REMOVED[id].msg;setTimeout(function(){if(window.__iqRemovedMsg){toast(window.__iqRemovedMsg);window.__iqRemovedMsg=null;}},600);return{tool:rh,tab:rh.tabs?rh.tabs[0]:rh};}}
  var direct=TOOLS.filter(function(x){return x.id===id;})[0];
  if(direct)return{tool:direct,tab:direct.tabs?direct.tabs[0]:direct};
  var hid=TOOL_ALIAS[id];
  if(hid){
    var hub=TOOLS.filter(function(x){return x.id===hid;})[0];
    if(hub){
      var directTab=hub.tabs.filter(function(m){return m.id===id;})[0];
      if(directTab)return{tool:hub,tab:directTab};
      var compId=IQ_SUB2COMP[id];
      var compTab=compId?hub.tabs.filter(function(m){return m.id===compId;})[0]:null;
      if(compTab){window.__iqPendingSub=id;return{tool:hub,tab:compTab};}
      return{tool:hub,tab:hub.tabs[0]};
    }
  }
  /* fix21: old merged page ids (audiohub/datahub/videohub/...) resolve to
     their center; member-tab ids above win, so inheritance/prayer open
     their own tab inside the Islamic center. */
  var seen={},mid=id;
  while(MERGED_TOOLS[mid]&&!seen[mid]){seen[mid]=1;mid=MERGED_TOOLS[mid];
    var mt=TOOLS.filter(function(x){return x.id===mid;})[0];
    if(mt)return{tool:mt,tab:mt.tabs?mt.tabs[0]:mt};
    var mh=TOOL_ALIAS[mid];
    if(mh){var mhub=TOOLS.filter(function(x){return x.id===mh;})[0];
      if(mhub)return{tool:mhub,tab:mhub.tabs.filter(function(m){return m.id===mid;})[0]||mhub.tabs[0]};}
  }
  return null;
}
/* ---------- accounts / tool-use / public config (optional, never blocks tools) ---------- */
var IQ_AUTH_BASE="https://islamalqaisar-auth.es349711.workers.dev";
var iqHidden={};
var iqDisabled={}; /* tool/member id -> رسالة التعطيل */
var iqToolIcon={}; /* tool/member id -> أيقونة مخصصة (إيموجي أو مسار SVG) */
var iqCfgSettings=null; /* إعدادات الموقع العامة من public-config */
var iqMaintenance=null; /* {enabled,message} */
var iqRegistrationOpen=true;
var iqHomeSections=null; /* key -> {visible,order} */
var IQ_ADMIN_ROLES=["super_admin","content_admin","users_admin","stats_admin","moderator","admin"];
function iqIsAdminSession(){
  var sess=iqReadSession();
  return !!(sess&&sess.user&&IQ_ADMIN_ROLES.indexOf(sess.user.role)>-1);
}
var iqToolOverrides={}; /* id -> admin title/desc override */
var iqContactEmail="islam@islamalqaisar.live";
function iqHasArabic(s){
  return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(String(s==null?"":s));
}
function iqIsEn(){return typeof LANG!=="undefined"&&LANG==="en";}
function iqAdminTextOk(v){return typeof v==="string"&&!!v.trim()&&(!iqIsEn()||!iqHasArabic(v));}
function iqDisabledMsg(id){
  if(!Object.prototype.hasOwnProperty.call(iqDisabled,id))return null;
  var raw=String(iqDisabled[id]||"").trim();
  if(iqIsEn())return raw&&!iqHasArabic(raw)?raw:"This tool is temporarily disabled.";
  return raw||"الأداة دي متوقفة مؤقتًا، جرّب تاني قريب.";
}
function iqMaintenanceText(short){
  var msg=iqMaintenance?String(iqMaintenance.message||"").trim():"";
  if(iqIsEn())return msg&&!iqHasArabic(msg)?msg:(short?"Under maintenance.":"The site is under maintenance, back soon.");
  return msg||(short?"الموقع في وضع الصيانة حاليًا.":"الموقع في وضع الصيانة حاليًا، هنرجع قريب إن شاء الله.");
}
function iqRenderFootMail(){
  var el=$("footMail");if(!el)return;
  el.href="mailto:"+iqContactEmail;
  el.innerHTML=esc(iqIsEn()?"Contact: ":"تواصل: ")+'<bdi dir="ltr">'+esc(iqContactEmail)+"</bdi>";
}
function iqToolIconHtml(t,fallbackPaths){
  var icon=t?iqToolIcon[t.id]:null;
  if(icon){
    if(/^M[0-9\s.,MLHVCSQTAZmlhvcsqtaz-]+$/.test(icon))
      return svgIcon('<path d="'+esc(icon)+'"/>');
    if(icon.length<=8)
      return '<span class="ico-emoji" aria-hidden="true">'+esc(icon)+"</span>";
  }
  return svgIcon(fallbackPaths||"");
}
var iqFeatured={}; /* tool/member id -> order, from /api/public-config */        /* tool/member id -> 1, from /api/public-config */
var iqSuppressToolUse=false;
var IQ_LEFTOVER_HIDDEN={wordcount:1,cvextract2:1,textdiff:1,urlcheck:1,pdfmeta:1,filehash:1}; /* fix33: merged/deleted leftovers, direct links still resolve */
function iqIsHidden(t){
  if(!t)return false;
  if(IQ_LEFTOVER_HIDDEN[t.id])return true;
  if(iqHidden[t.id])return true;
  if(t.tabs&&t.tabs.length&&t.tabs.every(function(m){return !!iqHidden[m.id];}))return true;
  return false;
}
function iqVisibleTools(){return TOOLS.filter(function(t){return !iqIsHidden(t);});}
function iqReadSession(){
  /* "remember me" may keep the session in sessionStorage instead of localStorage */
  var token=null,userRaw=null;
  try{token=localStorage.getItem("iq_token");userRaw=localStorage.getItem("iq_user");}catch(e){}
  if(!token){try{token=sessionStorage.getItem("iq_token");userRaw=sessionStorage.getItem("iq_user");}catch(e){}}
  if(!token)return null;
  var user=null;
  try{user=userRaw?JSON.parse(userRaw):null;}catch(e){user=null;}
  if(!user||typeof user!=="object")user={};
  return{token:token,user:user};
}
function iqClearSession(){
  try{localStorage.removeItem("iq_token");localStorage.removeItem("iq_user");}catch(e){}
  try{sessionStorage.removeItem("iq_token");sessionStorage.removeItem("iq_user");}catch(e){}
}
function iqRenderAuthInto(area,primary){
  if(!area)return;
  var sess=iqReadSession();
  area.innerHTML="";
  function mk(tag,cls,text,href){
    var el=document.createElement(tag);
    if(cls)el.className=cls;
    el.textContent=text;
    if(href)el.href=href;
    if(tag==="button")el.type="button";
    area.appendChild(el);
    return el;
  }
  if(!sess){
    var loginEl=mk("a","auth-btn",L("تسجيل الدخول","Log in"),"login.html");
    if(primary)loginEl.id="loginBtn";
    if(iqRegistrationOpen!==false){
      var regEl=mk("a","auth-btn primary",L("إنشاء حساب","Create account"),"register.html");
      if(primary)regEl.id="registerBtn";
    }
    return;
  }
  var name=sess.user.name||sess.user.username||sess.user.email||L("حسابي","My account");
  var who=mk("span","auth-user",String(name));
  who.title=String(name);
  if(IQ_ADMIN_ROLES.indexOf(sess.user.role)>-1)mk("a","auth-btn",L("لوحة التحكم","Dashboard"),"dashboard.html");
  var del=null;
  if(sess.user.role!=="super_admin"&&sess.user.role!=="admin"){
  del=mk("button","auth-btn",L("حذف حسابي","Delete my account"));
  del.addEventListener("click",function(){
    if(!window.confirm(L("حذف حسابك نهائي ويمسح بياناتك من الخادم. متأكد؟","Deleting your account is permanent. Are you sure?")))return;
    var delBody;
    if(sess.user.hasPassword===false){delBody={confirm:true};}
    else{
      var pw=window.prompt(L("أكّد بكلمة سر حسابك:","Confirm with your account password:"));
      if(!pw)return;
      delBody={password:pw};
    }
    del.disabled=true;
    fetch(IQ_AUTH_BASE+"/api/delete-account",{method:"POST",
      headers:{"Content-Type":"application/json","Authorization":"Bearer "+sess.token},
      body:JSON.stringify(delBody)})
    .then(function(res){return res.json().catch(function(){return{};}).then(function(d){return{ok:res.ok,d:d};});})
    .then(function(r){
      if(r.ok){iqClearSession();iqRenderAuth();window.alert(L("اتمسح حسابك وبياناتك من الخادم.","Your account and data were deleted."));}
      else{del.disabled=false;window.alert((r.d&&r.d.error)||L("تعذر حذف الحساب، جرّب تاني.","Could not delete the account."));}
    })
    .catch(function(){del.disabled=false;window.alert(L("تعذر الاتصال بالخادم، جرّب تاني.","Connection failed."));});
  });
  }
  var out=mk("button","auth-btn",L("خروج","Log out"));
  out.addEventListener("click",function(){
    out.disabled=true;
    var done=false;
    function finish(){if(done)return;done=true;iqClearSession();iqRenderAuth();}
    try{
      if(typeof fetch!=="function"){finish();return;}
      var ctrl=(typeof AbortController!=="undefined")?new AbortController():null;
      var timer=setTimeout(function(){try{if(ctrl)ctrl.abort();}catch(e){}finish();},3000);
      fetch(IQ_AUTH_BASE+"/api/logout",{
        method:"POST",keepalive:true,
        headers:{"Content-Type":"application/json","Authorization":"Bearer "+sess.token},
        body:JSON.stringify({token:sess.token}),
        signal:ctrl?ctrl.signal:undefined
      }).then(function(){clearTimeout(timer);finish();},
              function(){clearTimeout(timer);finish();});
    }catch(e){finish();}
  });
}
function iqRenderAuth(){
  iqRenderAuthInto($("authArea"),true);
  iqRenderAuthInto($("drawerAuthArea"),false);
}
window.addEventListener("storage",function(e){
  if(e&&(e.key==="iq_token"||e.key==="iq_user"))iqRenderAuth();
});
/* tool-use beacon: tool id only, no user data, fire-and-forget, deduped per tool */
var iqLastToolUse={};
function iqReportToolUse(id){
  try{
    if(!id||iqSuppressToolUse||typeof fetch!=="function")return;
    var now=Date.now();
    if(iqLastToolUse[id]&&now-iqLastToolUse[id]<5000)return;
    iqLastToolUse[id]=now;
    fetch(IQ_AUTH_BASE+"/api/tool-use",{
      method:"POST",keepalive:true,
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({tool:id})
    }).catch(function(){});
  }catch(e){}
}
/* public config: settings + announcement + maintenance + per-tool
   overrides (hidden/order/desc/featured/name/icon/category/keywords/
   disabled), silent fallback — أي فشل يسيب الموقع شغال بالافتراضي. */
function iqSafeUrl(url){
  url=String(url==null?"":url).trim();
  return /^(https?:|mailto:|tel:|#)/i.test(url)?url:null;
}
var IQ_SOCIAL_LABELS={
 ar:{facebook:"فيسبوك",youtube:"يوتيوب",tiktok:"تيك توك",instagram:"إنستجرام",
     x:"إكس",twitter:"إكس",telegram:"تيليجرام",whatsapp:"واتساب",
     email:"البريد الإلكتروني",website:"الموقع"},
 en:{facebook:"Facebook",youtube:"YouTube",tiktok:"TikTok",instagram:"Instagram",
     x:"X",twitter:"X",telegram:"Telegram",whatsapp:"WhatsApp",
     email:"Email",website:"Website"}};
function iqSocialLabel(key){
  var labels=IQ_SOCIAL_LABELS[iqIsEn()?"en":"ar"];
  if(labels[key])return labels[key];
  return iqIsEn()&&iqHasArabic(key)?"Link":key;
}
function iqRenderSiteBars(){
  var settings=iqCfgSettings||{};
  var ann=settings.announcement;
  if(typeof ann==="string")ann={text:ann,enabled:!!ann};
  var bar=$("announceBar");
  if(bar){
    var now=Date.now(),annText=ann&&(ann.text||ann.message);
    var annActive=!!(ann&&ann.enabled!==false&&annText&&String(annText).trim()&&
      (!ann.startsAt||new Date(ann.startsAt).getTime()<=now)&&
      (!ann.endsAt||new Date(ann.endsAt).getTime()>=now)&&
      !(iqIsEn()&&iqHasArabic(annText)));
    bar.textContent=annActive?String(annText).trim():"";
    bar.hidden=!annActive;
  }
  var mbar=$("maintenanceBar");
  if(mbar){
    mbar.textContent=iqMaintenance?iqMaintenanceText(false):"";
    mbar.hidden=!iqMaintenance;
  }
}
function iqApplySiteSettings(settings){
  if(!settings||typeof settings!=="object")return;
  iqCfgSettings=settings;
  try{
    /* وضع الصيانة */
    var maint=settings.maintenance;
    if(typeof maint==="boolean")maint={enabled:maint,message:""};
    iqMaintenance=(maint&&maint.enabled)
      ?{enabled:true,message:String(maint.message||"").trim()}:null;
    iqRenderSiteBars();
    if(iqMaintenance&&typeof current!=="undefined"&&current&&!iqIsAdminSession()){
      closeTool();
      toast(iqMaintenanceText(true));
    }
    /* التسجيل */
    iqRegistrationOpen=settings.registration_open!==false;
    iqRenderAuth();
    /* أقسام رئيسية */
    var hs=settings.home_sections;
    if(hs&&(Array.isArray(hs)||typeof hs==="object")){
      iqHomeSections={};
      var putSec=function(key,v,idx){
        if(!key)return;
        if(typeof v==="boolean"){iqHomeSections[key]={visible:v,order:idx};return;}
        v=v||{};
        iqHomeSections[key]={
          visible:v.visible!==false&&v.enabled!==false&&v.hidden!==true,
          order:typeof v.order==="number"?v.order:idx};
      };
      if(Array.isArray(hs))hs.forEach(function(item,i){
        if(item&&typeof item==="object")putSec(item.key||item.id||item.name,item,i);
      });
      else Object.keys(hs).forEach(function(key,i){putSec(key,hs[key],i);});
    }
    iqApplySiteText();
  }catch(e){}
}
/* نصوص الموقع من الإعدادات: في الإنجليزية لا نعرض نص CMS عربيًا،
   بل نبقي الافتراضي الإنجليزي الذي وضعه applyLang. */
function iqApplySiteText(){
  var settings=iqCfgSettings;
  if(!settings)return;
  try{
    var setText=function(id,value){
      var el=$(id);
      if(el&&iqAdminTextOk(value))el.textContent=value.trim();
    };
    setText("brandName",settings.site_name);
    setText("sideTitle",settings.site_name);
    setText("footBrand",settings.site_name);
    setText("footText",iqFixCounts(settings.footer_text||settings.site_desc));
    setText("footCopy",settings.copyright);
    if(typeof iqRefreshDocumentMeta==="function")iqRefreshDocumentMeta();
    var social=settings.social_links;
    var links=[];
    if(Array.isArray(social))social.forEach(function(item){
      if(item&&typeof item==="object")
        links.push({key:String(item.key||item.name||item.label||"").toLowerCase(),
                    url:item.url||item.href||""});
    });
    else if(social&&typeof social==="object")
      Object.keys(social).forEach(function(k){
        links.push({key:k.toLowerCase(),url:social[k]});
      });
    var box=$("footSocial");
    if(box){
      box.innerHTML=links.filter(function(l){return l.url&&String(l.url).trim();})
        .map(function(l){
          var href=l.key==="email"?"mailto:"+String(l.url).trim():String(l.url).trim();
          var safe=iqSafeUrl(href);
          if(!safe)return "";
          return '<a href="'+esc(safe)+'" target="_blank" rel="noopener noreferrer">'
            +esc(iqSocialLabel(l.key))+"</a>";
        }).join("");
    }
    var emailLink=links.filter(function(l){return l.key==="email"&&l.url;})[0];
    if(emailLink)iqContactEmail=String(emailLink.url).trim();
    iqRenderFootMail();
  }catch(e){}
}
var iqCustomCatSeq=0;
function iqEnsureCat(catVal){
  catVal=String(catVal||"").trim();
  if(!catVal)return null;
  var found=CATS.filter(function(c){return c.id===catVal;})[0];
  if(found)return found.id;
  if(catVal.length>60)return null;
  var id="customcat"+(++iqCustomCatSeq);
  CATS.push({id:id,name:catVal,desc:"",icon:UI_ICONS.all,custom:true});
  return id;
}
function iqApplyPublicConfig(raw){
  try{
    if(!raw||typeof raw!=="object")return;
    var cfg=(raw.config&&typeof raw.config==="object")?raw.config
      :((raw.data&&typeof raw.data==="object")?raw.data:raw);
    var settings=(cfg.settings&&typeof cfg.settings==="object")?cfg.settings:{};
    if(cfg.announcement&&!settings.announcement)settings.announcement=cfg.announcement;
    iqApplySiteSettings(settings);
    var toolSettings={};
    function put(id,s){
      if(!id||typeof id!=="string")return;
      toolSettings[id]=toolSettings[id]||{};
      if(s&&typeof s==="object")for(var k in s)toolSettings[id][k]=s[k];
    }
    var toolsCfg=cfg.tools||cfg.toolSettings||cfg.tool_settings;
    if(Array.isArray(toolsCfg))toolsCfg.forEach(function(t){if(t)put(t.id||t.toolId||t.tool,t);});
    else if(toolsCfg&&typeof toolsCfg==="object")
      Object.keys(toolsCfg).forEach(function(id){put(id,toolsCfg[id]);});
    if(Array.isArray(cfg.hidden))cfg.hidden.forEach(function(id){put(id,{hidden:true});});
    else if(cfg.hidden&&typeof cfg.hidden==="object")
      Object.keys(cfg.hidden).forEach(function(id){if(cfg.hidden[id])put(id,{hidden:true});});
    if(Array.isArray(cfg.order))cfg.order.forEach(function(id,i){put(id,{order:i});});
    else if(cfg.order&&typeof cfg.order==="object")
      Object.keys(cfg.order).forEach(function(id){put(id,{order:cfg.order[id]});});
    var descCfg=cfg.desc||cfg.descriptions;
    if(descCfg&&typeof descCfg==="object")
      Object.keys(descCfg).forEach(function(id){put(id,{desc:descCfg[id]});});
    var orderOf={},anyOrder=false;
    Object.keys(toolSettings).forEach(function(id){
      var s=toolSettings[id],r=resolveTool(id);
      if(!r)return;
      var target=(r.tool.id===id)?r.tool:r.tab;
      var d=(typeof s.desc==="string"&&s.desc)?s.desc
        :((typeof s.description==="string"&&s.description)?s.description:null);
      if(!iqToolOverrides[id])iqToolOverrides[id]={};
      if(d){target.desc=d;iqToolOverrides[id].desc=d;}
      if(typeof s.name==="string"&&s.name.trim()){
        target.title=s.name.trim();iqToolOverrides[id].title=target.title;
      }
      if(typeof s.icon==="string"&&s.icon.trim())iqToolIcon[id]=s.icon.trim();
      if(typeof s.category==="string"&&s.category.trim()&&target===r.tool){
        var catId=iqEnsureCat(s.category);
        if(catId)target.cat=catId;
      }
      var kw=Array.isArray(s.keywords)?s.keywords.join(" ")
        :(typeof s.keywords==="string"?s.keywords:"");
      if(kw.trim())target.kw=((target.kw||"")+" "+kw.trim()).trim();
      if(s.disabled===true||s.disabled===1)
        iqDisabled[id]=String(s.disabledMsg||s.disabled_msg||"").trim();
      if(s.hidden===true||s.visible===false||s.enabled===false)iqHidden[id]=1;
      if(s.featured===true||s.featured===1)iqFeatured[id]=(typeof s.order==="number")?s.order:0;
      var o=(typeof s.order==="number")?s.order
        :((typeof s.sortOrder==="number")?s.sortOrder
        :((typeof s.sort_order==="number")?s.sort_order
        :((typeof s.position==="number")?s.position:null)));
      if(o!==null&&isFinite(o)){orderOf[id]=o;anyOrder=true;}
    });
    if(anyOrder){
      var decorated=TOOLS.map(function(t,i){return{t:t,i:i};});
      decorated.sort(function(a,b){
        var oa=(a.t.id in orderOf)?orderOf[a.t.id]:100000+a.i;
        var ob=(b.t.id in orderOf)?orderOf[b.t.id]:100000+b.i;
        return oa-ob||a.i-b.i;
      });
      TOOLS.length=0;
      decorated.forEach(function(x){TOOLS.push(x.t);});
      TOOLS.forEach(function(t){
        if(!t.tabs)return;
        var tabs=t.tabs.map(function(m,i){return{m:m,i:i};});
        tabs.sort(function(a,b){
          var oa=(a.m.id in orderOf)?orderOf[a.m.id]:100000+a.i;
          var ob=(b.m.id in orderOf)?orderOf[b.m.id]:100000+b.i;
          return oa-ob||a.i-b.i;
        });
        t.tabs=tabs.map(function(x){return x.m;});
      });
    }
    renderSidebar();renderCatalog();
    if(current){
      var openDis=iqDisabledMsg(current.id)||
        (currentHub?iqDisabledMsg(currentHub.id):null);
      if(openDis){closeTool();toast(openDis);}
      else $("toolDesc").textContent=currentHub
        ?toolTitle(current)+" — "+toolDesc(current):toolDesc(current);
    }
  }catch(e){}
}
function iqLoadPublicConfig(){
  try{
    if(typeof fetch!=="function")return;
    var ctrl=(typeof AbortController!=="undefined")?new AbortController():null;
    var timer=setTimeout(function(){try{if(ctrl)ctrl.abort();}catch(e){}},2500);
    fetch(IQ_AUTH_BASE+"/api/public-config",{signal:ctrl?ctrl.signal:undefined})
      .then(function(res){clearTimeout(timer);return res&&res.ok?res.json():null;})
      .then(function(data){if(data)iqApplyPublicConfig(data);})
      .catch(function(){clearTimeout(timer);});
  }catch(e){}
}
/* content pages (about/privacy/terms/contact/faq) from API,
   sanitized before display, silent fallback to built-in content */
var IQ_SAFE_TAGS={P:1,BR:1,B:1,STRONG:1,I:1,EM:1,U:1,S:1,UL:1,OL:1,LI:1,
  A:1,H2:1,H3:1,H4:1,BLOCKQUOTE:1,CODE:1,PRE:1,SPAN:1,DIV:1,
  TABLE:1,THEAD:1,TBODY:1,TR:1,TH:1,TD:1,HR:1,SMALL:1,SUB:1,SUP:1};
function iqSanitizeHtml(html){
  html=String(html==null?"":html);
  if(!/<[a-z][^>]*>/i.test(html)){
    return html.split(/\n\s*\n/).map(function(para){
      return "<p>"+esc(para.trim()).replace(/\n/g,"<br>")+"</p>";
    }).join("");
  }
  var doc=new DOMParser().parseFromString(html,"text/html");
  function walk(node){
    var out="";
    Array.prototype.forEach.call(node.childNodes,function(child){
      if(child.nodeType===3){out+=esc(child.textContent);return;}
      if(child.nodeType!==1)return;
      var tag=child.tagName;
      if(tag==="SCRIPT"||tag==="STYLE"||tag==="IFRAME"||tag==="OBJECT"||
         tag==="EMBED"||tag==="FORM"||tag==="IMG"||tag==="SVG"||
         tag==="LINK"||tag==="META"||tag==="BUTTON"||tag==="INPUT")return;
      if(!IQ_SAFE_TAGS[tag]){out+=walk(child);return;}
      if(tag==="BR"||tag==="HR"){out+="<"+tag.toLowerCase()+">";return;}
      var attrs="";
      if(tag==="A"){
        var href=iqSafeUrl(child.getAttribute("href"));
        if(href)attrs=' href="'+esc(href)+'" target="_blank" rel="noopener noreferrer"';
      }
      out+="<"+tag.toLowerCase()+attrs+">"+walk(child)+"</"+tag.toLowerCase()+">";
    });
    return out;
  }
  return walk(doc.body);
}
var iqContentCache={};
var IQ_CONTENT_FALLBACK={
 ar:{
  contact:{title:"تواصل معنا",
    body:'<p>للتواصل والاقتراحات والإبلاغ عن مشكلة، ابعتلنا على البريد: '
      +'<a href="mailto:islam@islamalqaisar.live">islam@islamalqaisar.live</a></p>'},
  faq:{title:"الأسئلة الشائعة",
    body:"<p>لسه ما اتنشرتش أسئلة شائعة هنا. لو عندك سؤال، "
      +'ابعتلنا على <a href="mailto:islam@islamalqaisar.live">islam@islamalqaisar.live</a>'
      +" وهنرد عليك.</p>"}
 },
 en:{
  contact:{title:"Contact us",
    body:'<p>For questions, suggestions or reporting a problem, email us at '
      +'<a href="mailto:islam@islamalqaisar.live">islam@islamalqaisar.live</a>.</p>'},
  faq:{title:"Frequently asked questions",
    body:"<p>No frequently asked questions have been published yet. If you have a question, email "
      +'<a href="mailto:islam@islamalqaisar.live">islam@islamalqaisar.live</a>'
      +" and we will reply.</p>"}
 }
};
function iqContentFallback(slug){
  var lang=iqIsEn()?"en":"ar";
  return IQ_CONTENT_FALLBACK[lang][slug]||{
    title:iqIsEn()?"Information":"معلومات",
    body:iqIsEn()
      ?'<p>This page is not available in English yet. Email <a href="mailto:islam@islamalqaisar.live">islam@islamalqaisar.live</a>.</p>'
      :'<p>الصفحة دي مش متاحة حاليًا. ابعتلنا على <a href="mailto:islam@islamalqaisar.live">islam@islamalqaisar.live</a>.</p>'};
}
function iqShowContentModal(title,bodyHtml,slug){
  $("contentModalTitle").textContent=title||"";
  var bodyEl=$("contentModalBody");
  bodyEl.innerHTML=iqSanitizeHtml(bodyHtml||"");
  var enContent=slug==="privacy"||iqIsEn()||!iqHasArabic(bodyHtml);
  bodyEl.setAttribute("dir",enContent?"ltr":"rtl");
  bodyEl.setAttribute("lang",enContent?"en":"ar");
  bodyEl.style.textAlign="start";
  var closeBtn=document.querySelector("#contentModal [data-close]");
  if(closeBtn)closeBtn.textContent=iqIsEn()?"Close":"إغلاق";
  var d=$("contentModal");
  if(d&&d.showModal&&!d.open)d.showModal();
}
function iqOpenContentPage(slug,fallbackModalId){
  function fallback(){
    if(fallbackModalId){
      var d=$(fallbackModalId);
      if(d&&d.showModal){d.showModal();return;}
    }
    var fb=iqContentFallback(slug);
    iqShowContentModal(fb.title,fb.body,slug);
  }
  if(iqContentCache[slug]){
    var cached=iqContentCache[slug];
    if(iqIsEn()&&slug!=="privacy"&&(iqHasArabic(cached.title)||iqHasArabic(cached.body)))fallback();
    else iqShowContentModal(cached.title,cached.body,slug);
    return;
  }
  try{
    if(typeof fetch!=="function"){fallback();return;}
    var ctrl=(typeof AbortController!=="undefined")?new AbortController():null;
    var timer=setTimeout(function(){try{if(ctrl)ctrl.abort();}catch(e){}},2500);
    fetch(IQ_AUTH_BASE+"/api/content/"+encodeURIComponent(slug),
          {signal:ctrl?ctrl.signal:undefined})
      .then(function(res){
        clearTimeout(timer);
        return res&&res.ok?res.json():null;
      })
      .then(function(data){
        var page=data&&(data.content||data.page)||data;
        if(typeof page==="string")page={body:page};
        var body=page&&(page.body||page.content||page.html||page.text);
        if(!body||!String(body).trim()){fallback();return;}
        var titles=iqIsEn()
          ?{about:"About us",privacy:"Privacy Policy",terms:"Terms of use",
            contact:"Contact us",faq:"Frequently asked questions"}
          :{about:"من نحن",privacy:"Privacy Policy",terms:"شروط الاستخدام",
            contact:"تواصل معنا",faq:"الأسئلة الشائعة"};
        iqContentCache[slug]={title:(page.title||titles[slug]||""),body:String(body)};
        if(iqIsEn()&&slug!=="privacy"&&(iqHasArabic(iqContentCache[slug].title)||iqHasArabic(body)))fallback();
        else iqShowContentModal(iqContentCache[slug].title,iqContentCache[slug].body,slug);
      })
      .catch(function(){clearTimeout(timer);fallback();});
  }catch(e){fallback();}
}
/* JS/tool error report: message + tool id + path only, no personal data,
   at most once a minute, silent. Server stamps the time. */
var iqLastErrorAt=0;
function iqReportError(msg){
  try{
    var now=Date.now();
    if(now-iqLastErrorAt<60000||typeof fetch!=="function")return;
    msg=msg?String(msg).slice(0,300):"";
    if(!msg)return;
    iqLastErrorAt=now;
    var toolId=(typeof current!=="undefined"&&current&&current.id)?current.id:"";
    fetch(IQ_AUTH_BASE+"/api/error",{
      method:"POST",keepalive:true,
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({message:msg,path:location.pathname,tool:toolId})
    }).catch(function(){});
  }catch(err){}
}
window.addEventListener("error",function(e){iqReportError(e&&e.message);});
window.addEventListener("unhandledrejection",function(e){
  var r=e&&e.reason;iqReportError(r&&(r.message||String(r)));
});

/* ---------- platform UI ---------- */
var activeCat=null, query=""; /* null = home; "all"|"hot"|"fresh"|"fav"|catId = catalog */
var openCats={};
/* ---------- local preferences (theme/lang/favorites/recent) — browser only ---------- */
function storeGet(key,fallback){
  try{var raw=localStorage.getItem("alqaisar:"+key);
    return raw===null?fallback:JSON.parse(raw);}catch(e){return fallback;}
}
function storeSet(key,value){
  try{localStorage.setItem("alqaisar:"+key,JSON.stringify(value));}catch(e){}
}
var favTools={};
(function(){
  var saved=storeGet("favs",[]);
  if(Array.isArray(saved))saved.forEach(function(id){
    if(TOOLS.some(function(t){return t.id===id;}))favTools[id]=1;
  });
})();
var recentTools=(function(){
  var saved=storeGet("recent",[]);
  if(!Array.isArray(saved))return [];
  return saved.filter(function(id,i){
    return typeof id==="string"&&saved.indexOf(id)===i&&!!resolveTool(id);
  }).slice(0,8);
})();
function recordRecent(tabId){
  recentTools=[tabId].concat(recentTools.filter(function(id){return id!==tabId;})).slice(0,8);
  storeSet("recent",recentTools);
}
var current=null, currentHub=null, lastResultText="", timerId=null;
var CAT_COLORS={ai:"#4338ca",money:"#0b6e5d",time:"#2563eb",text:"#7c3aed",media:"#db2777",units:"#0891b2",
 health:"#dc2626",pdf:"#b91c1c",data:"#059669",video:"#9333ea",web:"#0284c7",
 business:"#4f46e5",advanced:"#b45309"};
function catColor(id){return CAT_COLORS[id]||"#0b6e5d";}
function svgIcon(paths,w){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(w||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths+"</svg>";}
var UI_ICONS={
 home:'<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
 all:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 hot:'<path d="M12 3c1 3-2 4.5-2 7a4 4 0 0 0 8 0c0-1.5-.5-2.5-1-3.5 2 1.2 3 3.2 3 5.5a8 8 0 1 1-16 0c0-4 3.5-6 5-9 1.2 1.8 2 2.7 3 3z"/>',
 fresh:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="3.2"/>',
 fav:'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z"/>',
 recent:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
 arrow:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 arrowLtr:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 upload:'<path d="M12 16V5M7 9l5-5 5 5"/><path d="M4 19h16"/>',
 file:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>',
 share:'<circle cx="6" cy="12" r="2.6"/><circle cx="17.5" cy="5.5" r="2.6"/><circle cx="17.5" cy="18.5" r="2.6"/><path d="M8.3 10.8l6.9-4M8.3 13.2l6.9 4"/>',
 shield:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
 bolt:'<path d="M13 2L4 14h6l-1 8 9-12h-6z"/>',
 gift:'<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8s-4 0-4-2.5S12 3 12 8zM12 8s4 0 4-2.5S12 3 12 8z"/>',
 phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
 moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2L19 19M19 5l-1.8 1.8M6.8 17.2L5 19"/>'
};
function L(ar,en){return LANG==="en"?en:ar;}
function badgesHtml(t){
  var h='<span class="badge free">'+L("مجاني","Free")+"</span>";
  if(t.hot)h+='<span class="badge hot">'+L("الأكثر استخدامًا","Popular")+"</span>";
  if(t.fresh)h+='<span class="badge fresh">'+L("جديد","New")+"</span>";
  return h;
}
function toolCard(t,openId,disp){
  if(typeof openId!=="string")openId=t.id;
  if(!disp||typeof disp!=="object"||!disp.title)disp=null;
  var c=CATS.filter(function(x){return x.id===t.cat;})[0];
  var favOn=!!favTools[t.id];
  var disMsg=iqDisabledMsg(openId)||iqDisabledMsg(t.id)||
    (disp?iqDisabledMsg(disp.id):null);
  return '<div class="card'+(disMsg?" tool-disabled":"")+'" style="--cc:'+catColor(t.cat)+'">'
    +'<button type="button" class="fav'+(favOn?" on":"")+'" data-fav="'+t.id+'" aria-pressed="'+(favOn?"true":"false")+'" aria-label="'+esc(favOn?L("إزالة «"+toolTitle(t)+"» من المفضلة","Remove \u201C"+toolTitle(t)+"\u201D from favorites"):L("إضافة «"+toolTitle(t)+"» للمفضلة","Add \u201C"+toolTitle(t)+"\u201D to favorites"))+'" title="'+L("المفضلة","Favorite")+'">'
    +(favOn?"★":"☆")+"</button>"
    +'<button type="button" class="card-main" data-tool="'+openId+'">'
    +'<span class="card-top"><span class="card-ico">'+iqToolIconHtml(disp||t,c?c.icon:"")+'</span>'
    +'<span class="card-badges">'+badgesHtml(disp||t)
    +(disMsg?'<span class="badge disabled-badge">'+L("متوقفة مؤقتًا","Temporarily off")+"</span>":"")
    +"</span></span>"
    +'<span class="t">'+esc(toolTitle(disp||t))+"</span>"
    +'<span class="d">'+esc(disMsg||toolDesc(disp||t))+"</span>"
    +'<span class="go">'+(disMsg?L("غير متاحة حاليًا","Unavailable now"):L("استخدم الأداة","Use tool"))
    +svgIcon(LANG==="en"?UI_ICONS.arrowLtr:UI_ICONS.arrow,2.2)+"</span></button></div>";
}
function bindCards(root){
  if(!root)return;
  root.querySelectorAll("[data-fav]").forEach(function(el){
    el.addEventListener("click",function(e){
      e.stopPropagation();e.preventDefault();
      toggleFav(el.getAttribute("data-fav"));
    });
  });
  root.querySelectorAll("[data-tool]").forEach(function(el){
    el.addEventListener("click",function(){openTool(el.getAttribute("data-tool"));});
  });
}
var toastTimer=null;
function toast(msg){
  var el=$("toast");el.textContent=msg;el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){el.classList.remove("show");},2600);
}
function hideToast(){
  var el=$("toast");if(!el)return;
  clearTimeout(toastTimer);toastTimer=null;
  el.classList.remove("show");
}
function toggleFav(id){
  if(TOOL_ALIAS[id])id=TOOL_ALIAS[id];
  if(favTools[id]){delete favTools[id];toast(L("اتشالت من المفضلة","Removed from favorites"));}
  else{favTools[id]=1;toast(L("اتضافت للمفضلة ★","Added to favorites ★"));}
  storeSet("favs",Object.keys(favTools));
  renderSidebar();renderCatalog();syncToolFav();
}

/* ---------- sidebar ---------- */
function sideItem(id,icon,name,count){
  return '<button type="button" class="side-item'+(activeCat===id?" on":"")+'" data-side-cat="'+id+'"'
    +(activeCat===id?' aria-current="true"':"")
    +">"+svgIcon(icon)+'<span class="nm">'+esc(name)+'</span>'
    +(count!==null?'<span class="ct">'+fmt(count)+"</span>":"")+"</button>";
}
function renderSidebar(){
  var nav=$("sideNav");if(!nav)return;
  var keepScroll=nav.scrollTop;
  var visTools=iqVisibleTools();
  var favVisible=Object.keys(favTools).filter(function(id){
    var t=TOOLS.filter(function(x){return x.id===id;})[0];
    return t&&!iqIsHidden(t);
  }).length;
  var html='<div class="side-sec">'+L("التنقل","Navigate")+"</div>"
    +sideItem("home",UI_ICONS.home,L("الرئيسية","Home"),null)
    +sideItem("all",UI_ICONS.all,L("جميع الأدوات","All tools"),visTools.length)
    +sideItem("hot",UI_ICONS.hot,L("الأكثر استخدامًا","Most used"),visTools.filter(function(t){return t.hot;}).length)
    +sideItem("fresh",UI_ICONS.fresh,L("الأدوات الجديدة","New tools"),visTools.filter(function(t){return t.fresh;}).length)
    +sideItem("fav",UI_ICONS.fav,L("المفضلة","Favorites"),favVisible);
  function sideToolBtn(id,title,isFav){
    var isCur=current&&current.id===id;
    return '<button type="button" class="side-tool'+(isCur?" on":"")+'" data-side-tool="'+id+'"'
      +(isCur?' aria-current="true"':"")+">"+esc(title)
      +(isFav?' <span class="favstar">★</span>':"")+"</button>";
  }
  if(recentTools.length){
    html+='<div class="side-sec">'+L("آخر أدوات استخدمتها","Recently used")+"</div>"
      +'<div class="side-tools">'
      +recentTools.map(function(id){
        var r=resolveTool(id);if(!r||iqIsHidden(r.tool)||iqHidden[id])return "";
        return sideToolBtn(id,toolTitle(r.tab),!!favTools[r.tool.id]);
      }).join("")+"</div>";
  }
  var favIds=Object.keys(favTools);
  if(favIds.length){
    html+='<div class="side-sec">'+L("أدواتك المفضلة","Your favorites")+"</div>"
      +'<div class="side-tools">'
      +favIds.map(function(id){
        var t=TOOLS.filter(function(x){return x.id===id;})[0];
        return t&&!iqIsHidden(t)?sideToolBtn(id,toolTitle(t),true):"";
      }).join("")+"</div>";
  }
  html+='<div class="side-sec">'+L("أقسام الأدوات","Categories")+"</div>";
  CATS.forEach(function(c){
    var tools=visTools.filter(function(t){return t.cat===c.id;});
    if(!tools.length)return; /* fix33: no empty legacy categories */
    var open=!!openCats[c.id];
    html+='<button type="button" class="side-item'+(activeCat===c.id?" on":"")+(open?" open":"")
      +'" data-side-toggle="'+c.id+'" aria-expanded="'+(open?"true":"false")+'">'
      +svgIcon(c.icon)+'<span class="nm">'+esc(catName(c))+'</span>'
      +'<span class="ct">'+fmt(tools.reduce(function(a,t){return a+(t.tabs?t.tabs.length:1);},0))+"</span>"
      +'<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'
      +"</button>";
    if(open){
      html+='<div class="side-tools">'
        +'<button type="button" class="side-tool side-viewall" data-side-cat="'+c.id+'">'
        +L("عرض كل أدوات القسم","View all in this category")+"</button>"
        +tools.map(function(t){
          var isCur=current&&(current.id===t.id||(currentHub&&currentHub.id===t.id));
          return '<button type="button" class="side-tool'
            +(isCur?" on":"")+'" data-side-tool="'+t.id+'"'
            +(isCur?' aria-current="true"':"")
            +">"+esc(toolTitle(t))
            +(favTools[t.id]?' <span class="favstar">★</span>':"")
            +"</button>";
        }).join("")
        +"</div>";
    }
  });
  nav.innerHTML=html;
  nav.scrollTop=keepScroll;
  $("sideCount").textContent=fmt(visTools.length)+" "+L("أدوات مجانية","free tools")+" · "+fmt(visTools.reduce(function(a,t){return a+(t.tabs?t.tabs.length:1);},0))+" "+L("وظيفة","functions");
  renderFootCats();
}
function openSidebar(){
  document.body.classList.add("side-open");
  $("menuBtn").setAttribute("aria-expanded","true");
  $("sideClose").focus();
}
function closeSidebar(){
  if(!document.body.classList.contains("side-open"))return;
  document.body.classList.remove("side-open");
  $("menuBtn").setAttribute("aria-expanded","false");
}

/* ---------- search: Arabic normalization + dialect/synonym expansion ---------- */
function normAr(s){
  return String(s==null?"":s).toLowerCase()
    .replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d);})
    .replace(/[۰-۹]/g,function(d){return "۰۱۲۳۴۵۶۷۸۹".indexOf(d);})
    .replace(/[ً-ٰٟـ]/g,"")
    .replace(/[إأآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي")
    .replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/ء/g,"")
    .replace(/[^a-z0-9؀-ۿ]+/g," ").replace(/\s+/g," ").trim();
}
function editDist(a,b){
  if(Math.abs(a.length-b.length)>1)return 2;
  var i,j,prev=[],cur=[];
  for(j=0;j<=b.length;j++)prev[j]=j;
  for(i=1;i<=a.length;i++){
    cur=[i];
    for(j=1;j<=b.length;j++){
      cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
    }
    prev=cur;
  }
  return prev[b.length];
}
function wordHit(hayWords,w){
  for(var i=0;i<hayWords.length;i++){
    var h=hayWords[i];
    if(h.indexOf(w)>-1||w.indexOf(h)>-1&&h.length>=3)return true;
    if(w.length>=4&&h.length>=4&&editDist(h,w)<=1)return true;
  }
  return false;
}
/* words that carry no tool meaning in dialect requests ("اعمل/عايز/أداة…") */
var SEARCH_STOP={};
"اعمل اعملي عايز عاوز عاوزه اريد ابغي ابغى محتاج من فضلك لو سمحت اداه اداة برنامج موقع اونلاين مجانا مجاني please make create i want need tool online free the a an for me my"
  .split(/\s+/).forEach(function(w){SEARCH_STOP[normAr(w)]=1;});
/* single-word synonyms (dialect + English) -> expansion words */
var WORD_SYN={};
[
 ["صغر","ضغط تصغير compress"],["اصغر","ضغط تصغير compress"],["تصغير","ضغط compress"],
 ["قلل","ضغط تصغير"],["كبس","ضغط"],["ضغط","تصغير compress"],
 ["حول","تحويل convert"],["تحويل","convert"],["غير","تحويل"],
 ["شيل","ازاله حذف remove"],["امسح","ازاله حذف استخراج remove extract"],
 ["ازاله","حذف remove"],["حذف","ازاله remove"],["طلع","استخراج extract"],
 ["استخرج","استخراج extract"],["استخراج","extract"],["اقرا","قراءه استخراج ocr"],
 ["قص","تقطيع trim cut crop"],["قطع","قص trim cut"],["قسم","تقسيم split"],
 ["ادمج","دمج merge"],["اجمع","دمج merge"],["ركب","دمج"],
 ["باسورد","كلمه سر password"],["باسوورد","كلمه سر password"],["سر","password"],
 ["صوره","صور image photo"],["صور","صوره image"],["فديو","فيديو video"],
 ["اكسل","excel"],["اكسيل","excel"],["جدول","excel بيانات"],
 ["دهب","ذهب gold"],["فلوس","مال"],["عمري","عمر سن"],["سني","عمر سن"],
 ["واتس","واتساب whatsapp"],
 ["ترجم","ترجمه ترجمة translate"],["صحح","تصحيح تدقيق proofread"],
 ["اكتب","كتابه كاتب write"],["حساب","حاسبه احسب"],["احسب","حاسبه حساب"],
 ["كلمه","password"],["خلفيه","background"],["نص","text"],
 ["ملف","file"],["ملفات","file"],["رابط","link url"],["لينك","رابط link"],
 ["compress","ضغط تصغير"],["convert","تحويل"],["remove","ازاله حذف"],
 ["extract","استخراج"],["trim","قص"],["cut","قص"],["merge","دمج"],
 ["split","تقسيم"],["image","صوره صور"],["photo","صوره صور"],
 ["picture","صوره صور"],["background","خلفيه"],["resume","سيره ذاتيه cv"],
 ["scan","مسح استخراج ocr"],["text","نص"],["file","ملف"],["smaller","ضغط تصغير"]
].forEach(function(pair){
  var k=normAr(pair[0]),add=normAr(pair[1]).split(/\s+/).filter(Boolean);
  WORD_SYN[k]=(WORD_SYN[k]||[]).concat(add);
});
/* phrase intents: [phrase, expansion terms, boosted tool/member ids in rank order] */
var PHRASE_SYN=[
 ["وقع pdf","توقيع pdf",["pdfsign","signpad"]],
 ["توقيع على pdf","توقيع pdf",["pdfsign","signpad"]],
 ["امضاء على مستند","توقيع pdf",["pdfsign","signpad"]],
 ["sign pdf","توقيع pdf",["pdfsign","signpad"]],
 ["حط لوجو","شعار صورة",["imglogo","imgwm"]],
 ["اضافه شعار","شعار صورة",["imglogo","imgwm"]],
 ["add logo","شعار صورة",["imglogo","imgwm"]],
 ["قارن اكسل","مقارنة excel",["excelcompare","exceltool"]],
 ["مقارنه ملفين","مقارنة ملفات",["excelcompare","pdfcompare"]],
 ["compare excel","مقارنة excel",["excelcompare"]],
 ["ابعاد الفيديو","ابعاد فيديو",["videoresize","videocompress"]],
 ["صغر ابعاد فيديو","ابعاد فيديو",["videoresize","videocompress"]],
 ["resize video","ابعاد فيديو",["videoresize"]],
 ["حول صوت","تحويل صوت",["audioconvert","audiotool"]],
 ["تحويل صوت","تحويل صوت",["audioconvert","audiotool"]],
 ["convert audio","تحويل صوت",["audioconvert"]],
 ["صغر ملف","ضغط ملف",["videocompress","pdfcompress","imgcompress"]],
 ["اصغر ملف","ضغط ملف",["videocompress","pdfcompress","imgcompress"]],
 ["تصغير ملف","ضغط ملف",["videocompress","pdfcompress","imgcompress"]],
 ["ضغط ملف","ضغط ملف",["videocompress","pdfcompress","imgcompress"]],
 ["قلل حجم","ضغط حجم",["videocompress","pdfcompress","imgcompress"]],
 ["صغر صوره","ضغط صور",["imgcompress","batchimg"]],
 ["ضغط صوره","ضغط صور",["imgcompress","batchimg"]],
 ["ضغط pdf","ضغط pdf",["pdfcompress"]],
 ["compress pdf","ضغط pdf",["pdfcompress"]],
 ["compress image","ضغط صور",["imgcompress","batchimg"]],
 ["compress file","ضغط ملف",["videocompress","pdfcompress","imgcompress"]],
 ["make file smaller","ضغط ملف",["videocompress","pdfcompress","imgcompress"]],
 ["حول صوره","تحويل صور",["imgresize","batchimg"]],
 ["تحويل صوره","تحويل صور",["imgresize","batchimg"]],
 ["غير صيغه صوره","تحويل صور",["imgresize","batchimg"]],
 ["convert image","تحويل صور",["imgresize","batchimg"]],
 ["convert photo","تحويل صور",["imgresize","batchimg"]],
 ["صوره ل pdf","صوره pdf",["imgpdf"]],
 ["صوره الى pdf","صوره pdf",["imgpdf"]],
 ["image to pdf","صوره pdf",["imgpdf"]],
 ["pdf لصور","pdf صور",["pdf2img"]],
 ["pdf الى صور","pdf صور",["pdf2img"]],
 ["pdf to image","pdf صور",["pdf2img"]],
 ["اعمل cv","سيره ذاتيه",["cvbuilder","aicv","cvanalyze"]],
 ["cv","سيره ذاتيه",["cvbuilder","aicv","cvanalyze"]],
 ["سي في","سيره ذاتيه",["cvbuilder","aicv"]],
 ["سيره ذاتيه","سيره ذاتيه cv",["cvbuilder","aicv","cvanalyze"]],
 ["make cv","سيره ذاتيه",["cvbuilder","aicv"]],
 ["make resume","سيره ذاتيه",["cvbuilder","aicv"]],
 ["resume","سيره ذاتيه",["cvbuilder","aicv"]],
 ["شيل الخلفية","ازاله خلفيه",["imgbgai","imgbg"]],
 ["شيل خلفية","ازاله خلفيه",["imgbgai","imgbg"]],
 ["ازاله الخلفية","ازاله خلفيه",["imgbgai","imgbg"]],
 ["امسح الخلفية","ازاله خلفيه",["imgbgai","imgbg"]],
 ["remove background","ازاله خلفيه",["imgbgai","imgbg"]],
 ["خلفيه شفافه","ازاله خلفيه شفافه",["imgbgai","imgbg"]],
 ["ازاله خلفيه ai","ازاله خلفيه ذكاء اصطناعي",["imgbgai"]],
 ["امسح نص","استخراج نص ocr",["ocr","pdftext","docxtext"]],
 ["استخرج نص","استخراج نص",["ocr","pdftext","docxtext"]],
 ["طلع النص","استخراج نص",["ocr","pdftext","docxtext"]],
 ["نص من صوره","استخراج نص صوره ocr",["ocr"]],
 ["اقرا صوره","استخراج نص صوره ocr",["ocr","qrscan"]],
 ["extract text","استخراج نص",["ocr","pdftext","docxtext"]],
 ["scan text","استخراج نص ocr",["ocr"]],
 ["ocr","استخراج نص صوره",["ocr"]],
 ["ضغط فيديو","ضغط فيديو تصغير",["videocompress"]],
 ["صغر فيديو","ضغط فيديو تصغير",["videocompress"]],
 ["تصغير فيديو","ضغط فيديو تصغير",["videocompress"]],
 ["compress video","ضغط فيديو",["videocompress"]],
 ["تحويل فيديو","تحويل صيغه فيديو",["videoconvert"]],
 ["غير صيغه فيديو","تحويل صيغه فيديو",["videoconvert"]],
 ["convert video","تحويل صيغه فيديو",["videoconvert"]],
 ["استخراج mp3","استخراج صوت mp3 فيديو",["videomp3"]],
 ["صوت من فيديو","استخراج صوت mp3 فيديو",["videomp3"]],
 ["video to mp3","استخراج صوت mp3 فيديو",["videomp3"]],
 ["اعمل gif","gif صوره متحركه فيديو",["videogif"]],
 ["صوره متحركه","gif صوره متحركه فيديو",["videogif"]],
 ["قص فيديو","قص فيديو",["videotrim","videoframe"]],
 ["قطع فيديو","قص فيديو",["videotrim"]],
 ["trim video","قص فيديو",["videotrim"]],
 ["cut video","قص فيديو",["videotrim"]],
 ["قص صوت","قص صوت",["audiotool"]],
 ["trim audio","قص صوت",["audiotool"]],
 ["ادمج pdf","دمج pdf",["pdfmerge"]],
 ["دمج pdf","دمج pdf",["pdfmerge"]],
 ["merge pdf","دمج pdf",["pdfmerge"]],
 ["قسم pdf","تقسيم pdf",["pdfsplit"]],
 ["split pdf","تقسيم pdf",["pdfsplit"]],
 ["اعمل qr","qr باركود",["qr","qradvanced"]],
 ["qr code","qr باركود",["qr","qradvanced","qrscan"]],
 ["كلمه سر","كلمه سر password",["password","passcheck"]],
 ["باسورد قوي","كلمه سر password",["password"]],
 ["strong password","كلمه سر password",["password","passcheck"]],
 ["احسب زكاه","زكاه",["zakat","zakattotal","zakatgold"]],
 ["زكاه الدهب","زكاه ذهب",["zakatgold"]],
 ["احسب ميراث","ميراث مواريث",["inheritance"]],
 ["احسب عمري","عمر",["age"]],
 ["كام سني","عمر",["age"]],
 ["اكتب الرقم بالحروف","تفقيط ارقام حروف",["tafqeet"]],
 ["تفقيط","تفقيط ارقام حروف",["tafqeet"]],
 ["ترجم نص","ترجمه",["aitranslate"]],
 ["translate","ترجمه",["aitranslate"]],
 ["صحح نص","تصحيح لغوي",["aiproof"]],
 ["اعمل فاتوره","فاتوره",["invoice","quote"]],
 ["توقيع","توقيع signature",["signpad"]],
 ["صوت لنص","صوت نص كتابه",["stt","voicerecord"]],
 ["نص لصوت","نص صوت نطق",["tts"]],
 ["speech to text","صوت نص",["stt"]],
 ["text to speech","نص صوت",["tts"]],
 ["عد كلمات","عد كلمات حروف",["wordcount"]],
 ["نظف نص","تنظيف نص",["cleantext"]],
 ["سجل صوت","تسجيل صوت",["voicerecord"]],
 ["حول عمله","تحويل عملات سعر صرف",["currency"]],
 ["سعر الدهب","ذهب مصنعيه",["goldcalc","zakatgold"]],
 ["احسب مرتب","مرتب راتب صافي",["salary","netsalary"]],
 ["كتلة الجسم","bmi وزن جسم",["bmi","idealweight"]],
 ["احسب سعرات","سعرات حراريه",["calories","water"]],
 ["تحويل هجري","هجري ميلادي",["hijri","hijritogreg"]],
 ["رابط واتساب","واتساب رابط",["walink"]],
 ["whatsapp link","واتساب رابط",["walink"]]
].map(function(r){return{phrase:normAr(r[0]).split(/\s+/).filter(function(w){return w&&!SEARCH_STOP[w];}).join(" "),terms:normAr(r[1]).split(/\s+/).filter(Boolean),ids:r[2]};})
 .sort(function(a,b){return b.phrase.length-a.phrase.length;});
var _expCache={key:null,val:null};
function expandQuery(raw){
  var q=normAr(raw);
  if(_expCache.key===q)return _expCache.val;
  var words=q?q.split(/\s+/):[],covered={},phraseTerms=[],boost={},matched=false;
  var cleanWords=words.filter(function(w){return !SEARCH_STOP[w];});
  var padded=" "+cleanWords.join(" ")+" ";
  PHRASE_SYN.forEach(function(p){
    if(padded.indexOf(" "+p.phrase+" ")>-1){
      matched=true;
      p.phrase.split(/\s+/).forEach(function(w){covered[w]=1;});
      p.terms.forEach(function(t){if(phraseTerms.indexOf(t)<0)phraseTerms.push(t);});
      p.ids.forEach(function(id,i){
        var v=100-i*8;
        if(!boost[id]||boost[id]<v)boost[id]=v;
      });
    }
  });
  var restGroups=[];
  cleanWords.forEach(function(w){
    if(covered[w])return;
    var alts=[w].concat(WORD_SYN[w]||[]);
    restGroups.push(alts.filter(function(a,i){return alts.indexOf(a)===i;}));
  });
  var terms=phraseTerms.slice();
  restGroups.forEach(function(g){g.forEach(function(a){if(terms.indexOf(a)<0)terms.push(a);});});
  var val={q:q,words:words,terms:terms,phraseTerms:phraseTerms,
           restGroups:restGroups,boost:boost,hasPhrase:matched};
  _expCache={key:q,val:val};
  return val;
}
function toolHay(t){
  var tabTxt=t.tabs?t.tabs.map(function(m){
    return m.title+" "+m.desc+" "+(m.kw||"")+" "+(EN_TITLES[m.id]||"")+" "+(EN_DESCS[m.id]||"")+" "+m.id;
  }).join(" "):"";
  var c=CATS.filter(function(x){return x.id===t.cat;})[0];
  var catTxt=c?c.name+" "+c.desc+" "+(EN_CATS[c.id]?EN_CATS[c.id].join(" "):""):"";
  return normAr(t.title+" "+t.desc+" "+(t.kw||"")+" "+(EN_TITLES[t.id]||"")+" "+
    (EN_DESCS[t.id]||"")+" "+catTxt+" "+tabTxt+" "+t.id);
}
function altHit(hay,hayWords,alts){
  return alts.some(function(a){return hay.indexOf(a)>-1||wordHit(hayWords,a);});
}
function boostFor(t,ex){
  var b=ex.boost[t.id]||0;
  if(t.tabs)t.tabs.forEach(function(m){if((ex.boost[m.id]||0)>b)b=ex.boost[m.id];});
  return b;
}
function matchesQuery(t){
  if(!query)return true;
  var ex=expandQuery(query);
  if(!ex.terms.length&&!Object.keys(ex.boost).length)return true;
  var hay=toolHay(t),hayWords=hay.split(/\s+/).filter(Boolean);
  var restOk=ex.restGroups.every(function(g){return altHit(hay,hayWords,g);});
  if(!restOk)return false;
  if(!ex.hasPhrase)return true;
  if(boostFor(t,ex)>0)return true;
  return ex.phraseTerms.every(function(term){return hay.indexOf(term)>-1;});
}
function matches(t){
  if(iqIsHidden(t))return false;
  if(activeCat==="fav"&&!favTools[t.id])return false;
  if(activeCat==="hot"&&!t.hot)return false;
  if(activeCat==="fresh"&&!t.fresh)return false;
  if(activeCat&&["all","fav","hot","fresh"].indexOf(activeCat)<0&&t.cat!==activeCat)return false;
  return matchesQuery(t);
}
function bestTab(t,q){
  if(!t.tabs)return null;
  var ex=expandQuery(q),best=null,bestScore=0;
  t.tabs.forEach(function(m){
    if(iqHidden[m.id])return;
    var title=normAr(m.title+" "+(EN_TITLES[m.id]||"")),
        hay=normAr(m.title+" "+m.desc+" "+(m.kw||"")+" "+(EN_TITLES[m.id]||"")+" "+(EN_DESCS[m.id]||"")+" "+m.id),s=0;
    if(ex.boost[m.id])s+=ex.boost[m.id];
    ex.terms.forEach(function(term){
      if(title.indexOf(term)>-1)s+=6;
      else if(hay.indexOf(term)>-1)s+=2;
    });
    if(s>bestScore){bestScore=s;best=m;}
  });
  return bestScore?best:null;
}
function searchScore(t,q){
  var ex=expandQuery(q);
  var title=normAr(t.title+(t.tabs?" "+t.tabs.map(function(m){return m.title;}).join(" "):"")),
      en=normAr((EN_TITLES[t.id]||"")+" "+(EN_DESCS[t.id]||"")+(t.tabs?" "+t.tabs.map(function(m){return (EN_TITLES[m.id]||"")+" "+(EN_DESCS[m.id]||"");}).join(" "):"")),
      hay=toolHay(t),score=boostFor(t,ex);
  ex.terms.forEach(function(term){
    if(title.indexOf(term)>-1)score+=6;
    if(en.indexOf(term)>-1)score+=5;
    if(hay.indexOf(term)>-1)score+=2;
  });
  if(t.hot)score+=1;
  return score;
}
function searchTools(q){
  return TOOLS.filter(function(t){return !iqIsHidden(t)&&matchesQuery(t);})
    .sort(function(a,b){return searchScore(b,q)-searchScore(a,q);});
}
var suggestIdx=-1;
function renderSuggest(){
  var box=$("suggestBox"),q=normAr(query);
  suggestIdx=-1;
  if(!q){box.className="suggest";box.innerHTML="";$("searchInput").setAttribute("aria-expanded","false");return;}
  var hits=searchTools(query).slice(0,9);
  if(!hits.length){
    box.innerHTML='<div class="sg-none">'+L("ما لقيناش أداة بالاسم ده — جرّب كلمة أقصر أو مرادف تاني.","No tool found — try a shorter word or a synonym.")+"</div>";
  }else{
    var html='<div class="sg-cat">'+L("اقتراحات","Suggestions")+"</div>";
    hits.forEach(function(t){
      var c=CATS.filter(function(x){return x.id===t.cat;})[0];
      var bt=bestTab(t,q);
      html+='<button type="button" role="option" data-suggest="'+(bt?bt.id:t.id)+'">'
        +'<span class="sg-ico" style="color:'+catColor(t.cat)+';background:color-mix(in srgb,'+catColor(t.cat)+' 13%,var(--surface))">'
        +svgIcon(c?c.icon:"")+'</span><span class="sg-tx"><b>'+esc(bt?toolTitle(bt):toolTitle(t))+"</b><small>"
        +esc((c?catName(c)+" — ":"")+(bt?toolTitle(t)+" — "+toolDesc(bt):toolDesc(t)))+"</small></span></button>";
    });
    box.innerHTML=html;
    box.querySelectorAll("[data-suggest]").forEach(function(el){
      el.addEventListener("click",function(){hideSuggest();openTool(el.getAttribute("data-suggest"));});
    });
  }
  box.className="suggest show";
  $("searchInput").setAttribute("aria-expanded","true");
}
function hideSuggest(){
  var box=$("suggestBox");box.className="suggest";suggestIdx=-1;
  $("searchInput").setAttribute("aria-expanded","false");
}
function moveSuggest(dir){
  var items=$("suggestBox").querySelectorAll("[data-suggest]");
  if(!items.length)return;
  suggestIdx=(suggestIdx+dir+items.length)%items.length;
  items.forEach(function(el,i){el.classList.toggle("active",i===suggestIdx);});
  items[suggestIdx].scrollIntoView({block:"nearest"});
}

/* ---------- catalog / navigation ---------- */
function viewHead(icon,title,desc,color){
  return '<div class="cat-head" style="--cc:'+(color||"var(--brand)")+'"><div class="cat-ico">'+svgIcon(icon)
    +"</div><div><h2>"+esc(title)+"</h2><p>"+esc(desc)+"</p></div></div>";
}
/* ---------- rich home sections (built from the live tool registry) ---------- */
function homeCard(id){
  var r=resolveTool(id);
  if(!r||iqIsHidden(r.tool)||iqHidden[id])return "";
  return toolCard(r.tool,id,TOOL_ALIAS[id]?r.tab:null);
}
function homeCards(ids){
  var seen={},out=[];
  ids.forEach(function(id){
    var r=resolveTool(id);
    if(!r||seen[id])return;
    seen[id]=1;
    var h=homeCard(id);
    if(h)out.push(h);
  });
  return out.join("");
}
function homeSec(icon,title,desc,inner,color,moreCat){
  if(!inner)return "";
  return '<section class="home-sec"><div class="cat-head" style="--cc:'+(color||"var(--brand)")+'">'
    +'<div class="cat-ico">'+svgIcon(icon)+'</div><div class="sec-tx"><h2>'+esc(title)+"</h2><p>"+esc(desc)+"</p></div>"
    +(moreCat?'<button type="button" class="sec-more" data-home-cat="'+moreCat+'">'+L("عرض الكل","View all")+"</button>":"")
    +'</div><div class="grid">'+inner+"</div></section>";
}
var HOME_CHOSEN=["pdfhub","imagehub","cvhub","aiassistant","zakathub","datehub","seohub","goldcalc"];
var HOME_SECTIONS=[
 {icon:"fresh",color:"#b45309",
  title:["أحدث ومميزة","New & featured"],
  desc:["إضافات حديثة وأدوات تستاهل التجربة.","Recent additions and tools worth trying."],
  items:["pdfcompress","exceldash","aicv","videotrim","stt","pdftext"]},
 {icon:null,cat:"ai",
  title:["أدوات الذكاء الاصطناعي","AI tools"],
  desc:["مساعد ومترجم ومصحح لغوي — النص اللي تكتبه بيتبعت لخدمة الذكاء الاصطناعي لتوليد الرد.","Assistant, translator & proofreader — your text is sent to the AI service to generate the reply."],
  items:["aiassistant"]},
 
 {icon:null,cat:"business",
  title:["للشغل والأعمال","For work & business"],
  desc:["سيرة ذاتية احترافية بتصميمات عربية وإنجليزية وتحليل ATS.","Professional CVs in Arabic & English designs, with ATS analysis."],
  items:["cvhub"]},
 {icon:null,cat:"media",
  title:["وسائط وصوت","Media & audio"],
  desc:["ضغط وتحويل وقص صور، إزالة خلفية، QR وباركود، قص فيديو وتعديل صوت.","Compress, convert & crop images, remove backgrounds, QR & barcodes, trim video & edit audio."],
  items:["imagehub","qr","stt"]},
 {icon:null,cat:"pdf",
  title:["مركز PDF والمستندات","PDF & documents"],
  desc:["ضغط ودمج وتقسيم PDF واستخراج النص وتحويل الصور — على جهازك من غير رفع.","Compress, merge & split PDF, extract text and convert images — on your device, no upload."],
  items:["pdfcompress","pdfmerge","pdfsplit","pdftext","imgpdf","pdf2img"]},
 {icon:null,cat:"data",
  title:["حسابات وبيانات","Calculators & data"],
  desc:["Excel و CSV وتنظيف بيانات وزكاة وميراث وذهب.","Excel & CSV, data cleaning, zakat, inheritance & gold."],
  items:["exceldash","zakathub","inheritance"]},
 {icon:null,cat:"media",
  title:["نصوص وكتابة","Text & writing"],
  desc:["عدّ وتنظيف واستخراج ومقارنة نصوص، وتصحيح وترجمة بالذكاء الاصطناعي.","Count, clean & extract text, AI proofreading & translation."],
  items:["wordcount","password","aiproof","aitranslate"]}
];
/* Simple calm home (owner order 2026-12-25): 6 main categories,
   limited featured tools (admin-controlled via tool_settings.featured),
   short honest benefits. No tool repeats across home sections. */
var HOME_CATS=[
 {key:"pdf",cats:["pdf"],title:["مستندات و PDF وبيانات","Documents, PDF & data"],
  desc:["دمج وتقسيم وضغط PDF وتنظيف Excel و CSV","Merge, split & compress PDF, clean Excel & CSV"]},
 {key:"media",cats:["media"],title:["وسائط ونصوص يومية","Media, text & daily"],
  desc:["صور وفيديو وصوت ونصوص و QR وكلمات سر","Images, video, audio, text, QR & passwords"]},
 {key:"textai",cats:["ai"],title:["ذكاء اصطناعي","AI tools"],
  desc:["مساعد ذكي ومترجم ومصحح لغوي","AI assistant, translator & proofreader"]},
 {key:"calc",cats:["money","study","time","business","web","advanced"],
  title:["حاسبات وأعمال","Calculators & business"],
  desc:["زكاة وميراث وصلاة وذهب و CV وحسابات","Zakat, inheritance, prayer, gold, CV & calculations"]}
];
function renderHome(){
  var box=$("homeSections");
  if(!box)return;
  var vis=iqVisibleTools();
  var hc=$("heroChips");
  if(hc)hc.innerHTML='<span class="hc-label">'+L("الأكثر طلباً:","Most requested:")+'</span>'
    +'<a class="chip" href="tools/goldcalc.html">'+L("سعر الذهب اليوم","Gold price today")+'</a>'
    +'<a class="chip" href="tools/pdfhub.html#tool=pdfedit">'+L("دمج وضغط PDF","Merge & compress PDF")+'</a>'
    +'<a class="chip" href="tools/pdfhub.html#tool=pdfedit">'+L("توقيع مستند","Sign a document")+'</a>'
    +'<a class="chip" href="tools/goldcalc.html">'+L("حاسبة السبائك","Bullion calculator")+'</a>';
  var hm=$("heroMeta");
  if(hm)hm.textContent=L("8 مراكز متكاملة • تعمل على جهازك بدون تسجيل","8 integrated hubs • Works on your device, no sign-up");
  var html="";
  /* fix36: hub cards exactly as the approved mockup (order, names, descs, blue tags) */
  var HUBS=[
   {href:"tools/pdfhub.html",icon:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M10 13h5M10 17h5"/>',color:"#b45309",t:["المستندات و PDF والبيانات","Documents, PDF & data"],d:["دمج، تنظيم، ضغط، توقيع، وتحويل PDF و Excel","Merge, organise, compress, sign and convert PDF & Excel"],tags:[["محرر PDF","PDF editor"],["تحويل صور","Convert images"],["Excel","Excel"]]},
   {href:"tools/imagehub.html",icon:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',color:"#0b6e5d",t:["الصور والفيديو والنصوص","Images, video & text"],d:["ضغط الصور، إزالة الخلفية، مونتاج الفيديو و QR","Compress images, remove backgrounds, edit video & QR"],tags:[["ضغط صور","Compress"],["فيديو","Video"],["QR","QR"]]},
   {href:"tools/goldcalc.html",icon:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/>',color:"#d97706",t:["حاسبة الذهب والسبائك","Gold & bullion calculator"],d:["أسعار استرشادية تتحدث كل 15 ثانية، مصنعية، سبائك وحساب الربح والخسارة","Indicative prices updated every 15 seconds, making charges, bullion and profit/loss"],tags:[["عيار 21","21 karat"],["سبائك","Bullion"],["ربح/خسارة","Profit/loss"]]},
   {href:"tools/zakathub.html",icon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',color:"#047857",t:["الزكاة والميراث والصلاة","Zakat, inheritance & prayer"],d:["زكاة المال والذهب، تقسيم الميراث، ومواقيت الصلاة","Zakat on money and gold, inheritance shares, prayer times"],tags:[["زكاة","Zakat"],["ميراث","Inheritance"],["قبلة","Qibla"]]},
   {href:"tools/cvhub.html",icon:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 3-3h0a3 3 0 0 1 3 3v2M3 13h18"/>',color:"#1d4ed8",t:["السيرة الذاتية و ATS","CV & ATS"],d:["إنشاء سيرة احترافية، فحص ATS، وخطاب تقديم","Build a professional CV, ATS check and cover letter"],tags:[["قوالب CV","CV templates"],["فحص ATS","ATS check"],["AI","AI"]]},
   {href:"tools/aiassistant.html",icon:'<path d="M12 3l1.7 4.6L18 9l-4.3 1.4L12 15l-1.7-4.6L6 9l4.3-1.4z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',color:"#6d28d9",t:["الذكاء الاصطناعي","Artificial intelligence"],d:["مساعد ذكي، مترجم سياقي، ومصحح لغوي عربي","Smart assistant, contextual translator and Arabic proofreader"],tags:[["شات ذكي","Smart chat"],["ترجمة","Translate"],["تدقيق","Proofread"]]},
   {href:"tools/datehub.html",icon:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 15h3"/>',color:"#0f766e",t:["التواريخ والوحدات والصحة","Dates, units & health"],d:["حاسبة العمر، الهجري، فدان/قيراط، والسعرات","Age, Hijri dates, feddan/qirat and calories"],tags:[["هجري","Hijri"],["وحدات","Units"],["سعرات","Calories"]]},
   {href:"tools/seohub.html",icon:'<path d="M8 6l-5 6 5 6M16 6l5 6-5 6"/>',color:"#334155",t:["SEO وأدوات المطورين","SEO & developer tools"],d:["وسوم SEO، روابط UTM وواتساب، JSON وكلمات سر","SEO tags, UTM & WhatsApp links, JSON and passwords"],tags:[["SEO","SEO"],["UTM","UTM"],["JSON","JSON"]]}
  ];
  var catCards=HUBS.map(function(g){
    return '<a class="hub-card" href="'+g.href+'">'
      +'<span class="hub-ico" style="background:'+g.color+'" aria-hidden="true">'+svgIcon(g.icon,2)+'</span>'
      +'<span class="hub-t">'+esc(L(g.t[0],g.t[1]))+'</span>'
      +'<span class="hub-d">'+esc(L(g.d[0],g.d[1]))+'</span>'
      +'<span class="hub-tags">'+g.tags.map(function(t){return '<span class="hub-tag">'+esc(L(t[0],t[1]))+'</span>';}).join("")+'</span></a>';
  }).join("");
  var blocks={};
  blocks.categories='<section class="home-sec hub-sec"><div class="hub-grid">'+catCards+"</div></section>";
  /* featured: admin-chosen (tool_settings.featured), else honest default set */
  var featIds=Object.keys(iqFeatured).sort(function(a,b){return iqFeatured[a]-iqFeatured[b];});
  var featured=featIds.length?featIds.slice(0,8):HOME_CHOSEN.slice(0,8);
  blocks.featured=homeSec(UI_ICONS.fav,
    L("أدوات مميزة","Featured tools"),
    featIds.length?L("مختارة من إدارة المنصة.","Chosen by the platform admin.")
                  :L("اخترناها لك كنقطة بداية.","Hand-picked as a starting point."),
    homeCards(featured),"#d97706",null)
    +'<p style="text-align:center;margin:6px 0 26px"><a class="cta primary" href="tools.html" '
    +'style="text-decoration:none;display:inline-block;padding:12px 26px;border-radius:12px">'
    +L("عرض جميع الأدوات","View all tools")+"</a></p>";
  /* short honest benefits */
  var feats=[
    [UI_ICONS.gift,L("مجاني وبدون تسجيل","Free, no sign-up"),
     L("كل الأدوات متاحة من غير حساب؛ الحساب اختياري تمامًا.","Every tool works without an account; an account is fully optional.")],
    [UI_ICONS.shield,L("ملفاتك على جهازك","Your files stay on your device"),
     L("أدوات الملفات المحلية بتعالج ملفاتك داخل متصفحك من غير رفع، عدا نصوص أدوات الذكاء الاصطناعي.","Local file tools process files in your browser with no upload — except text sent to the AI tools.")],
    [UI_ICONS.phone,L("خفيف على الموبايل","Light on mobile"),
     L("المكتبات التقيلة بتتحمل بس لما تفتح أداة محتاجاها وبموافقتك.","Heavy libraries load only when a tool needs them, with your consent.")]
  ];
  blocks.benefits='<section class="home-sec"><div class="feat-grid">'
    +feats.map(function(f){
      return '<div class="feat"><div class="card-ico">'+svgIcon(f[0])+"</div><b>"+esc(f[1])
        +"</b><p>"+esc(f[2])+"</p></div>";
    }).join("")+"</div></section>";
  blocks.privacy='<section class="privacy-line"><div class="card-ico">'+svgIcon(UI_ICONS.shield)+"</div><p><b>"
    +L("خصوصيتك: ","Your privacy: ")+"</b>"
    +L("بنستخدم إحصائيات استخدام عامة ومجهولة لتحسين المنصة، من غير ربطها بحسابك أو بملفاتك.",
        "We use general, anonymous usage statistics to improve the platform, without linking them to your account or files.")
    +'</p><a class="btn ghost" href="privacy.html" style="text-decoration:none">'+L("سياسة الخصوصية","Privacy policy")+"</a></section>";
  var blockKeys=["categories","benefits","privacy"];
  if(iqHomeSections){
    var defaultOrder={categories:0,featured:1,benefits:2,privacy:3};
    blockKeys=blockKeys.filter(function(k){
      return !iqHomeSections[k]||iqHomeSections[k].visible;
    }).sort(function(a,b){
      var oa=iqHomeSections[a]?iqHomeSections[a].order:defaultOrder[a];
      var ob=iqHomeSections[b]?iqHomeSections[b].order:defaultOrder[b];
      return oa-ob||defaultOrder[a]-defaultOrder[b];
    });
  }
  html+=blockKeys.map(function(k){return blocks[k]||"";}).join("");
  box.innerHTML=html;
  bindCards(box);
}
function renderFootCats(){
  var box=$("footCats");
  if(!box)return;
  var vis=iqVisibleTools();
  box.innerHTML=CATS.filter(function(c){
    return vis.some(function(t){return t.cat===c.id;});
  }).slice(0,8).map(function(c){
    return '<button type="button" data-foot-cat="'+c.id+'">'+esc(catName(c))+"</button>";
  }).join("")+'<button type="button" data-foot-cat="all">'+L("جميع الأدوات","All tools")+"</button>";
}
function renderCatalog(){
  var home=!activeCat;
  $("hero").style.display=home?"":"none";
  var cat=$("catalog"),homeBox=$("homeSections");
  if(home&&!query){
    cat.innerHTML="";$("emptyState").style.display="none";
    if(homeBox){homeBox.style.display="";renderHome();}
    syncNav();return;
  }
  if(homeBox)homeBox.style.display="none";
  var html="",shown=0;
  if(query){
    var hits=searchTools(query);
    shown=hits.length;
    if(hits.length)html='<section>'+viewHead(UI_ICONS.all,
      L("نتائج البحث عن «"+query+"»","Results for \u201C"+query+"\u201D"),
      fmt(hits.length)+" "+L("أداة مطابقة — مرتبة بالأقرب لطلبك.","matching tools — ranked by relevance."))
      +'<div class="grid">'+hits.map(function(t){return toolCard(t);}).join("")+"</div></section>";
  }else if(activeCat==="all"){
    CATS.forEach(function(c){
      var tools=TOOLS.filter(function(t){return t.cat===c.id&&matches(t);});
      if(!tools.length)return;
      shown+=tools.length;
      html+='<section>'+viewHead(c.icon,catName(c),catDesc(c),catColor(c.id))
        +'<div class="grid">'+tools.map(function(t){return toolCard(t);}).join("")+"</div></section>";
    });
  }else{
    var tools=TOOLS.filter(matches);shown=tools.length;
    var head=null;
    if(activeCat==="hot")head=viewHead(UI_ICONS.hot,L("الأدوات الأكثر استخدامًا","Most used tools"),L("الأدوات اللي الناس بتفتحها كل يوم.","The tools people open every day."));
    else if(activeCat==="fresh")head=viewHead(UI_ICONS.fresh,L("أدوات جديدة","New tools"),L("أحدث الأدوات المضافة للمنصة.","The latest tools added to the platform."));
    else if(activeCat==="fav")head=viewHead(UI_ICONS.fav,L("المفضلة","Favorites"),L("الأدوات اللي علّمت عليها بنجمة.","Tools you starred for quick access."));
    else{
      var c=CATS.filter(function(x){return x.id===activeCat;})[0];
      if(c)head=viewHead(c.icon,catName(c),catDesc(c),catColor(c.id));
    }
    if(tools.length)html='<section>'+(head||"")+'<div class="grid">'+tools.map(function(t){return toolCard(t);}).join("")+"</div></section>";
    else if(activeCat==="fav")html='<section>'+(head||"")+"</section>";
  }
  cat.innerHTML=html;
  var empty=$("emptyState");
  if(!shown){
    empty.style.display="block";
    $("emptyTitle").textContent=activeCat==="fav"&&!query
      ?L("لسه ما ضفتش أدوات للمفضلة","No favorites yet")
      :L("ما لقيناش أداة بالاسم ده","No tool found");
    $("emptyText").textContent=activeCat==="fav"&&!query
      ?L("اضغط على النجمة ☆ على أي أداة وهتظهر هنا.","Tap the ☆ star on any tool and it will appear here.")
      :L("جرّب كلمة تانية أو مرادف باللهجة، أو اختار قسم من القائمة الجانبية.","Try another word or a dialect synonym, or pick a category from the side menu.");
  }else empty.style.display="none";
  bindCards(cat);
  syncNav();
}
function syncNav(){
  var el=$("navHome");if(el)el.classList.toggle("on",!current&&!activeCat);
  document.querySelectorAll("[data-bnav]").forEach(function(el){
    el.classList.toggle("on",!current&&el.getAttribute("data-bnav")==="home"&&!activeCat);
  });
}
function scrollToCatalog(){window.scrollTo({top:0,behavior:"smooth"});}
function selectCat(id){
  activeCat=id==="home"?null:id;
  query="";$("searchInput").value="";hideSuggest();
  if(id!=="all"&&id!=="fav"&&id!=="home")openCats[id]=true;
  if(current)closeTool(true);
  renderSidebar();renderCatalog();
  closeSidebar();
  if(id==="home")window.scrollTo({top:0,behavior:"smooth"});
  else setTimeout(scrollToCatalog,60);
}
function goHome(){selectCat("home");}

/* ---------- tool view ---------- */
function fmtSize(n){
  if(n<1024)return n+" B";
  if(n<1024*1024)return (n/1024).toFixed(1)+" KB";
  return (n/1024/1024).toFixed(2)+" MB";
}
function fieldHtml(f){
  var id="f_"+f.k;
  if(f.type==="html")return '<div class="field wide">'+f.html+"</div>";
  if(f.type==="select"){
    return '<div class="field"><label for="'+id+'">'+f.label+'</label><select id="'+id+'" name="'+f.k+'">'
      +f.opts.map(function(o){return '<option value="'+o[0]+'">'+o[1]+"</option>";}).join("")+"</select></div>";
  }
  if(f.type==="textarea"){
    return '<div class="field wide"><label for="'+id+'">'+f.label+'</label><textarea id="'+id+'" name="'+f.k+'" placeholder="'+(f.ph||"")+'"></textarea></div>';
  }
  if(f.type==="file"){
    return '<div class="field wide"><label for="'+id+'">'+f.label+'</label>'
      +'<div class="dropzone" data-dropzone="'+f.k+'">'
      +'<div class="dz-ico">'+svgIcon(UI_ICONS.upload)+"</div>"
      +"<b>"+L("اسحب ملفك هنا أو اضغط للاختيار","Drag your file here or tap to choose")+"</b>"
      +"<small>"+L("المعالجة تتم على جهازك — الملف لا يُرفع لأي خادم","Processed on your device — never uploaded")+"</small>"
      +'<input id="'+id+'" name="'+f.k+'" type="file" accept="'+(f.accept||"")+'"'+(f.multiple?" multiple":"")+">"
      +'<div class="file-list" id="fl_'+f.k+'"></div>'
      +"</div></div>";
  }
  if(f.type==="range"){
    return '<div class="field"><label for="'+id+'">'+f.label+'</label><input id="'+id+'" name="'+f.k+'" type="range" min="'+f.min+'" max="'+f.max+'" value="'+(f.def||0)+'"></div>';
  }
  var type=f.type==="date"?"date":f.type==="number"?"number":f.type==="password"?"password":"text";
  var extra=f.type==="number"?' inputmode="decimal" step="any"':"";
  return '<div class="field"><label for="'+id+'">'+f.label+'</label><input id="'+id+'" name="'+f.k+'" type="'+type+'"'+extra
    +' placeholder="'+(f.ph||"")+'"'+(f.type==="password"?' autocomplete="off"':"")+(f.def!==undefined&&f.def!==null?' value="'+f.def+'"':"")+"></div>";
}
function renderFileList(f){
  var list=$("fl_"+f.k),input=$("f_"+f.k);
  if(!list||!input)return;
  var files=Array.prototype.slice.call(input.files||[]);
  list.innerHTML=files.map(function(file){
    return '<div class="file-chip">'+svgIcon(UI_ICONS.file)
      +'<span class="fn">'+esc(file.name)+'</span><span class="fs">'+fmtSize(file.size)+"</span></div>";
  }).join("");
}
function bindDropzones(){
  if(!current)return;
  current.fields.filter(function(f){return f.type==="file";}).forEach(function(f){
    var input=$("f_"+f.k);if(!input)return;
    var zone=input.closest(".dropzone");
    input.addEventListener("change",function(){renderFileList(f);});
    if(zone){
      zone.addEventListener("click",function(e){
        if(e.target!==input)input.click();
      });
      ["dragenter","dragover"].forEach(function(ev){
        zone.addEventListener(ev,function(e){e.preventDefault();e.stopPropagation();zone.classList.add("over");});
      });
      ["dragleave","drop"].forEach(function(ev){
        zone.addEventListener(ev,function(e){e.preventDefault();e.stopPropagation();zone.classList.remove("over");});
      });
      zone.addEventListener("drop",function(e){
        var files=e.dataTransfer&&e.dataTransfer.files;
        if(files&&files.length)assignFiles(f,files);
      });
    }
  });
}
function assignFiles(f,files){
  var input=$("f_"+f.k);if(!input)return false;
  try{
    var dt=new DataTransfer();
    Array.prototype.forEach.call(files,function(file){
      if(f.multiple||dt.files.length===0)dt.items.add(file);
    });
    input.files=dt.files;
    renderFileList(f);
    try{input.dispatchEvent(new Event("change",{bubbles:true}));}catch(e){}
    toast(L("الملف جاهز: ","File ready: ")+files[0].name);
    return true;
  }catch(err){
    showError(L("المتصفح ده مش بيدعم السحب والإفلات هنا، اختار الملف بالضغط على منطقة الرفع.","Drag & drop is not supported here, tap the upload area instead."));
    return false;
  }
}
function syncToolFav(){
  var sh=$("toolShareBtn");if(sh&&!sh.innerHTML)sh.innerHTML=svgIcon(UI_ICONS.share,2);
  var btn=$("toolFavBtn");if(!btn)return;
  var on=current&&favTools[currentHub?currentHub.id:current.id];
  btn.innerHTML='<span style="font-size:1.25rem;line-height:1;color:'+(on?"var(--accent)":"inherit")+'">'+(on?"★":"☆")+"</span>";
  btn.setAttribute("aria-pressed",on?"true":"false");
  btn.setAttribute("aria-label",on?L("إزالة من المفضلة","Remove from favorites"):L("إضافة للمفضلة","Add to favorites"));
  btn.title=btn.getAttribute("aria-label");
}
function renderToolTabs(){
  var box=$("toolTabs");
  if(!box)return;
  var visTabs=currentHub?currentHub.tabs.filter(function(m){return !iqHidden[m.id];}):[];
  if(!currentHub||visTabs.length<2){box.style.display="none";box.innerHTML="";return;}
  box.style.display="flex";
  var lastSection=null;
  box.innerHTML='<span class="tool-tabs-label">'+L("اختار الأداة:","Choose a tool:")+"</span>"
    +visTabs.map(function(m){
      var on=current&&m.id===current.id;
      var sec="";
      var mSec=m.section||(currentHub&&currentHub.id==="imagehub"?(["imgwm","imgbgai","ocr"].indexOf(m.id)>=0?"صور":["videoframe","videotrim","videomp3","voicerecord"].indexOf(m.id)>=0?"فيديو وصوت":m.id==="wordcount"?"نصوص و QR":null):null);
      if(mSec&&mSec!==lastSection){lastSection=mSec;sec='<span class="tool-tabs-section" style="flex-basis:100%;font-weight:800;opacity:.75;margin-top:6px">'+esc(mSec)+"</span>";}
      return sec+'<button type="button" role="tab" data-tab-tool="'+m.id+'" class="'+(on?"on":"")+'" aria-selected="'+(on?"true":"false")+'">'
        +esc(toolTitle(m))+"</button>";
    }).join("");
  box.querySelectorAll("[data-tab-tool]").forEach(function(el){
    el.addEventListener("click",function(){openTool(el.getAttribute("data-tab-tool"),true);});
  });
}
var BASE_TITLE=document.title;

/* ===== Fix22: live gold screen inside the SPA tool view =====
   Was only on standalone /tools/goldcalc.html; opening goldcalc from the
   homepage showed empty fields and no screen (Islam phone screenshot). */
var iqGoldTimer=null,iqGoldNext=15,iqGoldLast=null;
function iqGoldStop(){if(iqGoldTimer){clearInterval(iqGoldTimer);iqGoldTimer=null;}}
function iqGoldMount(){
  iqGoldStop();
  var old=document.getElementById("goldLiveSpa");if(old)old.remove();
  if(!current||current.id!=="goldcalc")return;
  if(document.getElementById("goldLive"))return; /* standalone page has its own */
  var box=document.querySelector("#toolView .tool-box");if(!box)return;
  if(!document.getElementById("goldLiveCss")){
    var st=document.createElement("style");st.id="goldLiveCss";
    st.textContent="#goldLiveSpa{background:#0b0f0e;color:#f5f1e6;border-radius:18px;padding:18px 16px 14px;margin:14px 0;border:1px solid #2a2f2c}"
    +"#goldLiveSpa h2{color:#f0b254;margin:0 0 2px;font-size:1.25rem;text-align:center}"
    +"#goldLiveSpa .gl-sub{text-align:center;color:#cfc9b8;font-size:.92rem;margin:0 0 4px}"
    +"#goldLiveSpa .gl-time{text-align:center;color:#9db8ae;font-size:.88rem;margin:0 0 10px}"
    +"#goldLiveSpa table{width:100%;border-collapse:separate;border-spacing:0 8px}"
    +"#goldLiveSpa th{color:#cfc9b8;font-size:.9rem;padding:0 10px;text-align:center}"
    +"#goldLiveSpa td{background:#fff;color:#111;border-radius:10px;padding:10px 6px;font-size:1.2rem;font-weight:800;text-align:center;font-variant-numeric:tabular-nums}"
    +"#goldLiveSpa td.k{font-size:1rem;font-weight:700;color:#333;white-space:nowrap}"
    +"#goldLiveSpa tr.hot td{background:#f5b921}"
    +"#goldLiveSpa .gl-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px}"
    +"#goldLiveSpa .gl-cell{background:#fff;color:#111;border-radius:10px;padding:10px;text-align:center}"
    +"#goldLiveSpa .gl-cell b{display:block;font-size:1.15rem;font-variant-numeric:tabular-nums}"
    +"#goldLiveSpa .gl-cell span{font-size:.88rem;color:#444}"
    +"#goldLiveSpa .gl-wide{background:#e8e8e8;color:#111;border-radius:10px;padding:10px;text-align:center;margin-top:8px;font-size:1.1rem}"
    +"#goldLiveSpa .gl-note{color:#cfc9b8;font-size:.86rem;margin:12px 0 0;line-height:1.8}"
    +"#goldLiveSpa .gl-note a{color:#f0b254}"
    +"#goldLiveSpa .gl-spread{display:flex;gap:8px;align-items:center;justify-content:center;margin-top:10px;color:#cfc9b8;font-size:.92rem;flex-wrap:wrap}"
    +"#goldLiveSpa input{width:70px;padding:4px 8px;border-radius:8px;border:1px solid #555;background:#141a18;color:#f5f1e6;text-align:center}"
    +"#goldLiveSpa button{background:#f5b921;border:0;border-radius:999px;padding:6px 18px;font-weight:800;cursor:pointer;color:#111}";
    document.head.appendChild(st);
  }
  var sec=document.createElement("section");sec.id="goldLiveSpa";
  sec.setAttribute("aria-label","شاشة أسعار الذهب الاسترشادية");
  sec.innerHTML='<h2>متوسط أسعار الذهب الاسترشادية في مصر</h2>'
  +'<p class="gl-sub">محسوبة لحظياً من سعر الشاشة العالمية وسعر الدولار مقابل الجنيه من مصدر أسعار صرف عام، بدون مصنعية — تتحدث تلقائياً كل 15 ثانية</p>'
  +'<p class="gl-time" id="glTime">جارٍ جلب أحدث الأسعار…</p>'
  +'<p class="gl-time" id="glCount">التحديث التلقائي بعد 15 ثانية</p>'
  +'<table aria-label="أسعار جرام الذهب شراء وبيع"><thead><tr><th>العيار</th><th>شراء (جنيه)</th><th>بيع (جنيه)</th></tr></thead><tbody>'
  +'<tr><td class="k">عيار 24</td><td id="gl24b">—</td><td id="gl24s">—</td></tr>'
  +'<tr class="hot"><td class="k">عيار 21</td><td id="gl21b">—</td><td id="gl21s">—</td></tr>'
  +'<tr><td class="k">عيار 18</td><td id="gl18b">—</td><td id="gl18s">—</td></tr>'
  +'<tr><td class="k">عيار 14</td><td id="gl14b">—</td><td id="gl14s">—</td></tr>'
  +'</tbody></table>'
  +'<div class="gl-grid">'
  +'<div class="gl-cell"><span>جنيه الذهب (8 جرام عيار 21)</span><b id="glPound">—</b></div>'
  +'<div class="gl-cell"><span>الأونصة بالجنيه</span><b id="glOunceEgp">—</b></div>'
  +'<div class="gl-cell"><span>الشاشة العالمية (دولار/أونصة)</span><b id="glScreen">—</b></div>'
  +'<div class="gl-cell"><span>سعر الدولار مقابل الجنيه (مصدر أسعار صرف عام)</span><b id="glUsd">—</b></div>'
  +'</div>'
  +'<div class="gl-wide">كيلو ذهب عيار 24: <b id="glKilo">—</b> جنيه</div>'
  +'<div class="gl-spread"><label>فرق البيع الاسترشادي % <input id="glSpread" type="number" step="0.05" min="0" max="5" value="0.75"></label>'
  +'<button type="button" id="glRefresh">حدّث الآن</button></div>'
  +'<p class="gl-note">الأسعار استرشادية محسوبة: جرام 24 = سعر الأونصة العالمي × سعر الدولار ÷ 31.1035، وبقية العيارات بنسبها، وسعر البيع = الشراء + الفرق أعلاه. سعر السوق المحلي الفعلي قد يختلف عن هذا الحساب، والمصنعية والدمغة تضاف عند الشراء من المحل. المصادر: <a href="https://gold-api.com" rel="noopener" target="_blank">Gold API</a> لسعر الأونصة، و<a href="https://www.exchangerate-api.com" rel="noopener" target="_blank">ExchangeRate-API</a> لسعر الدولار.</p>';
  box.parentNode.insertBefore(sec,box);
  function fmt(n,d){return n.toLocaleString("en-US",{minimumFractionDigits:d||0,maximumFractionDigits:d||0});}
  function set(id,v){var e=document.getElementById(id);if(e)e.textContent=v;}
  function render(d,stale){
    iqGoldLast=d;
    var sp=document.getElementById("glSpread");
    var spread=sp?parseFloat(sp.value)||0:0.75;
    var g24=d.xauUsd*d.usdEgp/31.1035;
    [[24,"gl24"],[21,"gl21"],[18,"gl18"],[14,"gl14"]].forEach(function(k){
      var buy=g24*k[0]/24;
      set(k[1]+"b",fmt(buy,2));set(k[1]+"s",fmt(buy*(1+spread/100),2));
    });
    set("glPound",fmt(g24*21/24*8));set("glOunceEgp",fmt(d.xauUsd*d.usdEgp));
    set("glScreen",fmt(d.xauUsd,2));set("glUsd",fmt(d.usdEgp,2));
    set("glKilo",fmt(g24*1000));
    var t=new Date(d.fetchedAt);
    set("glTime",(stale?"آخر سعر معروف — ":"آخر تحديث: ")+t.toLocaleString("ar-EG")+(stale?" (تعذر جلب سعر جديد الآن)":""));
    var f=document.querySelector('input[name="price21"]');
    if(f&&!f.dataset.userEdited){f.value=Math.round(g24*21/24);f.dispatchEvent(new Event("input",{bubbles:true}));}
    try{localStorage.setItem("iqGoldLast",JSON.stringify(d));}catch(e){}
  }
  function fail(){
    try{var c=JSON.parse(localStorage.getItem("iqGoldLast")||"null");
      if(c&&c.xauUsd){render(c,true);return;}}catch(e){}
    set("glTime","تعذر جلب الأسعار اللحظية الآن — أدخل سعر جرام عيار 21 يدوياً في الحاسبة بالأسفل.");
  }
  function direct(){
    return Promise.all([
      fetch("https://api.gold-api.com/price/XAU").then(function(r){return r.json();}),
      fetch("https://open.er-api.com/v6/latest/USD").then(function(r){return r.json();})
    ]).then(function(a){
      if(!a[0].price||!a[1].rates||!a[1].rates.EGP)throw 0;
      return {xauUsd:a[0].price,usdEgp:a[1].rates.EGP,fetchedAt:new Date().toISOString()};
    });
  }
  function load(){
    if(!current||current.id!=="goldcalc")return;
    fetch("https://islamalqaisar-auth.es349711.workers.dev/api/gold")
      .then(function(r){if(!r.ok)throw 0;return r.json();})
      .then(function(d){if(!d.xauUsd)throw 0;render(d,false);})
      .catch(function(){direct().then(function(d){render(d,false);}).catch(fail);});
  }
  var rb=document.getElementById("glRefresh");
  if(rb)rb.addEventListener("click",function(){iqGoldNext=15;load();});
  var spEl=document.getElementById("glSpread");
  if(spEl)spEl.addEventListener("input",function(){if(iqGoldLast)render(iqGoldLast,false);});
  var pf=document.querySelector('input[name="price21"]');
  if(pf)pf.addEventListener("input",function(){pf.dataset.userEdited="1";});
  iqGoldNext=15;load();
  iqGoldTimer=setInterval(function(){
    if(!current||current.id!=="goldcalc"){iqGoldStop();return;}
    if(document.hidden)return;
    iqGoldNext--;
    var e=document.getElementById("glCount");
    if(e)e.textContent="التحديث التلقائي بعد "+Math.max(iqGoldNext,0)+" ثانية";
    if(iqGoldNext<=0){iqGoldNext=15;load();}
  },1000);
}

function openToolNow(id,keepScroll){
  var r=resolveTool(id);
  if(!r)return;
  var t=r.tool,tab=r.tab;
  if(iqMaintenance&&!iqIsAdminSession()){
    toast(iqMaintenanceText(false));
    return;
  }
  var disMsg=iqDisabledMsg(id)||iqDisabledMsg(t.id)||iqDisabledMsg(tab.id);
  if(disMsg){toast(disMsg);return;}
  current=tab;currentHub=t.tabs?t:null;stopTimer();setBusy(false);
  recordRecent(tab.id);
  iqReportToolUse(tab.id);
  openCats[t.cat]=true;
  renderSidebar();
  query="";$("searchInput").value="";closeSidebar();hideSuggest();
  var c=CATS.filter(function(x){return x.id===t.cat;})[0];
  $("crumbs").innerHTML='<button type="button" data-crumb="home">'+L("الرئيسية","Home")+'</button>'
    +'<span class="sep">/</span><button type="button" data-crumb="'+t.cat+'">'+esc(c?catName(c):"")+'</button>'
    +(currentHub?'<span class="sep">/</span><button type="button" data-crumb-tool="'+t.id+'">'+esc(toolTitle(t))+"</button>":"")
    +'<span class="sep">/</span><span aria-current="page">'+esc(toolTitle(tab))+"</span>";
  $("crumbs").querySelectorAll("[data-crumb-tool]").forEach(function(el){
    el.addEventListener("click",function(){openTool(el.getAttribute("data-crumb-tool"));});
  });
  $("crumbs").querySelectorAll("[data-crumb]").forEach(function(el){
    el.addEventListener("click",function(){selectCat(el.getAttribute("data-crumb"));});
  });
  var ico=$("toolIco");
  ico.innerHTML=iqToolIconHtml(iqToolIcon[tab.id]?tab:t,c?c.icon:"");
  ico.style.setProperty("--cc",catColor(t.cat));
  ico.parentElement.style.setProperty("--cc",catColor(t.cat));
  $("toolBadges").innerHTML=badgesHtml(t)
    +'<span class="badge catb">'+esc(c?catName(c):"")+"</span>";
  /* dropHint exists only on index + file-tool hubs; standalone pages omit it.
     Unguarded access crashed openToolNow on every other tool page (fix21). */
  var dropHintEl=$("dropHint");
  if(dropHintEl)dropHintEl.style.display=tab.fields.some(function(f){return f.type==="file";})?"block":"none";
  $("homeView").style.display="none";
  $("toolView").style.display="block";
  $("toolTitle").textContent=toolTitle(t);
  $("toolDesc").textContent=currentHub?toolTitle(tab)+" — "+toolDesc(tab):toolDesc(t);
  renderToolTabs();
  $("toolFields").innerHTML=tab.fields.map(fieldHtml).join("");
  /* Phase 2: advanced options start collapsed; the tool works on defaults. */
  (function(){
    var advEls=tab.fields.filter(function(f){return f.adv;})
      .map(function(f){var el=$("f_"+f.k);return el?el.closest(".field"):null;})
      .filter(Boolean);
    if(!advEls.length)return;
    var det=document.createElement("details");
    det.className="field wide iq-adv";
    det.innerHTML="<summary style=\"cursor:pointer;font-weight:700;padding:6px 0\">"
      +L("خيارات متقدمة (اختيارية)","Advanced options (optional)")+"</summary>";
    $("toolFields").appendChild(det);
    advEls.forEach(function(el){det.appendChild(el);});
  })();
  if(tab.id==="cvbuilder"){
    (function(){var f=$("toolFields");if(!f||$("iqCvImportBtn"))return;
      var b=document.createElement("button");b.type="button";b.id="iqCvImportBtn";b.className="btn";
      b.textContent="استيراد / كتابة ذكية من سيرة قديمة";
      b.addEventListener("click",function(){window.__iqPendingSub="cvextract";openTool("cvextract2");});
      f.insertBefore(b,f.firstChild);})();
    /* Reliable first open: init now, retry briefly if the cv chunk is
       still executing, and show a loading note only while truly waiting. */
    var cvTries=0;
    (function cvBoot(){
      if(!current||current.id!=="cvbuilder")return;
      if(typeof cvInitApp==="function"){
        try{cvInitApp();}catch(e){}
        if($("cvApp"))return;
      }
      if(++cvTries===3){
        var mount=$("cvAppMount");
        if(mount)mount.innerHTML='<div class="note">'+L("جاري تجهيز محرر السيرة…","Preparing the CV editor…")+"</div>";
      }
      if(cvTries<40)setTimeout(cvBoot,150);
      else{
        var m2=$("cvAppMount");
        if(m2)m2.innerHTML='<div class="note">'+L("تعذّر تجهيز المحرر — حدّث الصفحة وجرّب تاني.","Could not prepare the editor — refresh and try again.")+"</div>";
      }
    })();
  }
  bindDropzones();
  iqCompositeMount(tab);
  iqEnhanceMount(tab);
  iqGoldMount();
  $("runBtn").textContent=LANG==="en"?"Run tool":(tab.runLabel||"احسب");
  $("toolResult").className="result";$("toolResult").innerHTML="";
  $("toolErr").className="err";$("copyBtn").style.display="none";
  $("dlResultBtn").style.display="none";$("shareBtn").style.display="none";
  lastResultText="";
  syncToolFav();
  var rel=TOOLS.filter(function(x){return x.cat===t.cat&&x.id!==t.id&&!iqIsHidden(x);})
    .sort(function(a,b){return (b.hot?1:0)-(a.hot?1:0);}).slice(0,4);
  $("relatedGrid").innerHTML=rel.map(toolCard).join("");
  bindCards($("relatedGrid"));
  document.title=toolTitle(tab)+" | "+L("أدوات القيصر","Al Qaisar Tools");
  try{history.replaceState(null,"","#tool="+tab.id);}catch(e){} try{sessionStorage.setItem("iqView","tool");}catch(e){}
  syncNav();
  if(!keepScroll)window.scrollTo({top:0,behavior:"smooth"});
  if(typeof iqAutoEligible==="function"&&iqAutoEligible())setTimeout(iqAutoRunNow,0);
  /* Phase 4 instant-ready: the signature pad is already
     open when the tool opens — no button press needed to reach them. */
  if((tab.id==="signpad"||tab.id==="voicerecord"||tab.id==="stt")&&tab.custom&&CUSTOM_RUN[tab.custom]){
    setTimeout(function(){
      if(!current||current.id!==tab.id)return;
      window.__iqAutoRun=true;
      try{CUSTOM_RUN[tab.custom](gather());}catch(e){}
      finally{window.__iqAutoRun=false;}
    },0);
  }
  /* Phase 4: timezone clock stays live while the tool is open. */
  if(tab.id==="timezone"){
    timerId=setInterval(function(){
      if(!current||current.id!=="timezone"){stopTimer();return;}
      iqAutoRunNow();
    },20000);
  }
  var first=$("toolFields").querySelector("input:not([type=file]),select,textarea");
  if(first&&window.innerWidth>700)first.focus({preventScroll:true});
}
function closeTool(keepView){
  iqGoldStop();
  stopTimer();current=null;currentHub=null;setBusy(false);
  renderSidebar();
  $("toolView").style.display="none";
  $("homeView").style.display="block";
  document.title=BASE_TITLE;
  try{history.replaceState(null,"",location.pathname+location.search);}catch(e){} try{sessionStorage.setItem("iqView","home");}catch(e){}
  if(!keepView){
    renderCatalog();
    window.scrollTo({top:0,behavior:"smooth"});
  }
  syncNav();
}
var busyTimer=null,runLabelCache="";
function setBusy(on){
  var btn=$("runBtn");if(!btn)return;
  clearTimeout(busyTimer);
  if(on){
    if(!btn.disabled)runLabelCache=btn.textContent;
    btn.disabled=true;
    btn.innerHTML='<span class="spinner" aria-hidden="true"></span>'+L("جاري التنفيذ…","Working…");
    busyTimer=setTimeout(function(){setBusy(false);},90000);
  }else{
    btn.disabled=false;
    if(runLabelCache)btn.textContent=runLabelCache;
    else if(current)btn.textContent=LANG==="en"?"Run tool":(current.runLabel||"احسب");
  }
}
function showError(msg){
  if(/TypeError|ReferenceError|SyntaxError|RangeError|failed|undefined is not|Cannot read|NetworkError/i.test(String(msg)))iqReportError(msg);
  setBusy(false);
  var e=$("toolErr");e.textContent=msg;e.className="err show";
  var rb=document.createElement("button");rb.type="button";rb.className="btn ghost";
  rb.textContent=L("جرّب تاني","Try again");rb.style.cssText="display:block;margin-top:10px";
  rb.addEventListener("click",function(){var f=$("toolForm");
    if(f&&f.requestSubmit)f.requestSubmit();else if($("runBtn"))$("runBtn").click();});
  e.appendChild(rb);
  $("toolResult").className="result";$("copyBtn").style.display="none";
  $("dlResultBtn").style.display="none";$("shareBtn").style.display="none";
}
function showResult(html){
  if(String(html).indexOf("جاري")<0)setBusy(false);
  $("toolErr").className="err";
  var r=$("toolResult");r.innerHTML=html;r.className="result show";
  lastResultText=r.innerText.replace(/\n{2}/g,"\n").trim();
  $("copyBtn").style.display="inline-flex";
  $("dlResultBtn").style.display="inline-flex";
  $("shareBtn").style.display=navigator.share?"inline-flex":"none";
  try{iqEnhanceResult(current);}catch(e){}
  if(String(html).indexOf("جاري")<0&&!window.__iqAutoRun){
    var rect=r.getBoundingClientRect();
    if(rect.top>window.innerHeight-120)
      setTimeout(function(){r.scrollIntoView({behavior:"smooth",block:"start"});},60);
  }
}
function printBtn(){return '<button type="button" class="btn no-print" style="margin-top:14px" onclick="window.print()">'+L("اطبع / احفظ PDF","Print / Save PDF")+"</button>";}
function gather(){
  var v={};
  current.fields.forEach(function(f){
    if(f.type==="html")return;
    var el=$("f_"+f.k);
    v[f.k]=f.type==="file"?(f.multiple?Array.prototype.slice.call(el.files||[]):(el.files&&el.files[0])):el.value;
  });
  return v;
}
function stopTimer(){if(timerId){clearInterval(timerId);timerId=null;}}


/* ---------- lazy tool chunks (phase 2 speed) ---------- */
var CUSTOM_RUN={};
var CHUNK_FILES={"defs": "tools-defs-77104e1b9b.js", "custom": "tools-custom-8c7e90dd43.js", "cv": "tools-cv-d0084f8290.js", "smart": "tools-smart-3c93acc5ab.js", "heavy": "tools-heavy-7f841640ff.js", "ai": "tools-ai-d5ac736ee3.js", "phase3": "tools-phase3-2fe8114317.js", "phase4": "tools-phase4-e3523dcf3e.js"};
var CUSTOM_CHUNK={"ai": "ai", "image": "custom", "qr": "custom", "editor": "custom", "batch": "custom", "ocr": "custom", "pdfmerge": "custom", "pdfsplit": "custom", "imgpdf": "custom", "excel": "custom", "qradv": "custom", "cv": "cv", "pdfops": "smart", "pdfwatermark": "smart", "pdfnumbers": "smart", "pdfmeta": "smart", "pdfcompress": "smart", "pdf2img": "smart", "pdftext": "smart", "pdfcompare": "smart", "pdfsearch": "smart", "textpdf": "smart", "docxtext": "smart", "zipmake": "smart", "zipopen": "smart", "filehash": "smart", "hashtext": "smart", "signpad": "smart", "imgcrop": "smart", "imgcolors": "smart", "imgcollage": "smart", "imgwm": "smart", "imgbg": "smart", "barcode": "smart", "qrscan": "smart", "videoframe": "smart", "videotrim": "smart", "audiotool": "smart", "imgbgai": "heavy", "videocompress": "heavy", "videoconvert": "heavy", "videomp3": "heavy", "videogif": "heavy", "audiomerge": "smart", "voicerecord": "smart", "tts": "smart", "stt": "smart", "excelmerge": "smart", "exceldash": "smart", "pdfsign": "phase3", "imglogo": "phase3", "excelcompare": "phase3", "videoresize": "phase3", "audioconvert": "phase3", "prayer": "phase4", "doctran": "phase4"};
var chunkPromises={};
var META_BY_ID={};
TOOLS.forEach(function(t){META_BY_ID[t.id]=t;(t.tabs||[]).forEach(function(m){META_BY_ID[m.id]=m;});});
Object.keys(window.__IQ_ALL_TOOLS||{}).forEach(function(id){if(!META_BY_ID[id])META_BY_ID[id]=window.__IQ_ALL_TOOLS[id];});
var DELETED_TOOLS={filehash:1,urlcheck:1,pdfmeta:1,textdiff:1,random:1,currency:1,signpad:1,qradvanced:1,imglogo:1,imgcolors:1,imgcollage:1,namesplit:1,unitprice:1,travel:1,cooking:1,hashtext:1,summarize:1,videogif:1,arabicfix:1,passcheck:1,workdays:1,imgbg:1,concrete:1,paint:1,tiles:1,acbtu:1,stats:1,quadratic:1,baseconv:1,fractions:1,tafqeet:1,roi:1,breakeven:1,margin:1,productcost:1,invoice:1,letters:1,quote:1,duration:1,timezone:1,discount:1,percent:1,vat:1,salary:1,netsalary:1,endservice:1,budget:1,billsplit:1,savings:1,freelancerate:1,pregnancy:1,heartrate:1,pomodoro:1,inflation:1,shipping:1,fuelcost:1,aiexplain:1,aiwriter:1,aisummary:1,aiideas:1,studycalchub:1,grades:1,gpa:1,attendance:1,studytoolshub:1,flashcards:1,examgen:1,studyplan:1,comparetext:1,numerals:1,dateadd:1};
var IQ_REMOVED={zipmake:{hub:"pdfhub",msg:"أداة ضغط ZIP اتشالت في التقليص الأقصى، وده مركز المستندات."},zipopen:{hub:"pdfhub",msg:"أداة فك ZIP اتشالت في التقليص الأقصى، وده مركز المستندات."},zipall:{hub:"pdfhub",msg:"أدوات ZIP اتشالت في التقليص الأقصى، وده مركز المستندات."},filehash:{hub:"seohub",msg:"أداة بصمة الملفات اتشالت في تقليص الوظائف، وده المركز التقني."},urlcheck:{hub:"seohub",msg:"أداة فحص الروابط اتشالت في تقليص الوظائف، وده المركز التقني."},textdiff:{hub:"seohub",msg:"أداة مقارنة النصوص اتشالت في تقليص الوظائف، وده المركز التقني."},pdfmeta:{hub:"pdfhub",msg:"أداة بيانات PDF اتشالت في تقليص الوظائف، وده مركز المستندات."}};
function iqFixCounts(t){if(typeof t!=="string")return t;return t.replace(/\d+\s*أداة/g,"8 أدوات").replace(/\d+\s*وظيفة/g,"21 وظيفة").replace(/\d+\s*(free Arabic )?tools/g,"8 $1tools").replace(/\d+\s*functions/g,"21 functions");}
function registerTools(){var list=[].concat.apply([],arguments);
  list.forEach(function(real){if(DELETED_TOOLS[real.id])return;
    var m=META_BY_ID[real.id];
    if(m)Object.assign(m,real); else TOOLS.push(real);
  });
}
function loadChunk(name){
  if(!chunkPromises[name]){
    chunkPromises[name]=new Promise(function(resolve,reject){
      var s=document.createElement("script");
      s.src="/assets/"+CHUNK_FILES[name];s.async=false;
      var cto=setTimeout(function(){delete chunkPromises[name];reject(new Error(name+" timeout"));},25000);
      s.onload=function(){clearTimeout(cto);resolve();};
      s.onerror=function(){clearTimeout(cto);delete chunkPromises[name];reject(new Error(name));};
      document.head.appendChild(s);
    });
  }
  return chunkPromises[name];
}
function chunkDeps(tab){
  var deps=["defs"];
  if(tab&&tab.composite){
    tab.composite.forEach(function(sid){
      var sub=META_BY_ID[sid];if(!sub||!sub.custom)return;
      var owner=CUSTOM_CHUNK[sub.custom];
      if(owner==="custom")deps.push("custom");
      else if(owner==="cv")deps.push("cv","ai");
      else if(owner==="smart")deps.push("custom","smart");
      else if(owner==="heavy")deps.push("custom","smart","heavy");
      else if(owner==="phase3")deps.push("custom","smart","heavy","phase3");
      else if(owner==="phase4")deps.push("phase4","ai");
      else if(owner==="ai")deps.push("ai");
    });
    return deps.filter(function(d,i){return deps.indexOf(d)===i;});
  }
  var c=tab&&tab.custom;
  if(c){
    var owner=CUSTOM_CHUNK[c];
    if(owner==="custom")deps.push("custom");
    else if(owner==="cv")deps.push("cv","ai");
    else if(owner==="smart")deps.push("custom","smart");
    else if(owner==="heavy")deps.push("custom","smart","heavy");
    else if(owner==="phase3")deps.push("custom","smart","heavy","phase3");
    else if(owner==="phase4")deps.push("phase4","ai");
    else if(owner==="ai")deps.push("ai");
  }
  return deps;
}
var cvFontsLoaded=false;
function loadCvFonts(){
  if(cvFontsLoaded)return;cvFontsLoaded=true;
  var l=document.createElement("link");l.rel="stylesheet";
  l.href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&family=Amiri:ital,wght@0,400;0,700;1,400&family=Inter:wght@400;600;700;800&display=swap";
  document.head.appendChild(l);
}

/* ---------- speed phase 1 (2026-12-30): slowest-to-fastest networks ----------
   - Slow/save-data: nothing extra is fetched; the tool the user asked for
     loads alone, in parallel, and works.
   - Fast/medium: the shared defs chunk is warmed in idle time and a tool's
     chunks start loading on hover/touch intent, so the click opens instantly.
   - Live result: calculator/text tools answer while typing («عالنتيجة
     عالطول») with errors suppressed until the user presses the button. */
function iqNetSlow(){
  try{
    var c=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
    if(!c)return false;
    if(c.saveData)return true;
    return c.effectiveType==="slow-2g"||c.effectiveType==="2g";
  }catch(e){return false;}
}
function iqPrefetchTool(id){
  try{
    var r=resolveTool(id);if(!r)return;
    chunkDeps(r.tab).forEach(function(d){loadChunk(d).catch(function(){});});
    if(typeof iqPreloadLibs==="function")iqPreloadLibs(r.tab);
  }catch(e){}
}
(function(){
  var seen={};
  function intent(e){
    var el=e.target&&e.target.closest?e.target.closest("[data-tool],[data-side-tool],[data-suggest]"):null;
    if(!el)return;
    var id=el.getAttribute("data-tool")||el.getAttribute("data-side-tool")||el.getAttribute("data-suggest");
    if(!id||seen[id])return;
    if(e.type==="pointerover"&&iqNetSlow())return; /* hover only when net allows */
    seen[id]=1;iqPrefetchTool(id);
  }
  document.addEventListener("pointerover",intent,{passive:true});
  document.addEventListener("touchstart",intent,{passive:true});
  document.addEventListener("focusin",intent);
  function warm(){
    if(iqNetSlow())return;
    loadChunk("defs").catch(function(){});
  }
  if(window.requestIdleCallback)requestIdleCallback(warm,{timeout:4000});
  else window.addEventListener("load",function(){setTimeout(warm,1200);});
})();
var IQ_NO_AUTO={}; /* phase 4: random draws live while typing too */
function iqAutoEligible(){
  return !!(current&&!current.custom&&typeof current.run==="function"&&!IQ_NO_AUTO[current.id]);
}
function iqAutoRunNow(){
  if(!iqAutoEligible())return;
  var v;try{v=gather();}catch(e){return;}
  window.__iqAutoRun=true;
  try{
    var html=current.run(v);
    if(html)showResult(html);
    $("toolErr").className="err";
  }catch(e){
    /* incomplete input while typing: stay silent, button still shows errors */
    $("toolErr").className="err";
  }finally{window.__iqAutoRun=false;}
}
var iqAutoTimer=null;
function iqScheduleAuto(){
  clearTimeout(iqAutoTimer);
  iqAutoTimer=setTimeout(iqAutoRunNow,180);
}
var iqOpenToken=0;
function openTool(id,keepScroll){
  /* fix21: on a standalone center page the inline script calls
     openTool(<hub>) after core init already saw #tool=<tab>; without this
     the hub default tab would override the requested tab link.
     fix24: apply the guard ONLY when id is the hub itself (that inline
     call). As written it also caught every in-page tab click: hash held
     the current tab, id was the clicked tab in the same hub, so id was
     reset to the current tab and tabs never switched (direct #tool=
     links still worked). Member-tab ids now open as requested. */
  var hm=/#tool=([a-z0-9]+)/.exec(location.hash||"");
  if(hm&&hm[1]!==id){var hr=resolveTool(hm[1]),ir=resolveTool(id);
    if(hr&&ir&&id===hr.tool.id&&hr.tool.id===ir.tool.id&&hr.tab.id!==ir.tab.id)id=hm[1];}
  var r=resolveTool(id);
  if(!r)return;
  if(r.tab.id==="cvbuilder")loadCvFonts();
  var deps=chunkDeps(r.tab);
  /* Phase 6 race fix: a prefetch (hover/touch intent) creates the chunk
     promise before the script has executed. Treating "promise exists" as
     "loaded" opened tools (cvbuilder first open) with an empty form area
     because the custom init was not defined yet. Always await the deps;
     already-loaded chunks resolve immediately, so fast opens stay instant
     and the loading toast still appears only after 700ms of real waiting. */
  /* لا نعرض «جاري تحميل الأداة» إلا لو التحميل بطيء فعلاً (>700ms)،
     ونخفيه فوراً عند فتح الأداة أو الفشل — الأداة تظهر جاهزة. */
  var loadMsg=L("جاري تحميل الأداة…","Loading tool…");
  var loadToastTimer=setTimeout(function(){toast(loadMsg);},700);
  function settleLoadToast(){
    clearTimeout(loadToastTimer);
    var el=$("toast");
    if(el&&el.textContent===loadMsg)hideToast();
  }
  var openToken=++iqOpenToken;
  Promise.all(deps.map(function(d){return loadChunk(d);}))
    .then(function(){settleLoadToast();
      if(openToken!==iqOpenToken)return;
      openToolNow(id,keepScroll);iqPreloadLibs(r.tab);})
    .catch(function(){settleLoadToast();
      var tv=$("toolView");if(tv)tv.style.display="block";
      var hv=$("homeView");if(hv&&document.querySelector(".iq-standalone"))hv.style.display="none";
      showError(L("مش قادرين نحمّل الأداة دلوقتي — تأكد من الاتصال واضغط «جرّب تاني».","Could not load the tool — check your connection and press Try again."));
      var rb=$("toolErr")&&$("toolErr").querySelector("button");
      if(rb)rb.onclick=function(){openTool(id,keepScroll);};});
}
/* ---------- lazy libraries (loaded only when a tool needs them) ----------
   Every library is pinned to an exact version and verified with SRI
   (sha384 computed from the actual CDN file, 2026-12-25).
   Notes:
   - qrcodejs 1.0.0 / pdf-lib 1.17.1 / jsQR 1.4.0 are the latest published
     versions of those packages (no newer release exists to upgrade to).
   - xlsx comes from SheetJS's official CDN: npm/cdnjs stopped at the
     vulnerable 0.18.5, current releases live at cdn.sheetjs.com.
   - pdf.js >=4 ships ES modules only, so it is fetched with SRI and
     imported from a blob URL; its worker file is fetched the same way.
   - tesseract.js loads its worker script, WASM core and language data
     itself at runtime, so SRI covers its main script only. */
var LIBS={
 qrcode:{url:"https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js",
   sri:"sha384-3zSEDfvllQohrq0PHL1fOXJuC/jSOO34H46t6UQfobFOmxE5BpjjaIJY5F2/bMnU"},
 pdflib:{url:"https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js",
   sri:"sha384-weMABwrltA6jWR8DDe9Jp5blk+tZQh7ugpCsF3JwSA53WZM9/14PjS5LAJNHNjAI"},
 xlsx:{url:"https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js",
   sri:"sha384-EnyY0/GSHQGSxSgMwaIPzSESbqoOLSexfnSMN2AP+39Ckmn92stwABZynq1JyzdT"},
 tesseract:{url:"https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js",
   sri:"sha384-2BQ3U3OdKOb0Uczxqr41I9UvZkzr4V9Hv8uSzMMZAlmhsFClvdZX5wi5fDCzG+tM"},
 pdfjs:{url:"https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/build/pdf.min.mjs",
   sri:"sha384-6MTG6VynDVMfHzijur0VKc9BdrA6HaXHZd+pK6iGWh2acDj3CibR0CRwHizMoy1N",
   workerUrl:"https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/build/pdf.worker.min.mjs",
   workerSri:"sha384-/+r9qqXFj/8aZJ0d2yiuf6sqAR9T1UyN6NdZoI8cMvzccicdUNx62wDS8JsPedce",
   module:true},
 jszip:{url:"https://cdn.jsdelivr.net/npm/jszip@3.10.2/dist/jszip.min.js",
   sri:"sha384-DdGlNq+wVXAn83gXqwyeFHB7iyXy6L0rLrNzgDmhKWPjiJLg9vj6qosYmZmkMfQ+"},
 jsbarcode:{url:"https://cdn.jsdelivr.net/npm/jsbarcode@3.12.3/dist/JsBarcode.all.min.js",
   sri:"sha384-vmcSy8TM1KhZWBIKMKTR8AxbrJQCuConAolGY+42odu9ZGIzw8L8xAT/u7ul4X2U"},
 jsqr:{url:"https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js",
   sri:"sha384-b5Ya4Bq3qCyz39m2ISh+4DxjAIljdeFwK/BsXLuj9gugaNwAcj/ia15fxNZL9Nlx"},
 mammoth:{url:"https://cdn.jsdelivr.net/npm/mammoth@1.13.1/mammoth.browser.min.js",
   sri:"sha384-bQoq4ieEm8Csj50AInBmWbAeEP4t5EXnDZS9LUXf3XyBh09kWLkOpaMb7BxarpIL"}
};
var libPromises={};
function fetchWithSri(url,sri){
  return fetch(url,{integrity:sri,mode:"cors",credentials:"omit"})
    .then(function(res){
      if(!res.ok)throw new Error(url);
      return res.blob();
    });
}
function loadLib(name){
  if(!libPromises[name]){
    var lib=LIBS[name];
    if(lib.module){
      libPromises[name]=Promise.race([Promise.all([
        fetchWithSri(lib.url,lib.sri),
        fetchWithSri(lib.workerUrl,lib.workerSri)
      ]),new Promise(function(_,rej){setTimeout(function(){rej(new Error(name+" timeout"));},25000);})]).then(function(blobs){
        window.__alqaisarPdfWorkerSrc=URL.createObjectURL(
          new Blob([blobs[1]],{type:"text/javascript"}));
        return import(URL.createObjectURL(
          new Blob([blobs[0]],{type:"text/javascript"})));
      }).then(function(mod){
        window.pdfjsLib=mod;
      }).catch(function(err){
        delete libPromises[name];throw err;
      });
    }else{
      libPromises[name]=new Promise(function(resolve,reject){
        var s=document.createElement("script");
        s.src=lib.url;s.async=true;
        s.integrity=lib.sri;s.crossOrigin="anonymous";
        var lto=setTimeout(function(){delete libPromises[name];reject(new Error(name+" timeout"));},25000);
        s.onload=function(){clearTimeout(lto);resolve();};
        s.onerror=function(){clearTimeout(lto);delete libPromises[name];reject(new Error(name));};
        document.head.appendChild(s);
      });
    }
  }
  return libPromises[name];
}
/* NOTE: imgbgai + ffmpeg video tools are deliberately NOT in TOOL_LIBS:
   their engines download only after explicit in-tool consent. */
var TOOL_LIBS={
 qr:["qrcode"],qradv:["qrcode"],ocr:["tesseract"],
 pdfmerge:["pdflib"],pdfsplit:["pdflib"],imgpdf:["pdflib"],pdfops:["pdflib"],
 pdfwatermark:["pdflib"],pdfnumbers:["pdflib"],pdfmeta:["pdflib"],textpdf:["pdflib"],
 pdfcompress:["pdfjs","pdflib"],pdf2img:["pdfjs","jszip"],pdftext:["pdfjs"],
 pdfcompare:["pdfjs"],pdfsearch:["pdfjs"],
 excel:["xlsx"],excelmerge:["xlsx"],exceldash:["xlsx"],excelcompare:["xlsx"],
 pdfsign:["pdflib"],batch:["jszip"],cv:["jszip"],
 docxtext:["mammoth"],zipmake:["jszip"],zipopen:["jszip"],
 barcode:["jsbarcode"],qrscan:["jsqr"],doctran:["mammoth","pdfjs","jszip"]
};

/* Phase 2: heavy PDF/image libs are lazy — fetched only when their tool
   opens (or on hover/touch intent), and only in the background when the
   connection is not slow/save-data. On 2g/save-data nothing is preloaded;
   the lib loads on file select, when the user actually needs it. */
function iqPreloadLibs(tab){
  try{
    if(!tab||!tab.custom||iqNetSlow())return;
    var libs=TOOL_LIBS[tab.custom]||[];
    if(!libs.length)return;
    var go=function(){libs.forEach(function(n){loadLib(n).catch(function(){});});};
    if(window.requestIdleCallback)requestIdleCallback(go,{timeout:2500});
    else setTimeout(go,600);
  }catch(e){}
}


/* ===== Fix27 composite tabs ===== */
function iqCompositeSub(tab){
  var modeEl=$("f___mode");
  var sid=(modeEl&&modeEl.value)||tab.__sub||tab.composite[0];
  return META_BY_ID[sid]||META_BY_ID[tab.composite[0]];
}
function iqCompositeFields(tab,sub){
  var opts=tab.composite.map(function(sid){
    var s=META_BY_ID[sid];return [sid,s?toolTitle(s):sid];
  });
  var mode={k:"__mode",label:L("اختار العملية","Choose operation"),type:"select",opts:opts};
  return [mode].concat(sub.fields||[]);
}
function iqCompositeMount(tab){
  if(!tab||!tab.composite)return;
  var pending=window.__iqPendingSub;window.__iqPendingSub=null;
  var sid=(pending&&tab.composite.indexOf(pending)>=0)?pending:(tab.__sub||tab.composite[0]);
  tab.__sub=sid;
  var sub=META_BY_ID[sid];
  tab.fields=iqCompositeFields(tab,sub);
  $("toolFields").innerHTML=tab.fields.map(fieldHtml).join("");
  var modeEl=$("f___mode");if(modeEl)modeEl.value=sid;
  function onModeChange(){
    var mEl=$("f___mode");if(!mEl)return;
    tab.__sub=mEl.value;
    var s2=META_BY_ID[mEl.value];
    tab.fields=iqCompositeFields(tab,s2);
    $("toolFields").innerHTML=tab.fields.map(fieldHtml).join("");
    var m2=$("f___mode");if(m2){m2.value=tab.__sub;m2.addEventListener("change",onModeChange);}
    iqWordBar(tab);
    bindDropzones();
    iqHijriMount(tab);
    $("runBtn").textContent=LANG==="en"?"Run tool":(s2.runLabel||"ابدأ");
    $("toolResult").className="result";$("toolResult").innerHTML="";
    $("toolErr").className="err";
    iqPreloadLibs(s2);
  }
  if(modeEl)modeEl.addEventListener("change",onModeChange);
  iqWordBar(tab);
  bindDropzones();
  $("runBtn").textContent=LANG==="en"?"Run tool":(sub.runLabel||"ابدأ");
  iqPreloadLibs(sub);
}
function iqWordBar(tab){
  if(!tab||tab.id!=="textstudio"&&tab.id!=="textclean")return;
  var ta=document.querySelector("#toolFields textarea");if(!ta||$("iqWordBar"))return;
  var bar=document.createElement("div");bar.id="iqWordBar";bar.className="note";
  ta.parentNode.appendChild(bar);
  function upd(){var t=ta.value||"";var w=(t.trim().match(/\S+/g)||[]).length;
    bar.textContent="الكلمات: "+w+" · الحروف: "+t.length+" · الحروف بدون مسافات: "+t.replace(/\s/g,"").length+" · الجمل: "+((t.match(/[.!؟?。]+/g)||[]).length);}
  ta.addEventListener("input",upd);upd();
}
CUSTOM_RUN.composite=function(v){
  var tab=current;var sub=iqCompositeSub(tab);
  var libs=(sub.custom&&TOOL_LIBS[sub.custom])||[];
  Promise.all(libs.map(loadLib)).then(function(){
    try{
      if(sub.custom&&CUSTOM_RUN[sub.custom])CUSTOM_RUN[sub.custom](v);
      else showResult(sub.run(v));
    }catch(err){
      showError(typeof err==="string"?err:L("حصلت مشكلة، راجع المدخلات وجرّب تاني.","Something went wrong, check your inputs."));
    }
  }).catch(function(){
    showError(L("مش قادرين نحمّل مكتبة الأداة دلوقتي — تأكد من الاتصال وجرّب تاني.","Could not load the tool library — check your connection and try again."));
  });
};


/* ===== Fix27 enhancements: AI templates, inheritance presets/PDF,
   CV autofill + ATS presets ===== */

/* ===== Fix29: Hijri grid calendar picker (Umm al-Qura) =====
   Grid like the Gregorian picker: Hijri month + year, month arrows,
   weekday header, day grid, selected day highlighted, tap = instant
   result. Replaces the three separate y/m/d number fields in the
   hijritogreg mode (main interface + standalone datehub share core). */
var IQ_HIJRI_MONTHS=["محرم","صفر","ربيع الأول","ربيع الآخر","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"];
function iqHijriParts(date){
  var p={};
  new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric",year:"numeric"})
    .formatToParts(date).forEach(function(x){p[x.type]=parseInt(x.value,10);});
  return p;
}
function iqHijriToGreg(y,m,d){
  function cmp(date){var p=iqHijriParts(date);
    if(p.year!==y)return p.year<y?-1:1;
    if(p.month!==m)return p.month<m?-1:1;
    if(p.day!==d)return p.day<d?-1:1;return 0;}
  var lo=new Date(Date.UTC(Math.floor(y*0.970224+621)-2,0,1)).getTime();
  var hi=lo+1000*864e5*3;
  for(var i=0;i<60;i++){var mid=Math.floor((lo+hi)/2/864e5)*864e5+432e5;
    var c=cmp(new Date(mid));
    if(c===0)return new Date(mid);
    if(c<0)lo=mid;else hi=mid;}
  return null;
}
function iqHijriMount(tab){
  if(!tab)return;
  var subId=tab.composite?tab.__sub:tab.id;
  var box=$("toolFields");if(!box)return;
  if(subId==="hijri"){
    var di=$("f_date");
    if(di&&!di.value){
      var t=new Date();
      di.value=t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0");
    }
    if(di&&!di.__iqBound){di.__iqBound=1;
      di.addEventListener("change",function(){
        try{showResult(META_BY_ID.hijri.run({date:di.value}));}catch(e){}
      });}
    if(di&&di.value){setTimeout(function(){try{showResult(META_BY_ID.hijri.run({date:di.value}));}catch(e){}},0);}
    return;
  }
  if(subId!=="hijritogreg")return;
  if(document.getElementById("iqHijriCal"))return;
  var fy=$("f_y"),fm=$("f_m"),fd=$("f_d");
  if(!fy||!fm||!fd)return;
  [fy,fm,fd].forEach(function(el){
    var f=el.closest?el.closest(".field"):null;if(f)f.style.display="none";});
  var today=iqHijriParts(new Date());
  var sel={y:today.year,m:today.month,d:today.day};
  var view={y:sel.y,m:sel.m};
  /* Fix31: single date field; tapping it opens the Hijri calendar in a
     modal, exactly like the native Gregorian date picker. */
  var wrap=document.createElement("div");
  wrap.id="iqHijriCal";wrap.className="field wide";
  wrap.setAttribute("dir","rtl");
  wrap.innerHTML='<label for="iqHField" style="font-weight:800;display:block;margin-bottom:6px">التاريخ الهجري</label>'
    +'<button type="button" id="iqHField" aria-haspopup="dialog" style="width:100%;min-height:52px;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font-size:17px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:space-between;padding:0 16px">'
    +'<span id="iqHFieldText"></span><span aria-hidden="true" style="font-size:20px">📅</span></button>'
    +'<div style="color:var(--muted);font-size:13px;margin-top:6px">دوس على التاريخ لاختياره من التقويم الهجري (أم القرى)، وقد يختلف يوم عن الرؤية الشرعية للهلال.</div>';
  var modeField=$("f___mode");
  var anchor=modeField&&modeField.closest?modeField.closest(".field"):null;
  if(anchor&&anchor.nextSibling)box.insertBefore(wrap,anchor.nextSibling);
  else box.insertBefore(wrap,box.firstChild);
  function fieldText(){return sel.d+" "+IQ_HIJRI_MONTHS[sel.m-1]+" "+sel.y+" هـ";}
  function syncAndRun(){
    fy.value=sel.y;fm.value=sel.m;fd.value=sel.d;
    var ft=$("iqHFieldText");if(ft)ft.textContent=fieldText();
    try{showResult(META_BY_ID.hijritogreg.run({y:sel.y,m:sel.m,d:sel.d}));
      $("toolErr").className="err";}catch(e){}
  }
  var overlay=null,pending=null;
  function closeModal(confirm){
    if(overlay){overlay.remove();overlay=null;}
    document.removeEventListener("keydown",onKey,true);
    if(confirm&&pending){sel=pending;view={y:sel.y,m:sel.m};syncAndRun();}
    pending=null;
    var f=$("iqHField");if(f)f.focus();
  }
  function onKey(e){if(e.key==="Escape"){e.stopPropagation();closeModal(false);}}
  function renderModal(){
    if(!overlay)return;
    var card=overlay.firstChild;
    var first=iqHijriToGreg(view.y,view.m,1);
    if(!first){card.innerHTML='<div class="note">تعذّر عرض التقويم لهذا الشهر.</div>';return;}
    var plus29=iqHijriParts(new Date(first.getTime()+29*864e5));
    var days=(plus29.year===view.y&&plus29.month===view.m)?30:29;
    var startDow=first.getUTCDay(); /* 0=Sunday */
    var wd=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
    var cur=pending||sel;
    var html='<div style="color:var(--muted);font-size:14px;margin-bottom:2px">يُرجى اختيار تاريخ:</div>'
      +'<div style="font-size:26px;font-weight:900;margin-bottom:12px">'+cur.d+" "+IQ_HIJRI_MONTHS[cur.m-1]+" "+cur.y+' هـ</div>'
      +'<div style="display:flex;align-items:center;gap:8px;justify-content:space-between;margin-bottom:10px">'
      +'<button type="button" id="iqHPrev" aria-label="الشهر السابق" style="width:44px;height:44px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font-size:22px;cursor:pointer">›</button>'
      +'<div style="display:flex;gap:8px;align-items:center;flex:1;justify-content:center">'
      +'<select id="iqHMonth" aria-label="الشهر الهجري" style="min-height:44px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font-weight:800;padding:0 10px">'
      +IQ_HIJRI_MONTHS.map(function(n,i){return '<option value="'+(i+1)+'"'+(i+1===view.m?" selected":"")+">"+n+"</option>";}).join("")
      +'</select>'
      +'<input id="iqHYear" aria-label="السنة الهجرية" type="number" inputmode="numeric" value="'+view.y+'" style="width:92px;min-height:44px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font-weight:800;text-align:center">'
      +'<span style="font-weight:800">هـ</span></div>'
      +'<button type="button" id="iqHNext" aria-label="الشهر التالي" style="width:44px;height:44px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font-size:22px;cursor:pointer">‹</button>'
      +"</div>"
      +'<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center">'
      +wd.map(function(n){return '<div style="font-size:12px;font-weight:800;color:var(--muted);padding:6px 0">'+n+"</div>";}).join("");
    for(var b=0;b<startDow;b++)html+="<div></div>";
    for(var d=1;d<=days;d++){
      var isSel=(view.y===cur.y&&view.m===cur.m&&d===cur.d);
      var isToday=(view.y===today.year&&view.m===today.month&&d===today.day);
      html+='<button type="button" data-hday="'+d+'" aria-label="'+d+" "+IQ_HIJRI_MONTHS[view.m-1]+" "+view.y+' هـ" aria-pressed="'+isSel+'" style="min-height:46px;border-radius:50%;cursor:pointer;font-size:16px;'
        +(isSel?"background:var(--brand);color:var(--brand-ink);border:2px solid var(--brand);font-weight:900;"
               :"background:transparent;color:var(--ink);border:"+(isToday?"2px solid var(--accent)":"1px solid transparent")+";font-weight:"+(isToday?"900":"600")+";")
        +'">'+d+"</button>";
    }
    html+="</div>"
      +'<div style="display:flex;justify-content:flex-start;gap:28px;margin-top:14px">'
      +'<button type="button" id="iqHOk" style="background:none;border:none;color:var(--brand);font-size:17px;font-weight:900;cursor:pointer;padding:8px 4px">حسناً</button>'
      +'<button type="button" id="iqHCancel" style="background:none;border:none;color:var(--brand);font-size:17px;font-weight:900;cursor:pointer;padding:8px 4px">إلغاء</button>'
      +"</div>";
    card.innerHTML=html;
    $("iqHPrev").addEventListener("click",function(){
      view.m--;if(view.m<1){view.m=12;view.y--;}renderModal();});
    $("iqHNext").addEventListener("click",function(){
      view.m++;if(view.m>12){view.m=1;view.y++;}renderModal();});
    $("iqHMonth").addEventListener("change",function(e){view.m=parseInt(e.target.value,10);renderModal();});
    $("iqHYear").addEventListener("change",function(e){
      var y=parseInt(e.target.value,10);
      if(y>=1&&y<=3000){view.y=y;renderModal();}else e.target.value=view.y;});
    card.querySelectorAll("[data-hday]").forEach(function(btn){
      btn.addEventListener("click",function(){
        pending={y:view.y,m:view.m,d:parseInt(btn.getAttribute("data-hday"),10)};
        closeModal(true); /* choosing a day closes and updates instantly */
      });});
    $("iqHOk").addEventListener("click",function(){closeModal(true);});
    $("iqHCancel").addEventListener("click",function(){closeModal(false);});
  }
  function openModal(){
    if(overlay)return;
    pending={y:sel.y,m:sel.m,d:sel.d};
    view={y:sel.y,m:sel.m};
    overlay=document.createElement("div");
    overlay.id="iqHijriModal";
    overlay.setAttribute("role","dialog");
    overlay.setAttribute("aria-modal","true");
    overlay.setAttribute("aria-label","اختيار التاريخ الهجري");
    overlay.setAttribute("dir","rtl");
    overlay.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px";
    var card=document.createElement("div");
    card.style.cssText="background:var(--surface);color:var(--ink);border-radius:24px;padding:20px;width:100%;max-width:420px;max-height:92vh;overflow:auto;box-shadow:0 18px 50px rgba(0,0,0,.35)";
    overlay.appendChild(card);
    overlay.addEventListener("click",function(e){if(e.target===overlay)closeModal(false);});
    document.body.appendChild(overlay);
    document.addEventListener("keydown",onKey,true);
    renderModal();
  }
  $("iqHField").addEventListener("click",openModal);
  setTimeout(syncAndRun,0); /* after openToolNow clears result */
}

function iqEnhanceMount(tab){
  if(!tab)return;
  iqHijriMount(tab);
  var box=$("toolFields");if(!box)return;
  function chips(id,items,onPick){
    if(document.getElementById(id))return;
    var wrap=document.createElement("div");wrap.id=id;wrap.className="field wide";
    wrap.innerHTML='<div style="font-weight:800;margin-bottom:6px">'+items.label+"</div>";
    items.list.forEach(function(it){
      var b=document.createElement("button");b.type="button";b.className="btn ghost";
      b.style.margin="0 0 6px 6px";b.textContent=it[0];
      b.addEventListener("click",function(){onPick(it[1]);});
      wrap.appendChild(b);
    });
    box.insertBefore(wrap,box.firstChild);
  }
  if(tab.id==="aiassistant"){
    chips("iqAiTemplates",{label:"قوالب أوامر جاهزة — دوس وعدّل:",list:[
      ["إيميل رسمي","اكتب لي إيميلاً رسمياً مهذباً بالعربية عن: [الموضوع]، موجهاً إلى [الجهة]، واختمه بطلب واضح."],
      ["تلخيص مقال","لخّص النص التالي في نقاط رئيسية قصيرة مع أهم الأرقام والتواريخ:\n[الصق النص]"],
      ["بوست تسويقي","اكتب بوستاً تسويقياً قصيراً لفيسبوك عن [المنتج/الخدمة] يستهدف [الجمهور]، مع دعوة لاتخاذ إجراء."],
      ["شرح كود","اشرح الكود التالي ببساطة خطوة بخطوة، واذكر أي أخطاء محتملة:\n[الصق الكود]"],
      ["خطة مذاكرة","اعمل لي خطة مذاكرة أسبوعية لمادة [المادة] بمعدل [عدد] ساعات يومياً، مقسمة على أيام."],
      ["رد على عميل","اكتب رداً مهذباً وحازماً على عميل يشتكي من [المشكلة]، مع حل عملي واعتذار مناسب."]
    ]},function(text){
      var q=$("f_q");if(q){q.value=text;q.focus();q.dispatchEvent(new Event("input",{bubbles:true}));}
    });
  }
  if(tab.id==="inheritance"){
    chips("iqInhPresets",{label:"حالات جاهزة كمثال — دوس وتتعبى الخانات:",list:[
      ["زوجة + ولدان + بنت",{spouse:"wife",sons:2,daughters:1,father:"0",mother:"0"}],
      ["زوج + أب + أم",{spouse:"husband",sons:0,daughters:0,father:"1",mother:"1"}],
      ["زوجة + أب + أم",{spouse:"wife",sons:0,daughters:0,father:"1",mother:"1"}],
      ["أم + أخوان + أب",{spouse:"none",sons:0,daughters:0,father:"1",mother:"1",brothers:2,sisters:0}],
      ["بنتان + أم + أب",{spouse:"none",sons:0,daughters:2,father:"1",mother:"1"}]
    ]},function(v){
      Object.keys(v).forEach(function(k){var el=$("f_"+k);if(el){el.value=v[k];el.dispatchEvent(new Event("change",{bubbles:true}));}});
      var est=$("f_estate");if(est&&!est.value)est.value=120000;
      toast("اتعبّت الحالة — عدّل قيمة التركة ودوس احسب");
    });
  }
  if(tab.id==="cvbuilder"){
    chips("iqAtsPresets",{label:"قوالب ATS جاهزة حسب مجالك:",list:[
      ["برمجي","ats"],["طبي","healthcare"],["محاسبي","finance"],["إداري","atsaccent"],["هندسي","engineering"],["أكاديمي","academic"]
    ]},function(tpl){
      try{
        var st=JSON.parse(localStorage.getItem("iq-cv-maker-v1")||"{}");
        st.template=tpl;localStorage.setItem("iq-cv-maker-v1",JSON.stringify(st));
      }catch(e){}
      toast("اتفعّل قالب ATS — بنعيد فتح المنشئ");
      setTimeout(function(){openTool("cvbuilder",true);},350);
    });
    var imp=null;
    try{imp=localStorage.getItem("iqCvImportText");}catch(e){}
    if(imp){
      setTimeout(function(){
        var tas=document.querySelectorAll("#cvApp textarea, #toolFields textarea");
        var target=null;
        tas.forEach(function(t){if(!target&&(!t.value||t.value.length<20))target=t;});
        if(target){target.value=imp;target.dispatchEvent(new Event("input",{bubbles:true}));
          toast("اتعبّت بياناتك المستخرجة — راجعها ودوس زر الذكاء الاصطناعي");}
        try{localStorage.removeItem("iqCvImportText");}catch(e){}
      },900);
    }
  }
}
function iqEnhanceResult(tab){
  if(!tab)return;
  var r=$("toolResult");if(!r||!r.innerHTML)return;
  function addBtn(id,label,fn){
    if(document.getElementById(id))return;
    var b=document.createElement("button");b.type="button";b.id=id;b.className="btn";
    b.style.marginTop="12px";b.textContent=label;b.addEventListener("click",fn);
    r.appendChild(b);
  }
  if(tab.id==="inheritance"){
    addBtn("iqInhPdf","تصدير تقرير الميراث PDF (طباعة)",function(){
      var w=window.open("","_blank");
      if(!w){toast("اسمح بالنوافذ المنبثقة لتصدير التقرير");return;}
      w.document.write('<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>تقرير تقسيم الميراث</title>'
        +'<style>body{font-family:sans-serif;padding:24px;line-height:1.9}table{width:100%;border-collapse:collapse}td{border:1px solid #ccc;padding:8px}</style></head><body>'
        +"<h1>تقرير تقسيم الميراث — أدوات القيصر</h1><p>تاريخ التقرير: "+new Date().toLocaleDateString("ar-EG")+"</p>"
        +r.innerHTML.replace(/<button[\s\S]*?<\/button>/g,"")
        +"<p>حاسبة إرشادية للأنصبة الشائعة، وللحالات الخاصة يُرجع لأهل العلم والمختصين.</p></body></html>");
      w.document.close();setTimeout(function(){w.print();},400);
    });
  }
  if(tab.id==="cvextract"||tab.id==="aicv"||(tab.composite&&tab.__sub==="cvextract")||(tab.composite&&tab.__sub==="aicv")){
    addBtn("iqCvAutofill","تعبئة تلقائية في منشئ السيرة",function(){
      try{localStorage.setItem("iqCvImportText",r.innerText.trim());}catch(e){}
      openTool("cvbuilder");
    });
  }
}

/* ---------- events ---------- */
$("toolForm").addEventListener("submit",function(e){
  e.preventDefault();
  if(!current)return;
  var v;
  try{v=gather();}catch(err){showError(L("حصلت مشكلة، راجع المدخلات وجرّب تاني.","Something went wrong, check your inputs."));return;}
  setBusy(true);
  var libs=(current.custom&&TOOL_LIBS[current.custom])||[];
  Promise.all(libs.map(loadLib)).then(function(){
    try{
      if(current.custom&&CUSTOM_RUN[current.custom])CUSTOM_RUN[current.custom](v);
      else showResult(current.run(v));
    }catch(err){
      showError(typeof err==="string"?err:L("حصلت مشكلة، راجع الأرقام وجرّب تاني.","Something went wrong, check the numbers and try again."));
    }
  }).catch(function(){
    showError(L("مش قادرين نحمّل مكتبة الأداة دلوقتي — تأكد من الاتصال وجرّب تاني.","Could not load the tool library — check your connection and try again."));
  });
});

/* Live result binding (speed phase 1): typing answers immediately.
   Phase 2: file tools process automatically on select (merge needs 2+)
   and re-process when an option changes; the result is shown with a
   download button — nothing auto-downloads. Manual button stays. */
(function(){
  var box=$("toolFields");if(!box)return;
  var qrTimer=null,fileTimer=null;
  var IQ_AUTO_FILE={imgcompress:1,imgresize:1,batchimg:1,imgcrop:1,imgcolors:1,
    imgpdf:1,pdfmerge:2,pdfsplit:1,pdfcompress:1,pdf2img:1,pdftext:1,qrscan:1,
    /* phase 5: PDF + image batch — process on select, re-process on option
       change, result shown with a download button (no surprise download).
       pdfdelete/pdforder/pdfsearch also need their text field (guarded
       below); ocr is consent-first (model download), imgbgai auto-shows
       its server/local choice card — neither downloads/uploads on select. */
    pdfrotate:1,pdfwatermark:1,pdfnumbers:1,pdfmeta:1,pdfcompare:2,pdfsign:2,
    docxtext:1,zipmake:1,zipopen:1,filehash:1,
    imgeditor:1,imgcollage:2,imgwm:1,imglogo:2,imgbg:1,imgbgai:1,
    pdfdelete:1,pdforder:1,pdfsearch:1,
    /* phase 6: Excel/data + light video/audio — process on select,
       re-process on option change, result + download button.
       Heavy ffmpeg video + doctran are consent-first (below), tts never
       auto-speaks, voicerecord/stt controls open instantly. */
    exceltool:1,excelmerge:2,exceldash:1,excelcompare:2,
    imgall:1,imgeditor2:1,pdforganize:1,pdfmark:1,pdftextall:1,zipall:1,excelall:1,audioall:1,qrall:1,
    videoframe:1,audiotool:1,audiomerge:2};
  function iqFileCount(){
    var n=0;
    current.fields.forEach(function(f){
      if(f.type!=="file")return;
      var el=$("f_"+f.k);
      if(el&&el.files)n+=el.files.length;
    });
    return n;
  }
  function iqSubmitTool(){
    var form=$("toolForm");
    if(form.requestSubmit)form.requestSubmit();else $("runBtn").click();
  }
  function iqScheduleFileRun(delay){
    clearTimeout(fileTimer);
    var toolId=current.id;
    fileTimer=setTimeout(function(){
      if(!current||current.id!==toolId)return;
      var min=IQ_AUTO_FILE[toolId];
      if(!min||iqFileCount()<min)return;
      if($("runBtn").disabled){iqScheduleFileRun(700);return;}
      iqSubmitTool();
    },delay);
  }
  function onField(e){
    if(!current)return;
    if(iqAutoEligible()){iqScheduleAuto();return;}
    if((current.id==="qr"||current.id==="qradvanced"||current.id==="barcode")&&e.target&&e.target.type!=="file"){
      clearTimeout(qrTimer);
      qrTimer=setTimeout(function(){
        var v;try{v=gather();}catch(err){return;}
        var has=current.id==="barcode"?String(v.code||"").trim()
          :current.id==="qradvanced"?String(v.main||"").trim()
          :Object.keys(v).some(function(k){return String(v[k]||"").trim();});
        if(has)$("toolForm").requestSubmit?$("toolForm").requestSubmit():$("runBtn").click();
      },450);
      return;
    }
    if(current.id==="textpdf"){
      clearTimeout(qrTimer);
      qrTimer=setTimeout(function(){
        var v;try{v=gather();}catch(err){return;}
        if(String(v.body||"").trim())iqSubmitTool();
      },900);
      return;
    }
    if(current.id==="ocr"&&e.target&&e.target.type==="file"&&iqFileCount()>=1){
      var sizes={ara:"2.8",eng:"4.1","ara+eng":"5.8"};
      var langEl=$("f_lang"),lang=langEl?langEl.value:"ara+eng";
      showResult(big("الصورة جاهزة للاستخراج")
        +note("أول مرة للغة دي هيتنزّل نموذج بحوالي "+(sizes[lang]||"5.8")
          +" ميجا وبيتحفظ على جهازك بعدها. الصورة بتتعالج على جهازك ومش بتترفع لأي خادم.")
        +'<button type="button" class="btn" id="ocrGo" style="margin-top:14px">ابدأ الاستخراج</button>');
      var go=$("ocrGo");
      if(go)go.addEventListener("click",function(){iqSubmitTool();});
      return;
    }
    /* Phase 6 consent-first: heavy ffmpeg engine (~12MB first time) and
       document translation upload never start on file select alone. */
    var IQ_CONSENT={videocompress:1,videoconvert:1,videogif:1,videoresize:1,videotrim:1,doctran:1};
    if(IQ_CONSENT[current.id]&&e.target&&e.target.type==="file"&&iqFileCount()>=1){
      var f0=null;
      current.fields.forEach(function(f){if(f.type==="file"){var el=$("f_"+f.k);
        if(el&&el.files&&el.files[0]&&!f0)f0=el.files[0];}});
      var isDoc=current.id==="doctran";
      showResult(big(L("الملف جاهز","File ready")+(f0?" — "+esc(f0.name)+" ("+fmtSize(f0.size)+")":""))
        +note(isDoc
          ?L("الملف نفسه ما بيترفعش؛ النص المستخرج منه بس بيتبعت لخدمة الترجمة ومش بيتخزن. اضغط ابدأ لو موافق.","The file itself is not uploaded; only its extracted text is sent for translation and not stored. Press start if you agree.")
          :L("أول مرة هيتنزّل محرك معالجة الفيديو بحوالي 12 ميجا وبيتحفظ على جهازك بعدها. المعالجة كلها على جهازك والملف مش بيترفع لأي خادم.","First time downloads the video engine (~12MB), cached on your device afterwards. Processing is fully on-device; nothing is uploaded."))
        +'<button type="button" class="btn" id="iqConsentGo" style="margin-top:14px">'
        +L("ابدأ المعالجة","Start processing")+"</button>");
      var goBtn=$("iqConsentGo");
      if(goBtn)goBtn.addEventListener("click",function(){
        /* doctran runner has its own consent card; this click is the
           consent, so mark it to avoid asking twice. */
        if(current&&current.id==="doctran"&&f0)
          window.__iqDoctranConsent=f0.name+"|"+f0.size+"|"+f0.lastModified;
        iqSubmitTool();
      });
      return;
    }
    if(current.id==="hashtext"&&e.target&&e.target.type!=="file"){
      clearTimeout(qrTimer);
      qrTimer=setTimeout(function(){
        var tEl=$("f_text");
        if(tEl&&String(tEl.value||"").trim())iqSubmitTool();
      },350);
      return;
    }
    var minFiles=IQ_AUTO_FILE[current.id];
    if(minFiles){
      var needText={pdfdelete:"pages",pdforder:"order",pdfsearch:"keyword"}[current.id];
      if(needText){
        var tEl=$("f_"+needText);
        if(!tEl||!String(tEl.value||"").trim())return;
      }
      if(e.target&&e.target.type==="file"){
        if(iqFileCount()>=minFiles)iqScheduleFileRun(60);
      }else if(iqFileCount()>=minFiles){
        /* option changed after a file was chosen: re-process (debounced) */
        iqScheduleFileRun(550);
      }
    }
  }
  box.addEventListener("input",onField);
  box.addEventListener("change",onField);
})();
$("copyBtn").addEventListener("click",function(){
  if(!lastResultText)return;
  copyText(lastResultText,function(){toast(L("اتنسخت النتيجة ✓","Result copied ✓"));});
});
function copyText(text,done){
  function fallback(){
    var ta=document.createElement("textarea");ta.value=text;
    ta.style.position="fixed";ta.style.opacity="0";
    document.body.appendChild(ta);ta.select();
    try{document.execCommand("copy");done();}catch(e){}
    ta.remove();
  }
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done,fallback);
  }else fallback();
}
$("dlResultBtn").addEventListener("click",function(){
  if(!lastResultText||!current)return;
  downloadBlob(new Blob([toolTitle(current)+"\n\n"+lastResultText],
    {type:"text/plain;charset=utf-8"}),"result-islam-alqaisar.txt");
  toast(L("بدأ تنزيل النتيجة","Download started"));
});
$("shareBtn").addEventListener("click",function(){
  if(!lastResultText||!navigator.share)return;
  navigator.share({title:current?toolTitle(current):L("أدوات القيصر","Al Qaisar Tools"),text:lastResultText})
    .catch(function(){});
});
$("toolShareBtn").addEventListener("click",function(){
  if(!current)return;
  var text=toolTitle(current)+" — "+L("أدوات القيصر","Al Qaisar Tools")+"\n"+toolDesc(current);
  if(navigator.share){
    navigator.share({title:toolTitle(current),text:text}).catch(function(){});
  }else{
    copyText(text,function(){toast(L("اتنسخ وصف الأداة — الصقه في أي مكان للمشاركة","Tool description copied for sharing"));});
  }
});
$("toolFavBtn").addEventListener("click",function(){
  if(current)toggleFav(currentHub?currentHub.id:current.id);
});
$("backBtn").addEventListener("click",function(){closeTool();});
$("brandBtn").addEventListener("click",goHome);
$("navHome").addEventListener("click",goHome);
document.addEventListener("click",function(e){
  var cp=e.target.closest("[data-content]");
  if(cp){iqOpenContentPage(cp.getAttribute("data-content"),cp.getAttribute("data-modal"));return;}
  var m=e.target.closest("[data-modal]");
  if(m){var d=$(m.getAttribute("data-modal"));if(d&&d.showModal)d.showModal();return;}
  var cl=e.target.closest("[data-close]");
  if(cl){var dlg=cl.closest("dialog");if(dlg)dlg.close();}
});
document.querySelectorAll("dialog.modal").forEach(function(d){
  d.addEventListener("click",function(e){
    if(e.target===d)d.close();
  });
});
$("sideNav").addEventListener("click",function(e){
  var tool=e.target.closest("[data-side-tool]");
  if(tool){openTool(tool.getAttribute("data-side-tool"));return;}
  var tog=e.target.closest("[data-side-toggle]");
  if(tog){
    var id=tog.getAttribute("data-side-toggle");
    openCats[id]=!openCats[id];
    renderSidebar();
    return;
  }
  var b=e.target.closest("[data-side-cat]");if(!b)return;
  selectCat(b.getAttribute("data-side-cat"));
});
$("menuBtn").addEventListener("click",openSidebar);
(function(){
  var bar=$("topbar");if(!bar)return;
  var onScroll=function(){bar.classList.toggle("scrolled",window.scrollY>4);};
  window.addEventListener("scroll",onScroll,{passive:true});onScroll();
})();
$("heroMenuBtn").addEventListener("click",openSidebar);
$("sideClose").addEventListener("click",closeSidebar);
$("sideOverlay").addEventListener("click",closeSidebar);
$("bottomNav").addEventListener("click",function(e){
  var b=e.target.closest("[data-bnav]");if(!b)return;
  var k=b.getAttribute("data-bnav");
  if(k==="home")goHome();
  else if(k==="cats")openSidebar();
  else if(k==="search"){
    if(current)closeTool();
    window.scrollTo({top:0,behavior:"smooth"});
    setTimeout(function(){$("searchInput").focus();},350);
  }
});
$("footCats").addEventListener("click",function(e){
  var b=e.target.closest("[data-foot-cat]");if(!b)return;
  if(current)closeTool(true);
  selectCat(b.getAttribute("data-foot-cat"));
  window.scrollTo({top:0,behavior:"smooth"});
});
$("searchForm").addEventListener("submit",function(e){
  e.preventDefault();
  var items=$("suggestBox").querySelectorAll("[data-suggest]");
  if(suggestIdx>=0&&items[suggestIdx]){
    hideSuggest();openTool(items[suggestIdx].getAttribute("data-suggest"));return;
  }
  if(items.length){hideSuggest();openTool(items[0].getAttribute("data-suggest"));return;}
  query=$("searchInput").value.trim();
  renderSuggest();renderCatalog();
  if(query)$("catalog").scrollIntoView({behavior:"smooth",block:"start"});
});
$("searchInput").addEventListener("input",function(){
  query=this.value.trim();
  renderSuggest();
  renderCatalog();
});
$("searchInput").addEventListener("keydown",function(e){
  if(e.key==="ArrowDown"){e.preventDefault();moveSuggest(1);}
  else if(e.key==="ArrowUp"){e.preventDefault();moveSuggest(-1);}
  else if(e.key==="Escape"){hideSuggest();this.blur();}
});
document.addEventListener("click",function(e){
  if(!e.target.closest(".search-wrap"))hideSuggest();
});
document.addEventListener("keydown",function(e){
  var tag=document.activeElement&&document.activeElement.tagName;
  var typing=/INPUT|TEXTAREA|SELECT/.test(tag||"");
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){
    e.preventDefault();
    if(current)closeTool();
    window.scrollTo({top:0,behavior:"smooth"});
    setTimeout(function(){$("searchInput").focus();$("searchInput").select();},current?350:60);
  }
  else if(e.key==="/"&&!typing){
    e.preventDefault();
    if(current)closeTool();
    $("searchInput").focus();
  }
  else if(e.key==="Escape"){
    if(document.body.classList.contains("side-open"))closeSidebar();
    else if(current)closeTool();
  }
});
function syncThemeBtn(){
  var root=document.documentElement;
  var dark=root.getAttribute("data-theme")==="dark"
    ||(!root.getAttribute("data-theme")
      &&window.matchMedia("(prefers-color-scheme: dark)").matches);
  $("themeBtn").innerHTML=svgIcon(dark?UI_ICONS.sun:UI_ICONS.moon,2);
  $("themeBtn").setAttribute("aria-label",dark?L("الوضع النهاري","Light mode"):L("الوضع الليلي","Dark mode"));
}
$("themeBtn").addEventListener("click",function(){
  var root=document.documentElement;
  var dark=root.getAttribute("data-theme")==="dark"
    ||(!root.getAttribute("data-theme")
      &&window.matchMedia("(prefers-color-scheme: dark)").matches);
  root.setAttribute("data-theme",dark?"light":"dark");
  storeSet("theme",dark?"light":"dark");
  syncThemeBtn();
  toast(dark?L("الوضع النهاري","Light mode"):L("الوضع الليلي","Dark mode"));
});
(function(){
  var box=document.querySelector(".tool-box");
  ["dragenter","dragover"].forEach(function(ev){
    box.addEventListener(ev,function(e){e.preventDefault();box.classList.add("dragover");});
  });
  ["dragleave","drop"].forEach(function(ev){
    box.addEventListener(ev,function(e){e.preventDefault();box.classList.remove("dragover");});
  });
  box.addEventListener("drop",function(e){
    if(!current)return;
    var files=e.dataTransfer&&e.dataTransfer.files;
    if(!files||!files.length)return;
    var fileFields=current.fields.filter(function(f){return f.type==="file";});
    if(!fileFields.length)return;
    var target=fileFields.filter(function(f){return f.multiple;})[0]||fileFields[0];
    assignFiles(target,files);
  });
})();
window.addEventListener("hashchange",function(){
  var m=/#tool=([a-z0-9]+)/.exec(location.hash||"");
  if(m&&(!current||current.id!==m[1]))openTool(m[1]);
  else if(!m&&current)closeTool();
});

/* ---------- Arabic / English interface ---------- */
var LANG=storeGet("lang","ar")==="en"?"en":"ar";
var EN_CATS={
 ai:["AI Tools","AI assistant, translator & proofreader"],
 money:["Money & Islamic Tools","Zakat, inheritance, prayer times, Qibla & gold prices"],
 time:["Calculators: Dates, Units & Health","Age & Hijri, unit converters, calories & BMI"],
 media:["Media, Text & Daily","Images, video, audio, text, QR, barcodes & passwords"],
 pdf:["Documents, PDF & Data","Merge, split, compress & convert PDF, Excel & CSV and Word"],
 data:["Data & Excel","Clean, merge & analyze Excel and CSV data"],
 video:["Video & Audio","Trim video, frames, edit & merge audio, record, TTS & speech-to-text"],
 web:["Web & Tech Tools","SEO, links, colors, JSON, hashes & developer tools"],
 business:["Business & CV","CVs, ATS analysis, cover letters & work tools"],
 advanced:["Advanced & Rare in Arabic","Inheritance, gold zakat, tafqeet, business profit, data & files"]
};
var EN_TITLES={
zakathub:"Islamic Center: Zakat, Inheritance & Prayer",datehub:"Calculators Center: Dates, Units & Health",imagehub:"Media & Daily Tools: Images, Video, Audio, Text & QR",pdfhub:"Documents, PDF & Data Center",seohub:"Tech Center: SEO & Developer Tools",cvhub:"CV Tools",videohub:"Video Tools",pdfsign:"Sign PDF with Signature Image",excelcompare:"Compare Excel/CSV Files",videoresize:"Resize Video Dimensions",audioconvert:"Convert Audio Format",

zakat:"Zakat Calculator",discount:"Discount Calculator",percent:"Percentage Calculator",
salary:"Salary Calculator",savings:"Savings Goal Calculator",billsplit:"Bill Splitter",
age:"Exact Age Calculator",
datediff:"Days Between Dates",hijri:"Gregorian to Hijri",
duration:"Time Converter",wordcount:"Word & Character Counter",
cleantext:"Text Cleaner",
password:"Strong Password Generator",
imgcompress:"Compress Images",imgresize:"Resize & Convert Images",qr:"QR Code Generator",
aspect:"Aspect Ratio Calculator",length:"Length Converter",weight:"Weight Converter",
area:"Area Converter (Feddan & Qirat)",temp:"Temperature Converter",speed:"Speed Converter",
data:"Data Size Converter",volume:"Volume Converter",bmi:"BMI Calculator",
calories:"Daily Calories Calculator",water:"Water Intake Calculator",
idealweight:"Ideal Weight Calculator",inheritance:"Inheritance Calculator",
zakatgold:"Gold & Silver Zakat",concrete:"Concrete Quantity Calculator",
acbtu:"Air Conditioner BTU Calculator",pressure:"Pressure Converter",
bodyfat:"Body Fat Calculator",imgeditor:"Advanced Image Editor",
batchimg:"Batch Image Convert & Compress",ocr:"Image to Text OCR",
pdfmerge:"Merge PDF Files",pdfsplit:"Split PDF & Extract Pages",imgpdf:"Image to PDF",
exceltool:"Excel & CSV Cleaner",cvbuilder:"CV Builder",
budget:"Monthly Budget Planner",zakattotal:"Comprehensive Zakat Calculator",
hijritogreg:"Hijri to Gregorian",tafqeet:"Number to Arabic Words (Tafqeet)",
roi:"Business Profit Calculator",breakeven:"Break-Even Calculator",
margin:"Profit Margin & Pricing",netsalary:"Net Salary Calculator",
stats:"Statistics Calculator",quadratic:"Quadratic Equation Solver",
baseconv:"Number Base Converter",extract:"Extract Emails, Phones & Links",
sortlines:"Sort Lines & Remove Duplicates",csvjson:"CSV to JSON Converter",
paint:"Paint Quantity Calculator",tiles:"Tiles Calculator",invoice:"Invoice Generator",
vat:"VAT Calculator",goldcalc:"Gold Price & Making Charges",endservice:"End of Service Calculator",

productcost:"Product Cost Calculator",
findreplace:"Advanced Find & Replace",
seometa:"SEO & Social Meta Generator",robotsgen:"Robots.txt & Sitemap Generator",
schemagen:"Schema Markup Generator",utmbuilder:"UTM Link Builder",
walink:"WhatsApp Link Generator",urlcheck:"Suspicious Link Checker",
colorconv:"HEX/RGB/HSL Color Converter",jsonfmt:"JSON Formatter & Validator",
base64tool:"Base64 & URL Encoder",regextest:"Regex Tester",

mdhtml:"Markdown to HTML",
cvanalyze:"CV & ATS Analyzer",coverletter:"Cover Letter Generator",
letters:"Official Letters & Pledges",quote:"Quotation Generator",
timezone:"Time Zone Converter",

fractions:"Fractions Calculator",
pdfdelete:"Delete PDF Pages",
pdfrotate:"Rotate PDF Pages",pdforder:"Reorder PDF Pages",
pdfwatermark:"PDF Watermark",pdfnumbers:"PDF Page Numbers",
pdfmeta:"PDF Metadata Viewer & Editor",pdfcompress:"Compress PDF",
pdf2img:"PDF to Images",pdftext:"Extract Text from PDF",
pdfcompare:"Compare Two PDFs",pdfsearch:"Search Inside PDFs",
textpdf:"Arabic Text to PDF",docxtext:"Extract Text from Word",
zipmake:"Create ZIP Archive",zipopen:"Open & Extract ZIP",
filehash:"File Hash & Info",
imgcrop:"Crop Images to Preset Sizes",
imgwm:"Image Watermark",
imgbgai:"AI Background Remover",barcode:"Product Barcode Generator",
qrscan:"Read QR from Image",videoframe:"Extract Frame from Video",
videotrim:"Trim & Speed Up Video",videocompress:"Compress Video",videoconvert:"Convert Video Format",videomp3:"Extract MP3 from Video",audiotool:"Trim & Edit Audio",
audiomerge:"Merge Audio Files",voicerecord:"Browser Voice Recorder",
tts:"Text to Speech",stt:"Speech to Text",excelmerge:"Merge Excel & CSV Files",
exceldash:"Excel Data Analysis Dashboard",
cvimprove:"Improve CV Experience Wording",cvextract:"Extract Data from Old CV",
aiassistant:"AI Center",
aitranslate:"AI Translator",aiproof:"AI Proofreader",
aicv:"AI CV Writer","prayer":"Prayer Times & Qibla Direction","doctran":"Document Translation with Formatting"};
function toolTitle(t){
  if(LANG!=="en")return t.title;
  var o=iqToolOverrides[t.id];
  if(o&&o.title&&!iqHasArabic(o.title))return o.title;
  if(EN_TITLES[t.id])return EN_TITLES[t.id];
  return t.title&&!iqHasArabic(t.title)?t.title:"Tool";
}
var EN_DESCS={"age":"Calculate your exact age in years, months and days, and see how long until your next birthday.","aiassistant":"General AI assistant, natural translator and Arabic proofreader — three functions in tabs.","aicv":"Write your details and experience in your own words and AI arranges them into a professional, copy-ready CV.","aiproof":"Fix spelling, grammar and punctuation in any Arabic text while keeping your style.","aitranslate":"Natural, accurate translation that respects meaning and context, not word-for-word translation.","area":"Convert between feddans, qirats, sahms, square meters and hectares — for land and apartments.","aspect":"Find an aspect ratio (16:9 and more) and the right size for any image or video.","audioconvert":"Convert any audio file to MP3, OGG, WAV or M4A on your device. First use downloads a ~11 MB engine with your consent; limit 50 MB.","audiomerge":"Combine several audio recordings into one WAV file in your chosen order.","audiotool":"Trim any recording, raise or lower its volume, remove silence from its start and end, and download WAV.","barcode":"Create a CODE128 or EAN-13 barcode for your products and download it as PNG or SVG for printing.","base64tool":"Convert any Arabic or English text to Base64 or URL encoding, and back.","batchimg":"Convert and compress a set of images at once to any format and download them all in one ZIP file.","bmi":"See your weight category — underweight, normal, overweight or obese — and the healthy range for your height.","bodyfat":"Estimate your body fat percentage from waist and neck measurements (U.S. Navy method).","calories":"Find how many calories your body burns daily and your target to lose, maintain or gain weight.","cleantext":"Remove extra spaces, duplicate lines and blank lines from any text in one click.","colorconv":"Convert any color between formats and generate lighter and darker shades for design.","coverletter":"Create a professional cover letter tailored to the job and company from your details in seconds.","csvjson":"Convert CSV data to programming-ready JSON, or the reverse, without uploading files.","cvanalyze":"Paste your CV and a job description to see keyword match and what your CV is missing.","cvbuilder":"10 distinct professional templates, Arabic and English, live preview and an AI assistant, with PDF and DOCX download.","cvextract":"Paste your old CV text and extract your name, contact details, skills and experience in order for a new template.","cvhub":"CV generator with designs, AI CV writer, ATS analysis, wording improvement, old-CV data extraction and cover letters.","cvimprove":"Turn weak experience sentences into strong achievement bullets with action verbs and prompts to add numbers, using clear on-device rules.","data":"Convert between kilobytes, megabytes, gigabytes and terabytes — for data plans and files.","datediff":"Calculate the days, weeks and months between any two dates.","datehub":"Exact age, date difference and Hijri-Gregorian conversion; length, weight, area, temperature, speed, data, volume and pressure converters; plus calories, water, BMI, ideal weight and body fat — 3 functions in tabs.","docxtext":"Extract the text from a Word (.docx) file so you can copy or convert it.","excelcompare":"Compare two files and see added, removed and shared rows, then download a differences report as CSV.","exceldash":"Upload a data file to see missing values, numeric column statistics and the most frequent values.","excelmerge":"Combine rows from several Excel or CSV files into one tidy Excel file.","exceltool":"Open an Excel or CSV file, clean empty and duplicate rows, and download the result as CSV or JSON.","extract":"Paste any long text and extract its emails, mobile numbers and links without duplicates.","filehash":"Calculate any file's SHA-256 hash to verify it is unmodified, with its size and type.","findreplace":"Replace any word or regex pattern in a long text, with a replacement count.","goldcalc":"Price a gold piece of any karat from the 21k gram price, including making charges and stamp fees.","hijri":"Convert any Gregorian date to its Hijri (Umm al-Qura) equivalent.","hijritogreg":"Convert any Hijri date to its Gregorian equivalent using the Umm al-Qura calendar.","idealweight":"Find your ideal weight range based on your height and sex.","imagehub":"Compress, edit and crop images, AI background removal and OCR; trim, compress and convert video and extract MP3; word count, text cleanup, audio trimming, recording, text-to-speech and speech-to-text; QR codes, barcodes and strong passwords — 4 functions in tabs.","imgbgai":"Remove any image background with AI and make it a transparent PNG — usually instant server removal; if its monthly quota runs out it switches to a local on-device model with a one-time ~56MB download.","imgcompress":"Reduce any image's file size at a quality you control and download it instantly — without uploading it anywhere.","imgcrop":"Crop any image to social media, profile and official ID photo sizes.","imgeditor":"Adjust brightness, contrast and saturation, rotate and flip an image, and preview before downloading.","imgpdf":"Turn one image or a set of images into a single PDF ready to send and print.","imgresize":"Resize an image in pixels and convert between JPG, PNG and WebP.","imgwm":"Put your name or page name on your images before publishing to protect them from theft.","inheritance":"Divide an estate among a spouse, parents, sons and daughters using common Islamic inheritance shares.","jsonfmt":"Format any JSON and find its syntax errors, or minify it to one line.","length":"Convert between meters, centimeters, kilometers, inches, feet and miles.","mdhtml":"Convert Markdown with headings, lists and links to publish-ready HTML.","ocr":"Turn a document image or screenshot into copyable Arabic and English text. First use downloads the language model (~5.8 MB for both), then it is cached.","password":"Create a strong random password with your chosen length and character types, generated only on your device.","pdf2img":"Turn every PDF page into a separate JPG or PNG image ready to share.","pdfcompare":"Compare the text of two document versions and see added and removed lines.","pdfcompress":"Reduce a large PDF's size at a quality you choose, suited to scanned and image PDFs.","pdfdelete":"Remove specific pages from a PDF and download the clean copy.","pdfhub":"Merge, split, delete, rotate, reorder, compress, convert, extract, compare, search and sign PDFs, translate documents and Word text, plus Excel & CSV cleaning, merging, comparison, analysis and CSV/JSON conversion — all in tabs.","pdfmerge":"Merge several PDF files into one, in the order you choose.","pdfmeta":"See a file's title, author, pages and size, and edit the title and author if you like.","pdfnumbers":"Automatically add page numbers at the bottom of every page before printing or delivery.","pdforder":"Reorder a file's pages in the order you write, repeating or removing pages as you like.","pdfrotate":"Rotate all pages or specific pages by 90, 180 or 270 degrees.","pdfsearch":"Search for a word or number across a set of PDF files at once and find its page.","pdfsign":"Place your signature image (PNG or JPG) on a PDF page at your chosen position and size, and download the signed copy.","pdfsplit":"Extract a page range from any PDF into a new file.","pdftext":"Extract the written text inside any PDF so you can copy it or download a text file.","pdfwatermark":"Put your name or text logo as a diagonal watermark on every page, in Arabic or English.","pressure":"Convert between bar, PSI, kilopascals, atmospheres and meters of water column.","qr":"Turn any link, text or phone number into a QR code you can download and print.","qrscan":"Upload an image containing a QR code and read its contents without scanning with another camera.","regextest":"Try any regex pattern on text and see every match and its groups.","robotsgen":"Create basic robots.txt and sitemap.xml files for your site from your list of links.","schemagen":"Create JSON-LD structured data for your business or FAQs to help Google understand your page.","seohub":"SEO tags, Robots, Schema, UTM and WhatsApp links, plus colors, JSON, Base64, Regex and Markdown tools.","seometa":"Create title, description and Open Graph tags ready to paste into any page.","sortlines":"Sort any list alphabetically, numerically or by length, and remove duplicates.","speed":"Convert between km/h, m/s, mph and knots.","stt":"Speak and your browser types your Arabic or English words live, if your device supports it.","temp":"Convert between Celsius, Fahrenheit and Kelvin.","textpdf":"Turn any Arabic or English text into a tidy titled PDF, ready to send and print.","tts":"Hear any Arabic or English text in your device's voice, at a speed and pitch you control.","urlcheck":"Analyze any link before clicking: lookalike domains, short links and phishing signs.","utmbuilder":"Build tracking links for ads and posts so you know where visits came from.","videocompress":"Shrink any video while keeping reasonable quality — up to 50 MB and 2 minutes, on your device. First use downloads the ~11 MB video engine with your explicit consent.","videoconvert":"Convert video between MP4, MOV, AVI and WebM — up to 50 MB and 2 minutes, on your device. First use downloads the ~11 MB video engine with your explicit consent.","videoframe":"Extract a still frame from any video at a second you choose, for a cover or thumbnail.","videohub":"Extract a frame from video, trim and speed up, compress, convert format, extract MP3 and resize.","videomp3":"Extract a video's audio as an MP3 file — up to 50 MB, fast and on your device. First use downloads the ~11 MB video engine with your explicit consent.","videoresize":"Resize a video to preset widths (1920, 1280, 854 or 640) while keeping its aspect ratio, on your device. First use downloads a ~11 MB engine with your consent; limit 50 MB and 2 minutes.","videotrim":"Trim part of a video, change its speed or mute it, and download WebM from your browser.","voicerecord":"Record your voice from your device microphone and download it instantly, no software needed.","volume":"Convert between liters, milliliters, cubic meters and gallons.","walink":"Create a wa.me link with your number and a ready message for your page or ad.","water":"Find how many liters of water you need daily based on your weight and activity.","weight":"Convert between grams, kilograms, tons, pounds and ounces.","wordcount":"Paste any text to count words, characters and sentences and estimate reading time.","zakat":"Calculate zakat on your money (2.5%) and check whether it reaches the nisab (85g of pure gold), converting the 21k gram price to its pure equivalent.","zakatgold":"Calculate zakat on gold of every karat and on silver, and check whether it reaches the nisab.","zakathub":"Zakat on money, gold and silver plus a comprehensive calculator, inheritance shares, and prayer times with Qibla direction and compass — pick the right tab.","zakattotal":"Zakat on all your wealth: cash, gold, silver, trade goods and money owed to you, after due liabilities.","zipmake":"Pack any files into one compressed ZIP file ready to send.","zipopen":"Open any ZIP file, see its contents and download what you need from it.","prayer":"The five prayer times and sunrise for your city, a countdown to the next prayer, and the Qibla direction in degrees with a compass — calculated locally on your device.","doctran":"Upload a TXT, Word or text PDF document and translate it with AI while keeping paragraph order and headings, then download a ready Word file."};
function toolDesc(t){
  if(LANG!=="en")return t.desc;
  var o=iqToolOverrides[t.id];
  if(o&&o.desc&&!iqHasArabic(o.desc))return o.desc;
  var base=EN_DESCS[t.id]||(t.desc&&!iqHasArabic(t.desc)?t.desc:"Free online tool, no sign-up.");
  if(t.tabs&&t.tabs.length)base+=" ("+t.tabs.length+" tools in tabs)";
  return base;
}
function catName(c){
  if(LANG!=="en")return c.name;
  if(EN_CATS[c.id])return EN_CATS[c.id][0];
  return c.name&&!iqHasArabic(c.name)?c.name:"More tools";
}
function catDesc(c){
  if(LANG!=="en")return c.desc;
  if(EN_CATS[c.id])return EN_CATS[c.id][1];
  return c.desc&&!iqHasArabic(c.desc)?c.desc:"Additional tools.";
}

var UI_TEXT={
 ar:{brandName:"أدوات القيصر",brandTag:"منصة الأدوات الرقمية العربية",
  sideTitle:"أدوات القيصر",sideFoot:"كل الأدوات مجانية وبدون تسجيل",
  navHome:"الرئيسية",navAllTools:"جميع الأدوات",navAbout:"من نحن",navContact:"تواصل معنا",
  drawerLinksTitle:"روابط سريعة",drawerAllTools:"جميع الأدوات",drawerAbout:"من نحن",drawerContact:"تواصل معنا",
  heroTitle:"كل أدواتك الرقمية في مكان واحد سريع وآمن",
  heroText:"معالجة PDF والصور، السيرة الذاتية، أسعار الذهب، الزكاة والميراث، والذكاء الاصطناعي.",
  searchBtn:"ابحث",heroMenuBtn:"افتح قائمة الأدوات",searchPh:"ابحث عن أداة: ضغط PDF، فدان، سبيكة ذهب، إزالة خلفية...",
  relatedTitle:"أدوات مرتبطة",backBtn:"→ رجوع",
  copyBtn:"انسخ النتيجة",dlResultBtn:"نزّل النتيجة TXT",shareBtn:"شارك النتيجة",
  dropHint:"تقدر تسحب ملفك وتفلته هنا بدل ما تدوّر عليه. الملف بيتمعالج على جهازك ومش بيتبعت لأي خادم.",
  footBrand:"أدوات القيصر",
  footText:"منصة أدوات رقمية عربية مجانية فيها 8 أدوات تضم 21 وظيفة، منها أدوات ذكاء اصطناعي. ملفاتك في الأدوات المحلية تُعالج داخل متصفحك ولا تُرفع إلى أي خادم، أما نصوص أدوات الذكاء الاصطناعي فتُرسَل لخدمة الذكاء الاصطناعي لتوليد الرد.",footCatsTitle:"أقسام الأدوات",footLinksTitle:"روابط مهمة",
  footAbout:"من نحن",footPrivacy:"سياسة الخصوصية",footTerms:"شروط الاستخدام",footContact:"تواصل معنا",footFaq:"الأسئلة الشائعة",
footReport:"إبلاغ عن مشكلة",footAllTools:"جميع الأدوات",
  footNote:"النتائج إرشادية، راجعها قبل الاعتماد عليها في قرارات مهمة.",
  langBtn:"EN"},
 en:{brandName:"Al Qaisar Tools",brandTag:"Arabic Digital Tools Platform",
  sideTitle:"Al Qaisar Tools",sideFoot:"All tools are free, no sign-up",
  navHome:"Home",navAllTools:"All tools",navAbout:"About us",navContact:"Contact us",
  drawerLinksTitle:"Quick links",drawerAllTools:"All tools",drawerAbout:"About us",drawerContact:"Contact us",
  heroTitle:"All your digital tools in one fast, safe place",
  heroText:"PDF and image processing, CVs, gold prices, zakat and inheritance, and AI.",
  searchBtn:"Search",heroMenuBtn:"Open the tools menu",searchPh:"Search: image, zakat...",
  relatedTitle:"Related tools",backBtn:"← Back",
  copyBtn:"Copy result",dlResultBtn:"Download result TXT",shareBtn:"Share result",
  dropHint:"You can drag & drop your file here. It is processed on your device and never sent to a server.",
  footBrand:"Al Qaisar Tools",
  footText:"A free Arabic digital tools platform with 8 tools and 21 functions, including AI tools. Your files in the local tools are processed in your browser and never uploaded; text in the AI tools is sent to the AI service to generate the reply.",footCatsTitle:"Tool categories",footLinksTitle:"Important links",
  footAbout:"About us",footPrivacy:"Privacy policy",footTerms:"Terms of use",footContact:"Contact us",footFaq:"FAQ",
footReport:"Report a problem",footAllTools:"All tools",
  footNote:"Results are indicative — review them before important decisions.",
  langBtn:"AR"}
};
var IQ_ORIGINAL_META=null;
function iqCaptureMeta(){
  if(IQ_ORIGINAL_META)return;
  function content(sel){var el=document.querySelector(sel);return el?el.getAttribute("content"):null;}
  IQ_ORIGINAL_META={
    title:document.title,
    description:content('meta[name="description"]'),
    keywords:content('meta[name="keywords"]'),
    author:content('meta[name="author"]'),
    ogSite:content('meta[property="og:site_name"]'),
    ogTitle:content('meta[property="og:title"]'),
    ogDesc:content('meta[property="og:description"]'),
    ogAlt:content('meta[property="og:image:alt"]'),
    ogLocale:content('meta[property="og:locale"]'),
    twTitle:content('meta[name="twitter:title"]'),
    twDesc:content('meta[name="twitter:description"]')
  };
}
function iqSetMeta(sel,value){
  var el=document.querySelector(sel);
  if(el&&value!==null&&value!==undefined)el.setAttribute("content",value);
}
function iqStandaloneToolId(){
  var m=/\/tools\/([a-z0-9]+)\.html$/i.exec(location.pathname||"");
  return m?m[1]:null;
}
function iqBaseTitle(){
  iqCaptureMeta();
  if(LANG!=="en"){
    var settings=iqCfgSettings;
    if(settings&&iqAdminTextOk(settings.site_name)&&!iqStandaloneToolId())
      return settings.site_name.trim();
    return IQ_ORIGINAL_META.title;
  }
  var slug=iqStandaloneToolId();
  if(slug&&EN_TITLES[slug])return EN_TITLES[slug]+" | Al Qaisar Tools";
  var s=iqCfgSettings;
  if(s&&iqAdminTextOk(s.site_name)&&!iqHasArabic(s.site_name))return s.site_name.trim();
  return "Al Qaisar Tools | Arabic Digital Tools Platform";
}
function iqRefreshDocumentMeta(){
  iqCaptureMeta();
  if(typeof current==="undefined"||!current)document.title=iqBaseTitle();
  if(typeof BASE_TITLE!=="undefined")BASE_TITLE=iqBaseTitle();
  if(LANG==="en"){
    var slug=iqStandaloneToolId();
    var desc=slug&&EN_DESCS[slug]?EN_DESCS[slug]
      :"Al Qaisar Tools: 8 free tools with 21 functions — AI, PDF, images, video, audio, CV, zakat, inheritance, QR, Excel, text and calculators. No sign-up; most tools run on your device.";
    var settings=iqCfgSettings;
    if(settings&&iqAdminTextOk(settings.site_desc)&&!iqHasArabic(settings.site_desc))
      desc=settings.site_desc.trim();
    iqSetMeta('meta[name="description"]',desc);
    iqSetMeta('meta[name="keywords"]',"Al Qaisar Tools, free tools, AI tools, PDF tools, image compressor, file converter, zakat calculator, inheritance calculator, CV builder, QR code");
    iqSetMeta('meta[name="author"]',"Islam Al Qaisar");
    iqSetMeta('meta[property="og:site_name"]',"Al Qaisar Tools");
    iqSetMeta('meta[property="og:title"]',iqBaseTitle());
    iqSetMeta('meta[property="og:description"]',desc);
    iqSetMeta('meta[property="og:image:alt"]',"Al Qaisar Tools — 8 tools and 21 functions");
    iqSetMeta('meta[property="og:locale"]',"en_US");
    iqSetMeta('meta[name="twitter:title"]',iqBaseTitle());
    iqSetMeta('meta[name="twitter:description"]',desc);
  }else{
    var o=IQ_ORIGINAL_META,settingsAr=iqCfgSettings;
    iqSetMeta('meta[name="description"]',
      settingsAr&&iqAdminTextOk(settingsAr.site_desc)?settingsAr.site_desc.trim():o.description);
    iqSetMeta('meta[name="keywords"]',o.keywords);
    iqSetMeta('meta[name="author"]',o.author);
    iqSetMeta('meta[property="og:site_name"]',o.ogSite);
    iqSetMeta('meta[property="og:title"]',o.ogTitle);
    iqSetMeta('meta[property="og:description"]',o.ogDesc);
    iqSetMeta('meta[property="og:image:alt"]',o.ogAlt);
    iqSetMeta('meta[property="og:locale"]',o.ogLocale);
    iqSetMeta('meta[name="twitter:title"]',o.twTitle);
    iqSetMeta('meta[name="twitter:description"]',o.twDesc);
  }
}
var IQ_STATIC_MODAL_AR=null;
function iqLocalizeStaticModals(){
  var aboutBody=$("aboutBody"),termsBody=$("termsBody");
  if(!IQ_STATIC_MODAL_AR&&(aboutBody||termsBody)){
    IQ_STATIC_MODAL_AR={
      about:aboutBody?aboutBody.innerHTML:"",
      terms:termsBody?termsBody.innerHTML:""
    };
  }
  if($("aboutTitle"))$("aboutTitle").textContent=L("من نحن","About us");
  if($("termsTitle"))$("termsTitle").textContent=L("شروط الاستخدام","Terms of use");
  if(aboutBody){
    aboutBody.innerHTML=LANG==="en"
      ?'<p><b>Al Qaisar Tools</b> is a free Arabic digital tools platform that helps anyone finish everyday work — converting files, editing images, creating a CV, financial and Islamic calculations, and work tools — in one place, with no sign-up. Files in the local tools stay on your device, except text sent to the AI tools.</p><p>For contact and suggestions: <a href="mailto:islam@islamalqaisar.live"><bdi dir="ltr">islam@islamalqaisar.live</bdi></a></p>'
      :IQ_STATIC_MODAL_AR.about;
  }
  if(termsBody){
    termsBody.innerHTML=LANG==="en"
      ?'<p>Using <b>Al Qaisar Tools</b> means you agree to these terms:</p><ul><li>The tools are free for personal and professional use, and results are <b>indicative</b> — review them before relying on them for important financial, Islamic or legal decisions.</li><li>You are responsible for the files you process and for having the right to use and edit them.</li><li>Zakat and inheritance calculations follow the well-known rules; for special cases, consult qualified scholars.</li><li>We are not responsible for harm resulting from using results without review.</li></ul>'
      :IQ_STATIC_MODAL_AR.terms;
  }
  ["aboutClose","termsClose","contentClose"].forEach(function(id){
    if($(id))$(id).textContent=L("إغلاق","Close");
  });
}
function applyLang(){
  var t=UI_TEXT[LANG];
  document.documentElement.lang=LANG;
  document.documentElement.dir=LANG==="en"?"ltr":"rtl";
  Object.keys(t).forEach(function(id){
    if(id==="searchPh"){
      if($("searchInput"))$("searchInput").placeholder=t[id];
      return;
    }
    var el=$(id);if(!el)return;
    if(id==="heroTitle")el.innerHTML=t[id];
    else el.textContent=t[id];
  });
  if($("langBtn"))$("langBtn").setAttribute("aria-label",
    LANG==="en"?"Switch to Arabic":"Switch to English");
  if($("footCopy"))$("footCopy").textContent="© "+new Date().getFullYear()+" "
    +L("إسلام القيصر — جميع الحقوق محفوظة","Islam Al Qaisar — All rights reserved");
  iqRenderFootMail();
  if($("footReport"))$("footReport").href="mailto:"+iqContactEmail+"?subject="
    +encodeURIComponent(L("إبلاغ عن مشكلة في أدوات القيصر","Report a problem on Al Qaisar Tools"));
  function setAria(el,value){if(el)el.setAttribute("aria-label",value);}
  setAria($("sidebar"),L("أقسام الأدوات","Tool categories"));
  setAria(document.querySelector(".drawer-links"),L("روابط سريعة","Quick links"));
  setAria($("menuBtn"),L("فتح قائمة الأقسام","Open the tools menu"));
  setAria($("sideClose"),L("إغلاق القائمة","Close the menu"));
  setAria(document.querySelector(".topnav"),L("التنقل الرئيسي","Main navigation"));
  setAria($("searchInput"),L("ابحث عن أداة","Search for a tool"));
  setAria($("suggestBox"),L("اقتراحات البحث","Search suggestions"));
  setAria($("crumbs"),L("مسار التنقل","Breadcrumb"));
  setAria($("footSocial"),L("روابط التواصل الاجتماعي","Social media links"));
  setAria($("bottomNav"),L("التنقل السريع","Quick navigation"));
  setAria($("brandBtn"),L("أدوات القيصر — الرئيسية","Al Qaisar Tools — Home"));
  if($("toolShareBtn")){
    $("toolShareBtn").setAttribute("aria-label",L("مشاركة الأداة","Share tool"));
    $("toolShareBtn").title=L("مشاركة الأداة","Share tool");
  }
  if(typeof syncToolFav==="function")syncToolFav();
  document.querySelectorAll("[data-bnav] span").forEach(function(el,i){
    el.textContent=LANG==="en"?["Home","Tools","Search"][i]
      :["الرئيسية","الأدوات","بحث"][i];
  });
  iqLocalizeStaticModals();
  iqRefreshDocumentMeta();
  iqRenderSiteBars();
  syncThemeBtn();
  iqRenderAuth();
  iqApplySiteText();
  renderSidebar();renderCatalog();
  if(current){iqSuppressToolUse=true;try{openTool(current.id);}finally{iqSuppressToolUse=false;}}
}
$("langBtn").addEventListener("click",function(){
  LANG=LANG==="ar"?"en":"ar";
  storeSet("lang",LANG);
  applyLang();
  toast(LANG==="en"?"Interface language: English":"لغة الواجهة: العربية");
});

/* ---------- init ---------- */
syncThemeBtn();
applyLang();
iqLoadPublicConfig();
(function(){
  var m=/#tool=([a-z0-9]+)/.exec(location.hash||"");
  if(!m)return;
  /* fix38: stale #tool= hash restored on reload/desktop-mode after returning home must not reopen the tool; explicit fresh #tool= links still work */
  var v=null;try{v=sessionStorage.getItem("iqView");}catch(e){}
  if(v==="home"){try{history.replaceState(null,"",location.pathname+location.search);}catch(e){} return;}
  openTool(m[1]);
})();
