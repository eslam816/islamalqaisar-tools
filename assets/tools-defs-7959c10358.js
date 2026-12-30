registerTools([
/* ===== money ===== */
{id:"zakat",cat:"money",hot:1,title:"حاسبة زكاة المال",desc:"احسب زكاة مالك (2.5%) واعرف هل بلغ النصاب الشرعي (85 جرام ذهب خالص)، بتحويل سعر جرام عيار 21 لما يعادله خالصاً.",kw:"زكاة المال نصاب ذهب صدقة",
 fields:[F.n("amount","إجمالي المال اللي معاك (جنيه)"),F.n("gold","سعر جرام الذهب عيار 21 اليوم (اختياري)")],
 run:function(v){var a=pos(num(v.amount),"إجمالي المال");var g=num(v.gold);var z=a*0.025;
  /* النصاب 85 جرام ذهب خالص (عيار 24)؛ سعر عيار 21 يُحوَّل بقسمته على 0.875 */
  var nisab=(g&&g>0)?85*(g/0.875):null,below=nisab!==null&&a<nisab;
  var out=big(below?"لا زكاة عليك — لم تبلغ النصاب بعد"
    :(nisab===null?"زكاتك لو بلغت النصاب: "+fmt(z)+" جنيه":"زكاتك: "+fmt(z)+" جنيه"));
  var r=[["المال الخاضع للزكاة",fmt(a)+" جنيه"],["نسبة الزكاة","2.5%"]];
  if(nisab!==null){r.push(["النصاب (85 جرام ذهب خالص ≈ 97.14 جرام عيار 21)",fmt(nisab)+" جنيه"]);
   r.push(["هل بلغت النصاب؟",a>=nisab?"أيوه، الزكاة واجبة لو عدى عليه حول كامل":"لسه ما بلغتش النصاب"]);}
  else r.push(["النصاب","دخّل سعر جرام الذهب عيار 21 عشان نتحقق هل بلغت النصاب (85 جرام خالص) ولا لأ"]);
  return out+rows(r)+note("الزكاة تجب إذا بلغ المال النصاب ومرّ عليه حول قمري كامل. دي حاسبة إرشادية، وللحالات الخاصة اسأل أهل العلم.");}},
{id:"discount",cat:"money",hot:1,title:"حاسبة الخصم والعروض",desc:"اعرف السعر النهائي بعد الخصم وقيمة اللي وفّرته في أي عرض.",kw:"خصم تخفيض عرض سعر بعد الخصم سيل",
 fields:[F.n("price","السعر الأصلي (جنيه)"),F.n("pct","نسبة الخصم %")],
 run:function(v){var p=pos(num(v.price),"السعر"),d=pos(num(v.pct),"نسبة الخصم");
  if(d>100)throw "نسبة الخصم ما ينفعش تعدّي 100%.";
  var save=p*d/100;return big("السعر بعد الخصم: "+fmt(p-save)+" جنيه")+rows([["قيمة التوفير",fmt(save)+" جنيه"],["السعر الأصلي",fmt(p)+" جنيه"]]);}},
{id:"percent",cat:"money",title:"حاسبة النسبة المئوية",desc:"احسب أي نسبة من رقم، أو الزيادة والنقصان بالنسبة المئوية بين رقمين.",kw:"نسبة مئوية في المية زيادة نقصان",
 fields:[F.s("mode","عايز تحسب إيه؟",[["of","نسبة من رقم"],["change","التغير بين رقمين %"],["ratio","رقم يمثل كام % من رقم"]]),
         F.n("a","الرقم الأول"),F.n("b","الرقم الثاني / النسبة %")],
 run:function(v){var a=need(num(v.a),"الرقم الأول"),b=need(num(v.b),"الرقم الثاني");
  if(v.mode==="of")return big(fmt(b)+"% من "+fmt(a)+" = "+fmt(a*b/100));
  if(v.mode==="ratio"){if(b===0)throw "الرقم الثاني ما ينفعش يكون صفر.";return big(fmt(a)+" يمثل "+fmt(a/b*100)+"% من "+fmt(b));}
  if(a===0)throw "الرقم الأول ما ينفعش يكون صفر في حساب التغير.";
  var ch=(b-a)/a*100;return big((ch>=0?"زيادة ":"نقصان ")+fmt(Math.abs(ch))+"%")+rows([["الفرق",fmt(b-a)],["من",fmt(a)],["إلى",fmt(b)]]);}},
{id:"salary",cat:"money",title:"حاسبة المرتب",desc:"حوّل مرتبك الشهري لسنوي ويومي وأجر الساعة، واعرف صافي بعد أي خصومات.",kw:"مرتب راتب أجر ساعة يومي سنوي صافي",
 fields:[F.n("monthly","المرتب الشهري (جنيه)"),Object.assign(F.n("days","أيام الشغل في الشهر","","26"),{adv:1}),Object.assign(F.n("hours","ساعات الشغل في اليوم","","8"),{adv:1}),Object.assign(F.n("deduct","خصومات شهرية (اختياري)","","0"),{adv:1})],
 run:function(v){var m=pos(num(v.monthly),"المرتب"),d=num(v.days)||26,h=num(v.hours)||8,ded=num(v.deduct)||0;
  var net=m-ded;return big("الصافي الشهري: "+fmt(net)+" جنيه")+rows([
   ["المرتب السنوي",fmt(net*12)+" جنيه"],["أجر اليوم",fmt(net/d)+" جنيه"],
   ["أجر الساعة",fmt(net/d/h)+" جنيه"],["أجر الدقيقة",fmt(net/d/h/60)+" جنيه"]]);}},
{id:"savings",cat:"money",title:"حاسبة الادخار لهدف",desc:"خطط لهدفك: ادّخر مبلغ ثابت كل شهر واعرف هتوصل لهدفك امتى، أو محتاج تدّخر كام شهرياً.",kw:"ادخار توفير هدف شهري تجميع مبلغ",
 fields:[F.n("goal","هدف الادخار (جنيه)"),F.n("saved","اللي معاك دلوقتي (جنيه)","","0"),F.n("monthly","هتدّخر كام كل شهر؟ (جنيه)")],
 run:function(v){var goal=pos(num(v.goal),"الهدف"),saved=num(v.saved)||0,pm=pos(num(v.monthly),"الادخار الشهري");
  var left=Math.max(0,goal-saved);
  if(left===0)return big("مبروك، وصلت لهدفك أصلاً!")+rows([["هدفك",fmt(goal)+" جنيه"],["اللي معاك",fmt(saved)+" جنيه"]]);
  if(pm<=0)throw "دخّل مبلغ ادخار شهري أكبر من صفر.";
  var months=Math.ceil(left/pm);
  var when=new Date();when.setMonth(when.getMonth()+months);
  return big("هتوصل لهدفك في "+fmt(months)+" شهر ("+fmt(months/12,1)+" سنة)")
   +rows([["الناقص",fmt(left)+" جنيه"],["الموعد المتوقع",when.toLocaleDateString("ar-EG-u-nu-latn",{month:"long",year:"numeric"})],
    ["ادخار شهري لو عايز توصل في سنة",fmt(left/12)+" جنيه"]])
   +note("حساب ادخار مباشر: المبلغ بيزيد بمقدار ما تدّخره بس.");}},
{id:"billsplit",cat:"money",title:"تقسيم الفاتورة",desc:"قسّم حساب مطعم أو خروجة على الصحاب بالعدل، مع البقشيش لو حابب.",kw:"فاتورة تقسيم حساب مطعم بقشيش صحاب",
 fields:[F.n("total","إجمالي الفاتورة (جنيه)"),F.n("people","عدد الأفراد"),F.n("tip","بقشيش % (اختياري)","","0")],
 run:function(v){var t=pos(num(v.total),"الفاتورة"),p=need(num(v.people),"عدد الأفراد"),tip=num(v.tip)||0;
  p=Math.round(p);if(p<1)throw "عدد الأفراد لازم يكون واحد على الأقل.";
  var grand=t*(1+tip/100);return big("كل واحد يدفع: "+fmt(grand/p)+" جنيه")+rows([
   ["الإجمالي مع البقشيش",fmt(grand)+" جنيه"],["قيمة البقشيش",fmt(grand-t)+" جنيه"]]);}},
{id:"currency",cat:"money",title:"تحويل عملات بسعر يدوي",desc:"حوّل بين أي عملتين بسعر الصرف اللي تدخّله بنفسك من البنك أو الصرافة.",kw:"تحويل عملات دولار يورو ريال سعر صرف",
 fields:[F.n("amount","المبلغ"),F.n("rate","سعر الصرف (العملة الثانية مقابل 1 من الأولى)"),Object.assign(F.t("from","اسم العملة الأولى","مثال: دولار"),{adv:1}),Object.assign(F.t("to","اسم العملة الثانية","مثال: جنيه"),{adv:1})],
 run:function(v){var a=pos(num(v.amount),"المبلغ"),r=need(num(v.rate),"سعر الصرف");
  if(r<=0)throw "سعر الصرف لازم يكون أكبر من صفر.";
  var from=v.from||"العملة الأولى",to=v.to||"العملة الثانية";
  return big(fmt(a)+" "+esc(from)+" = "+fmt(a*r)+" "+esc(to))+rows([
   ["العكس: "+fmt(a)+" "+esc(to),fmt(a/r)+" "+esc(from)],["سعر الصرف المستخدم","1 "+esc(from)+" = "+fmt(r,4)+" "+esc(to)]])
   +note("السعر من إدخالك إنت، فاتأكد منه من مصدر رسمي قبل أي تعامل.");}},

/* ===== time ===== */
{id:"age",cat:"time",hot:1,title:"حاسبة العمر بالظبط",desc:"احسب عمرك بالسنين والشهور والأيام، واعرف عيد ميلادك الجاي فاضل عليه قد إيه.",kw:"حساب العمر سنك كام سنة عيد ميلاد",
 fields:[F.d("birth","تاريخ ميلادك")],
 run:function(v){if(!v.birth)throw "من فضلك اختار تاريخ ميلادك.";
  var b=new Date(v.birth+"T00:00:00"),now=new Date();now.setHours(0,0,0,0);
  if(b>now)throw "تاريخ الميلاد ما ينفعش يكون في المستقبل.";
  var y=now.getFullYear()-b.getFullYear(),m=now.getMonth()-b.getMonth(),d=now.getDate()-b.getDate();
  if(d<0){m--;d+=new Date(now.getFullYear(),now.getMonth(),0).getDate();}
  if(m<0){y--;m+=12;}
  var totalDays=Math.round((now-b)/864e5);
  var next=new Date(now.getFullYear(),b.getMonth(),b.getDate());if(next<now)next=new Date(now.getFullYear()+1,b.getMonth(),b.getDate());
  var left=Math.round((next-now)/864e5);
  return big("عمرك: "+fmt(y)+" سنة و"+fmt(m)+" شهر و"+fmt(d)+" يوم")+rows([
   ["إجمالي أيام عمرك",fmt(totalDays)+" يوم"],["إجمالي الشهور",fmt(y*12+m)+" شهر"],
   ["عيد ميلادك الجاي",left===0?"النهارده، كل سنة وإنت طيب!":"بعد "+fmt(left)+" يوم"]]);}},
{id:"datediff",cat:"time",title:"الفرق بين تاريخين",desc:"احسب عدد الأيام والأسابيع والشهور بين أي تاريخين.",kw:"فرق بين تاريخين عدد الايام مدة",
 fields:[F.d("from","من تاريخ"),F.d("to","إلى تاريخ")],
 run:function(v){if(!v.from||!v.to)throw "من فضلك اختار التاريخين.";
  var a=new Date(v.from+"T00:00:00"),b=new Date(v.to+"T00:00:00");
  var days=Math.round(Math.abs(b-a)/864e5);
  return big("الفرق: "+fmt(days)+" يوم")+rows([
   ["بالأسابيع",fmt(days/7)+" أسبوع"],["بالشهور تقريباً",fmt(days/30.44)+" شهر"],
   ["بالسنين تقريباً",fmt(days/365.25)+" سنة"],["ساعات",fmt(days*24)+" ساعة"]]);}},
{id:"dateadd",cat:"time",title:"إضافة أيام لتاريخ",desc:"اعرف تاريخ بعد أو قبل عدد معين من الأيام — مفيد للمواعيد والمهل.",kw:"اضافة ايام تاريخ بعد كام يوم مهلة",
 fields:[F.d("base","التاريخ الأساسي"),F.n("days","عدد الأيام (سالب للرجوع لورا)")],
 run:function(v){if(!v.base)throw "من فضلك اختار التاريخ الأساسي.";
  var n=need(num(v.days),"عدد الأيام");var d=new Date(v.base+"T00:00:00");d.setDate(d.getDate()+Math.round(n));
  var s=d.toLocaleDateString("ar-EG-u-nu-latn",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  return big(s)+rows([["التاريخ بصيغة رقمية",d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")]]);}},
{id:"hijri",cat:"time",hot:1,title:"تحويل ميلادي إلى هجري",desc:"حوّل أي تاريخ ميلادي لما يقابله في التقويم الهجري (أم القرى).",kw:"هجري ميلادي تحويل تاريخ اسلامي رمضان",
 fields:[F.d("date","التاريخ الميلادي")],
 run:function(v){if(!v.date)throw "من فضلك اختار التاريخ.";
  var d=new Date(v.date+"T12:00:00");
  var h=new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura-nu-latn",{day:"numeric",month:"long",year:"numeric",weekday:"long"}).format(d);
  var g=d.toLocaleDateString("ar-EG-u-nu-latn",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  return big(h)+rows([["الميلادي",g]])+note("حسب تقويم أم القرى الحسابي، وقد يختلف يوم عن الرؤية الشرعية للهلال.");}},
{id:"duration",cat:"time",title:"تحويل الوقت",desc:"حوّل بين الثواني والدقائق والساعات والأيام والأسابيع.",kw:"تحويل وقت دقائق ساعات ثواني ايام",
 fields:[F.n("value","القيمة"),F.s("unit","الوحدة",[["s","ثانية"],["m","دقيقة"],["h","ساعة"],["d","يوم"],["w","أسبوع"]])],
 run:function(v){var x=pos(num(v.value),"القيمة");
  var sec=x*{s:1,m:60,h:3600,d:86400,w:604800}[v.unit];
  return big(fmt(x)+" = "+fmt(sec)+" ثانية")+rows([
   ["بالدقائق",fmt(sec/60)],["بالساعات",fmt(sec/3600)],["بالأيام",fmt(sec/86400)],["بالأسابيع",fmt(sec/604800)]]);}},
{id:"pomodoro",cat:"time",title:"مؤقّت تركيز (بومودورو)",desc:"مؤقّت عدّ تنازلي للمذاكرة والشغل: ركّز فترة، وخد بريك، وكرر.",kw:"بومودورو مؤقت تركيز مذاكرة عد تنازلي",
 fields:[F.n("minutes","مدة التركيز (دقيقة)","","25")],custom:"pomodoro",runLabel:"ابدأ المؤقّت"},

/* ===== text ===== */
{id:"wordcount",cat:"text",hot:1,title:"عدّاد الكلمات والحروف",desc:"الصق أي نص واعرف عدد الكلمات والحروف والجمل ووقت القراءة والإلقاء بسرعة تختارها.",kw:"عد كلمات حروف نص مقال وقت قراءة القاء فيديو سكريبت كلمات دقيقة",
 fields:[F.ta("text","النص","الصق النص هنا…"),F.n("wpm","سرعة الإلقاء (كلمة في الدقيقة)","140","140")],
 run:function(v){var t=(v.text||"").trim();if(!t)throw "من فضلك الصق النص الأول.";
  var words=t.split(/\s+/).filter(Boolean).length;
  var chars=t.length, noSpace=t.replace(/\s/g,"").length;
  var sentences=(t.match(/[.!؟?。…]+/g)||[]).length;
  var lines=t.split(/\n/).filter(function(l){return l.trim();}).length;
  var wpm=num(v.wpm);if(!wpm||wpm<40||wpm>400)wpm=140;
  return big(fmt(words)+" كلمة")+rows([
   ["الحروف (بالمسافات)",fmt(chars)],["الحروف (من غير مسافات)",fmt(noSpace)],
   ["الجمل",fmt(sentences)],["السطور",fmt(lines)],
   ["وقت القراءة الصامتة التقريبي",fmt(words/220,1)+" دقيقة"],
   ["وقت الإلقاء بسرعة "+fmt(wpm)+" كلمة/دقيقة",fmt(words/wpm,1)+" دقيقة"],
   ["لو فيديو قصير 45 ثانية محتاج",fmt(wpm*0.75)+" كلمة تقريباً"]]);}},
{id:"cleantext",cat:"text",title:"تنظيف وتنسيق النص",desc:"شيل المسافات الزيادة والسطور المكررة والفاضية من أي نص بضغطة واحدة.",kw:"تنظيف نص مسافات زائدة سطور مكررة تنسيق",
 fields:[F.ta("text","النص","الصق النص هنا…"),
         F.s("mode","نوع التنظيف",[["spaces","إزالة المسافات الزيادة"],["lines","إزالة السطور الفاضية"],["dup","إزالة السطور المكررة"],["all","الكل مع بعض"]])],
 run:function(v){var t=v.text||"";if(!t.trim())throw "من فضلك الصق النص الأول.";
  var out=t;
  if(v.mode==="spaces"||v.mode==="all")out=out.split("\n").map(function(l){return l.replace(/[ \t]+/g," ").trim();}).join("\n");
  if(v.mode==="lines"||v.mode==="all")out=out.split("\n").filter(function(l){return l.trim();}).join("\n");
  if(v.mode==="dup"||v.mode==="all"){var seen={},res=[];out.split("\n").forEach(function(l){var k=l.trim();if(!seen[k]){seen[k]=1;res.push(l);}});out=res.join("\n");}
  return '<div class="out-text">'+esc(out)+"</div>"+note("انسخ النتيجة من زرار «انسخ النتيجة» اللي فوق.");}},
{id:"password",cat:"text",hot:1,title:"مولّد كلمات سر قوية",desc:"اعمل كلمة سر عشوائية قوية بطول وأنواع حروف تختارها، بتتولد على جهازك بس.",kw:"كلمة سر باسورد قوية مولد password",
 fields:[F.n("len","طول كلمة السر","","16"),
         F.s("upper","حروف كبيرة A-Z؟",[["1","أيوه"],["0","لا"]]),
         F.s("digits","أرقام 0-9؟",[["1","أيوه"],["0","لا"]]),
         F.s("symbols","رموز !@#؟",[["1","أيوه"],["0","لا"]])],
 run:function(v){var len=Math.min(64,Math.max(6,Math.round(num(v.len)||16)));
  var sets=["abcdefghijkmnpqrstuvwxyz"];
  if(v.upper==="1")sets.push("ABCDEFGHJKLMNPQRSTUVWXYZ");
  if(v.digits==="1")sets.push("23456789");
  if(v.symbols==="1")sets.push("!@#$%&*?+-_");
  var all=sets.join(""),out=[];
  var rnd=new Uint32Array(len+sets.length);crypto.getRandomValues(rnd);
  sets.forEach(function(s,i){out.push(s[rnd[i]%s.length]);});
  for(var i=sets.length;i<len;i++)out.push(all[rnd[i]%all.length]);
  for(var j=out.length-1;j>0;j--){var k=Math.floor(Math.random()*(j+1));var tmp=out[j];out[j]=out[k];out[k]=tmp;}
  var pw=out.join("");
  var strength=len>=14&&sets.length>=3?"قوية جداً":len>=10?"قوية":"متوسطة — زوّد الطول لو تقدر";
  return '<div class="out-text" dir="ltr" style="text-align:center;font-size:1.25rem;font-weight:700;letter-spacing:1px">'+esc(pw)+"</div>"
   +rows([["الطول",fmt(len)+" حرف"],["القوة التقديرية",strength]])
   +note("كلمة السر اتولدت على جهازك ومش بتتخزن في أي مكان. احفظها في مدير كلمات سر.");}},
{id:"random",cat:"text",title:"قرعة واختيار عشوائي",desc:"اختار فايز من قائمة أسماء، أو اسحب رقم عشوائي بين حدين.",kw:"قرعة عشوائي اختيار فائز رقم عشوائي سحب",
 fields:[F.s("mode","نوع القرعة",[["names","اختيار من أسماء"],["number","رقم عشوائي"]]),
         F.ta("names","الأسماء (كل اسم في سطر)","أحمد\nمحمد\nسارة\nمنى"),
         F.n("min","من رقم (للأرقام)","","1"),F.n("max","إلى رقم (للأرقام)","","100")],
 run:function(v){
  if(v.mode==="number"){var a=Math.round(need(num(v.min),"من رقم")),b=Math.round(need(num(v.max),"إلى رقم"));
   if(b<a){var t=a;a=b;b=t;}
   var r=a+Math.floor(Math.random()*(b-a+1));
   return big("الرقم الفايز: "+fmt(r))+note("بين "+fmt(a)+" و"+fmt(b)+". اضغط «احسب» تاني لسحب جديد.");}
  var names=(v.names||"").split("\n").map(function(s){return s.trim();}).filter(Boolean);
  if(names.length<2)throw "دخّل اسمين على الأقل، كل اسم في سطر.";
  var w=names[Math.floor(Math.random()*names.length)];
  return big("الفايز: "+esc(w))+rows([["عدد المشاركين",fmt(names.length)]])
   +note("اضغط «احسب» تاني لقرعة جديدة.");}}
]);

/* ===== media ===== */
registerTools(
{id:"imgcompress",cat:"media",hot:1,title:"ضغط الصور",desc:"قلّل حجم أي صورة بجودة تتحكم فيها، ونزّلها على طول — من غير ما تترفع لأي موقع.",kw:"ضغط صورة تقليل حجم jpg تصغير",
 fields:[{k:"file",label:"اختار الصورة",type:"file",accept:"image/*"},
         F.n("quality","الجودة % (أقل = حجم أصغر)","","75"),
         F.s("format","صيغة الإخراج",[["image/jpeg","JPG"],["image/webp","WebP"],["image/png","PNG"]])],
 custom:"image",runLabel:"اضغط ونزّل"},
{id:"imgresize",cat:"media",title:"تغيير مقاس وتحويل الصور",desc:"غيّر أبعاد الصورة بالبكسل وحوّل بين JPG وPNG وWebP.",kw:"تغيير مقاس صورة تحويل png jpg webp ابعاد",
 fields:[{k:"file",label:"اختار الصورة",type:"file",accept:"image/*"},
         F.n("width","العرض الجديد (بكسل) — فاضي = الأصلي"),
         F.n("height","الارتفاع الجديد (بكسل) — فاضي = تلقائي"),
         F.s("format","صيغة الإخراج",[["image/jpeg","JPG"],["image/png","PNG"],["image/webp","WebP"]])],
 custom:"image",runLabel:"حوّل الصورة"},
{id:"qr",cat:"media",hot:1,title:"عمل QR Code",desc:"حوّل أي رابط أو نص أو رقم موبايل لكود QR تقدر تنزّله وتطبعه.",kw:"qr كيو ار باركود رابط كود",
 fields:[F.ta("text","النص أو الرابط","https://…"),F.n("size","مقاس الصورة (بكسل)","","512")],
 custom:"qr",runLabel:"اعمل الكود"},
{id:"aspect",cat:"media",title:"حاسبة أبعاد ونسبة الشاشة",desc:"اعرف نسبة العرض للارتفاع (16:9 وغيرها) والمقاس المناسب لأي صورة أو فيديو.",kw:"ابعاد نسبة شاشة 16:9 فيديو صورة مقاس",
 fields:[F.n("w","العرض"),F.n("h","الارتفاع"),F.n("tw","عرض جديد عايز تحسب ارتفاعه (اختياري)")],
 run:function(v){var w=pos(num(v.w),"العرض"),h=pos(num(v.h),"الارتفاع"),tw=num(v.tw);
  if(!w||!h)throw "العرض والارتفاع لازم يكونوا أكبر من صفر.";
  var scale=1;while((Math.round(w*scale)!==w*scale||Math.round(h*scale)!==h*scale)&&scale<10000)scale*=10;
  var wi=Math.round(w*scale),hi=Math.round(h*scale),g=gcd(wi,hi)||1;
  var rw=wi/g,rh=hi/g;
  var r=[["النسبة المبسطة",fmt(rw)+":"+fmt(rh)],["النسبة العشرية",fmt(w/h,3)],
         ["الاتجاه",w>h?"أفقي (Landscape)":w<h?"رأسي (Portrait)":"مربع"]];
  var common=[[16,9],[4,3],[21,9],[3,2],[1,1],[9,16],[3,4],[2,3]];
  for(var i=0;i<common.length;i++){
    if(Math.abs(w/h-common[i][0]/common[i][1])/(common[i][0]/common[i][1])<0.01&&(rw!==common[i][0]||rh!==common[i][1])){
      r.push(["أقرب نسبة شائعة","≈ "+common[i][0]+":"+common[i][1]]);break;}}
  if(tw&&tw>0)r.push(["الارتفاع المناسب لعرض "+fmt(tw),fmt(tw*h/w)]);
  return big(fmt(w)+" × "+fmt(h)+" — نسبة "+fmt(rw)+":"+fmt(rh))+rows(r);}},

/* ===== units ===== */
{id:"length",cat:"units",hot:1,title:"تحويل الطول",desc:"حوّل بين المتر والسنتيمتر والكيلومتر والبوصة والقدم والميل.",kw:"تحويل طول متر قدم بوصة كيلومتر ميل",
 fields:[F.n("value","القيمة"),F.s("unit","من وحدة",[["mm","مليمتر"],["cm","سنتيمتر"],["m","متر"],["km","كيلومتر"],["in","بوصة"],["ft","قدم"],["yd","ياردة"],["mi","ميل"]])],
 run:function(v){return convert(v,{mm:.001,cm:.01,m:1,km:1000,"in":.0254,ft:.3048,yd:.9144,mi:1609.344},
   {mm:"مليمتر",cm:"سنتيمتر",m:"متر",km:"كيلومتر","in":"بوصة",ft:"قدم",yd:"ياردة",mi:"ميل"});}},
{id:"weight",cat:"units",title:"تحويل الوزن",desc:"حوّل بين الجرام والكيلو والطن والرطل والأوقية.",kw:"تحويل وزن كيلو جرام رطل طن",
 fields:[F.n("value","القيمة"),F.s("unit","من وحدة",[["g","جرام"],["kg","كيلوجرام"],["t","طن"],["lb","رطل"],["oz","أوقية"]])],
 run:function(v){return convert(v,{g:.001,kg:1,t:1000,lb:.453592,oz:.0283495},
   {g:"جرام",kg:"كيلوجرام",t:"طن",lb:"رطل",oz:"أوقية"});}},
{id:"area",cat:"units",hot:1,title:"تحويل المساحة (فدان وقيراط)",desc:"حوّل بين الفدان والقيراط والسهم والمتر المربع والهكتار — للأراضي والشقق.",kw:"مساحة فدان قيراط سهم متر مربع ارض",
 fields:[F.n("value","القيمة"),F.s("unit","من وحدة",[["m2","متر مربع"],["feddan","فدان"],["qirat","قيراط"],["sahm","سهم"],["hectare","هكتار"],["km2","كيلومتر مربع"]])],
 run:function(v){return convert(v,{m2:1,feddan:4200.83,qirat:175.035,sahm:7.293,hectare:10000,km2:1e6},
   {m2:"متر مربع",feddan:"فدان",qirat:"قيراط",sahm:"سهم",hectare:"هكتار",km2:"كيلومتر مربع"});}},
{id:"temp",cat:"units",title:"تحويل الحرارة",desc:"حوّل بين الدرجة المئوية والفهرنهايت والكلفن.",kw:"حرارة مئوية فهرنهايت تحويل درجة",
 fields:[F.n("value","درجة الحرارة"),F.s("unit","الوحدة",[["c","مئوية °C"],["f","فهرنهايت °F"],["k","كلفن K"]])],
 run:function(v){var x=need(num(v.value),"درجة الحرارة");
  var c=v.unit==="c"?x:v.unit==="f"?(x-32)*5/9:x-273.15;if(c<-273.15)throw "دي أقل من الصفر المطلق، راجع الرقم.";
  return big(fmt(c,1)+" °C")+rows([["فهرنهايت",fmt(c*9/5+32,1)+" °F"],["كلفن",fmt(c+273.15,1)+" K"]]);}},
{id:"speed",cat:"units",title:"تحويل السرعة",desc:"حوّل بين كم/ساعة ومتر/ثانية وميل/ساعة وعقدة.",kw:"سرعة كم ساعة ميل عقدة تحويل",
 fields:[F.n("value","القيمة"),F.s("unit","من وحدة",[["kmh","كم/ساعة"],["ms","متر/ثانية"],["mph","ميل/ساعة"],["kn","عقدة"]])],
 run:function(v){return convert(v,{kmh:1,ms:3.6,mph:1.609344,kn:1.852},
   {kmh:"كم/ساعة",ms:"متر/ثانية",mph:"ميل/ساعة",kn:"عقدة"});}},
{id:"data",cat:"units",title:"تحويل حجم البيانات",desc:"حوّل بين الكيلوبايت والميجا والجيجا والتيرا — للباقات والملفات.",kw:"بيانات جيجا ميجا باقة انترنت حجم ملف",
 fields:[F.n("value","القيمة"),F.s("unit","من وحدة",[["kb","كيلوبايت KB"],["mb","ميجابايت MB"],["gb","جيجابايت GB"],["tb","تيرابايت TB"]])],
 run:function(v){return convert(v,{kb:1,mb:1024,gb:1048576,tb:1073741824},
   {kb:"KB",mb:"MB",gb:"GB",tb:"TB"});}},
{id:"volume",cat:"units",title:"تحويل الحجم والسعة",desc:"حوّل بين اللتر والمليلتر والمتر المكعب والجالون.",kw:"حجم لتر جالون متر مكعب سعة مياه",
 fields:[F.n("value","القيمة"),F.s("unit","من وحدة",[["ml","مليلتر"],["l","لتر"],["m3","متر مكعب"],["gal","جالون أمريكي"]])],
 run:function(v){return convert(v,{ml:.001,l:1,m3:1000,gal:3.78541},
   {ml:"مليلتر",l:"لتر",m3:"متر مكعب",gal:"جالون"});}},

/* ===== health ===== */
{id:"bmi",cat:"health",hot:1,title:"حاسبة مؤشر كتلة الجسم BMI",desc:"اعرف تصنيف وزنك: نحافة، طبيعي، زيادة وزن أو سمنة، ونطاق الوزن الصحي لطولك.",kw:"كتلة الجسم bmi وزن طول سمنة نحافة",
 fields:[F.n("weight","وزنك (كيلو)"),F.n("height","طولك (سم)")],
 run:function(v){var w=pos(num(v.weight),"الوزن"),hc=pos(num(v.height),"الطول"),converted=false;
  if(hc>0&&hc<3){hc=hc*100;converted=true;} /* 1.75 متر بدل 175 سم */
  if(w<10||w>500)throw "الوزن لازم يكون بين 10 و500 كيلو — راجع الرقم.";
  if(hc<80||hc>272)throw "الطول لازم يكون بالسنتيمتر بين 80 و272 (مثال: 175) أو بالمتر (مثال: 1.75).";
  var h=hc/100,bmi=w/(h*h);
  var cat=bmi<18.5?"نحافة":bmi<25?"وزن طبيعي":bmi<30?"زيادة وزن":"سمنة";
  return big("مؤشر كتلة جسمك: "+fmt(bmi,1)+" — "+cat)+rows([
   ["نطاق الوزن الصحي لطولك",fmt(18.5*h*h)+" – "+fmt(24.9*h*h)+" كيلو"]])
   +(converted?note("لاحظنا إنك كتبت الطول بالمتر فحوّلناه لـ"+fmt(hc)+" سم."):"")
   +note("المؤشر إرشادي عام للبالغين ومش بيفرّق بين العضلات والدهون، ولا ينطبق على الأطفال والحوامل — دول ليهم جداول ومتابعة خاصة عند مختص.");}},
{id:"calories",cat:"health",title:"حاسبة السعرات اليومية",desc:"اعرف جسمك بيحرق كام سعرة في اليوم، وهدفك للتخسيس أو التثبيت أو الزيادة.",kw:"سعرات حرارية دايت تخسيس حرق bmr",
 fields:[F.s("gender","النوع",[["m","ذكر"],["f","أنثى"]]),F.n("age","العمر (سنة)"),
         F.n("weight","الوزن (كيلو)"),F.n("height","الطول (سم)"),
         F.s("activity","نشاطك اليومي",[["1.2","قليل جداً (مكتب)"],["1.375","خفيف (1-3 أيام رياضة)"],["1.55","متوسط (3-5 أيام)"],["1.725","عالي (6-7 أيام)"],["1.9","رياضي محترف"]])],
 run:function(v){var age=pos(num(v.age),"العمر"),w=pos(num(v.weight),"الوزن"),h=pos(num(v.height),"الطول");
  if(age<10||age>100)throw "العمر لازم يكون بين 10 و100 سنة — الحاسبة دي للبالغين أساساً، والأطفال والحوامل ليهم حسابات مختلفة عند مختص.";
  if(w<30||w>300)throw "الوزن لازم يكون بين 30 و300 كيلو — راجع الرقم.";
  if(h>0&&h<3)h=h*100; /* طول بالمتر اتكتب بدل سم */
  if(h<100||h>250)throw "الطول لازم يكون بالسنتيمتر بين 100 و250 (مثال: 175).";
  var bmr=10*w+6.25*h-5*age+(v.gender==="m"?5:-161);
  var tdee=bmr*parseFloat(v.activity);
  var loss=Math.max(1200,tdee-500),floored=tdee-500<1200;
  return big("احتياجك اليومي: "+fmt(tdee)+" سعرة")+rows([
   ["الحرق الأساسي BMR",fmt(bmr)+" سعرة"],
   [floored?"للتخسيس (بحد أدنى آمن 1200)":"للتخسيس (نقص 500)",fmt(loss)+" سعرة"],
   ["لزيادة الوزن (زائد 500)",fmt(tdee+500)+" سعرة"]])
   +(floored?note("احتياجك أصلاً قريب من الحد الأدنى، فهدف التخسيس اتثبّت عند 1200 سعرة وما نزلش عنها — النزول أسرع من كده أو أقل من 1200 محتاج إشراف طبي أو أخصائي تغذية."):"")
   +note("بمعادلة Mifflin-St Jeor للبالغين. الأرقام تقديرية، وما تنزلش عن 1200 سعرة من غير إشراف طبي.");}},
{id:"water",cat:"health",title:"حاسبة احتياج الماء",desc:"اعرف جسمك محتاج كام لتر ماء في اليوم حسب وزنك ونشاطك.",kw:"ماء شرب لتر احتياج يومي ترطيب",
 fields:[F.n("weight","وزنك (كيلو)"),F.n("exercise","دقائق رياضة في اليوم (اختياري)","","0")],
 run:function(v){var w=pos(num(v.weight),"الوزن"),ex=num(v.exercise)||0;
  var liters=w*0.035+ex/30*0.35;
  return big("اشرب حوالي "+fmt(liters,1)+" لتر ماء في اليوم")+rows([
   ["بالأكواب (250 مل)",fmt(liters*4)+" كوب تقريباً"]])
   +note("الاحتياج بيزيد مع الحر والمجهود، والأكل كمان فيه نسبة ماء.");}},
{id:"idealweight",cat:"health",title:"حاسبة الوزن المثالي",desc:"اعرف نطاق وزنك المثالي حسب طولك ونوعك.",kw:"وزن مثالي طول رشاقة",
 fields:[F.s("gender","النوع",[["m","ذكر"],["f","أنثى"]]),F.n("height","طولك (سم)")],
 run:function(v){var h=pos(num(v.height),"الطول");
   if(h<50||h>260)throw "دخّل طول صحيح بالسنتيمتر (بين 50 و260).";
  var base=v.gender==="m"?50:45.5;
  var devine=base+0.9*Math.max(0,h-152);
  var hm=h/100;
  return big("وزنك المثالي التقريبي: "+fmt(devine)+" كيلو")+rows([
   ["النطاق الصحي العام",fmt(18.5*hm*hm)+" – "+fmt(24.9*hm*hm)+" كيلو"]])
   +note("بمعادلة Devine. الوزن المثالي بيختلف حسب بنية الجسم والعضلات.");}},

/* ===== study ===== */
{id:"grades",cat:"study",hot:1,title:"حاسبة نسبة الدرجات والتقدير",desc:"حوّل مجموعك لنسبة مئوية واعرف تقديرك على طول.",kw:"نسبة مئوية درجات تقدير مجموع نجاح امتحان",
 fields:[F.n("got","الدرجة اللي جبتها"),F.n("total","الدرجة الكلية")],
 run:function(v){var g=pos(num(v.got),"الدرجة"),t=need(num(v.total),"الدرجة الكلية");
  if(t<=0)throw "الدرجة الكلية لازم تكون أكبر من صفر.";
  var p=g/t*100;
  var grade=p>=90?"امتياز":p>=80?"جيد جداً":p>=70?"جيد":p>=60?"مقبول":p>=50?"ناجح":"راسب — ربنا يعوضك";
  return big(fmt(p,1)+"% — "+grade)+rows([
   ["الدرجات الناقصة عن الكلي",fmt(t-g)],
   ["محتاج كام عشان توصل 90%؟",p>=90?"إنت فوقها أصلاً":fmt(Math.ceil(.9*t-g))+" درجة"]]);}},
{id:"gpa",cat:"study",title:"حاسبة المعدل التراكمي GPA",desc:"احسب معدلك من نقاط المواد وساعاتها المعتمدة.",kw:"معدل تراكمي gpa جامعة ساعات معتمدة",
 fields:[F.ta("lines","المواد: كل سطر «نقاط المادة ثم ساعاتها»","3.7 3\n4.0 2\n3.3 3")],
 run:function(v){var lines=(v.lines||"").split("\n").map(function(s){return s.trim();}).filter(Boolean);
  if(!lines.length)throw "دخّل مادة واحدة على الأقل: النقاط ثم الساعات في كل سطر.";
  var pts=0,hrs=0;
  lines.forEach(function(l,i){var parts=l.split(/[\s,]+/).map(num);
   if(parts.length<2||parts[0]===null||parts[1]===null)throw "السطر رقم "+(i+1)+" مش مظبوط: اكتب النقاط ثم الساعات، مثال: 3.7 3";
    if(parts[0]<0||parts[0]>5)throw "نقاط المادة في السطر رقم "+(i+1)+" لازم تكون بين 0 و5.";
    if(parts[1]<=0)throw "ساعات المادة في السطر رقم "+(i+1)+" لازم تكون أكبر من صفر.";
   pts+=parts[0]*parts[1];hrs+=parts[1];});
  if(!hrs)throw "إجمالي الساعات ما ينفعش يكون صفر.";
  var gpa=pts/hrs;
  var grade=gpa>=3.7?"امتياز":gpa>=3?"جيد جداً":gpa>=2.3?"جيد":gpa>=2?"مقبول":"تحت المقبول";
  return big("معدلك التراكمي: "+fmt(gpa,2)+" — "+grade)+rows([
   ["عدد المواد",fmt(lines.length)],["إجمالي الساعات",fmt(hrs)]]);}},
{id:"attendance",cat:"study",title:"حاسبة نسبة الحضور والغياب",desc:"اعرف نسبة حضورك، وفاضل لك كام محاضرة غياب من غير ما تعدّي الحد المسموح.",kw:"حضور غياب نسبة محاضرات جامعة مدرسة",
 fields:[F.n("total","إجمالي المحاضرات"),F.n("attended","حضرت كام محاضرة؟"),Object.assign(F.n("required","النسبة المطلوبة %","","75"),{adv:1})],
 run:function(v){var t=need(num(v.total),"إجمالي المحاضرات"),a=pos(num(v.attended),"الحضور"),req=num(v.required);if(req===null)req=75;
   if(req<=0||req>100)throw "النسبة المطلوبة لازم تكون بين 1 و100%.";
  if(t<=0)throw "إجمالي المحاضرات لازم يكون أكبر من صفر.";
  if(a>t)throw "الحضور ما ينفعش يكون أكبر من إجمالي المحاضرات.";
  var p=a/t*100;var canMiss=Math.floor(a/(req/100))-t;
  return big("نسبة حضورك: "+fmt(p,1)+"%")+rows([
   ["المطلوب",fmt(req)+"%"],
   ["حالتك",p>=req?"في الأمان":"تحت النسبة المطلوبة"],
   ["تقدر تغيب كمان",canMiss>0?fmt(canMiss)+" محاضرة":"ولا محاضرة — لازم تحضر اللي جاي"]]);}},

);

function convert(v,factors,labels){
  var x=pos(num(v.value),"القيمة");
  var base=x*factors[v.unit];
  var r=Object.keys(factors).map(function(k){return [labels[k],fmt(base/factors[k],4)];});
  return big(fmt(x)+" "+labels[v.unit])+rows(r);
}

/* ===== advanced / rare in Arabic ===== */
registerTools(
{id:"inheritance",cat:"advanced",hot:1,title:"حاسبة الميراث والمواريث",desc:"قسّم تركة بين الزوج أو الزوجة والأب والأم والأبناء والبنات بالأنصبة الشرعية الشائعة.",kw:"ميراث مواريث تركة تقسيم ورثة فرض نصيب",
 fields:[F.n("estate","قيمة التركة (جنيه)"),
  F.s("spouse","الزوج/الزوجة على قيد الحياة؟",[["none","لا يوجد"],["husband","الزوج موجود"],["wife","الزوجة موجودة"]]),
  F.n("sons","عدد الأبناء الذكور","","0"),F.n("daughters","عدد البنات","","0"),
  F.s("father","الأب على قيد الحياة؟",[["0","لا"],["1","أيوه"]]),
  F.s("mother","الأم على قيد الحياة؟",[["0","لا"],["1","أيوه"]]),
  F.n("brothers","عدد الإخوة الأشقاء (عند عدم وجود أبناء وأب)","","0"),
  F.n("sisters","عدد الأخوات الشقيقات (عند عدم وجود أبناء وأب)","","0")],
 run:function(v){var estate=pos(num(v.estate),"قيمة التركة");
  var sons=Math.max(0,Math.round(num(v.sons)||0)),daughters=Math.max(0,Math.round(num(v.daughters)||0));
  var father=v.father==="1",mother=v.mother==="1",spouse=v.spouse;
  var brothers=Math.max(0,Math.round(num(v.brothers)||0)),sisters=Math.max(0,Math.round(num(v.sisters)||0));
  var siblingsApply=!sons&&!daughters&&!father&&(brothers+sisters>0);
  if(spouse==="none"&&!sons&&!daughters&&!father&&!mother&&!siblingsApply)throw "اختار وارث واحد على الأقل.";
  if((brothers+sisters>0)&&!siblingsApply&&daughters&&!sons&&!father)
    throw "حالة الأخوات مع البنات (عصبة مع الغير) حالة خاصة، راجع فيها دار الإفتاء أو مختص مواريث.";
  var children=sons+daughters>0,shares={},extraNotes=[];
  var siblingsTotal=brothers+sisters;
  if(spouse==="husband")shares["الزوج"]=children?1/4:1/2;
  if(spouse==="wife")shares["الزوجة"]=children?1/8:1/4;
  if(mother){
    if(!children&&father&&spouse!=="none"&&siblingsTotal<2){
      /* العُمريّتان: الأم ثلث الباقي بعد نصيب الزوج/الزوجة لا ثلث الكل */
      shares["الأم"]=(1-shares[spouse==="husband"?"الزوج":"الزوجة"])/3;
      extraNotes.push("دي إحدى العُمريّتين: الأم أخذت ثلث الباقي بعد نصيب "+(spouse==="husband"?"الزوج":"الزوجة")+"، والأب أخذ الباقي تعصيباً.");
    }else if(children||siblingsTotal>=2){
      /* حجب نقصان: جمع الإخوة (2+) ينزل بالأم من الثلث للسدس ولو كانوا محجوبين بالأب */
      shares["الأم"]=1/6;
      if(!children&&siblingsTotal>=2)extraNotes.push("الأم أخذت السدس لا الثلث لوجود جمع من الإخوة (اثنين فأكثر) — حجب نقصان، ولو كان الإخوة محجوبين بالأب.");
    }else shares["الأم"]=1/3;
  }
  if(siblingsTotal>0&&!siblingsApply&&(father||sons))
    extraNotes.push("الإخوة والأخوات محجوبون هنا بـ"+(sons?"الابن":"الأب")+" فلا نصيب لهم، لكن جمعهم يؤثر في نصيب الأم كما هو موضح.");
  if(father&&children)shares["الأب"]=1/6;
  if(!sons&&daughters)shares["البنات ("+fmt(daughters)+")"]=daughters===1?1/2:2/3;
  if(siblingsApply&&!brothers&&sisters)shares["الأخوات ("+fmt(sisters)+")"]=sisters===1?1/2:2/3;
  var fixed=Object.keys(shares).reduce(function(s,k){return s+shares[k];},0);
  var residue=1-fixed;
  if(residue<0){ /* awl */
    Object.keys(shares).forEach(function(k){shares[k]/=fixed;});
    residue=0;
  }else if(residue>0){
    if(sons>0){
      var parts=sons*2+daughters;
      shares["الأبناء ("+fmt(sons)+")"]=residue*(sons*2)/parts;
      if(daughters)shares["البنات ("+fmt(daughters)+")"]=residue*daughters/parts;
    }else if(father){
      shares["الأب"]=(shares["الأب"]||0)+residue;
    }else if(siblingsApply&&brothers>0){
      var sp2=brothers*2+sisters;
      shares["الإخوة ("+fmt(brothers)+")"]=residue*(brothers*2)/sp2;
      if(sisters)shares["الأخوات ("+fmt(sisters)+")"]=residue*sisters/sp2;
    }else{
      /* الرد: يُرد على أصحاب الفروض غير الزوج/الزوجة؛ لا رد على الزوجين */
      var keys=Object.keys(shares).filter(function(k){return k!=="الزوج"&&k!=="الزوجة";});
      var base=keys.reduce(function(s,k){return s+shares[k];},0);
      if(keys.length&&base>0)keys.forEach(function(k){shares[k]+=residue*shares[k]/base;});
      else{
        /* زوج/زوجة وحده: يأخذ فرضه فقط، والباقي لا يُرد عليه */
        shares["الباقي (لا يُرد على "+(spouse==="husband"?"الزوج":"الزوجة")+")"]=residue;
        extraNotes.push("تنبيه صريح: لا يُرد على الزوج أو الزوجة، فالنصيب المعروض هو الفرض الشرعي فقط، والباقي يذهب لبيت المال أو لذوي الأرحام حسب الحال والنظام المعمول به — راجع دار الإفتاء أو مختص مواريث قبل التنفيذ.");
      }
    }
  }
  var r=Object.keys(shares).map(function(k){
    return [k+" — "+fmt(shares[k]*100,2)+"%",fmt(estate*shares[k])+" جنيه"];});
  if(sons>1)r.push(["نصيب الابن الواحد",fmt(estate*shares["الأبناء ("+fmt(sons)+")"]/sons)+" جنيه"]);
  if(daughters>1&&shares["البنات ("+fmt(daughters)+")"])r.push(["نصيب البنت الواحدة",fmt(estate*shares["البنات ("+fmt(daughters)+")"]/daughters)+" جنيه"]);
  return big("تقسيم تركة "+fmt(estate)+" جنيه")+rows(r)
   +extraNotes.map(note).join("")
   +note("حساب للحالات الشائعة (زوج/زوجة، أب، أم، أبناء وبنات، إخوة أشقاء عند عدم وجود أبناء وأب) شامل العُمريّتين وحجب نقصان الأم بالجمع من الإخوة والعول والرد على غير الزوجين. الحالات المركبة (أجداد، إخوة لأب/لأم، ذوو أرحام، وصية، التزامات على التركة) لازم ترجع فيها لدار الإفتاء أو مختص مواريث قبل التنفيذ.");}},
{id:"zakatgold",cat:"advanced",title:"حاسبة زكاة الذهب والفضة بدقة",desc:"احسب زكاة ذهبك بكل عياراته وفضتك، واعرف هل بلغت النصاب الشرعي.",kw:"زكاة ذهب فضة عيار 21 24 نصاب جرام",
 fields:[F.n("g24","ذهب عيار 24 (جرام)","","0"),F.n("g21","ذهب عيار 21 (جرام)","","0"),
  F.n("g18","ذهب عيار 18 (جرام)","","0"),F.n("silver","فضة (جرام)","","0"),
  F.n("goldprice","سعر جرام الذهب عيار 21 اليوم (جنيه)"),F.n("silverprice","سعر جرام الفضة اليوم (جنيه)","","0")],
 run:function(v){var pure=(num(v.g24)||0)+(num(v.g21)||0)*21/24+(num(v.g18)||0)*18/24;
  var silver=num(v.silver)||0,gp=num(v.goldprice),sp=num(v.silverprice)||0;
  if(pure<=0&&silver<=0)throw "دخّل جرامات الذهب أو الفضة الأول.";
  if(pure>0&&(!gp||gp<=0))throw "دخّل سعر جرام الذهب عيار 21 اليوم عشان نحسب قيمة الذهب والزكاة.";
  if(silver>0&&sp<=0)throw "دخّل سعر جرام الفضة اليوم عشان نحسب قيمة الفضة والزكاة — من غيره النتيجة هتطلع صفر غلط.";
  var goldValue=pure>0?pure*(gp*24/21):0,silverValue=silver*sp,total=goldValue+silverValue;
  var reached=pure>=85||silver>=595;
  return big(reached?"زكاتك: "+fmt(total*0.025)+" جنيه":"لا زكاة عليك — لم تبلغ النصاب بعد")+rows([
   ["ذهبك بما يعادل عيار 24",fmt(pure,1)+" جرام"],["نصاب الذهب","85 جرام"],
   ["فضتك",fmt(silver,1)+" جرام"],["نصاب الفضة","595 جرام"],
   ["إجمالي القيمة",fmt(total)+" جنيه"]])
   +note("الزكاة 2.5% إذا بلغ النصاب ومرّ حول كامل. حلي المرأة المعدّ للبس فيه خلاف معروف بين العلماء، فراجع من تثق به.");}},
{id:"concrete",cat:"advanced",title:"حاسبة كميات الخرسانة",desc:"احسب حجم الخرسانة وعدد شكاير الأسمنت وكميات الرمل والزلط لأي صبة.",kw:"خرسانة اسمنت رمل زلط صبة كميات بناء سقف",
 fields:[F.n("length","الطول (متر)"),F.n("width","العرض (متر)"),F.n("thick","السمك (سم)")],
 run:function(v){var l=pos(num(v.length),"الطول"),w=pos(num(v.width),"العرض"),t=pos(num(v.thick),"السمك")/100;
   if(l<=0||w<=0||t<=0)throw "الطول والعرض والسمك لازم يكونوا أكبر من صفر.";
  var vol=l*w*t,dry=vol*1.54;
  var cementKg=dry/7*1440;
  return big("حجم الخرسانة: "+fmt(vol,2)+" م³")+rows([
   ["أسمنت",fmt(Math.ceil(cementKg/50))+" شكارة (50 كجم)"],
   ["رمل",fmt(dry*2/7,2)+" م³"],["زلط/سن",fmt(dry*4/7,2)+" م³"],
   ["مياه خلط تقريبية",fmt(cementKg*0.5)+" لتر"]])
   +note("لخلطة 1:2:4 التقليدية وبمعامل حجم جاف 1.54، من غير هالك أو حديد تسليح. الكميات النهائية وتصميم الخلطة مسؤولية المهندس المشرف.");}},
{id:"acbtu",cat:"advanced",title:"حاسبة قدرة التكييف BTU",desc:"اعرف التكييف المناسب لمساحة أوضتك بالـBTU وطن التبريد قبل ما تشتري.",kw:"تكييف btu قدرة طن تبريد حصان غرفة مساحة",
 fields:[F.n("area","مساحة الغرفة (م²)"),Object.assign(F.n("height","ارتفاع السقف (متر)","","3"),{adv:1}),
  F.s("sun","تعرض الغرفة للشمس",[["1","عادي"],["1.15","شمس مباشرة أغلب اليوم"],["1.3","آخر دور / سطح مكشوف"]])],
 run:function(v){var a=pos(num(v.area),"المساحة"),h=num(v.height);if(h===null)h=3;var f=parseFloat(v.sun);
   if(a<=0||h<=0)throw "المساحة وارتفاع السقف لازم يكونوا أكبر من صفر.";
  var btu=a*650*(h/3)*f;
  return big("القدرة المناسبة: "+fmt(Math.round(btu/500)*500)+" BTU تقريباً")+rows([
   ["بطن التبريد",fmt(btu/12000,2)+" طن"],
   ["بالحصان التقريبي",fmt(btu/9000,1)+" حصان"]])
   +note("تقدير استرشادي؛ العزل وعدد الأفراد والأجهزة والشبابيك بيغيّروا الاحتياج الفعلي.");}},
{id:"pressure",cat:"advanced",title:"تحويل الضغط",desc:"حوّل بين البار وPSI والكيلوباسكال والأتموسفير ومتر عمود مياه.",kw:"ضغط بار psi تحويل كيلوباسكال عمود مياه",
 fields:[F.n("value","القيمة"),F.s("unit","من وحدة",[["bar","بار"],["psi","PSI"],["kpa","كيلوباسكال"],["atm","أتموسفير"],["mh2o","متر عمود مياه"]])],
 run:function(v){return convert(v,{bar:1,psi:0.0689476,kpa:0.01,atm:1.01325,mh2o:0.0980665},
   {bar:"بار",psi:"PSI",kpa:"كيلوباسكال",atm:"أتموسفير",mh2o:"متر عمود مياه"});}},
{id:"bodyfat",cat:"advanced",title:"حاسبة نسبة دهون الجسم",desc:"قدّر نسبة دهون جسمك بمقاسات الوسط والرقبة (طريقة البحرية الأمريكية).",kw:"دهون جسم نسبة قياسات وسط رقبة لياقة",
 fields:[F.s("gender","النوع",[["m","ذكر"],["f","أنثى"]]),F.n("height","الطول (سم)"),
  F.n("waist","محيط الوسط (سم)"),F.n("neck","محيط الرقبة (سم)"),F.n("hip","محيط الأرداف (سم) — للإناث")],
 run:function(v){var h=pos(num(v.height),"الطول"),w=pos(num(v.waist),"الوسط"),n=pos(num(v.neck),"الرقبة");
  var bf;
  if(v.gender==="m"){if(w<=n)throw "محيط الوسط لازم يكون أكبر من محيط الرقبة.";
    bf=495/(1.0324-0.19077*Math.log10(w-n)+0.15456*Math.log10(h))-450;}
  else{var hip=pos(num(v.hip),"محيط الأرداف");
    if(w+hip<=n)throw "راجع المقاسات المدخلة.";
    bf=495/(1.29579-0.35004*Math.log10(w+hip-n)+0.221*Math.log10(h))-450;}
  if(!(bf>0&&bf<75))throw "المقاسات دي طلّعت نسبة مش منطقية — راجع الطول والوسط والرقبة"+(v.gender==="f"?" والأرداف":"")+" بالسنتيمتر.";
   var cat=v.gender==="m"
    ?(bf<6?"دهون أساسية":bf<14?"رياضي":bf<18?"لياقة جيدة":bf<25?"متوسط":"عالية")
    :(bf<14?"دهون أساسية":bf<21?"رياضية":bf<25?"لياقة جيدة":bf<32?"متوسط":"عالية");
  return big("نسبة دهون جسمك: "+fmt(bf,1)+"% — "+cat)
   +note("تقدير بالمقاسات الشريطية، ودقته أقل من أجهزة قياس تكوين الجسم.");}}
);
function colorOpts(mult){
  var names=["أسود","بني","أحمر","برتقالي","أصفر","أخضر","أزرق","بنفسجي","رمادي","أبيض"];
  return names.map(function(n,i){return [String(i),n+" ("+i+")"];});
}

/* ===== heavy pro tools ===== */
registerTools(
{id:"imgeditor",cat:"media",hot:1,title:"محرر صور متقدم",desc:"عدّل الإضاءة والتباين والتشبع، ودوّر واقلب الصورة، وعاين النتيجة قبل التنزيل.",kw:"محرر صور تعديل فلاتر اضاءة تدوير قص",
 fields:[{k:"file",label:"اختار الصورة",type:"file",accept:"image/*"},
  {k:"bright",label:"الإضاءة",type:"range",min:-60,max:60,def:0},
  {k:"contrast",label:"التباين",type:"range",min:-60,max:60,def:0},
  {k:"sat",label:"تشبع الألوان",type:"range",min:-100,max:100,def:0},
  F.s("preset","فلتر جاهز",[["none","بدون"],["gray","أبيض وأسود"],["sepia","سيبيا قديم"],["warm","دافئ"],["cool","بارد"]]),
  F.s("rotate","التدوير",[["0","بدون"],["90","90 درجة"],["180","180 درجة"],["270","270 درجة"]]),
  F.s("flip","القلب",[["none","بدون"],["h","أفقي (مراية)"],["v","رأسي"]]),
  Object.assign(F.s("format","صيغة الإخراج",[["image/jpeg","JPG"],["image/png","PNG"],["image/webp","WebP"]]),{adv:1})],
 custom:"editor",runLabel:"طبّق وعاين"},
{id:"batchimg",cat:"media",title:"تحويل وضغط صور جماعي",desc:"حوّل واضغط مجموعة صور مرة واحدة لأي صيغة، ونزّلها كلها في ملف ZIP واحد.",kw:"تحويل صور جماعي دفعة ضغط متعدد",
 fields:[{k:"files",label:"اختار الصور (تقدر تختار كتير)",type:"file",accept:"image/*",multiple:true},
  F.s("format","صيغة الإخراج",[["image/jpeg","JPG"],["image/webp","WebP"],["image/png","PNG"]]),
  Object.assign(F.n("quality","الجودة %","","80"),{adv:1}),Object.assign(F.n("maxw","أقصى عرض بالبكسل (اختياري)"),{adv:1})],
 custom:"batch",runLabel:"حوّل الكل"},
{id:"ocr",cat:"media",hot:1,title:"استخراج نص من صورة OCR",desc:"حوّل صورة مستند أو لقطة شاشة لنص عربي وإنجليزي قابل للنسخ. أول مرة تنزيل نموذج اللغة (~5.8 ميجا للغتين معاً) وبيتحفظ بعدها.",kw:"ocr استخراج نص صورة قراءة مستند عربي انجليزي",
 fields:[{k:"file",label:"اختار صورة واضحة فيها نص",type:"file",accept:"image/*"},
  F.s("lang","لغة النص (أول مرة تنزيل نموذج: عربي+إنجليزي ~5.8 ميجا، عربي ~2.8، إنجليزي ~4.1)",[["ara+eng","عربي + إنجليزي (الأدق للمستندات المختلطة)"],["ara","عربي بس"],["eng","إنجليزي بس"]])],
 custom:"ocr",runLabel:"استخرج النص"},
{id:"pdfmerge",cat:"pdf",hot:1,title:"دمج ملفات PDF",desc:"ادمج كذا ملف PDF في ملف واحد مرتب بنفس ترتيب اختيارك.",kw:"دمج pdf تجميع ملفات",
 fields:[{k:"files",label:"اختار ملفات PDF (اتنين أو أكتر)",type:"file",accept:"application/pdf",multiple:true}],
 custom:"pdfmerge",runLabel:"ادمج دلوقتي"},
{id:"pdfsplit",cat:"pdf",title:"تقسيم PDF واستخراج صفحات",desc:"استخرج نطاق صفحات من أي ملف PDF في ملف جديد.",kw:"تقسيم pdf استخراج صفحات قص",
 fields:[{k:"file",label:"اختار ملف PDF",type:"file",accept:"application/pdf"},
  F.n("from","من صفحة رقم","","1"),F.n("to","إلى صفحة رقم (فاضي = لآخر الملف)")],
 custom:"pdfsplit",runLabel:"استخرج الصفحات"},
{id:"imgpdf",cat:"pdf",title:"تحويل صورة إلى PDF",desc:"حوّل صورة أو مجموعة صور لملف PDF واحد جاهز للإرسال والطباعة.",kw:"صورة الى pdf تحويل jpg pdf مستند",
 fields:[{k:"files",label:"اختار الصور",type:"file",accept:"image/*",multiple:true}],
 custom:"imgpdf",runLabel:"اعمل PDF"},
{id:"exceltool",cat:"data",hot:1,title:"Excel وCSV: تنظيف وتحويل بيانات",desc:"افتح ملف Excel أو CSV، نظّف الصفوف الفاضية والمكررة، ونزّل النتيجة CSV أو JSON.",kw:"excel csv بيانات تنظيف تحويل جدول xlsx",
 fields:[{k:"file",label:"اختار ملف Excel أو CSV",type:"file",accept:".xlsx,.xls,.csv"},
  F.s("clean","تنظيف البيانات",[["none","بدون تنظيف"],["empty","إزالة الصفوف الفاضية"],["dup","إزالة الصفوف المكررة"],["both","الاتنين معاً"]])],
 custom:"excel",runLabel:"عالج الملف"},
{id:"qradvanced",cat:"media",title:"مولد QR متقدم",desc:"اعمل QR لرابط أو واتساب أو شبكة واي فاي أو إيميل، بلون ومقاس تختاره.",kw:"qr متقدم واتساب واي فاي كود ملون",
 fields:[F.s("type","نوع الكود",[["text","رابط / نص"],["whatsapp","واتساب"],["wifi","شبكة واي فاي"],["email","إيميل"],["phone","رقم تليفون"],["vcard","بطاقة اتصال"],["geo","موقع جغرافي"],["sms","رسالة SMS"]]),
  F.t("main","الرابط أو الرقم أو اسم الشبكة",""),
  F.t("extra","رسالة / باسورد واي فاي / رقم موبايل بطاقة الاتصال (اختياري)",""),
  F.s("color","لون الكود",[["#000000","أسود"],["#0b6e5d","أخضر القيصر"],["#1d4ed8","أزرق"],["#7c2d12","بني"]]),
  F.n("size","مقاس الصورة (بكسل)","","512")],
 custom:"qradv",runLabel:"اعمل الكود"},
{id:"cvbuilder",cat:"business",hot:1,title:"مولد سيرة ذاتية CV احترافي",desc:"اكتب كل معلوماتك والذكاء يقسمها ويعبّي سيرتك تلقائيًا — 30 تصميمًا مقبولًا للشركات 2027، عربي وإنجليزي، PDF وDOCX.",kw:"سيرة ذاتية cv وظيفة تقديم عمل ats قوالب",
 fields:[{k:"cvapp",type:"html",html:'<div id="cvAppMount"></div>'}],
 custom:"cv",runLabel:"المعاينة والتحميل"},
{id:"budget",cat:"money",hot:1,title:"مخطط ميزانية شهرية",desc:"قسّم دخلك على بنود المصروف واعرف الباقي، وقارن بقاعدة 50/30/20.",kw:"ميزانية مصروف دخل تخطيط شهري ادخار",
 fields:[F.n("income","الدخل الشهري (جنيه)"),F.n("rent","سكن وفواتير","","0"),
  F.n("food","أكل ومواصلات","","0"),F.n("family","أسرة والتزامات","","0"),
  F.n("fun","ترفيه ومشتريات","","0"),F.n("save","ادخار مخطط","","0"),F.n("other","أخرى","","0")],
 run:function(v){var inc=pos(num(v.income),"الدخل");
  var items=[["سكن وفواتير",num(v.rent)||0],["أكل ومواصلات",num(v.food)||0],
   ["أسرة والتزامات",num(v.family)||0],["ترفيه ومشتريات",num(v.fun)||0],
   ["ادخار مخطط",num(v.save)||0],["أخرى",num(v.other)||0]];
  var total=items.reduce(function(s,i){return s+i[1];},0),left=inc-total;
  var r=items.filter(function(i){return i[1]>0;}).map(function(i){
    return [i[0],fmt(i[1])+" جنيه ("+fmt(inc?i[1]/inc*100:0,1)+"%)"];});
  r.push(["إجمالي المصروف المخطط",fmt(total)+" جنيه"]);
  r.push(["قاعدة 50/30/20: احتياجات / رغبات / ادخار",
    fmt(inc*.5)+" / "+fmt(inc*.3)+" / "+fmt(inc*.2)+" جنيه"]);
  return big(left>=0?"الباقي من دخلك: "+fmt(left)+" جنيه":"عجز: "+fmt(-left)+" جنيه — راجع بنودك")
   +rows(r)+note("قاعدة 50/30/20 استرشادية: 50% احتياجات، 30% رغبات، 20% ادخار وأهداف.");}},
{id:"zakattotal",cat:"advanced",title:"حاسبة زكاة شاملة",desc:"زكاة كل أموالك: نقد وذهب وفضة وبضاعة ومبالغ ليك عند الناس، بعد خصم التزاماتك المستحقة.",kw:"زكاة شاملة مال ذهب بضاعة عروض تجارة",
 fields:[F.n("cash","نقد وحسابات بنكية (جنيه)","","0"),F.n("goldval","قيمة الذهب (جنيه)","","0"),
  F.n("silverval","قيمة الفضة (جنيه)","","0"),F.n("goods","بضاعة وعروض تجارة (جنيه)","","0"),
  F.n("owed","مبالغ ليك عند الناس ومتوقع ترجع (جنيه)","","0"),
  F.n("debts","التزامات عليك مستحقة (جنيه)","","0"),
  F.n("goldprice","سعر جرام الذهب عيار 21 (لحساب النصاب)")],
 run:function(v){var total=(num(v.cash)||0)+(num(v.goldval)||0)+(num(v.silverval)||0)
   +(num(v.goods)||0)+(num(v.owed)||0)-(num(v.debts)||0);
  var gp=num(v.goldprice);
  if(!gp||gp<=0)throw "دخّل سعر جرام الذهب عيار 21 الأول عشان نتحقق من النصاب (85 جرام ذهب خالص) — من غيره ما نقدرش نقول الزكاة واجبة ولا لأ.";
  var nisab=85*(gp/0.875);
  var reached=total>=nisab;
  var r=[["صافي المال الخاضع للزكاة",fmt(total)+" جنيه"]];
  r.push(["النصاب (85 جرام ذهب خالص ≈ 97.14 جرام عيار 21)",fmt(nisab)+" جنيه"]);
  r.push(["بلغ النصاب؟",reached?"أيوه":"لا"]);
  return big(reached?"زكاتك الشاملة: "+fmt(Math.max(0,total)*0.025)+" جنيه":"لا زكاة عليك — لم تبلغ النصاب بعد")
   +rows(r)+note("بشرط مرور حول قمري كامل على المال. الحالات الخاصة راجع فيها أهل العلم.");}},
{id:"hijritogreg",cat:"time",title:"تحويل هجري إلى ميلادي",desc:"حوّل أي تاريخ هجري لما يقابله بالميلادي بدقة تقويم أم القرى.",kw:"هجري الى ميلادي تحويل تاريخ",
 fields:[F.n("y","السنة الهجرية"),F.n("m","الشهر الهجري (1-12)"),F.n("d","اليوم")],
 run:function(v){var y=Math.round(need(num(v.y),"السنة")),m=Math.round(need(num(v.m),"الشهر")),d=Math.round(need(num(v.d),"اليوم"));
  if(m<1||m>12||d<1||d>30)throw "راجع الشهر واليوم الهجري.";
  var fmtH=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric",year:"numeric"});
  function parts(date){var p={};fmtH.formatToParts(date).forEach(function(x){p[x.type]=parseInt(x.value,10);});return p;}
  function cmp(date){var p=parts(date);
    if(p.year!==y)return p.year<y?-1:1;
    if(p.month!==m)return p.month<m?-1:1;
    if(p.day!==d)return p.day<d?-1:1;return 0;}
  var lo=new Date(Date.UTC(Math.floor(y*0.970224+621)-2,0,1)).getTime();
  var hi=lo+1000*864e5*3,found=null;
  for(var i=0;i<60;i++){var mid=Math.floor((lo+hi)/2/864e5)*864e5+432e5;
    var c=cmp(new Date(mid));
    if(c===0){found=new Date(mid);break;}
    if(c<0)lo=mid;else hi=mid;}
  if(!found)throw "مش قادرين نحدد التاريخ ده، راجع الأرقام.";
  var g=found.toLocaleDateString("ar-EG-u-nu-latn",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
  return big(g)+note("حسب تقويم أم القرى الحسابي، وقد يختلف يوم عن الرؤية الشرعية.");}}
);

registerTools(
{id:"tafqeet",cat:"advanced",hot:1,title:"تفقيط الأرقام بالعربي",desc:"حوّل أي رقم لمبلغ مكتوب بالحروف العربية — للشيكات والعقود والإيصالات.",kw:"تفقيط رقم بالحروف مبلغ كتابة شيك",
 fields:[F.n("amount","الرقم"),F.t("currency","العملة (اختياري)","جنيه")],
 run:function(v){var a=pos(num(v.amount),"الرقم");
  if(a>999999999999)throw "الرقم أكبر من الحد المدعوم (999 مليار).";
  var whole=Math.floor(a),frac=Math.round((a-whole)*100);
  var words=tafqeet(whole);
  var out=words+(v.currency?" "+esc(v.currency):"");
  if(frac>0)out+=" و"+tafqeet(frac)+" قرشاً";
  return big(out+" فقط لا غير")+note("راجع الصياغة النحوية حسب سياق المستند قبل الاعتماد الرسمي.");}},
{id:"roi",cat:"advanced",title:"حاسبة ربح المشروع والاستثمار التجاري",desc:"احسب صافي ربح مشروعك أو تجارتك ونسبة الربح ومعدل نموها السنوي.",kw:"ربح مشروع تجارة استثمار تجاري roi نسبة ربح",
 fields:[F.n("initial","رأس المال المدفوع (جنيه)"),F.n("final","القيمة النهائية أو إجمالي ما رجع لك (جنيه)"),F.n("years","المدة (سنة)")],
 run:function(v){var i=need(num(v.initial),"المبلغ المستثمر"),f=pos(num(v.final),"القيمة النهائية"),y=need(num(v.years),"المدة");
  if(i<=0||y<=0)throw "المبلغ والمدة لازم يكونوا أكبر من صفر.";
  var roi=(f-i)/i*100,cagr=(Math.pow(f/i,1/y)-1)*100;
  return big("نسبة الربح الكلية: "+fmt(roi,1)+"%")+rows([
   ["صافي الربح",fmt(f-i)+" جنيه"],["معدل نمو الربح السنوي",fmt(cagr,2)+"%"]]);}},
{id:"breakeven",cat:"advanced",title:"حاسبة نقطة التعادل للمشاريع",desc:"اعرف لازم تبيع كام وحدة عشان تغطي تكاليفك وتبدأ تكسب.",kw:"نقطة تعادل مشروع تكاليف ربح بيع",
 fields:[F.n("fixed","التكاليف الثابتة الشهرية (جنيه)"),F.n("price","سعر بيع الوحدة (جنيه)"),F.n("varcost","تكلفة الوحدة المتغيرة (جنيه)")],
 run:function(v){var f=pos(num(v.fixed),"التكاليف الثابتة"),p=need(num(v.price),"سعر البيع"),c=pos(num(v.varcost),"تكلفة الوحدة");
  if(p<=c)throw "سعر البيع لازم يكون أكبر من تكلفة الوحدة، وإلا مفيش تعادل.";
  var units=Math.ceil(f/(p-c));
  return big("نقطة التعادل: "+fmt(units)+" وحدة في الشهر")+rows([
   ["هامش مساهمة الوحدة",fmt(p-c)+" جنيه"],
   ["إيراد التعادل الشهري",fmt(units*p)+" جنيه"]]);}},
{id:"margin",cat:"advanced",title:"حاسبة هامش الربح والتسعير",desc:"سعّر منتجك بهامش ربح مستهدف، أو اعرف هامشك الحالي من التكلفة والسعر.",kw:"هامش ربح تسعير تكلفة سعر بيع تجارة",
 fields:[F.n("cost","تكلفة المنتج (جنيه)"),F.n("margin","هامش الربح المستهدف % من سعر البيع")],
 run:function(v){var c=pos(num(v.cost),"التكلفة"),m=need(num(v.margin),"الهامش");
   if(c<=0)throw "التكلفة لازم تكون أكبر من صفر.";
  if(m<0||m>=100)throw "الهامش لازم يكون بين 0 وأقل من 100%.";
  var price=c/(1-m/100);
  return big("سعر البيع المناسب: "+fmt(price)+" جنيه")+rows([
   ["ربحك في الوحدة",fmt(price-c)+" جنيه"],
   ["نسبة الزيادة على التكلفة",fmt((price-c)/c*100,1)+"%"]])
   +note("الهامش بيتحسب من سعر البيع، وده مختلف عن نسبة الزيادة على التكلفة.");}},
{id:"netsalary",cat:"advanced",title:"صافي الراتب بعد التأمينات والضريبة",desc:"احسب صافي مرتبك بنسب التأمينات والضريبة اللي تدخلها من مفردات مرتبك.",kw:"صافي راتب تأمينات ضريبة كسب عمل مرتب",
 fields:[F.n("gross","المرتب الإجمالي (جنيه)"),F.n("insurance","نسبة التأمينات %","","11"),
  F.n("tax","نسبة الضريبة الفعلية %","","0"),Object.assign(F.n("other","خصومات ثابتة أخرى (جنيه)","","0"),{adv:1})],
 run:function(v){var g=pos(num(v.gross),"المرتب"),ins=num(v.insurance)||0,tax=num(v.tax)||0,other=num(v.other)||0;
  var insVal=g*ins/100,taxVal=(g-insVal)*tax/100,net=g-insVal-taxVal-other;
  return big("صافي مرتبك: "+fmt(net)+" جنيه")+rows([
   ["التأمينات",fmt(insVal)+" جنيه"],["الضريبة",fmt(taxVal)+" جنيه"],
   ["خصومات أخرى",fmt(other)+" جنيه"],["إجمالي الخصومات",fmt(g-net)+" جنيه"]])
   +note("النسب من إدخالك لأنها بتختلف حسب جهة العمل والشريحة؛ راجع مفردات مرتبك.");}},
{id:"stats",cat:"advanced",title:"حاسبة إحصاء: متوسط ووسيط وانحراف",desc:"الصق قائمة أرقام واحسب المتوسط والوسيط والمنوال والانحراف المعياري.",kw:"احصاء متوسط وسيط انحراف معياري ارقام",
 fields:[F.ta("nums","الأرقام (افصل بينها بمسافة أو فاصلة أو سطر)","12 15 9 20 15 18")],
 run:function(v){var toks=(v.nums||"").split(/[\s,;]+/).filter(Boolean);
   var arr=toks.map(num);
   if(arr.some(function(x){return x===null;}))throw "فيه قيمة مش رقم في القائمة — راجع الأرقام وافصل بينها بمسافة أو فاصلة.";
  if(arr.length<2)throw "دخّل رقمين على الأقل.";
  var sorted=arr.slice().sort(function(a,b){return a-b;});
  var mean=arr.reduce(function(s,x){return s+x;},0)/arr.length;
  var mid=Math.floor(sorted.length/2);
  var median=sorted.length%2?sorted[mid]:(sorted[mid-1]+sorted[mid])/2;
  var ss=arr.reduce(function(s,x){return s+Math.pow(x-mean,2);},0);
  var variance=ss/arr.length,sampleVariance=ss/(arr.length-1);
  var freq={},mode=arr[0],best=0;
  arr.forEach(function(x){freq[x]=(freq[x]||0)+1;if(freq[x]>best){best=freq[x];mode=x;}});
  return big("المتوسط: "+fmt(mean,2))+rows([
   ["عدد القيم",fmt(arr.length)],["الوسيط",fmt(median,2)],
   ["المنوال",best>1?fmt(mode)+" (اتكرر "+fmt(best)+" مرة)":"لا يوجد تكرار"],
   ["أصغر قيمة",fmt(sorted[0])],["أكبر قيمة",fmt(sorted[sorted.length-1])],
   ["المدى",fmt(sorted[sorted.length-1]-sorted[0])],
   ["الانحراف المعياري للمجتمع (كل القيم)",fmt(Math.sqrt(variance),2)],
   ["الانحراف المعياري للعينة (n-1)",fmt(Math.sqrt(sampleVariance),2)]])
   +note("لو الأرقام دي كل المجتمع استخدم الأول، ولو عينة منه استخدم التاني.");}},
{id:"quadratic",cat:"advanced",title:"حل المعادلة التربيعية",desc:"حل أي معادلة من الدرجة الثانية ax² + bx + c = 0 بخطوات واضحة.",kw:"معادلة تربيعية حل جذور رياضيات",
 fields:[F.n("a","معامل x² (a)"),F.n("b","معامل x (b)"),F.n("c","الحد الثابت (c)")],
 run:function(v){var a=need(num(v.a),"a"),b=need(num(v.b),"b"),c=need(num(v.c),"c");
  if(a===0)throw "معامل x² ما ينفعش يكون صفر في معادلة تربيعية.";
  var disc=b*b-4*a*c;
  var steps=[["المعادلة",fmt(a)+"x² + "+fmt(b)+"x + "+fmt(c)+" = 0"],
   ["المميز Δ = b² - 4ac","("+fmt(b)+")² - 4×("+fmt(a)+")×("+fmt(c)+") = "+fmt(disc)]];
  if(disc<0)return big("لا توجد حلول حقيقية")+rows(steps)
    +note("المميز سالب، فالجذور مركبة (فيها جزء تخيلي √"+fmt(-disc)+"i).");
  var sq=Math.sqrt(disc),r1=(-b+sq)/(2*a),r2=(-b-sq)/(2*a);
  steps.push(["√Δ",fmt(sq,4)]);
  steps.push(["x = (-b ± √Δ) ÷ 2a","("+fmt(-b)+" ± "+fmt(sq,4)+") ÷ "+fmt(2*a)]);
  return big(disc===0?"حل وحيد: x = "+fmt(r1,4):"x₁ = "+fmt(r1,4)+" ، x₂ = "+fmt(r2,4))
   +rows(steps);}},
{id:"baseconv",cat:"advanced",title:"تحويل أنظمة العد",desc:"حوّل بين العشري والثنائي والثماني والست عشري.",kw:"ثنائي ست عشري binary hex تحويل ارقام",
 fields:[F.t("value","الرقم","255"),F.s("from","من نظام",[["10","عشري"],["2","ثنائي"],["8","ثماني"],["16","ست عشري"]])],
 run:function(v){var raw=(v.value||"").trim();
  if(!raw)throw "دخّل الرقم الأول.";
  var base=parseInt(v.from,10);
  var digits="0123456789abcdef".slice(0,base);
  var body=raw.replace(/^-/,"").toLowerCase();
  if(!body||body.split("").some(function(ch){return digits.indexOf(ch)<0;}))
    throw "الرقم مش صحيح في النظام المختار — راجع الأرقام المسموحة فيه.";
  var neg=raw.charAt(0)==="-",n=0n,B=BigInt(base);
  body.split("").forEach(function(ch){n=n*B+BigInt(digits.indexOf(ch));});
  if(neg)n=-n;
  var dec=n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,",");
  return big("العشري: "+dec)+rows([
   ["ثنائي",n.toString(2)],["ثماني",n.toString(8)],["ست عشري",n.toString(16).toUpperCase()]])
   +note("الحساب بدقة كاملة مهما كبر الرقم (من غير فقد دقة فوق 2^53).");}},
{id:"extract",cat:"text",hot:1,title:"استخراج إيميلات وأرقام وروابط من نص",desc:"الصق أي نص طويل واستخرج منه الإيميلات وأرقام الموبايل والروابط من غير تكرار.",kw:"استخراج ايميلات ارقام موبايل روابط نص بيانات",
 fields:[F.ta("text","النص","الصق النص هنا…")],
 run:function(v){var t=v.text||"";if(!t.trim())throw "الصق النص الأول.";
  function uniq(arr){return Array.from(new Set(arr||[]));}
  var emails=uniq(t.match(/[\w.+-]+@[\w-]+\.[\w.]+/g));
  var phones=uniq(t.match(/(?:\+?20)?01[0125]\d{8}/g));
  var urls=uniq(t.match(/https?:\/\/[^\s"'<>]+/g));
  function block(title,arr){return "<h3 style='margin:14px 0 6px'>"+title+" ("+fmt(arr.length)+")</h3>"
    +(arr.length?'<div class="out-text" dir="ltr" style="text-align:left">'+esc(arr.join("\n"))+"</div>":note("لا يوجد"));}
  return big("لقينا "+fmt(emails.length+phones.length+urls.length)+" عنصر")
   +block("الإيميلات",emails)+block("أرقام الموبايل",phones)+block("الروابط",urls);}},
{id:"sortlines",cat:"text",title:"ترتيب السطور وإزالة التكرار",desc:"رتّب أي قائمة أبجدياً أو رقمياً أو بالطول، وشيل المكرر منها.",kw:"ترتيب سطور قائمة ابجدي ازالة تكرار فرز",
 fields:[F.ta("text","القائمة (كل عنصر في سطر)",""),
  F.s("mode","طريقة الترتيب",[["az","أبجدي تصاعدي"],["za","أبجدي تنازلي"],["num","رقمي تصاعدي"],["len","حسب الطول"],["shuffle","خلط عشوائي"]]),
  F.s("dedup","إزالة المكرر؟",[["1","أيوه"],["0","لا"]])],
 run:function(v){var lines=(v.text||"").split("\n").map(function(s){return s.trim();}).filter(Boolean);
  if(!lines.length)throw "دخّل القائمة الأول.";
  if(v.dedup==="1")lines=Array.from(new Set(lines));
  if(v.mode==="az")lines.sort(function(a,b){return a.localeCompare(b,"ar");});
  else if(v.mode==="za")lines.sort(function(a,b){return b.localeCompare(a,"ar");});
  else if(v.mode==="num")lines.sort(function(a,b){return (num(a)||0)-(num(b)||0);});
  else if(v.mode==="len")lines.sort(function(a,b){return a.length-b.length;});
  else for(var i=lines.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=lines[i];lines[i]=lines[j];lines[j]=tmp;}
  return big(fmt(lines.length)+" عنصر بعد المعالجة")
   +'<div class="out-text">'+esc(lines.join("\n"))+"</div>";}},
{id:"csvjson",cat:"data",title:"تحويل CSV إلى JSON والعكس",desc:"حوّل بيانات CSV لJSON جاهز للبرمجة، أو العكس، من غير ما ترفع ملفات.",kw:"csv json تحويل بيانات برمجة",
 fields:[F.s("mode","اتجاه التحويل",[["csv2json","CSV إلى JSON"],["json2csv","JSON إلى CSV"]]),
  F.ta("data","البيانات","name,age,city\nAhmed,30,Cairo\nSara,25,Giza")],
 run:function(v){var t=(v.data||"").trim();if(!t)throw "الصق البيانات الأول.";
  if(v.mode==="csv2json"){
    var lines=t.split(/\r?\n/).filter(function(l){return l.trim();});
    var head=lines[0].split(",").map(function(s){return s.trim();});
    var arr=lines.slice(1).map(function(l){var cells=l.split(",");var o={};
      head.forEach(function(h,i){var val=(cells[i]||"").trim();
        o[h]=val!==""&&!isNaN(Number(val))?Number(val):val;});return o;});
    return big(fmt(arr.length)+" سجل")
      +'<div class="out-text" dir="ltr" style="text-align:left">'+esc(JSON.stringify(arr,null,2))+"</div>";}
  var parsed;try{parsed=JSON.parse(t);}catch(e){throw "الـJSON المدخل مش صحيح الصياغة.";}
  if(!Array.isArray(parsed)||!parsed.length)throw "لازم JSON يكون قائمة سجلات [ {...}, {...} ].";
  var keys=Object.keys(parsed[0]);
  var csv=[keys.join(",")].concat(parsed.map(function(o){
    return keys.map(function(k){return o[k]===undefined?"":String(o[k]);}).join(",");})).join("\n");
  return big(fmt(parsed.length)+" سجل")
    +'<div class="out-text" dir="ltr" style="text-align:left">'+esc(csv)+"</div>";}},
{id:"paint",cat:"advanced",title:"حاسبة كمية الدهان للحوائط",desc:"احسب لترات الدهان وعدد العبوات اللازمة لأي غرفة قبل ما تشتري.",kw:"دهان بوية حوائط كمية لتر غرفة تشطيب",
 fields:[F.n("length","طول الغرفة (متر)"),F.n("width","عرض الغرفة (متر)"),Object.assign(F.n("height","ارتفاع السقف (متر)","","3"),{adv:1}),
  Object.assign(F.n("coats","عدد الأوجه","","2"),{adv:1}),Object.assign(F.n("coverage","تغطية اللتر الواحد (م²)","","10"),{adv:1})],
 run:function(v){var l=pos(num(v.length),"الطول"),w=pos(num(v.width),"العرض"),h=num(v.height);if(h===null)h=3;
  var coats=num(v.coats);if(coats===null)coats=2;var cov=num(v.coverage);if(cov===null)cov=10;
  if(l<=0||w<=0||h<=0||coats<=0||cov<=0)throw "الأبعاد وعدد الأوجه والتغطية لازم يكونوا أكبر من صفر.";
  var walls=2*(l+w)*h,liters=walls*coats/cov;
  return big("محتاج حوالي "+fmt(liters,1)+" لتر دهان")+rows([
   ["مساحة الحوائط",fmt(walls,1)+" م²"],
   ["عبوات 9 لتر",fmt(Math.ceil(liters/9))+" عبوة"],
   ["عبوات 3 لتر",fmt(Math.ceil(liters/3))+" عبوة"]])
   +note("من غير خصم الشبابيك والأبواب، ففيه هامش أمان بسيط. راجع تغطية المنتج على العبوة.");}},
{id:"tiles",cat:"advanced",title:"حاسبة السيراميك والبلاط",desc:"احسب عدد البلاطات والكراتين اللازمة لأي أرضية أو حمام مع نسبة هالك.",kw:"سيراميك بلاط كراتين ارضية حمام تشطيب",
 fields:[F.n("area","المساحة (م²)"),F.n("tw","عرض البلاطة (سم)"),F.n("th","طول البلاطة (سم)"),
  Object.assign(F.n("waste","نسبة هالك %","","10"),{adv:1}),Object.assign(F.n("perbox","عدد البلاطات في الكرتونة (اختياري)"),{adv:1})],
 run:function(v){var a=pos(num(v.area),"المساحة"),tw=need(num(v.tw),"عرض البلاطة"),th=need(num(v.th),"طول البلاطة");
  if(tw<=0||th<=0)throw "مقاس البلاطة لازم يكون أكبر من صفر.";
  if(a<=0)throw "المساحة لازم تكون أكبر من صفر.";
   var tileArea=tw*th/10000,waste=num(v.waste);if(waste===null)waste=10;
   if(waste<0||waste>100)throw "نسبة الهالك لازم تكون بين 0 و100%.";
  var count=Math.ceil(a*(1+waste/100)/tileArea);
  var r=[["مساحة البلاطة الواحدة",fmt(tileArea,3)+" م²"]];
  var per=num(v.perbox);
  if(per!==null&&per<=0)throw "عدد البلاطات في الكرتونة لازم يكون أكبر من صفر، أو سيبه فاضي.";
  if(per&&per>0)r.push(["عدد الكراتين",fmt(Math.ceil(count/per))+" كرتونة"]);
  return big("محتاج "+fmt(count)+" بلاطة")+rows(r)
   +note("شامل نسبة الهالك للقص والكسر. اشتري كرتونة زيادة من نفس التشغيلة احتياطي.");}},
{id:"invoice",cat:"business",title:"مولد فاتورة بسيطة",desc:"اعمل فاتورة مرتبة ببنود وضريبة وخصم، جاهزة للنسخ والطباعة والإرسال.",kw:"فاتورة invoice بنود ضريبة خصم تجارة",
 fields:[F.t("seller","اسم المحل / الشركة",""),F.t("client","اسم العميل",""),
  F.ta("items","البنود: كل سطر «الصنف ثم الكمية ثم السعر»","خدمة تصميم 1 1500\nطباعة 100 5"),
  Object.assign(F.n("tax","ضريبة %","","0"),{adv:1}),Object.assign(F.n("discount","خصم %","","0"),{adv:1})],
 run:function(v){var lines=(v.items||"").split("\n").map(function(s){return s.trim();}).filter(Boolean);
  if(!lines.length)throw "دخّل بند واحد على الأقل.";
  var subtotal=0,rowsHtml=[];
  lines.forEach(function(l,i){var p=l.split(/\s+/);
    if(p.length<3)throw "السطر رقم "+(i+1)+" مش مظبوط: الصنف ثم الكمية ثم السعر.";
    var price=num(p[p.length-1]),qty=num(p[p.length-2]),name=p.slice(0,-2).join(" ");
    if(price===null||qty===null)throw "الكمية والسعر في السطر رقم "+(i+1)+" لازم يكونوا أرقام.";
    subtotal+=qty*price;
    rowsHtml.push([esc(name)+" × "+fmt(qty),fmt(qty*price)+" جنيه"]);});
  var disc=subtotal*(num(v.discount)||0)/100;
  var tax=(subtotal-disc)*(num(v.tax)||0)/100;
  var total=subtotal-disc+tax;
  var head=(v.seller?"<b>"+esc(v.seller)+"</b><br>":"")+(v.client?"العميل: "+esc(v.client)+"<br>":"")
    +"التاريخ: "+new Date().toLocaleDateString("ar-EG-u-nu-latn");
  rowsHtml.push(["المجموع قبل الضريبة والخصم",fmt(subtotal)+" جنيه"]);
  if(disc)rowsHtml.push(["الخصم","-"+fmt(disc)+" جنيه"]);
  if(tax)rowsHtml.push(["الضريبة",fmt(tax)+" جنيه"]);
  return '<div class="note" style="margin:0 0 10px">'+head+"</div>"
    +big("الإجمالي المستحق: "+fmt(total)+" جنيه")+rows(rowsHtml)+printBtn();}}
);
function tafqeet(n){
  if(n===0)return "صفر";
  var ones=["","واحد","اثنان","ثلاثة","أربعة","خمسة","ستة","سبعة","ثمانية","تسعة","عشرة",
    "أحد عشر","اثنا عشر","ثلاثة عشر","أربعة عشر","خمسة عشر","ستة عشر","سبعة عشر","ثمانية عشر","تسعة عشر"];
  var tens=["","","عشرون","ثلاثون","أربعون","خمسون","ستون","سبعون","ثمانون","تسعون"];
  var hundreds=["","مائة","مائتان","ثلاثمائة","أربعمائة","خمسمائة","ستمائة","سبعمائة","ثمانمائة","تسعمائة"];
  function under1000(x){
    var parts=[],h=Math.floor(x/100),r=x%100;
    if(h)parts.push(hundreds[h]);
    if(r<20){if(r)parts.push(ones[r]);}
    else{var t=Math.floor(r/10),o=r%10;
      if(o)parts.push(ones[o]+" و"+tens[t]);else parts.push(tens[t]);}
    return parts.join(" و");
  }
  var scales=[["",""],["ألف","ألفان","آلاف"],["مليون","مليونان","ملايين"],["مليار","ملياران","مليارات"]];
  var groups=[],i=0;
  while(n>0){var g=n%1000;n=Math.floor(n/1000);
    if(g){
      if(i===0)groups.unshift(under1000(g));
      else if(g===1)groups.unshift(scales[i][0]);
      else if(g===2)groups.unshift(scales[i][1]);
      else if(g>=3&&g<=10)groups.unshift(under1000(g)+" "+scales[i][2]);
      else groups.unshift(under1000(g)+" "+scales[i][0]);
    }
    i++;}
  return groups.join(" و");
}


/* ===== Smart Tools Hub expansion: run-only tools ===== */
registerTools(
/* --- money (halal) --- */
{id:"vat",cat:"money",fresh:1,title:"حاسبة ضريبة القيمة المضافة",desc:"أضف الضريبة على أي سعر أو استخرجها من سعر شامل، بأي نسبة تدخلها.",kw:"ضريبة قيمة مضافة vat فاتورة سعر شامل",
 fields:[F.n("amount","المبلغ (جنيه)"),F.n("rate","نسبة الضريبة %","","14"),F.s("mode","الحساب",[["add","المبلغ قبل الضريبة، أضفها"],["extract","المبلغ شامل الضريبة، استخرجها"]])],
 run:function(v){var a=pos(num(v.amount),"المبلغ"),r=pos(num(v.rate),"النسبة");if(r>100)throw "نسبة الضريبة ما ينفعش تعدي 100%.";
  if(v.mode==="add"){var tax=a*r/100;return big("الإجمالي شامل الضريبة: "+fmt(a+tax)+" جنيه")+rows([["قبل الضريبة",fmt(a)+" جنيه"],["قيمة الضريبة",fmt(tax)+" جنيه"]]);}
  var net=a/(1+r/100);return big("قبل الضريبة: "+fmt(net)+" جنيه")+rows([["قيمة الضريبة داخل السعر",fmt(a-net)+" جنيه"],["شامل الضريبة",fmt(a)+" جنيه"]]);}},
{id:"goldcalc",cat:"money",fresh:1,hot:1,title:"حاسبة سعر الذهب والمصنعية",desc:"احسب سعر قطعة ذهب بأي عيار من سعر جرام عيار 21، مع المصنعية والدمغة.",kw:"ذهب عيار 21 18 24 مصنعية سعر جرام شبكة",
 fields:[F.n("grams","الوزن (جرام)"),F.s("karat","العيار",[["21","عيار 21"],["18","عيار 18"],["24","عيار 24"],["22","عيار 22"]]),
  F.n("price21","سعر جرام عيار 21 اليوم (جنيه)"),F.n("making","مصنعية ودمغة للجرام (جنيه)","","0")],
 run:function(v){var g=pos(num(v.grams),"الوزن"),p=need(num(v.price21),"سعر الجرام"),k=parseInt(v.karat,10),mk=num(v.making)||0;
  var gram=p*k/21,gold=g*gram,total=gold+g*mk;
  return big("إجمالي السعر: "+fmt(total)+" جنيه")+rows([["سعر جرام عيار "+k,fmt(gram)+" جنيه"],["قيمة الذهب بدون مصنعية",fmt(gold)+" جنيه"],["إجمالي المصنعية والدمغة",fmt(g*mk)+" جنيه"]])
   +note("سعر الجرام من إدخالك، فخده من مصدر موثوق في نفس اليوم.");}},
{id:"inflation",cat:"money",fresh:1,title:"حاسبة التضخم والقوة الشرائية",desc:"اعرف فلوسك هتشتري إيه بعد سنين لو التضخم استمر بنسبة معينة، والعكس.",kw:"تضخم قوة شرائية قيمة فلوس غلاء",
 fields:[F.n("amount","المبلغ (جنيه)"),F.n("rate","معدل التضخم السنوي %"),F.n("years","عدد السنين")],
 run:function(v){var a=pos(num(v.amount),"المبلغ"),r=pos(num(v.rate),"التضخم"),y=need(num(v.years),"السنين");
   if(a<=0)throw "المبلغ لازم يكون أكبر من صفر.";
   if(y<0)throw "عدد السنين ما ينفعش يكون سالب.";
  var future=a*Math.pow(1+r/100,y),power=a/Math.pow(1+r/100,y);
  return big("بعد "+fmt(y)+" سنة هتحتاج "+fmt(future)+" جنيه عشان تشتري اللي بـ"+fmt(a)+" النهارده")
   +rows([["القوة الشرائية الحقيقية لمبلغك وقتها (بقيمة النهارده)",fmt(power)+" جنيه"],["نسبة فقدان القيمة",fmt((1-power/a)*100,1)+"%"]])
   +note("تقدير بافتراض معدل تضخم ثابت، وهو افتراض تبسيطي.");}},
{id:"endservice",cat:"money",fresh:1,title:"حاسبة مكافأة نهاية الخدمة",desc:"تقدير مكافأتك من آخر أجر وسنين الخدمة، بمعامل شهور تحدده حسب عقدك وقانون بلدك.",kw:"نهاية خدمة مكافأة تقاعد استقالة سنين خدمة",
 fields:[F.n("salary","آخر أجر شهري شامل (جنيه)"),F.n("years","سنين الخدمة"),F.n("monthsPerYear","شهور مكافأة عن كل سنة (حسب عقدك)","","1"),F.n("extraMonths","شهور إضافية من العقد (اختياري)","","0")],
 run:function(v){var s=pos(num(v.salary),"الأجر"),y=pos(num(v.years),"السنين"),m=num(v.monthsPerYear)||1,ex=num(v.extraMonths)||0;
  var total=s*(y*m+ex);
  return big("مكافأة نهاية الخدمة التقديرية: "+fmt(total)+" جنيه")+rows([["إجمالي شهور المكافأة",fmt(y*m+ex,1)+" شهر"],["أجر السنة",fmt(s*12)+" جنيه"]])
   +note("تقدير حسابي بالمعامل اللي دخلته، مش فتوى قانونية. الاستحقاق الفعلي بيختلف حسب القانون وسبب انتهاء الخدمة والعقد.");}},
{id:"shipping",cat:"money",fresh:1,title:"حاسبة تكلفة الشحن",desc:"احسب شحن أي طرد بالوزن الفعلي والحجمي وسعر الكيلو اللي تدخله من شركة الشحن.",kw:"شحن طرد وزن حجمي كيلو توصيل",
 fields:[F.n("weight","الوزن الفعلي (كجم)"),F.n("l","الطول (سم)"),F.n("w","العرض (سم)"),F.n("h","الارتفاع (سم)"),
  F.n("perkg","سعر الكيلو عند شركة الشحن (جنيه)"),Object.assign(F.n("base","رسوم ثابتة / حد أدنى (جنيه)","","0"),{adv:1})],
 run:function(v){var wt=pos(num(v.weight),"الوزن");
  if(wt<=0)throw "الوزن لازم يكون أكبر من صفر.";
  var dl=num(v.l),dw=num(v.w),dh=num(v.h);
  if((dl!==null&&dl<0)||(dw!==null&&dw<0)||(dh!==null&&dh<0))throw "أبعاد الطرد ما ينفعش تكون سالبة.";
  var vol=(dl||0)*(dw||0)*(dh||0)/5000;
  var chargeable=Math.max(wt,vol),per=need(num(v.perkg),"سعر الكيلو"),base=num(v.base);if(base===null)base=0;
  if(per<0||base<0)throw "سعر الكيلو والرسوم ما ينفعوش يكونوا سالبين.";
  var cost=Math.max(base,chargeable*per);
  return big("تكلفة الشحن التقديرية: "+fmt(cost)+" جنيه")+rows([["الوزن الحجمي",fmt(vol,2)+" كجم"],["الوزن المحاسَب عليه",fmt(chargeable,2)+" كجم"]])
   +note("الوزن الحجمي = الطول×العرض×الارتفاع÷5000، وشركات الشحن بتحاسب على الأكبر بينه وبين الفعلي غالباً.");}},
{id:"fuelcost",cat:"money",fresh:1,title:"حاسبة تكلفة المشوار والبنزين",desc:"احسب تكلفة أي مشوار بالعربية من المسافة واستهلاك البنزين وسعر اللتر، وقسّمها على الركاب.",kw:"بنزين مشوار سفر عربية تكلفة لتر استهلاك وقود طريق",
 fields:[F.n("km","المسافة (كيلومتر)"),F.n("per100","استهلاك العربية (لتر لكل 100 كم)","","8"),F.n("price","سعر لتر البنزين (جنيه)"),Object.assign(F.n("people","عدد الركاب للمشاركة (اختياري)","","1"),{adv:1}),F.s("roundtrip","المشوار",[["one","ذهاب فقط"],["round","ذهاب وعودة"]])],
 run:function(v){var km=pos(num(v.km),"المسافة"),per=need(num(v.per100),"الاستهلاك"),p=need(num(v.price),"سعر اللتر"),people=Math.max(1,num(v.people)||1);
  if(per<=0)throw "استهلاك البنزين لازم يكون أكبر من صفر.";
  var dist=v.roundtrip==="round"?km*2:km;
  var liters=dist*per/100,cost=liters*p;
  return big("تكلفة المشوار: "+fmt(cost)+" جنيه")+rows([["المسافة المحسوبة",fmt(dist)+" كم"],["البنزين المطلوب",fmt(liters,1)+" لتر"],
   ["تكلفة الكيلومتر",fmt(cost/dist,2)+" جنيه"],["نصيب كل راكب ("+fmt(people)+")",fmt(cost/people)+" جنيه"]])
   +note("الاستهلاك الفعلي بيختلف حسب الزحمة والتكييف وحالة العربية؛ دخّل متوسط استهلاك عربيتك.");}},
{id:"travel",cat:"money",fresh:1,title:"حاسبة ميزانية السفر",desc:"احسب تكلفة رحلة كاملة: مواصلات وإقامة وأكل وأنشطة، للفرد وللمجموعة.",kw:"سفر رحلة ميزانية فندق طيران اجازة",
 fields:[F.n("transport","مواصلات وطيران للفرد","","0"),F.n("hotel","إقامة الليلة","","0"),F.n("nights","عدد الليالي","","1"),
  F.n("daily","أكل ومصروف يومي للفرد","","0"),F.n("activities","أنشطة وتسوق للفرد","","0"),F.n("people","عدد المسافرين","","1")],
 run:function(v){var tr=num(v.transport)||0,hotel=(num(v.hotel)||0)*(num(v.nights)||1),daily=(num(v.daily)||0)*(num(v.nights)||1),
  act=num(v.activities)||0,people=Math.max(1,num(v.people)||1);
  var per=tr+daily+act,total=per*people+hotel;
  return big("إجمالي الرحلة: "+fmt(total)+" جنيه")+rows([["الإقامة كلها",fmt(hotel)+" جنيه"],["تكلفة الفرد بدون إقامة",fmt(per)+" جنيه"],["متوسط الفرد شامل الإقامة",fmt(total/people)+" جنيه"]]);}},
{id:"productcost",cat:"money",fresh:1,title:"حاسبة تكلفة المنتج",desc:"اجمع خامات وتغليف وشحن وعمولات، واعرف تكلفة الوحدة وسعر بيع بهامشك.",kw:"تكلفة منتج خامات تغليف عمولة سعر بيع مشروع",
 fields:[F.n("materials","خامات الوحدة (جنيه)"),Object.assign(F.n("pack","تغليف الوحدة (جنيه)","","0"),{adv:1}),Object.assign(F.n("ship","شحن وتوصيل للوحدة (جنيه)","","0"),{adv:1}),
  Object.assign(F.n("fees","عمولات ورسوم للوحدة (جنيه)","","0"),{adv:1}),F.n("margin","هامش ربح مستهدف % من سعر البيع","","30")],
 run:function(v){var cost=(num(v.materials)||0)+(num(v.pack)||0)+(num(v.ship)||0)+(num(v.fees)||0),m=num(v.margin)||0;
  if(cost<=0)throw "دخّل تكلفة خامات الوحدة على الأقل عشان نحسب تكلفة المنتج.";
  if(m<0||m>=100)throw "الهامش لازم يكون بين 0 وأقل من 100%.";
  var price=m===0?cost:cost/(1-m/100);
  return big("تكلفة الوحدة: "+fmt(cost)+" جنيه")+rows([["سعر بيع بهامش "+fmt(m)+"%",fmt(price)+" جنيه"],["ربح الوحدة",fmt(price-cost)+" جنيه"]]);}},
{id:"unitprice",cat:"money",fresh:1,title:"مقارنة سعر الوحدة",desc:"قارن منتجين بأحجام مختلفة واعرف الأوفر في سعر الجرام أو اللتر أو القطعة.",kw:"مقارنة سعر وحدة اوفر حجم عبوة سوبر ماركت",
 fields:[F.n("p1","سعر المنتج الأول"),F.n("q1","كمية الأول (جرام/مل/قطعة)"),F.n("p2","سعر المنتج الثاني"),F.n("q2","كمية الثاني")],
 run:function(v){var p1=pos(num(v.p1),"سعر الأول"),q1=need(num(v.q1),"كمية الأول"),p2=pos(num(v.p2),"سعر الثاني"),q2=need(num(v.q2),"كمية الثاني");
  if(q1<=0||q2<=0)throw "الكمية لازم تكون أكبر من صفر.";
  var u1=p1/q1,u2=p2/q2,better=u1<u2?"الأول":u2<u1?"الثاني":"الاتنين زي بعض";
  return big("الأوفر: المنتج "+better)+rows([["سعر وحدة الأول",fmt(u1,3)+" جنيه"],["سعر وحدة الثاني",fmt(u2,3)+" جنيه"],["نسبة الفرق",fmt(Math.abs(u1-u2)/Math.max(u1,u2)*100,1)+"%"]]);}},
/* --- text --- */
{id:"summarize",cat:"text",fresh:1,hot:1,title:"تلخيص النصوص الاستخراجي",desc:"لخّص أي مقال طويل باختيار أهم جمله تلقائياً على جهازك، من غير ما النص يطلع برّه.",kw:"تلخيص نص مقال ملخص دراسة",
 fields:[F.ta("text","النص الطويل","الصق النص هنا…"),F.n("count","عدد جمل الملخص","","5")],
 run:function(v){var t=(v.text||"").trim();if(t.length<200)throw "النص قصير، التلخيص بيشتغل أحسن على نصوص أطول من 200 حرف.";
  var sentences=t.replace(/\s+/g," ").split(/(?<=[.!؟?。])\s+/).filter(function(s){return s.trim().length>15;});
  if(sentences.length<3)throw "مش قادرين نقسّم النص لجمل كفاية، جرّب نص فيه علامات ترقيم.";
  var freq={};t.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu," ").split(/\s+/).forEach(function(w){if(w.length>3)freq[w]=(freq[w]||0)+1;});
  var scored=sentences.map(function(s,i){var words=s.toLowerCase().split(/\s+/);
    var score=words.reduce(function(sum,w){return sum+(freq[w.replace(/[^\p{L}\p{N}]/gu,"")]||0);},0)/Math.max(1,words.length);
    return{s:s,i:i,score:score*(i<3?1.3:1)};});
  var n=Math.min(sentences.length,Math.max(1,Math.round(num(v.count)||5)));
  var picked=scored.slice().sort(function(a,b){return b.score-a.score;}).slice(0,n).sort(function(a,b){return a.i-b.i;});
  return big("الملخص في "+fmt(n)+" جمل")+'<div class="out-text">'+esc(picked.map(function(p){return p.s.trim();}).join(" "))+"</div>"
   +note("تلخيص استخراجي بيختار أهم جمل النص الأصلية زي ما هي، فهو أمين للمصدر لكنه مش إعادة صياغة.");}},
{id:"comparetext",cat:"text",fresh:1,title:"مقارنة نصين وإظهار الفروق",desc:"قارن نسختين من أي نص أو عقد أو كود، وشوف السطور المضافة والمحذوفة.",kw:"مقارنة نصوص فروق نسختين عقد diff",
 fields:[F.ta("a","النص الأول",""),F.ta("b","النص الثاني","")],
 run:function(v){var a=(v.a||"").split("\n"),b=(v.b||"").split("\n");
  if(!v.a&&!v.b)throw "دخّل النصين الأول.";
  var setA={},setB={};a.forEach(function(l){setA[l.trim()]=1;});b.forEach(function(l){setB[l.trim()]=1;});
  var added=b.filter(function(l){return l.trim()&&!setA[l.trim()];});
  var removed=a.filter(function(l){return l.trim()&&!setB[l.trim()];});
  var same=a.filter(function(l){return l.trim()&&setB[l.trim()];}).length;
  function block(title,arr,color){return "<h3 style='margin:14px 0 6px;color:"+color+"'>"+title+" ("+fmt(arr.length)+")</h3>"
    +(arr.length?'<div class="out-text">'+esc(arr.slice(0,100).join("\n"))+"</div>":note("لا يوجد"));}
  return big(fmt(same)+" سطر مشترك، "+fmt(added.length)+" مضاف، "+fmt(removed.length)+" محذوف")
   +block("سطور جديدة في النص الثاني",added,"var(--ok)")+block("سطور اتشالت من النص الأول",removed,"var(--danger)");}},
{id:"findreplace",cat:"text",fresh:1,title:"بحث واستبدال متقدم",desc:"استبدل أي كلمة أو نمط Regex في نص طويل، مع عدّ مرات الاستبدال.",kw:"بحث استبدال regex نص تعديل",
 fields:[F.ta("text","النص",""),F.t("find","ابحث عن",""),F.t("replace","استبدل بـ",""),
  F.s("mode","نوع البحث",[["plain","نص عادي"],["regex","نمط Regex"]])],
 run:function(v){var t=v.text||"";if(!t)throw "دخّل النص الأول.";
  if(!v.find)throw "دخّل اللي بتدوّر عليه.";
  var pattern;
  if(v.mode==="regex"){try{pattern=new RegExp(v.find,"g");}catch(e){throw "نمط الـRegex مش صحيح، راجع الأقواس والرموز وجرّب تاني.";}}
  else pattern=new RegExp(v.find.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"g");
  var count=(t.match(pattern)||[]).length;
  var out=t.replace(pattern,v.replace||"");
  return big("اتعمل "+fmt(count)+" استبدال")+'<div class="out-text">'+esc(out)+"</div>";}},
{id:"arabicfix",cat:"text",fresh:1,title:"توحيد وتنظيف الكتابة العربية",desc:"وحّد الهمزات والتاء المربوطة والألف المقصورة، وشيل التشكيل والتطويل من أي نص أو قائمة أسماء.",kw:"توحيد عربي همزة تاء مربوطة تشكيل اسماء تنظيف",
 fields:[F.ta("text","النص أو قائمة الأسماء",""),F.s("level","درجة التوحيد",[["light","خفيف: تشكيل وتطويل ومسافات"],["full","كامل: همزات وتاء مربوطة وألف مقصورة كمان"]])],
 run:function(v){var t=v.text||"";if(!t.trim())throw "دخّل النص الأول.";
  var out=t.replace(/[\u064B-\u0652\u0640]/g,"").replace(/[ \t]+/g," ");
  if(v.level==="full")out=out.replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي");
  return big("النص بعد التوحيد")+'<div class="out-text">'+esc(out.trim())+"</div>"
   +note("التوحيد الكامل مفيد لمطابقة الأسماء والبحث، لكنه بيغيّر الإملاء الرسمي، فما تستخدموش في مستندات رسمية.");}},
{id:"namesplit",cat:"text",fresh:1,title:"تقسيم الاسم الكامل",desc:"قسّم أي اسم كامل لاسم أول وأب وجد ولقب، أو قائمة أسماء كاملة مرة واحدة.",kw:"تقسيم اسم كامل اول لقب عائلة بيانات",
 fields:[F.ta("names","الأسماء (كل اسم في سطر)","محمد أحمد علي حسن\nسارة محمود إبراهيم")],
 run:function(v){var lines=(v.names||"").split("\n").map(function(s){return s.trim();}).filter(Boolean);
  if(!lines.length)throw "دخّل اسم واحد على الأقل.";
  var out=lines.map(function(name){var p=name.split(/\s+/);
    return [esc(name),"الأول: "+esc(p[0]||"—")+" | الأب: "+esc(p[1]||"—")+" | الجد: "+esc(p[2]||"—")+" | اللقب: "+esc(p.slice(3).join(" ")||p[p.length-1]||"—")];});
  return big(fmt(lines.length)+" اسم اتقسّم")+rows(out);}},
{id:"numerals",cat:"text",fresh:1,title:"تحويل الأرقام العربية والإنجليزية",desc:"حوّل ٠١٢٣ إلى 0123 والعكس داخل أي نص، من غير ما باقي النص يتأثر.",kw:"ارقام عربية انجليزية تحويل ٠١٢٣",
 fields:[F.ta("text","النص",""),F.s("dir","الاتجاه",[["toEn","عربي ٠١٢٣ ← إنجليزي 0123"],["toAr","إنجليزي 0123 ← عربي ٠١٢٣"]])],
 run:function(v){var t=v.text||"";if(!t)throw "دخّل النص الأول.";
  var ar="٠١٢٣٤٥٦٧٨٩",out;
  if(v.dir==="toEn")out=t.replace(/[٠-٩]/g,function(d){return ar.indexOf(d);});
  else out=t.replace(/[0-9]/g,function(d){return ar[parseInt(d,10)];});
  return big("النص بعد التحويل")+'<div class="out-text">'+esc(out)+"</div>";}},
{id:"passcheck",cat:"text",fresh:1,title:"فحص قوة كلمة السر",desc:"قيّم قوة كلمة سرك على جهازك من غير ما تتبعت لأي مكان، مع نصايح تقوية.",kw:"قوة كلمة سر باسورد امان فحص",
 fields:[{k:"pass",label:"كلمة السر (مش هتطلع من جهازك)",type:"password",ph:"اكتبها هنا والقوة هتظهر وانت بتكتب"}],
 run:function(v){var p=v.pass||"";if(!p)throw "دخّل كلمة السر الأول.";
  var pool=0,tips=[];
  if(/[a-z]/.test(p))pool+=26;else tips.push("ضيف حروف صغيرة");
  if(/[A-Z]/.test(p))pool+=26;else tips.push("ضيف حروف كبيرة");
  if(/\d/.test(p))pool+=10;else tips.push("ضيف أرقام");
  if(/[^A-Za-z0-9]/.test(p))pool+=32;else tips.push("ضيف رموز زي !@#");
  if(p.length<12)tips.push("طوّلها لـ12 حرف على الأقل");
  if(/(.)\1\1/.test(p))tips.push("تجنب تكرار نفس الحرف 3 مرات");
  if(/123|abc|password|qwerty/i.test(p))tips.push("تجنب التسلسلات والكلمات المشهورة");
  var bits=Math.round(p.length*Math.log2(Math.max(pool,2)));
  var level=bits<40?"ضعيفة":bits<60?"متوسطة":bits<80?"قوية":"قوية جداً";
  return big("قوتها: "+level+" ("+fmt(bits)+" بت)")+rows([["الطول",fmt(p.length)+" حرف"],["أنواع الحروف المستخدمة",fmt(pool)+" رمز ممكن"]])
   +(tips.length?note("عشان تقوّيها: "+tips.join("، ")+"."):note("ممتازة، حافظ عليها وما تكررهاش في حسابات تانية."));}},

);

registerTools(
/* --- web & dev --- */
{id:"seometa",cat:"web",fresh:1,title:"مولّد وسوم SEO والمشاركة",desc:"اعمل وسوم العنوان والوصف وOpen Graph جاهزة للنسخ في أي صفحة.",kw:"seo meta وصف عنوان open graph موقع",
 fields:[F.t("title","عنوان الصفحة",""),F.ta("desc","وصف الصفحة (150-160 حرف)",""),F.t("url","رابط الصفحة","https://"),Object.assign(F.t("image","رابط صورة المشاركة (اختياري)",""),{adv:1})],
 run:function(v){if(!v.title)throw "دخّل عنوان الصفحة.";
  var code="<title>"+esc(v.title)+"</title>\n"
   +'<meta name="description" content="'+esc(v.desc||"")+'">\n'
   +'<meta property="og:title" content="'+esc(v.title)+'">\n'
   +'<meta property="og:description" content="'+esc(v.desc||"")+'">\n'
   +'<meta property="og:type" content="website">\n'
   +(v.url?'<meta property="og:url" content="'+esc(v.url)+'">\n':"")
   +(v.image?'<meta property="og:image" content="'+esc(v.image)+'">\n':"")
   +'<meta name="twitter:card" content="summary_large_image">';
  var warns=[];
  if(v.title.length>60)warns.push("العنوان أطول من 60 حرف وممكن يتقص في نتائج البحث");
  if((v.desc||"").length>160)warns.push("الوصف أطول من 160 حرف");
  if((v.desc||"").length<70)warns.push("الوصف قصير، 120-160 حرف أحسن");
  return big("الكود جاهز للنسخ")+'<div class="out-text" dir="ltr" style="text-align:left">'+esc(code)+"</div>"
   +(warns.length?note("ملحوظات: "+warns.join("؛ ")+"."):"");}},
{id:"robotsgen",cat:"web",fresh:1,title:"مولّد Robots.txt وSitemap",desc:"اعمل ملف robots.txt وsitemap.xml أساسيين لموقعك من قائمة روابطك.",kw:"robots sitemap موقع جوجل فهرسة",
 fields:[F.t("domain","دومين موقعك","https://example.com"),F.ta("urls","روابط الصفحات (كل رابط في سطر)","https://example.com/\nhttps://example.com/about"),
  Object.assign(F.ta("disallow","مسارات ممنوعة من الفهرسة (اختياري، كل مسار في سطر)","/admin/"),{adv:1})],
 run:function(v){var domain=(v.domain||"").trim().replace(/\/$/,"");
  if(!/^https?:\/\//.test(domain))throw "دخّل الدومين بصيغة https://example.com";
  var urls=(v.urls||"").split("\n").map(function(s){return s.trim();}).filter(Boolean);
  if(!urls.length)urls=[domain+"/"];
  var dis=(v.disallow||"").split("\n").map(function(s){return s.trim();}).filter(Boolean);
  var robots="User-agent: *\n"+(dis.length?dis.map(function(d){return "Disallow: "+d;}).join("\n"):"Allow: /")
   +"\n\nSitemap: "+domain+"/sitemap.xml";
  var sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
   +urls.map(function(u){return "  <url><loc>"+esc(u)+"</loc></url>";}).join("\n")+"\n</urlset>";
  return big("ملفين جاهزين")+"<h3 style='margin:12px 0 6px'>robots.txt</h3>"
   +'<div class="out-text" dir="ltr" style="text-align:left">'+esc(robots)+"</div>"
   +"<h3 style='margin:14px 0 6px'>sitemap.xml</h3>"
   +'<div class="out-text" dir="ltr" style="text-align:left">'+esc(sitemap)+"</div>"
   +note("انسخ كل ملف في ملف بنفس الاسم في جذر موقعك. ما حطيناش lastmod لأن تاريخ تعديل كل صفحة الحقيقي عندك أنت — تاريخ وهمي بيضر ثقة محركات البحث في الملف.");}},
{id:"schemagen",cat:"web",fresh:1,title:"مولّد Schema Markup",desc:"اعمل بيانات منظمة JSON-LD لنشاطك أو أسئلة شائعة تساعد جوجل يفهم صفحتك.",kw:"schema json-ld بيانات منظمة جوجل seo",
 fields:[F.s("type","النوع",[["business","نشاط تجاري محلي"],["faq","أسئلة شائعة FAQ"],["article","مقال"]]),
  F.t("name","اسم النشاط / عنوان المقال",""),Object.assign(F.t("phone","التليفون (للنشاط)",""),{adv:1}),Object.assign(F.t("city","المدينة (للنشاط)",""),{adv:1}),
  F.ta("faq","الأسئلة: كل سطر «السؤال | الإجابة»","")],
 run:function(v){var obj;
  if(v.type==="faq"){var lines=(v.faq||"").split("\n").map(function(s){return s.trim();}).filter(Boolean);
   if(!lines.length)throw "دخّل سؤال واحد على الأقل بصيغة: السؤال | الإجابة";
   obj={"@context":"https://schema.org","@type":"FAQPage","mainEntity":lines.map(function(l){
     var p=l.split("|");return{"@type":"Question","name":(p[0]||"").trim(),
     "acceptedAnswer":{"@type":"Answer","text":(p[1]||"").trim()}};})};}
  else if(v.type==="article"){if(!v.name)throw "دخّل عنوان المقال.";
   obj={"@context":"https://schema.org","@type":"Article","headline":v.name,
    "datePublished":new Date().toISOString().slice(0,10)};}
  else{if(!v.name)throw "دخّل اسم النشاط.";
   obj={"@context":"https://schema.org","@type":"LocalBusiness","name":v.name};
   if(v.phone)obj.telephone=v.phone;
   if(v.city)obj.address={"@type":"PostalAddress","addressLocality":v.city};}
  var code='<script type="application/ld+json">\n'+JSON.stringify(obj,null,2)+"\n<\/script>";
  return big("كود Schema جاهز")+'<div class="out-text" dir="ltr" style="text-align:left">'+esc(code)+"</div>"
   +note("حطه في آخر صفحة HTML قبل إغلاق body، وتأكد إن البيانات مطابقة للي ظاهر فعلاً في الصفحة.");}},
{id:"utmbuilder",cat:"web",fresh:1,title:"منشئ روابط UTM للحملات",desc:"ابني روابط تتبع للإعلانات والمنشورات عشان تعرف الزيارات جت منين.",kw:"utm رابط حملة اعلان تتبع تسويق",
 fields:[F.t("url","رابط الصفحة","https://"),F.t("source","المصدر","facebook"),F.t("medium","الوسيلة","post"),F.t("campaign","اسم الحملة","")],
 run:function(v){var url=(v.url||"").trim();
  if(!/^https?:\/\//.test(url))throw "دخّل رابط صحيح بيبدأ بـ https://";
  var params=[];
  if(v.source)params.push("utm_source="+encodeURIComponent(v.source.trim()));
  if(v.medium)params.push("utm_medium="+encodeURIComponent(v.medium.trim()));
  if(v.campaign)params.push("utm_campaign="+encodeURIComponent(v.campaign.trim()));
  var hashAt=url.indexOf("#"),base=hashAt>-1?url.slice(0,hashAt):url,frag=hashAt>-1?url.slice(hashAt):"";
  var full=params.length?base+(base.indexOf("?")>-1?"&":"?")+params.join("&")+frag:url;
  return big("رابط الحملة جاهز")+'<div class="out-text" dir="ltr" style="text-align:left">'+esc(full)+"</div>";}},
{id:"walink",cat:"web",fresh:1,hot:1,title:"منشئ رابط واتساب مباشر",desc:"اعمل رابط wa.me برقمك ورسالة جاهزة تحطه في صفحتك أو إعلانك.",kw:"واتساب رابط مباشر wa.me رسالة جاهزة",
 fields:[F.t("phone","رقم الموبايل بكود الدولة","2010xxxxxxxx"),F.ta("msg","رسالة جاهزة (اختياري)","أهلاً، عايز أستفسر عن…")],
 run:function(v){var digits=(v.phone||"").replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d);}).replace(/[^\d]/g,"");
  if(digits.indexOf("00")===0)digits=digits.slice(2);
  if(digits.charAt(0)==="0")throw "الرقم ده شكله محلي بيبدأ بصفر، ورابط wa.me لازم يكون بكود الدولة من غير الصفر الأول — مثال مصر: 2010xxxxxxxx بدل 010xxxxxxxx.";
  if(digits.length<10||digits.length>15)throw "دخّل رقم صحيح بكود الدولة (10 لـ15 رقم)، مثال مصر: 2010xxxxxxxx";
  var link="https://wa.me/"+digits+((v.msg||"").trim()?"?text="+encodeURIComponent(v.msg.trim()):"");
  return big("رابط الواتساب جاهز")+'<div class="out-text" dir="ltr" style="text-align:left">'+esc(link)+"</div>"
   +note("انسخه وحطه في أي مكان، واللي يدوس عليه هيفتح محادثة معاك على طول.");}},
{id:"urlcheck",cat:"web",fresh:1,title:"فحص الروابط المشبوهة",desc:"حلّل شكل أي رابط قبل ما تدوس عليه: نطاقات مقلدة، روابط مختصرة، وعلامات تصيّد.",kw:"رابط مشبوه تصيد فحص امان لينك",
 fields:[F.t("url","الرابط اللي عايز تفحصه","https://")],
 run:function(v){var raw=(v.url||"").trim();if(!raw)throw "دخّل الرابط الأول.";
  var u;try{u=new URL(raw.indexOf("://")>-1?raw:"https://"+raw);}catch(e){throw "الرابط ده مش مفهوم الصياغة.";}
  var flags=[],score=0,host=u.hostname.toLowerCase();
  /* نطاقات رسمية معروفة: وجود كلمات زي accounts/login فيها طبيعي مش علامة تصيّد */
  var official=["google.com","youtube.com","microsoft.com","live.com","apple.com","facebook.com","instagram.com","meta.com","whatsapp.com","amazon.com","paypal.com","netflix.com","gov.eg","edu.eg"];
  var isOfficial=official.some(function(d){return host===d||host.endsWith("."+d);});
  /* كشف انتحال علامات: اسم علامة داخل النطاق لكن النطاق نفسه مش الرسمي */
  var brands={google:"google.com",youtube:"youtube.com",facebook:"facebook.com",instagram:"instagram.com",whatsapp:"whatsapp.com",paypal:"paypal.com",amazon:"amazon.com",microsoft:"microsoft.com",apple:"apple.com",netflix:"netflix.com",vodafone:null,orange:null,etisalat:null};
  var norm=host.replace(/0/g,"o").replace(/1/g,"l").replace(/3/g,"e").replace(/4/g,"a").replace(/5/g,"s");
  Object.keys(brands).forEach(function(b){
    var dom=brands[b];
    if(norm.indexOf(b)>-1&&!(dom&&(host===dom||host.endsWith("."+dom)))){
      flags.push("اسم «"+b+"» ظاهر في النطاق لكنه مش النطاق الرسمي — انتحال محتمل");score+=4;
    }});
  if(u.protocol!=="https:"){flags.push("مش بيستخدم HTTPS");score+=2;}
  if(/^\d+\.\d+\.\d+\.\d+$/.test(host)){flags.push("بيستخدم رقم IP بدل اسم موقع");score+=3;}
  if(host.indexOf("xn--")>-1){flags.push("نطاق مشفر Punycode ممكن يقلد اسم موقع معروف");score+=3;}
  if(u.username||raw.split("/")[2]&&raw.split("/")[2].indexOf("@")>-1){flags.push("فيه علامة @ قبل النطاق ممكن تخفي الوجهة الحقيقية");score+=3;}
  var shorteners=["bit.ly","tinyurl.com","t.co","goo.gl","rb.gy","cutt.ly","shorturl.at"];
  if(shorteners.indexOf(host)>-1){flags.push("رابط مختصر، الوجهة الحقيقية مش باينة");score+=2;}
  if(!isOfficial&&host.split(".").length>4){flags.push("نطاقات فرعية كتير بشكل مريب");score+=1;}
  if(!isOfficial&&/(login|verify|secure|account|update|confirm|free|prize|winner)/.test(host)){flags.push("كلمات استعجال/تحقق في اسم النطاق");score+=2;}
  if(!isOfficial&&host.length>35){flags.push("اسم نطاق طويل بشكل غير معتاد");score+=1;}
  if(!isOfficial&&/(login|verify|password|otp|bank)/i.test(u.pathname)&&score>0){flags.push("صفحة حساسة (دخول/تحقق) على نطاق فيه مؤشرات تانية");score+=1;}
  var level=isOfficial&&score===0?"نطاق رسمي معروف — لا مؤشرات شكلية"
    :score===0?"لا مؤشرات تصيّد شكلية":score<=2?"مؤشرات بسيطة — خد بالك":score<=4?"مؤشرات مشبوهة":"مؤشرات قوية — ما تدوسش";
  return big("التقييم الإرشادي: "+level)+rows([["النطاق الحقيقي",host],["البروتوكول",u.protocol.replace(":","")]])
   +(flags.length?note("المؤشرات اللي لقيناها: "+flags.join("؛ ")+"."):note("ما لقيناش مؤشرات تصيّد شكلية في شكل الرابط."))
   +note("ده فحص شكلي إرشادي على جهازك، مش حكم قاطع ولا ضمان أمان: رابط شكله سليم ممكن يكون ضار، والعكس. ما تدخلش بياناتك أو كلمات سرك إلا في الموقع الرسمي اللي كاتبه بنفسك أو من تطبيقه الرسمي.");}},
{id:"colorconv",cat:"web",fresh:1,title:"محول الألوان HEX وRGB وHSL",desc:"حوّل أي لون بين الصيغ واعمل درجات فاتحة وغامقة منه للتصميم.",kw:"الوان hex rgb hsl تصميم كود لون",
 fields:[F.t("color","اللون بصيغة HEX","#0b6e5d")],
 run:function(v){var c=(v.color||"").trim().replace("#","");
  if(/^[0-9a-fA-F]{3}$/.test(c))c=c.split("").map(function(x){return x+x;}).join("");
  if(!/^[0-9a-fA-F]{6}$/.test(c))throw "دخّل لون HEX صحيح زي #0b6e5d";
  var r=parseInt(c.slice(0,2),16),g=parseInt(c.slice(2,4),16),b=parseInt(c.slice(4,6),16);
  var mx=Math.max(r,g,b)/255,mn=Math.min(r,g,b)/255,l=(mx+mn)/2,d=mx-mn,h=0,s=0;
  if(d){s=l>0.5?d/(2-mx-mn):d/(mx+mn);
   var rr=r/255,gg=g/255,bb=b/255;
   if(mx===rr)h=((gg-bb)/d+(gg<bb?6:0));else if(mx===gg)h=(bb-rr)/d+2;else h=(rr-gg)/d+4;h*=60;}
  function shade(f){function ch(x){return Math.round(Math.min(255,Math.max(0,x*f))).toString(16).padStart(2,"0");}
   return "#"+ch(r)+ch(g)+ch(b);}
  function tint(f){function ch(x){return Math.round(x+(255-x)*f).toString(16).padStart(2,"0");}
   return "#"+ch(r)+ch(g)+ch(b);}
  var swatches=[tint(.75),tint(.5),tint(.25),"#"+c.toLowerCase(),shade(.75),shade(.5),shade(.3)];
  return big("#"+c.toUpperCase())
   +'<div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0">'
   +swatches.map(function(s2){return '<div style="flex:1;min-width:64px;text-align:center"><div style="height:52px;border-radius:10px;background:'+s2+';border:1px solid var(--line)"></div><small dir="ltr">'+s2+"</small></div>";}).join("")+"</div>"
   +rows([["RGB","rgb("+r+", "+g+", "+b+")"],["HSL","hsl("+Math.round(h)+", "+Math.round(s*100)+"%, "+Math.round(l*100)+"%)"]]);}},
{id:"jsonfmt",cat:"web",fresh:1,title:"تنسيق وفحص JSON",desc:"نسّق أي JSON واكتشف أخطاء صياغته، أو ضغطه في سطر واحد.",kw:"json تنسيق فحص برمجة api",
 fields:[F.ta("data","بيانات JSON",""),F.s("mode","العملية",[["pretty","تنسيق مقروء"],["min","ضغط في سطر"]])],
 run:function(v){var t=(v.data||"").trim();if(!t)throw "الصق الـJSON الأول.";
  var parsed;try{parsed=JSON.parse(t);}catch(e){
    var posM=/position (\d+)/.exec(e.message||"");
    throw "الـJSON فيه خطأ صياغة"+(posM?" حوالين الحرف رقم "+fmt(Number(posM[1])+1):"")+" — راجع الفواصل والأقواس وعلامات التنصيص المزدوجة حوالين المفاتيح والقيم النصية.";}
  var out=v.mode==="min"?JSON.stringify(parsed):JSON.stringify(parsed,null,2);
  var kind=parsed===null?"قيمة فارغة (null)":Array.isArray(parsed)?"قائمة فيها "+fmt(parsed.length)+" عنصر"
    :typeof parsed==="object"?"كائن فيه "+fmt(Object.keys(parsed).length)+" مفتاح"
    :"قيمة واحدة ("+(typeof parsed==="string"?"نص":typeof parsed==="number"?"رقم":"قيمة منطقية")+")";
  return big("JSON سليم: "+kind)+'<div class="out-text" dir="ltr" style="text-align:left">'+esc(out)+"</div>";}},
{id:"base64tool",cat:"web",fresh:1,title:"تشفير وفك Base64 وURL",desc:"حوّل أي نص عربي أو إنجليزي لـBase64 أو ترميز روابط، والعكس.",kw:"base64 url encode decode ترميز تشفير نص",
 fields:[F.ta("text","النص",""),F.s("mode","العملية",[["b64e","نص ← Base64"],["b64d","Base64 ← نص"],["urle","نص ← ترميز رابط"],["urld","ترميز رابط ← نص"]])],
 run:function(v){var t=v.text||"";if(!t)throw "دخّل النص الأول.";
  var out;
  try{
   if(v.mode==="b64e")out=btoa(unescape(encodeURIComponent(t)));
   else if(v.mode==="b64d")out=decodeURIComponent(escape(atob(t.trim())));
   else if(v.mode==="urle")out=encodeURIComponent(t);
   else out=decodeURIComponent(t.trim());
  }catch(e){throw "المدخل مش صالح للعملية دي، راجعه وجرّب تاني.";}
  return big("النتيجة")+'<div class="out-text" dir="ltr" style="text-align:left">'+esc(out)+"</div>"
   +note("Base64 ترميز مش تشفير حماية، أي حد يقدر يفكه.");}},
{id:"regextest",cat:"web",fresh:1,title:"اختبار Regex",desc:"جرّب أي نمط تعبير نمطي على نص وشوف كل المطابقات ومجموعاتها.",kw:"regex تعبير نمطي اختبار مطابقة برمجة",
 fields:[F.t("pattern","النمط","\\d+"),F.ta("text","النص للاختبار","")],
 run:function(v){if(!v.pattern)throw "دخّل النمط الأول.";
  var re;try{re=new RegExp(v.pattern,"g");}catch(e){throw "النمط مش صحيح: "+e.message;}
  var text=v.text||"",lines=[],m,guard=0;
  while((m=re.exec(text))!==null&&lines.length<100&&guard++<10000){
    var line=m[0];
    if(m.length>1)line+="  ←  "+m.slice(1).map(function(g,i){return "$"+(i+1)+"="+(g===undefined?"(فارغة)":g);}).join(" ، ");
    if(m.groups)line+="  ←  "+Object.keys(m.groups).map(function(k){return k+"="+(m.groups[k]===undefined?"(فارغة)":m.groups[k]);}).join(" ، ");
    lines.push(line);
    if(m[0]==="")re.lastIndex++;
  }
  return big(fmt(lines.length)+" مطابقة"+(lines.length>=100?" (أول 100)":""))
   +(lines.length?'<div class="out-text" dir="ltr" style="text-align:left">'+esc(lines.join("\n"))+"</div>":note("النمط ما طابقش حاجة في النص."));}},
{id:"mdhtml",cat:"web",fresh:1,title:"تحويل Markdown إلى HTML",desc:"حوّل ماركداون أساسي (عناوين، قوائم مرقمة ونقطية، روابط وصور، اقتباس، عريض ومائل ومشطوب) لكود HTML — مش دعم كامل لجداول Markdown أو HTML المضمّن.",kw:"markdown html تحويل نشر مدونة",
 fields:[F.ta("text","نص Markdown","# عنوان\n\nفقرة فيها **كلام مهم** و[رابط](https://example.com)\n\n- عنصر أول\n- عنصر تاني")],
 run:function(v){var t=v.text||"";if(!t.trim())throw "دخّل نص الماركداون.";
  function inline(s){return esc(s)
    .replace(/!\[([^\]]*)\]\((https?:[^)\s]+)\)/g,'<img src="$2" alt="$1">')
    .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
    .replace(/~~([^~]+)~~/g,"<del>$1</del>")
    .replace(/\*([^*]+)\*/g,"<em>$1</em>")
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2">$1</a>')
    .replace(/`([^`]+)`/g,"<code>$1</code>");}
  var out=[],listType=null;
  function closeList(){if(listType){out.push("</"+listType+">");listType=null;}}
  t.split("\n").forEach(function(line){
   var l=line.trim(),om=/^\d+[.)] /.test(l);
   if(/^- /.test(l)||om){
     var want=om?"ol":"ul";
     if(listType!==want){closeList();out.push("<"+want+">");listType=want;}
     out.push("<li>"+inline(l.replace(/^(- |\d+[.)] )/,""))+"</li>");return;}
   closeList();
   var hm=/^(#{1,6}) /.exec(l);
   if(hm)out.push("<h"+hm[1].length+">"+inline(l.slice(hm[1].length+1))+"</h"+hm[1].length+">");
   else if(/^(---+|\*\*\*+)$/.test(l))out.push("<hr>");
   else if(/^> /.test(l))out.push("<blockquote>"+inline(l.slice(2))+"</blockquote>");
   else if(l)out.push("<p>"+inline(l)+"</p>");});
  closeList();
  var html=out.join("\n");
  return big("كود HTML جاهز")+'<div class="out-text" dir="ltr" style="text-align:left">'+esc(html)+"</div>"
   +"<h3 style='margin:14px 0 6px'>المعاينة</h3>"+html;}},
/* --- study --- */
{id:"flashcards",cat:"study",fresh:1,title:"منشئ بطاقات مراجعة Flashcards",desc:"حوّل أسئلة وإجاباتك لبطاقات مراجعة مرتبة للنسخ أو الطباعة من ملف.",kw:"فلاش كارد بطاقات مراجعة مذاكرة حفظ",
 fields:[F.ta("lines","كل بطاقة في سطر: السؤال | الإجابة","عاصمة مصر | القاهرة\nأكبر كوكب | المشتري")],
 run:function(v){var cards=(v.lines||"").split("\n").map(function(s){return s.trim();}).filter(Boolean)
   .map(function(l){var p=l.split("|");return{q:(p[0]||"").trim(),a:(p[1]||"").trim()};})
   .filter(function(c){return c.q&&c.a;});
  if(!cards.length)throw "دخّل بطاقة واحدة على الأقل بصيغة: السؤال | الإجابة";
  var html=cards.map(function(c,i){
   return '<div style="border:1.5px solid var(--line);border-radius:12px;padding:14px;margin-bottom:10px;background:var(--surface)">'
    +"<b>"+fmt(i+1)+". "+esc(c.q)+"</b><div style='color:var(--brand);font-weight:700;margin-top:6px'>"+esc(c.a)+"</div></div>";}).join("");
  return big(fmt(cards.length)+" بطاقة مراجعة")+html
   +note("انسخ النتيجة من زرار النسخ، أو صوّر الشاشة. راجع البطاقات على فترات متباعدة عشان تثبت.");}},
{id:"examgen",cat:"study",fresh:1,title:"منشئ امتحان اختيار من متعدد",desc:"حوّل أسئلتك وإجاباتها لامتحان اختيارات مخلوطة مع مفتاح إجابة منفصل.",kw:"امتحان اسئلة اختيار متعدد اختبار مدرس",
 fields:[F.ta("lines","كل سؤال في سطر: السؤال | الإجابة الصحيحة","عاصمة فرنسا | باريس\n2+2 | 4\nأكبر محيط | الهادئ\nرمز الماء | H2O")],
 run:function(v){var items=(v.lines||"").split("\n").map(function(s){return s.trim();}).filter(Boolean)
   .map(function(l){var p=l.split("|");return{q:(p[0]||"").trim(),a:(p[1]||"").trim()};})
   .filter(function(c){return c.q&&c.a;});
  if(items.length<4)throw "محتاج 4 أسئلة على الأقل عشان نعمل اختيارات من إجاباتهم.";
  function shuffle(arr){arr=arr.slice();for(var i=arr.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=arr[i];arr[i]=arr[j];arr[j]=t;}return arr;}
  var letters=["أ","ب","ج","د"],key=[];
  var body=shuffle(items).map(function(item,i){
   var wrong=shuffle(items.filter(function(x){return x.a!==item.a;})).slice(0,3).map(function(x){return x.a;});
   var opts=shuffle(wrong.concat([item.a]));
   key.push(fmt(i+1)+": "+letters[opts.indexOf(item.a)]);
   return "<p><b>"+fmt(i+1)+". "+esc(item.q)+"</b><br>"
    +opts.map(function(o,j){return letters[j]+") "+esc(o);}).join(" &nbsp;&nbsp; ")+"</p>";}).join("");
  return big("امتحان من "+fmt(items.length)+" سؤال")+'<div class="out-text">'+body.replace(/<[^>]+>/g,function(t){return t==="<br>"?"\n":"";})+"</div>"
   +note("مفتاح الإجابة: "+key.join("، "));}},
{id:"studyplan",cat:"study",fresh:1,title:"منشئ جدول مذاكرة",desc:"وزّع موادك على أيامك المتاحة حسب صعوبتها، بجدول يومي واضح.",kw:"جدول مذاكرة خطة دراسة امتحانات تنظيم وقت",
 fields:[F.ta("subjects","المواد: كل سطر «المادة ثم ساعاتها الكلية»","رياضيات 20\nفيزياء 15\nإنجليزي 10"),
  F.n("days","عدد الأيام المتاحة"),Object.assign(F.n("hoursPerDay","ساعات مذاكرة في اليوم","","4"),{adv:1})],
 run:function(v){var subs=(v.subjects||"").split("\n").map(function(s){return s.trim();}).filter(Boolean)
   .map(function(l,i){var p=l.split(/\s+/);var h=num(p[p.length-1]);
     if(h===null)throw "السطر رقم "+(i+1)+" لازم ينتهي بعدد ساعات المادة.";
     return{name:p.slice(0,-1).join(" ")||("مادة "+(i+1)),hours:h,left:h};});
  if(!subs.length)throw "دخّل مادة واحدة على الأقل.";
  var days=Math.round(need(num(v.days),"عدد الأيام")),perDay=num(v.hoursPerDay)||4;
  if(days<1||perDay<=0)throw "الأيام والساعات لازم يكونوا أكبر من صفر.";
  var total=subs.reduce(function(s,x){return s+x.hours;},0),capacity=days*perDay;
  var plan=[],idx=0;
  for(var d=1;d<=days;d++){var today=[],budget=perDay,guard=0;
   while(budget>0.01&&guard<20){guard++;
    var cur=subs[idx%subs.length];
    if(cur.left<=0.01){idx++;if(subs.every(function(s){return s.left<=0.01;}))break;continue;}
    var take=Math.min(cur.left,budget,2);
    today.push(esc(cur.name)+" "+fmt(take,1)+"س");cur.left-=take;budget-=take;idx++;}
   if(today.length)plan.push(["اليوم "+fmt(d),today.join(" + ")]);}
  return big(capacity>=total?"الخطة تكفي: "+fmt(total)+" ساعة في "+fmt(days)+" يوم"
    :"الوقت مش كافي: محتاج "+fmt(total)+" ساعة ومتاح "+fmt(capacity)+" بس")
   +rows(plan.slice(0,31))
   +note("الجلسة الواحدة ساعتين بالكتير مع بريك بينها. لو الوقت ناقص زوّد ساعات اليوم أو قلّل ساعات المواد الأقل أهمية.");}},
/* --- business --- */
{id:"cvanalyze",cat:"business",fresh:1,hot:1,title:"تحليل السيرة الذاتية وATS",desc:"الصق سيرتك ووصف الوظيفة، واعرف نسبة تطابق الكلمات المفتاحية ونواقص سيرتك.",kw:"تحليل سيرة ذاتية ats وظيفة كلمات مفتاحية cv",
 fields:[F.ta("cv","نص سيرتك الذاتية","الصق نص السيرة هنا…"),Object.assign(F.ta("job","وصف الوظيفة (اختياري)","الصق إعلان الوظيفة هنا…"),{adv:1})],
 run:function(v){var cv=(v.cv||"").trim();
  if(cv.length<100)throw "الصق نص سيرة أطول شوية عشان التحليل يبقى مفيد.";
  var checks=[],score=0;
  function check(ok,label,pts){checks.push([label,ok?"موجود ✓":"ناقص"]);if(ok)score+=pts;}
  check(/[\w.+-]+@[\w-]+\.[\w.]+/.test(cv),"بريد إلكتروني",10);
  check(/(?:\+?20)?01[0125]\d{8}|\+?\d[\d\s-]{8,}\d/.test(cv),"رقم تليفون",10);
  check(/خبر|experience/i.test(cv),"قسم خبرات",15);
  check(/تعليم|جامعة|بكالوريوس|education|degree/i.test(cv),"قسم تعليم",10);
  check(/مهارات|skills/i.test(cv),"قسم مهارات",15);
  check(/\d+\s*%|\d+\s*(جنيه|عميل|مشروع|سنة|شهر)/.test(cv),"إنجازات بأرقام",15);
  var words=cv.split(/\s+/).length;
  check(words>=250&&words<=900,"طول مناسب (250-900 كلمة)",10);
  check(/linkedin|github|behance/i.test(cv),"رابط مهني",5);
  var out=big("درجة اكتمال السيرة: "+fmt(score)+"%")+rows(checks.concat([["عدد الكلمات",fmt(words)]]));
  var job=(v.job||"").trim();
  if(job){
   var stop={};["في","من","إلى","على","أن","ما","لا","هو","هي","مع","عن","the","and","for","with","you","are","will","our","this","that"].forEach(function(w){stop[w]=1;});
   var jobWords={};job.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu," ").split(/\s+/)
    .forEach(function(w){if(w.length>3&&!stop[w])jobWords[w]=(jobWords[w]||0)+1;});
   var keywords=Object.keys(jobWords).sort(function(a,b){return jobWords[b]-jobWords[a];}).slice(0,30);
   var cvLow=cv.toLowerCase();
   var found=keywords.filter(function(k){return cvLow.indexOf(k)>-1;});
   var missing=keywords.filter(function(k){return cvLow.indexOf(k)===-1;});
   out+=rows([["تطابق كلمات الوظيفة",fmt(keywords.length?found.length/keywords.length*100:0)+"% ("+fmt(found.length)+" من "+fmt(keywords.length)+")"]])
    +(missing.length?note("كلمات من الإعلان مش في سيرتك، ضيف اللي ينطبق عليك فعلاً منها: "+missing.slice(0,15).join("، ")+"."):"");
  }
  return out+note("تحليل قواعد وكلمات على جهازك، مش نموذج ذكاء اصطناعي. ما تضيفش مهارة مش عندك عشان تعدي الفلتر.");}},
{id:"coverletter",cat:"business",fresh:1,title:"منشئ خطاب تقديم Cover Letter",desc:"اعمل خطاب تقديم مهني مرتبط بالوظيفة والشركة من بياناتك في ثواني.",kw:"خطاب تقديم cover letter وظيفة تقديم عمل",
 fields:[F.t("name","اسمك",""),F.t("job","الوظيفة المتقدم لها",""),F.t("company","اسم الشركة",""),
  F.ta("exp","أهم خبراتك في سطرين",""),Object.assign(F.t("skills","أهم 3 مهارات",""),{adv:1})],
 run:function(v){if(!v.name||!v.job)throw "دخّل اسمك والوظيفة على الأقل.";
  var company=v.company||"شركتكم الموقرة";
  var letter="السادة إدارة التوظيف في "+company+"،\n\n"
   +"أتقدم بطلب شغل وظيفة «"+v.job+"» المعلن عنها، وأنا "+v.name+".\n\n"
   +((v.exp||"").trim()?"خلال خبرتي العملية، "+v.exp.trim()+"\n\n":"")
   +((v.skills||"").trim()?"وأمتلك مهارات قوية في "+v.skills.trim()+"، وأحرص على تطويرها باستمرار بما يخدم أهداف العمل.\n\n":"")
   +"أرحب بفرصة مناقشة كيف يمكنني الإسهام في فريقكم خلال مقابلة شخصية، وأشكركم على وقتكم واهتمامكم.\n\n"
   +"مع خالص التقدير،\n"+v.name;
  return big("خطاب التقديم جاهز")+'<div class="out-text">'+esc(letter)+"</div>"
   +note("راجعه وعدّل أي جملة عشان تبقى بصوتك قبل الإرسال.");}},
{id:"letters",cat:"business",fresh:1,title:"منشئ الخطابات والإقرارات الرسمية",desc:"قوالب جاهزة: طلب إجازة، استقالة، شكوى، إقرار وتعهد، ببياناتك.",kw:"خطاب رسمي طلب اجازة استقالة شكوى اقرار تعهد نموذج",
 fields:[F.s("type","نوع المستند",[["leave","طلب إجازة"],["resign","استقالة"],["complaint","شكوى رسمية"],["pledge","إقرار وتعهد"]]),
  F.t("name","اسمك بالكامل",""),F.t("to","موجه إلى (مدير/جهة)",""),F.ta("details","التفاصيل (السبب، المدة، الموضوع)",""),Object.assign(F.t("idnum","الرقم القومي (للإقرار، اختياري)",""),{adv:1})],
 run:function(v){if(!v.name)throw "دخّل اسمك على الأقل.";
  var today=new Date().toLocaleDateString("ar-EG-u-nu-latn",{day:"numeric",month:"long",year:"numeric"});
  var to=v.to||"السيد مدير الإدارة",details=(v.details||"").trim(),text="";
  if(v.type==="leave")text="السيد/ "+to+"،\nتحية طيبة وبعد،\n\nأتقدم أنا "+v.name+" بطلب إجازة "+(details||"")+"، وأتعهد بإنهاء مهامي الحالية وتسليمها قبل بدء الإجازة.\n\nوتفضلوا بقبول فائق الاحترام.\n"+v.name+"\nالتاريخ: "+today;
  else if(v.type==="resign")text="السيد/ "+to+"،\nتحية طيبة وبعد،\n\nأتقدم أنا "+v.name+" باستقالتي من عملي "+(details?"وذلك "+details:"")+"، مع استعدادي الكامل لتسليم مهامي خلال فترة الإشعار المتفق عليها.\n\nأشكركم على فترة العمل والدعم، وتفضلوا بقبول فائق الاحترام.\n"+v.name+"\nالتاريخ: "+today;
  else if(v.type==="complaint")text="السادة/ "+to+"،\nتحية طيبة وبعد،\n\nأتقدم أنا "+v.name+" بهذه الشكوى بشأن: "+(details||"……")+"\n\nوأرجو التكرم بفحص الموضوع واتخاذ اللازم، وإفادتي بالنتيجة.\n\nوتفضلوا بقبول فائق الاحترام.\n"+v.name+"\nالتاريخ: "+today;
  else text="إقرار وتعهد\n\nأقر أنا "+v.name+(v.idnum?"، الرقم القومي "+v.idnum:"")+"، بأنني "+(details||"……")+"، وأتعهد بالالتزام الكامل بما ورد في هذا الإقرار، وأتحمل المسؤولية عن أي إخلال به.\n\nالمقر بما فيه: "+v.name+"\nالتوقيع: …………………\nالتاريخ: "+today;
  return big("المستند جاهز")+'<div class="out-text">'+esc(text)+"</div>"
   +note("قالب استرشادي عام، راجعه قانونياً قبل استخدامه في أي التزام رسمي.");}},
{id:"quote",cat:"business",fresh:1,title:"منشئ عرض سعر",desc:"اعمل عرض سعر احترافي ببنود وصلاحية وشروط دفع، جاهز للنسخ والإرسال.",kw:"عرض سعر quotation عميل مشروع خدمات",
 fields:[F.t("from","اسمك / شركتك",""),F.t("client","اسم العميل",""),
  F.ta("items","البنود: كل سطر «البند ثم الكمية ثم السعر»","تصميم شعار 1 3000\nصفحات موقع 5 1000"),
  Object.assign(F.n("valid","صلاحية العرض (يوم)","","14"),{adv:1}),Object.assign(F.t("terms","شروط الدفع","50% مقدم و50% عند التسليم"),{adv:1})],
 run:function(v){var lines=(v.items||"").split("\n").map(function(s){return s.trim();}).filter(Boolean);
  if(!lines.length)throw "دخّل بند واحد على الأقل.";
  var total=0,rowsHtml=[];
  lines.forEach(function(l,i){var p=l.split(/\s+/);
   if(p.length<3)throw "السطر رقم "+(i+1)+" مش مظبوط: البند ثم الكمية ثم السعر.";
   var price=num(p[p.length-1]),qty=num(p[p.length-2]),name=p.slice(0,-2).join(" ");
   if(price===null||qty===null)throw "الكمية والسعر في السطر "+(i+1)+" لازم يكونوا أرقام.";
   total+=qty*price;rowsHtml.push([esc(name)+" × "+fmt(qty),fmt(qty*price)+" جنيه"]);});
  var head="عرض سعر"+(v.from?" من "+esc(v.from):"")+(v.client?" إلى "+esc(v.client):"")
   +"<br>التاريخ: "+new Date().toLocaleDateString("ar-EG-u-nu-latn")
   +" — صالح لمدة "+fmt(num(v.valid)||14)+" يوم";
  return '<div class="note" style="margin:0 0 10px">'+head+"</div>"
   +big("الإجمالي: "+fmt(total)+" جنيه")+rows(rowsHtml)
   +(v.terms?note("شروط الدفع: "+esc(v.terms)):"")+printBtn();}},
{id:"freelancerate",cat:"business",fresh:1,title:"حاسبة سعر ساعة العمل الحر",desc:"احسب أقل سعر ساعة يغطي مصاريفك وهدف دخلك حسب ساعاتك القابلة للفوترة.",kw:"عمل حر فريلانسر سعر ساعة تسعير خدمات",
 fields:[F.n("monthlyGoal","هدف دخلك الشهري الصافي (جنيه)"),Object.assign(F.n("expenses","مصاريف شهرية للشغل (جنيه)","","0"),{adv:1}),
  F.n("billable","ساعات قابلة للفوترة في الشهر","","80")],
 run:function(v){var goal=pos(num(v.monthlyGoal),"هدف الدخل"),exp=num(v.expenses);if(exp===null)exp=0;var hours=need(num(v.billable),"الساعات");
   if(goal<=0)throw "هدف الدخل لازم يكون أكبر من صفر.";
   if(exp<0)throw "المصاريف ما ينفعش تكون سالبة.";
  if(hours<=0)throw "الساعات لازم تكون أكبر من صفر.";
  var rate=(goal+exp)/hours;
  return big("أقل سعر ساعة: "+fmt(rate)+" جنيه")+rows([["سعر يوم عمل 6 ساعات",fmt(rate*6)+" جنيه"],["مشروع 20 ساعة",fmt(rate*20)+" جنيه"]])
   +note("الساعات القابلة للفوترة أقل من ساعات شغلك الكلية لأن فيها تسويق وإدارة ومراجعات.");}},
/* --- health/time/units/advanced --- */
{id:"pregnancy",cat:"health",fresh:1,hot:1,title:"حاسبة الحمل وموعد الولادة",desc:"احسبي أسبوع الحمل وموعد الولادة المتوقع من أول يوم لآخر دورة.",kw:"حمل ولادة اسبوع موعد متوقع حامل",
 fields:[F.d("lmp","أول يوم لآخر دورة شهرية")],
 run:function(v){if(!v.lmp)throw "اختاري تاريخ أول يوم لآخر دورة.";
  var start=new Date(v.lmp+"T00:00:00"),now=new Date();now.setHours(0,0,0,0);
  var days=Math.round((now-start)/864e5);
  if(days<0)throw "التاريخ ما ينفعش يكون في المستقبل.";
  if(days>320)throw "التاريخ بعيد قوي، راجعيه أو راجعي طبيبك.";
  var due=new Date(start.getTime()+280*864e5);
  var weeks=Math.floor(days/7),rem=days%7;
  var trimester=weeks<14?"الأول":weeks<28?"الثاني":"الثالث";
  return big("إنتِ في الأسبوع "+fmt(weeks+1)+" ("+fmt(weeks)+" أسبوع و"+fmt(rem)+" يوم)")
   +rows([["الثلث الحالي",trimester],
    ["موعد الولادة المتوقع",due.toLocaleDateString("ar-EG-u-nu-latn",{weekday:"long",day:"numeric",month:"long",year:"numeric"})],
    ["الأيام المتبقية تقريباً",fmt(Math.max(0,280-days))+" يوم"]])
   +note("حساب تقريبي بقاعدة 280 يوم، والمتابعة والسونار مع الطبيب هما الأساس.");}},
{id:"heartrate",cat:"health",fresh:1,title:"مناطق نبض القلب للتمرين",desc:"اعرف نبضك المستهدف لحرق الدهون واللياقة حسب سنك ونبض الراحة.",kw:"نبض قلب تمرين حرق دهون منطقة رياضة",
 fields:[F.n("age","السن"),Object.assign(F.n("rest","نبض الراحة (اختياري)","","70"),{adv:1})],
 run:function(v){var age=need(num(v.age),"السن"),rest=num(v.rest);if(rest===null)rest=70;
  if(age<10||age>100)throw "دخّل سن صحيح.";
  var max=220-age;
  if(rest<30||rest>120||rest>=max)throw "نبض الراحة لازم يكون بين 30 و120 وأقل من أقصى نبض تقديري ("+fmt(max)+").";
  var reserve=max-rest;
  function zone(a,b){return fmt(Math.round(rest+reserve*a))+" – "+fmt(Math.round(rest+reserve*b))+" نبضة/دقيقة";}
  return big("أقصى نبض تقديري: "+fmt(max)+" نبضة/دقيقة")+rows([
   ["إحماء 50-60%",zone(.5,.6)],["حرق دهون 60-70%",zone(.6,.7)],
   ["لياقة قلبية 70-80%",zone(.7,.8)],["أداء عالٍ 80-90%",zone(.8,.9)]])
   +note("تقدير عام بمعادلة كارفونن، ولو عندك حالة قلبية استشر طبيبك قبل التمرين الشديد.");}},
{id:"workdays",cat:"time",fresh:1,title:"حاسبة أيام العمل بين تاريخين",desc:"احسب أيام العمل الفعلية بين تاريخين بعد استبعاد الإجازات الأسبوعية.",kw:"ايام عمل دوام بين تاريخين اجازة اسبوعية",
 fields:[F.d("from","من تاريخ"),F.d("to","إلى تاريخ"),F.s("weekend","الإجازة الأسبوعية",[["fri-sat","الجمعة والسبت"],["sat-sun","السبت والأحد"],["fri","الجمعة فقط"]])],
 run:function(v){if(!v.from||!v.to)throw "اختار التاريخين.";
  var a=new Date(v.from+"T00:00:00"),b=new Date(v.to+"T00:00:00");
  if(b<a){var t=a;a=b;b=t;}
  var total=Math.round((b-a)/864e5)+1,work=0;
  var off=v.weekend==="fri-sat"?[5,6]:v.weekend==="sat-sun"?[6,0]:[5];
  for(var i=0;i<total;i++){var d=new Date(a.getTime()+i*864e5);
   if(off.indexOf(d.getDay())===-1)work++;}
  return big(fmt(work)+" يوم عمل")+rows([["إجمالي الأيام شاملة الطرفين",fmt(total)+" يوم"],["أيام الإجازة الأسبوعية",fmt(total-work)+" يوم"]])
   +note("مش شامل الإجازات الرسمية والأعياد.");}},
{id:"timezone",cat:"time",fresh:1,title:"محول فروق التوقيت بين المدن",desc:"اعرف الساعة دلوقتي في أهم المدن العربية والعالمية مقارنة بتوقيتك.",kw:"توقيت مدن فرق ساعة عالم القاهرة دبي",
 fields:[F.s("city","المدينة",[["Africa/Cairo","القاهرة"],["Asia/Riyadh","الرياض"],["Asia/Dubai","دبي"],["Asia/Kuwait","الكويت"],["Europe/London","لندن"],["Europe/Paris","باريس"],["America/New_York","نيويورك"],["Asia/Tokyo","طوكيو"]])],
 run:function(v){var now=new Date();
  function timeIn(tz){return new Intl.DateTimeFormat("ar-EG-u-nu-latn",{timeZone:tz,hour:"2-digit",minute:"2-digit",weekday:"long",day:"numeric",month:"long"}).format(now);}
  return big("الساعة في المدينة المختارة: "+timeIn(v.city))
   +rows([["توقيت جهازك الحالي",timeIn(Intl.DateTimeFormat().resolvedOptions().timeZone)]])
   +note("بيتحدث تلقائياً وانت فاتح الأداة، وبياخد التوقيت الصيفي في الاعتبار.");}},
{id:"cooking",cat:"units",fresh:1,title:"محول مقادير المطبخ",desc:"حوّل بين الأكواب والجرامات والملاعق لأشهر المكونات في الوصفات.",kw:"مقادير مطبخ اكواب جرام ملعقة وصفة دقيق سكر",
 fields:[F.s("item","المكون",[["flour","دقيق"],["sugar","سكر"],["rice","أرز"],["butter","زبدة"],["milk","لبن / ماء"],["cocoa","كاكاو"]]),
  F.n("cups","عدد الأكواب")],
 run:function(v){var perCup={flour:125,sugar:200,rice:185,butter:227,milk:240,cocoa:100};
  var cups=pos(num(v.cups),"الأكواب");
   if(cups<=0)throw "عدد الأكواب لازم يكون أكبر من صفر.";
   var grams=perCup[v.item]*cups;
  return big(fmt(cups)+" كوب = "+fmt(grams)+" جرام تقريباً")+rows([
   ["ملاعق كبيرة",fmt(cups*16)],["ملليلتر",fmt(cups*240)+" مل"]])
   +note("أوزان تقريبية لكوب معياري 240 مل، وبتختلف حسب طريقة الملء.");}},
{id:"fractions",cat:"advanced",fresh:1,title:"حاسبة الكسور",desc:"اجمع واطرح واضرب واقسم كسرين، مع التبسيط والصورة العشرية.",kw:"كسور جمع طرح ضرب قسمة تبسيط رياضيات",
 fields:[F.n("a","بسط الأول"),F.n("b","مقام الأول"),F.s("op","العملية",[["+","جمع +"],["-","طرح −"],["*","ضرب ×"],["/","قسمة ÷"]]),
  F.n("c","بسط الثاني"),F.n("d","مقام الثاني")],
 run:function(v){var a=need(num(v.a),"بسط الأول"),b=need(num(v.b),"مقام الأول"),c=need(num(v.c),"بسط الثاني"),d=need(num(v.d),"مقام الثاني");
  if([a,b,c,d].some(function(x){return !Number.isInteger(x);}))throw "البسط والمقام لازم يكونوا أعداد صحيحة.";
   if(b===0||d===0)throw "المقام ما ينفعش يكون صفر.";
  var n,den;
  if(v.op==="+"){n=a*d+c*b;den=b*d;}else if(v.op==="-"){n=a*d-c*b;den=b*d;}
  else if(v.op==="*"){n=a*c;den=b*d;}
  else{if(c===0)throw "ما ينفعش تقسم على كسر بسطه صفر.";n=a*d;den=b*c;}
  if(den<0){n=-n;den=-den;}
  var g=gcd(Math.abs(n),den)||1;
  var whole=Math.trunc(n/den),rem=Math.abs(n%den);
  var mixed=rem===0?fmt(n/den)
    :(n<0?"-("+fmt(Math.abs(whole))+" و"+fmt(rem/g)+"/"+fmt(den/g)+")"
         :fmt(whole)+" و"+fmt(rem/g)+"/"+fmt(den/g));
  return big(fmt(a)+"/"+fmt(b)+" "+v.op+" "+fmt(c)+"/"+fmt(d)+" = "+fmt(n/g)+"/"+fmt(den/g))
   +rows([["بالصورة العشرية",fmt(n/den,4)],["عدد كسري",mixed]]);}},
);

/* ===== custom (file/media) tools ===== */
registerTools(
{id:"pdfdelete",cat:"pdf",fresh:1,title:"حذف صفحات من PDF",desc:"شيل صفحات محددة من ملف PDF ونزّل النسخة النظيفة.",kw:"حذف صفحات pdf ازالة",
 fields:[{k:"file",label:"اختار ملف PDF",type:"file",accept:"application/pdf"},
  F.t("pages","الصفحات اللي هتتحذف (مثال: 2,5-7)","")],custom:"pdfops",runLabel:"احذف ونزّل"},
{id:"pdfrotate",cat:"pdf",fresh:1,title:"تدوير صفحات PDF",desc:"دوّر كل الصفحات أو صفحات محددة 90 أو 180 أو 270 درجة.",kw:"تدوير pdf صفحات مقلوبة",
 fields:[{k:"file",label:"اختار ملف PDF",type:"file",accept:"application/pdf"},
  F.s("angle","زاوية التدوير",[["90","90 درجة"],["180","180 درجة"],["270","270 درجة"]]),
  F.t("pages","صفحات محددة (فاضي = الكل، مثال: 1,3-5)","")],custom:"pdfops",runLabel:"دوّر ونزّل"},
{id:"pdforder",cat:"pdf",fresh:1,title:"إعادة ترتيب صفحات PDF",desc:"رتّب صفحات الملف بالترتيب اللي تكتبه، وكرر أو احذف صفحات براحتك.",kw:"ترتيب صفحات pdf اعادة تنظيم",
 fields:[{k:"file",label:"اختار ملف PDF",type:"file",accept:"application/pdf"},
  F.t("order","الترتيب الجديد (مثال: 3,1,2,5-7)","")],custom:"pdfops",runLabel:"رتّب ونزّل"},
{id:"pdfwatermark",cat:"pdf",fresh:1,title:"علامة مائية على PDF",desc:"حط اسمك أو شعارك النصي علامة مائية مائلة على كل صفحة، بالعربي أو الإنجليزي.",kw:"علامة مائية pdf watermark حماية مستند",
 fields:[{k:"file",label:"اختار ملف PDF",type:"file",accept:"application/pdf"},
  Object.assign(F.t("text","نص العلامة المائية","اكتب اسمك أو شعارك"),{def:"أدوات القيصر"}),Object.assign(F.n("opacity","الشفافية % (أقل = أخف)","","25"),{adv:1})],
 custom:"pdfwatermark",runLabel:"حط العلامة ونزّل"},
{id:"pdfnumbers",cat:"pdf",fresh:1,title:"ترقيم صفحات PDF",desc:"ضيف أرقام صفحات أسفل كل صفحة تلقائياً قبل الطباعة أو التسليم.",kw:"ترقيم صفحات pdf ارقام طباعة",
 fields:[{k:"file",label:"اختار ملف PDF",type:"file",accept:"application/pdf"},
  F.n("start","يبدأ الترقيم من","","1")],custom:"pdfnumbers",runLabel:"رقّم ونزّل"},
{id:"pdfmeta",cat:"pdf",fresh:1,title:"بيانات ملف PDF وتعديلها",desc:"اعرف عنوان الملف ومؤلفه وصفحاته وحجمه، وعدّل العنوان والمؤلف لو حابب.",kw:"بيانات pdf metadata عنوان مؤلف معلومات ملف",
 fields:[{k:"file",label:"اختار ملف PDF",type:"file",accept:"application/pdf"},
  Object.assign(F.t("title","عنوان جديد (اختياري)",""),{adv:1}),Object.assign(F.t("author","مؤلف جديد (اختياري)",""),{adv:1})],
 custom:"pdfmeta",runLabel:"افحص الملف"},
{id:"pdfcompress",cat:"pdf",fresh:1,hot:1,title:"ضغط PDF وتقليل حجمه",desc:"قلّل حجم ملف PDF كبير بجودة تختارها، مناسب للملفات المصورة والممسوحة.",kw:"ضغط pdf تقليل حجم تصغير ملف كبير",
 fields:[{k:"file",label:"اختار ملف PDF",type:"file",accept:"application/pdf"},
  F.s("level","مستوى الضغط",[["strong","قوي: حجم أصغر بكتير"],["balanced","متوازن"],["light","خفيف: جودة أعلى"]])],
 custom:"pdfcompress",runLabel:"اضغط دلوقتي"},
{id:"pdf2img",cat:"pdf",fresh:1,title:"تحويل PDF إلى صور",desc:"حوّل كل صفحة في الـPDF لصورة JPG أو PNG منفصلة جاهزة للمشاركة.",kw:"pdf الى صور jpg png تحويل صفحات",
 fields:[{k:"file",label:"اختار ملف PDF",type:"file",accept:"application/pdf"},
  F.s("format","صيغة الصور",[["image/jpeg","JPG"],["image/png","PNG"]])],
 custom:"pdf2img",runLabel:"حوّل لصور"},
{id:"pdftext",cat:"pdf",fresh:1,hot:1,title:"استخراج النص من PDF",desc:"طلّع النص المكتوب جوه أي PDF عشان تنسخه أو تنزّله ملف نصي.",kw:"استخراج نص pdf نسخ كلام مستند",
 fields:[{k:"file",label:"اختار ملف PDF",type:"file",accept:"application/pdf"}],
 custom:"pdftext",runLabel:"استخرج النص"},
{id:"pdfcompare",cat:"pdf",fresh:1,title:"مقارنة نسختين PDF",desc:"قارن نص نسختين من مستند واعرف السطور المضافة والمحذوفة بينهم.",kw:"مقارنة pdf نسختين فروق عقد تعديل",
 fields:[{k:"fileA",label:"النسخة الأولى PDF",type:"file",accept:"application/pdf"},
  {k:"fileB",label:"النسخة الثانية PDF",type:"file",accept:"application/pdf"}],
 custom:"pdfcompare",runLabel:"قارن النسختين"},
{id:"pdfsearch",cat:"pdf",fresh:1,title:"بحث داخل عدة ملفات PDF",desc:"دوّر على كلمة أو رقم جوه مجموعة ملفات PDF مرة واحدة واعرف مكانها بالصفحة.",kw:"بحث pdf ملفات كلمة داخل مستندات",
 fields:[{k:"files",label:"اختار ملفات PDF",type:"file",accept:"application/pdf",multiple:true},
  F.t("keyword","الكلمة أو الرقم اللي بتدوّر عليه","")],
 custom:"pdfsearch",runLabel:"ابحث في الملفات"},
{id:"textpdf",cat:"pdf",fresh:1,title:"تحويل نص عربي إلى PDF",desc:"حوّل أي نص عربي أو إنجليزي لملف PDF مرتب بعنوان، جاهز للإرسال والطباعة.",kw:"نص الى pdf عربي مستند طباعة تحويل",
 fields:[F.t("title","عنوان المستند (اختياري)",""),F.ta("body","النص","اكتب أو الصق النص هنا…"),
  Object.assign(F.n("size","حجم الخط","","34"),{adv:1})],custom:"textpdf",runLabel:"اعمل PDF ونزّله"},
{id:"docxtext",cat:"pdf",fresh:1,title:"استخراج النص من Word",desc:"طلّع النص من ملف Word ‏(.docx) عشان تنسخه أو تحوله لأي صيغة تانية.",kw:"word docx استخراج نص تحويل مستند",
 fields:[{k:"file",label:"اختار ملف Word ‏(.docx)",type:"file",accept:".docx"}],
 custom:"docxtext",runLabel:"استخرج النص"},
{id:"zipmake",cat:"pdf",fresh:1,title:"ضغط ملفات ZIP",desc:"اجمع أي ملفات في ملف ZIP واحد مضغوط جاهز للإرسال.",kw:"zip ضغط ملفات تجميع ارشيف",
 fields:[{k:"files",label:"اختار الملفات",type:"file",accept:"",multiple:true}],
 custom:"zipmake",runLabel:"اضغط ونزّل ZIP"},
{id:"zipopen",cat:"pdf",fresh:1,title:"فك ضغط ZIP واستخراج ملفاته",desc:"افتح أي ملف ZIP وشوف محتوياته ونزّل اللي تحتاجه منه.",kw:"zip فك ضغط استخراج ملفات ارشيف",
 fields:[{k:"file",label:"اختار ملف ZIP",type:"file",accept:".zip,application/zip"}],
 custom:"zipopen",runLabel:"افتح الأرشيف"},
{id:"filehash",cat:"pdf",fresh:1,title:"بصمة ومعلومات أي ملف",desc:"احسب بصمة SHA-256 لأي ملف للتأكد إنه ما اتعدّلش، مع حجمه ونوعه.",kw:"بصمة ملف hash sha256 فحص سلامة",
 fields:[{k:"file",label:"اختار أي ملف",type:"file",accept:""}],
 custom:"filehash",runLabel:"افحص الملف"},
{id:"signpad",cat:"business",fresh:1,title:"رسم توقيعك وتنزيله صورة",desc:"ارسم توقيعك بإصبعك أو الماوس ونزّله صورة شفافة تحطها على مستنداتك.",kw:"توقيع رسم امضاء صورة مستند",
 fields:[F.s("color","لون القلم",[["#12211d","أسود"],["#1d4ed8","أزرق"]]),
  F.s("width","سمك القلم",[["3","رفيع"],["5","متوسط"],["8","سميك"]])],
 custom:"signpad",runLabel:"ابدأ توقيع جديد"},
/* images */
{id:"imgcrop",cat:"media",fresh:1,hot:1,title:"قص الصور بمقاسات جاهزة",desc:"قص أي صورة لمقاسات السوشيال ميديا والبروفايل والصورة الشخصية الرسمية.",kw:"قص صورة مقاس انستجرام تيك توك صورة شخصية باسبور",
 fields:[{k:"file",label:"اختار الصورة",type:"file",accept:"image/*"},
  F.s("preset","المقاس المطلوب",[["square","مربع 1:1 (1080×1080)"],["portrait","عمودي 4:5 (1080×1350)"],
   ["story","ستوري/ريلز 9:16 (1080×1920)"],["wide","أفقي 16:9 (1920×1080)"],
   ["passport","صورة شخصية 35×45 مم"],["cover","غلاف فيسبوك 1640×924"]])],
 custom:"imgcrop",runLabel:"قص الصورة"},
{id:"imgcolors",cat:"media",fresh:1,title:"استخراج ألوان الصورة",desc:"طلّع لوحة الألوان الأساسية من أي صورة بأكواد HEX جاهزة للتصميم.",kw:"الوان صورة palette hex استخراج تصميم",
 fields:[{k:"file",label:"اختار الصورة",type:"file",accept:"image/*"}],
 custom:"imgcolors",runLabel:"استخرج الألوان"},
{id:"imgcollage",cat:"media",fresh:1,title:"منشئ كولاج صور",desc:"اجمع صورك في شبكة كولاج واحدة مرتبة بخلفية وفواصل تختارها.",kw:"كولاج صور تجميع شبكة collage",
 fields:[{k:"files",label:"اختار الصور",type:"file",accept:"image/*",multiple:true},
  F.n("cols","عدد الأعمدة","","3"),F.s("bg","لون الخلفية",[["#ffffff","أبيض"],["#12211d","غامق"],["#0b6e5d","أخضر القيصر"]])],
 custom:"imgcollage",runLabel:"اعمل الكولاج ونزّله"},
{id:"imgwm",cat:"media",fresh:1,title:"علامة مائية على الصور",desc:"حط اسمك أو اسم صفحتك على صورك قبل النشر عشان تحميها من السرقة.",kw:"علامة مائية صورة watermark حماية اسم",
 fields:[{k:"file",label:"اختار الصورة",type:"file",accept:"image/*"},
  Object.assign(F.t("text","نص العلامة","اكتب اسمك أو اسم صفحتك"),{def:"أدوات القيصر"}),
  F.s("pos","المكان",[["br","أسفل يمين"],["bl","أسفل شمال"],["center","في النص"],["tr","أعلى يمين"]]),
  Object.assign(F.n("opacity","الشفافية %","","70"),{adv:1})],
 custom:"imgwm",runLabel:"حط العلامة ونزّل"},
{id:"imgbg",cat:"media",fresh:1,title:"تغيير وإزالة خلفية الصورة",desc:"شيل خلفية موحدة اللون وخلّيها شفافة، أو بدّل خلفية صورة شفافة بلون جديد.",kw:"ازالة خلفية صورة شفافة تغيير خلفية بيضاء",
 fields:[{k:"file",label:"اختار الصورة",type:"file",accept:"image/*"},
  F.s("mode","العملية",[["remove","إزالة خلفية موحدة اللون (شفافة)"],["color","وضع خلفية بلون على صورة شفافة"]]),
  F.s("bg","لون الخلفية الجديدة",[["#ffffff","أبيض"],["#dbeafe","أزرق فاتح"],["#12211d","غامق"],["#0b6e5d","أخضر"]]),
  Object.assign(F.n("tolerance","حساسية الإزالة (أعلى = يشيل أكتر)","","40"),{adv:1})],
 custom:"imgbg",runLabel:"نفّذ ونزّل"},
{id:"imgbgai",cat:"media",fresh:1,hot:1,title:"إزالة خلفية AI",desc:"شيل خلفية أي صورة بالذكاء الاصطناعي وخلّيها شفافة PNG — عادةً إزالة فورية على الخادم، ولو خلصت حصتها الشهرية بيتحول لنموذج محلي على جهازك بتنزيل حوالي 56 ميجا أول مرة بس.",kw:"ازالة خلفية ذكاء اصطناعي ai شيل خلفية صورة شفافة background remove منتج شخص",
 fields:[{k:"file",label:"اختار الصورة (حتى 15 ميجا)",type:"file",accept:"image/*"}],
 custom:"imgbgai",runLabel:"ابدأ"},
{id:"barcode",cat:"media",fresh:1,title:"مولّد باركود المنتجات",desc:"اعمل باركود CODE128 أو EAN-13 لمنتجاتك ونزّله PNG أو SVG للطباعة.",kw:"باركود منتج ean code128 طباعة ملصق",
 fields:[F.t("code","رقم أو كود المنتج","6221234567890"),
  F.s("format","نوع الباركود",[["CODE128","CODE128 (أي كود)"],["EAN13","EAN-13 (13 رقم)"],["CODE39","CODE39"]])],
 custom:"barcode",runLabel:"اعمل الباركود"},
{id:"qrscan",cat:"media",fresh:1,title:"قراءة QR من صورة",desc:"ارفع صورة فيها كود QR واعرف محتواه من غير ما تمسحه بكاميرا تانية.",kw:"قراءة qr مسح كود صورة فك",
 fields:[{k:"file",label:"اختار صورة فيها QR",type:"file",accept:"image/*"}],
 custom:"qrscan",runLabel:"اقرأ الكود"},
/* video & audio */
{id:"videoframe",cat:"video",fresh:1,hot:1,title:"استخراج صورة من فيديو",desc:"طلّع لقطة ثابتة من أي فيديو عند ثانية تحددها، للغلاف أو المصغرة.",kw:"صورة من فيديو لقطة frame مصغرة غلاف",
 fields:[{k:"file",label:"اختار الفيديو",type:"file",accept:"video/*"},
  F.n("at","عند الثانية رقم","","1")],
 custom:"videoframe",runLabel:"استخرج اللقطة"},
{id:"videotrim",cat:"video",fresh:1,title:"قص وتسريع الفيديو",desc:"قص جزء من فيديو وغيّر سرعته أو شيل صوته، ونزّله WebM من متصفحك.",kw:"قص فيديو تسريع ابطاء كتم صوت مونتاج",
 fields:[{k:"file",label:"اختار الفيديو",type:"file",accept:"video/*"},
  F.n("start","من الثانية","","0"),F.n("end","إلى الثانية (فاضي = للنهاية)"),
  F.s("speed","السرعة",[["1","طبيعية"],["0.5","بطيئة 0.5x"],["1.5","سريعة 1.5x"],["2","سريعة 2x"]]),
  F.s("sound","الصوت",[["keep","خليه"],["mute","شيل الصوت"]])],
 custom:"videotrim",runLabel:"قص ونزّل"},
{id:"videocompress",cat:"video",fresh:1,hot:1,title:"ضغط فيديو",desc:"صغّر حجم أي فيديو مع الحفاظ على جودة معقولة — كل الصيغ مدعومة، على جهازك ومن غير رفع لأي خادم.",kw:"ضغط فيديو تصغير حجم فيديو صغر فيديو تقليل حجم compress video",
 fields:[{k:"file",label:"اختار الفيديو",type:"file",accept:"video/*,audio/*,.mkv,.avi,.mov,.webm,.mp4,.m4v,.wmv,.flv,.3gp,.3gpp,.mpg,.mpeg,.ts,.m2ts,.mts,.ogv,.vob,.asf,.rm,.rmvb,.m4a,.aac,.flac,.opus,.ogg,.wav,.mp3,.wma,.amr"},
  F.s("quality","الجودة والحجم",[["480","متوازن 480p — حجم أصغر بكتير"],["720","جودة أعلى 720p"],["360","أصغر حجم ممكن 360p"]])],
 custom:"videocompress",runLabel:"ابدأ"},
{id:"videoconvert",cat:"video",fresh:1,title:"تحويل صيغة فيديو",desc:"حوّل الفيديو بين MP4 وMOV وAVI وWebM — كل الصيغ مدعومة، على جهازك ومن غير رفع لأي خادم.",kw:"تحويل صيغة فيديو mp4 mov avi webm convert video تغيير صيغة",
 fields:[{k:"file",label:"اختار الفيديو",type:"file",accept:"video/*,audio/*,.mkv,.avi,.mov,.webm,.mp4,.m4v,.wmv,.flv,.3gp,.3gpp,.mpg,.mpeg,.ts,.m2ts,.mts,.ogv,.vob,.asf,.rm,.rmvb,.m4a,.aac,.flac,.opus,.ogg,.wav,.mp3,.wma,.amr"},
  F.s("format","حوّل إلى",[["mp4","MP4 — الأشهر والأخف"],["mov","MOV"],["avi","AVI"],["webm","WebM — أبطأ في التحويل"]])],
 custom:"videoconvert",runLabel:"ابدأ"},
{id:"videomp3",cat:"video",fresh:1,title:"استخراج MP3 من فيديو",desc:"حط الفيديو يطلع MP3 على طول — كل الصيغ والفيديوهات الكبيرة مدعومة، على جهازك ومن غير رفع لأي خادم.",kw:"استخراج صوت mp3 من فيديو صوت فيديو اغنية video to mp3 extract audio",
 fields:[{k:"file",label:"اختار الفيديو — التحويل بيبدأ على طول",type:"file",accept:"video/*,audio/*,.mkv,.avi,.mov,.webm,.mp4,.m4v,.wmv,.flv,.3gp,.3gpp,.mpg,.mpeg,.ts,.m2ts,.mts,.ogv,.vob,.asf,.rm,.rmvb,.m4a,.aac,.flac,.opus,.ogg,.wav,.mp3,.wma,.amr"},
  F.s("bitrate","جودة الصوت",[["128","128k — متوازنة"],["192","192k — جودة أعلى"],["64","64k — حجم أصغر"]])],
 custom:"videomp3",runLabel:"ابدأ"},
{id:"videogif",cat:"video",fresh:1,title:"إنشاء GIF من فيديو",desc:"حوّل لقطة قصيرة من فيديو لصورة متحركة GIF حتى 10 ثواني — كل الصيغ مدعومة، على جهازك ومن غير رفع لأي خادم.",kw:"gif صورة متحركة من فيديو انشاء gif متحرك",
 fields:[{k:"file",label:"اختار الفيديو — التحويل بيبدأ على طول",type:"file",accept:"video/*,audio/*,.mkv,.avi,.mov,.webm,.mp4,.m4v,.wmv,.flv,.3gp,.3gpp,.mpg,.mpeg,.ts,.m2ts,.mts,.ogv,.vob,.asf,.rm,.rmvb,.m4a,.aac,.flac,.opus,.ogg,.wav,.mp3,.wma,.amr"},
  F.n("start","يبدأ من الثانية رقم","","0"),F.n("dur","مدة الـGIF بالثواني (حتى 10)","","3"),
  F.s("width","العرض",[["320","320 بكسل — خفيف"],["480","480 بكسل — أوضح"],["240","240 بكسل — أخف حاجة"]])],
 custom:"videogif",runLabel:"ابدأ"},
{id:"audiotool",cat:"video",fresh:1,title:"قص وتعديل الصوت",desc:"قص أي تسجيل، علّي أو وطّي صوته، وشيل الصمت من أوله وآخره، ونزّله WAV.",kw:"قص صوت تعديل مستوى صوت تسجيل wav",
 fields:[{k:"file",label:"اختار الملف الصوتي",type:"file",accept:"video/*,audio/*,.mkv,.avi,.mov,.webm,.mp4,.m4v,.wmv,.flv,.3gp,.3gpp,.mpg,.mpeg,.ts,.m2ts,.mts,.ogv,.vob,.asf,.rm,.rmvb,.m4a,.aac,.flac,.opus,.ogg,.wav,.mp3,.wma,.amr"},
  F.n("start","من الثانية","","0"),F.n("end","إلى الثانية (فاضي = للنهاية)"),
  F.n("gain","مستوى الصوت %","","100"),
  F.s("silence","إزالة الصمت من الطرفين",[["1","أيوه"],["0","لا"]])],
 custom:"audiotool",runLabel:"عالج ونزّل WAV"},
{id:"audiomerge",cat:"video",fresh:1,title:"دمج ملفات صوتية",desc:"اجمع كذا تسجيل صوتي في ملف WAV واحد بنفس ترتيب اختيارك.",kw:"دمج صوت تجميع تسجيلات ملفات صوتية",
 fields:[{k:"files",label:"اختار الملفات الصوتية",type:"file",accept:"audio/*",multiple:true}],
 custom:"audiomerge",runLabel:"ادمج ونزّل"},
{id:"voicerecord",cat:"video",fresh:1,title:"مسجل صوت من المتصفح",desc:"سجّل صوتك من مايك جهازك ونزّل التسجيل على طول من غير برامج.",kw:"تسجيل صوت مايك ريكورد فويس",
 fields:[],custom:"voicerecord",runLabel:"افتح المسجل"},
{id:"tts",cat:"video",fresh:1,title:"تحويل النص إلى صوت",desc:"اسمع أي نص عربي أو إنجليزي بصوت جهازك، بسرعة وطبقة تتحكم فيهم.",kw:"نص الى صوت نطق قراءة صوتية عربي tts",
 fields:[F.ta("text","النص","اكتب النص هنا…"),
  F.s("lang","اللغة",[["ar-EG","عربي"],["en-US","إنجليزي"]]),
  F.n("rate","السرعة (0.5 بطيء – 2 سريع)","","1")],
 custom:"tts",runLabel:"انطق النص"},
{id:"stt",cat:"video",fresh:1,title:"تحويل الصوت إلى نص",desc:"اتكلم والمتصفح يكتب كلامك عربي أو إنجليزي لحظة بلحظة لو جهازك يدعمها.",kw:"صوت الى نص كتابة بالصوت املاء تعرف كلام",
 fields:[F.s("lang","لغة الكلام",[["ar-EG","عربي"],["en-US","إنجليزي"]])],
 custom:"stt",runLabel:"ابدأ الكلام"},
/* data */
{id:"excelmerge",cat:"data",fresh:1,title:"دمج ملفات Excel وCSV",desc:"اجمع صفوف كذا ملف Excel أو CSV في ملف Excel واحد مرتب.",kw:"دمج excel csv ملفات تجميع بيانات",
 fields:[{k:"files",label:"اختار الملفات",type:"file",accept:".xlsx,.xls,.csv",multiple:true},
  F.s("header","الصف الأول في كل ملف",[["skip","عناوين، خده مرة واحدة"],["keep","بيانات، خده كله"]])],
 custom:"excelmerge",runLabel:"ادمج ونزّل Excel"},
{id:"exceldash",cat:"data",fresh:1,hot:1,title:"تحليل بيانات Excel ولوحة ملخص",desc:"ارفع ملف بيانات واعرف النواقص وإحصاءات الأعمدة الرقمية وأكتر القيم تكراراً.",kw:"تحليل بيانات excel احصاء dashboard ملخص تقرير",
 fields:[{k:"file",label:"اختار ملف Excel أو CSV",type:"file",accept:".xlsx,.xls,.csv"}],
 custom:"exceldash",runLabel:"حلّل البيانات"},
{id:"hashtext",cat:"web",fresh:1,title:"بصمة نص SHA-256",desc:"احسب بصمة أي نص للتحقق من سلامته أو مطابقة نسختين.",kw:"hash sha256 بصمة نص تشفير",
 fields:[F.ta("text","النص",""),F.s("algo","الخوارزمية",[["SHA-256","SHA-256"],["SHA-384","SHA-384"],["SHA-512","SHA-512"]])],
 custom:"hashtext",runLabel:"احسب البصمة"}
);


registerTools(
{id:"cvimprove",cat:"business",fresh:1,title:"تحسين صياغة خبرات السيرة الذاتية",desc:"حوّل جمل خبراتك الضعيفة لنقاط قوية بأفعال إنجاز وتنبيه لإضافة أرقام، بقواعد واضحة على جهازك.",kw:"تحسين سيرة ذاتية صياغة خبرات افعال انجاز cv",
 fields:[F.ta("lines","نقاط خبراتك الحالية (كل نقطة في سطر)","كنت مسؤول عن المبيعات\nاشتغلت على خدمة العملاء\nساعدت في إدارة المخزون")],
 run:function(v){var lines=(v.lines||"").split("\n").map(function(s){return s.trim();}).filter(Boolean);
  if(!lines.length)throw "اكتب نقطة خبرة واحدة على الأقل.";
  var weak=[[/^كنت مسؤول عن\s*/,"أدرت "],[/^كنت مسئول عن\s*/,"أدرت "],
   [/^مسؤول عن\s*/,"أدرت "],[/^اشتغلت على\s*/,"نفّذت "],[/^اشتغلت في\s*/,"عملت في "],
   [/^ساعدت في\s*/,"ساهمت في "],[/^قمت بـ?\s*/,""],[/^عملت على\s*/,"طوّرت "],
   [/^شاركت في\s*/,"ساهمت في "]];
  var out=lines.map(function(line){
   var improved=line,changed=false;
   weak.forEach(function(pair){
     if(pair[0].test(improved)){improved=improved.replace(pair[0],pair[1]);changed=true;}
   });
   var hasNumber=/\d/.test(line);
   return{before:line,after:improved,changed:changed,hasNumber:hasNumber};
  });
  var html=out.map(function(o){
   return '<div style="border:1.5px solid var(--line);border-radius:12px;padding:14px;margin-bottom:10px;background:var(--surface)">'
    +"<div style='color:var(--muted)'>قبل: "+esc(o.before)+"</div>"
    +"<div style='font-weight:800;margin-top:6px'>بعد: "+esc(o.after)+"</div>"
    +(o.hasNumber?"":note("ضيف رقم يثبت الإنجاز: كام عميل؟ نسبة تحسين كام؟ في مدة قد إيه؟"))
    +"</div>";
  }).join("");
  return big("صياغة أقوى لـ"+fmt(out.length)+" نقطة")+html
   +note("تحسين بقواعد لغوية ثابتة على جهازك، مش ذكاء اصطناعي خارجي. راجع كل نقطة وتأكد إنها صادقة قبل ما تحطها في سيرتك.");}},
{id:"cvextract",cat:"business",fresh:1,title:"استخراج بيانات سيرة ذاتية قديمة",desc:"الصق نص سيرتك القديمة وطلّع منه الاسم والتواصل والمهارات والخبرات مرتبة عشان تنقلها لقالب جديد.",kw:"استخراج بيانات سيرة قديمة تحويل قالب cv parse",
 fields:[F.ta("text","نص السيرة القديمة كامل","الصق نص السيرة هنا…")],
 run:function(v){var t=(v.text||"").trim();
  if(t.length<80)throw "الصق نص سيرة أطول شوية.";
  var email=(t.match(/[\w.+-]+@[\w-]+\.[\w.]+/)||[""])[0];
  var phone=(t.match(/(?:\+?20)?01[0125]\d{8}|\+?\d[\d\s-]{8,}\d/)||[""])[0];
  var lines=t.split("\n").map(function(s){return s.trim();}).filter(Boolean);
  var name=lines.filter(function(l){
    return l.length>3&&l.length<50&&!/[@\d]/.test(l)
      &&!/خبر|تعليم|مهارات|سيرة|experience|education|skills/i.test(l);
  })[0]||"—";
  function sectionAfter(keys){
    var start=-1;
    lines.forEach(function(l,i){
      if(start===-1&&keys.some(function(k){return l.toLowerCase().indexOf(k)>-1&&l.length<40;}))start=i;
    });
    if(start===-1)return[];
    var out=[];
    for(var i=start+1;i<lines.length&&out.length<12;i++){
      if(/^(خبر|تعليم|مهارات|شهادات|لغات|experience|education|skills|certificates|languages)/i.test(lines[i]))break;
      out.push(lines[i]);
    }
    return out;
  }
  var exp=sectionAfter(["خبر","experience"]);
  var edu=sectionAfter(["تعليم","education"]);
  var skills=sectionAfter(["مهارات","skills"]);
  function block(title,arr){
    return "<h3 style='margin:14px 0 6px'>"+title+"</h3>"
     +(arr.length?'<div class="out-text">'+esc(arr.join("\n"))+"</div>":note("ما لقيناش قسم واضح بالاسم ده."));
  }
  return big("بيانات مستخرجة من سيرتك")
   +rows([["الاسم المرجح",esc(name)],["الإيميل",esc(email||"—")],["التليفون",esc(phone||"—")]])
   +block("الخبرات",exp)+block("التعليم",edu)+block("المهارات",skills)
   +note("استخراج بقواعد على جهازك، راجعه وبعدين انقله لأداة مولّد السيرة الذاتية عشان يطلع بقالب جديد.");}}
);


/* ===== AI tools (via secure worker proxy) ===== */
function aiNeed(v,label){
  var t=String(v||"").trim();
  if(t.length<3)throw "من فضلك اكتب "+label+" الأول.";
  if(t.length>12000)throw "النص طويل قوي (الحد الأقصى حوالي 12000 حرف). قصّره أو قسّمه على مرتين.";
  return t;
}
registerTools(
{id:"aiassistant",cat:"ai",hot:1,fresh:1,title:"مساعد ذكي عام",desc:"اسأل أي سؤال وخد إجابة واضحة بالعربي في ثواني — شرح، نصيحة، صياغة أو حل مشكلة.",kw:"ذكاء اصطناعي مساعد ذكي شات اسال ai chat",
 fields:[F.ta("q","سؤالك أو طلبك","مثال: اشرح لي إزاي أنظم وقتي بين الشغل والمذاكرة…")],
 custom:"ai",runLabel:"اسأل المساعد",
 aiPrompt:function(v){return "أنت مساعد ذكي ودود في منصة عربية. جاوب بالعربية البسيطة الواضحة، ورتّب إجابتك في نقاط لو الموضوع محتاج. كن دقيقًا ومختصرًا من غير إطالة، ولو مش متأكد من معلومة قول إنك مش متأكد. لا تقدّم عروض قروض أو فوائد ربوية، ولو السؤال عنها اقترح بدائل حلال.\n\nالسؤال: "+aiNeed(v.q,"سؤالك");}},
{id:"aiwriter",cat:"ai",fresh:1,title:"كاتب محتوى بالذكاء الاصطناعي",desc:"اكتب منشور أو مقال أو وصف منتج أو رسالة جاهزة للنشر من مجرد فكرة أو عنوان.",kw:"كاتب محتوى كتابة منشور مقال وصف منتج اعلان ذكاء اصطناعي",
 fields:[F.ta("topic","الموضوع أو الفكرة","مثال: منشور عن فوائد المشي اليومي للصحة…"),
  F.s("type","نوع المحتوى",[["منشور سوشيال ميديا","منشور سوشيال ميديا"],["مقال قصير","مقال قصير"],["وصف منتج","وصف منتج"],["إعلان تسويقي","إعلان تسويقي"],["رسالة أو إيميل","رسالة أو إيميل"],["قصة قصيرة","قصة قصيرة"]]),
  F.s("style","الأسلوب",[["بسيط وواضح","بسيط وواضح"],["ودود وقريب من الناس","ودود وقريب من الناس"],["رسمي واحترافي","رسمي واحترافي"],["تسويقي جذاب","تسويقي جذاب"],["باللهجة المصرية","باللهجة المصرية"]])],
 custom:"ai",runLabel:"اكتب المحتوى",
 aiPrompt:function(v){return "اكتب "+v.type+" بالعربية بأسلوب "+v.style+" عن الموضوع التالي. خليه جاهزًا للنشر مباشرة: عنوان جذاب لو مناسب، فقرات قصيرة، وخاتمة قوية. اكتب المحتوى فقط من غير مقدمات شرح.\n\nالموضوع: "+aiNeed(v.topic,"الموضوع أو الفكرة");}},
{id:"aisummary",cat:"ai",fresh:1,title:"ملخص نصوص بالذكاء الاصطناعي",desc:"الصق أي نص طويل — مقال، درس، تقرير — وخد ملخصه بأهم النقاط والأرقام.",kw:"ملخص تلخيص نص مقال اختصار ذكاء اصطناعي",
 fields:[F.ta("text","النص اللي عايز تلخصه","الصق النص الطويل هنا…"),
  F.s("size","حجم الملخص",[["قصير جدًا في فقرة واحدة","قصير — فقرة واحدة"],["متوسط مع أهم النقاط","متوسط — أهم النقاط"],["مفصل في نقاط مرتبة","مفصل — نقاط مرتبة"]])],
 custom:"ai",runLabel:"لخّص النص",
 aiPrompt:function(v){return "لخّص النص التالي بالعربية، ملخص "+v.size+". حافظ على أهم الأفكار والأرقام والأسماء، وما تضيفش معلومات مش موجودة في النص.\n\nالنص:\n"+aiNeed(v.text,"النص");}},
{id:"aitranslate",cat:"ai",fresh:1,title:"مترجم بالذكاء الاصطناعي",desc:"ترجمة طبيعية دقيقة بتراعي المعنى والسياق، مش ترجمة حرفية كلمة كلمة.",kw:"ترجمة مترجم انجليزي عربي فرنساوي ذكاء اصطناعي translate",
 fields:[F.ta("text","النص اللي عايز تترجمه","اكتب أو الصق النص هنا…"),
  F.s("lang","ترجم إلى",[["الإنجليزية","الإنجليزية"],["العربية","العربية"],["الفرنسية","الفرنسية"],["الألمانية","الألمانية"],["الإسبانية","الإسبانية"],["التركية","التركية"],["الإيطالية","الإيطالية"]])],
 custom:"ai",runLabel:"ترجم",
 aiPrompt:function(v){return "ترجم النص التالي إلى "+v.lang+" ترجمة طبيعية دقيقة تراعي المعنى والسياق والأسلوب. اكتب الترجمة فقط من غير أي شرح أو مقدمات.\n\nالنص:\n"+aiNeed(v.text,"النص");}},
{id:"aiproof",cat:"ai",fresh:1,title:"مصحح لغوي بالذكاء الاصطناعي",desc:"صحّح الإملاء والنحو وعلامات الترقيم في أي نص عربي، مع الحفاظ على أسلوبك.",kw:"تصحيح لغوي املاء نحو تدقيق نص عربي ذكاء اصطناعي",
 fields:[F.ta("text","النص اللي عايز تصححه","الصق النص هنا…")],
 custom:"ai",runLabel:"صحّح النص",
 aiPrompt:function(v){return "صحّح النص العربي التالي لغويًا وإملائيًا مع تصحيح علامات الترقيم، وحافظ على المعنى والأسلوب الأصلي من غير ما تغيّر صوت الكاتب. اكتب النص المصحح كاملًا أولًا، وبعده قسم بعنوان «أهم التصحيحات» فيه نقاط قصيرة بأبرز ما اتعدّل.\n\nالنص:\n"+aiNeed(v.text,"النص");}},
{id:"aiideas",cat:"ai",fresh:1,title:"مولد أفكار بالذكاء الاصطناعي",desc:"عشرة أفكار عملية لأي موضوع: محتوى، فيديو، مشروع صغير، هدية أو مناسبة.",kw:"افكار مولد افكار محتوى مشروع فيديو هدية ذكاء اصطناعي",
 fields:[F.ta("topic","الموضوع","مثال: أفكار فيديوهات قصيرة عن الطبخ الاقتصادي…"),
  F.s("type","نوع الأفكار",[["عامة","عامة"],["محتوى سوشيال ميديا","محتوى سوشيال ميديا"],["فيديوهات قصيرة","فيديوهات قصيرة"],["مشروع صغير","مشروع صغير"],["هدايا ومناسبات","هدايا ومناسبات"],["أسماء وشعارات","أسماء وشعارات"]])],
 custom:"ai",runLabel:"ولّد الأفكار",
 aiPrompt:function(v){return "اديني 10 أفكار "+v.type+" حول الموضوع التالي. كل فكرة: عنوان قصير جذاب وبعده سطر واحد يشرح تنفيذها. خلي الأفكار عملية ومتنوعة وقابلة للتنفيذ فعلًا، ومن غير أي أفكار قروض أو فوائد ربوية.\n\nالموضوع: "+aiNeed(v.topic,"الموضوع");}},
{id:"aicv",cat:"ai",fresh:1,title:"كاتب سيرة ذاتية بالذكاء الاصطناعي",desc:"اكتب بياناتك وخبراتك بأسلوبك، والذكاء يرتبها في سيرة ذاتية احترافية جاهزة للنسخ.",kw:"سيرة ذاتية cv كتابة وظيفة خبرات ذكاء اصطناعي",
 fields:[F.ta("data","بياناتك وخبراتك","الاسم، الوظيفة، سنين الخبرة، أهم الشغل اللي عملته، مهاراتك، تعليمك… اكتب كل اللي عندك بأي ترتيب."),
  F.t("job","الوظيفة المستهدفة (اختياري)","مثال: محاسب، مندوب مبيعات، مصمم…"),
  F.s("lang","لغة السيرة",[["العربية","العربية"],["الإنجليزية","الإنجليزية"]])],
 custom:"ai",runLabel:"اكتب السيرة الذاتية",
 aiPrompt:function(v){var job=String(v.job||"").trim();
  return "اكتب سيرة ذاتية احترافية بال"+v.lang+" من البيانات التالية، منظمة في أقسام واضحة: ملخص مهني، الخبرات، المهارات، التعليم. صياغة قوية بأفعال إنجاز، ومن غير اختراع أي معلومة مش موجودة في البيانات — لو قسم ناقص سيبه بره. "
   +(job?"ركّز الصياغة على وظيفة: "+job+".":"")
   +"\n\nالبيانات:\n"+aiNeed(v.data,"بياناتك وخبراتك");}},
{id:"aiexplain",cat:"ai",fresh:1,title:"شارح مبسط بالذكاء الاصطناعي",desc:"أي موضوع صعب — علمي، تقني، اقتصادي — يتشرح لك ببساطة وبمثال من الحياة.",kw:"شرح مبسط تبسيط فهم موضوع صعب ذكاء اصطناعي",
 fields:[F.ta("topic","الموضوع اللي عايز تفهمه","مثال: إزاي بيشتغل الإنترنت؟ يعني إيه تضخم؟…"),
  F.s("level","اشرح لمستوى",[["طفل صغير","طفل صغير"],["مبتدئ تمامًا","مبتدئ تمامًا"],["طالب مدرسة أو جامعة","طالب"],["شخص عايز العمق ببساطة","عايز العمق ببساطة"]])],
 custom:"ai",runLabel:"اشرح ببساطة",
 aiPrompt:function(v){return "اشرح الموضوع التالي بالعربية البسيطة لمستوى: "+v.level+". ابدأ بالفكرة الأساسية في سطر، وبعدين اشرح بمثال من الحياة اليومية، واختم بخلاصة في سطر واحد. تجنب المصطلحات الصعبة أو اشرحها فورًا لو لازم.\n\nالموضوع: "+aiNeed(v.topic,"الموضوع");}}
);


/* ---------- merged tool hubs: similar tools grouped with internal tabs ---------- */
/* ===== phase 3 gap tools ===== */
registerTools(
{id:"pdfsign",cat:"pdf",fresh:1,title:"توقيع PDF بصورة توقيعك",desc:"حط صورة توقيعك (PNG أو JPG) على صفحة من ملف PDF في المكان والحجم اللي تختاره، ونزّل النسخة الموقّعة.",kw:"توقيع pdf امضاء مستند عقد sign signature",
 fields:[{k:"file",label:"اختار ملف PDF",type:"file",accept:"application/pdf"},
  {k:"sign",label:"صورة التوقيع (PNG بخلفية شفافة أفضل، أو JPG)",type:"file",accept:"image/png,image/jpeg"},
  F.s("page","الصفحة",[["last","آخر صفحة"],["first","أول صفحة"],["all","كل الصفحات"],["custom","صفحة برقمها"]]),
  Object.assign(F.n("pagenum","رقم الصفحة (لو اخترت برقمها)","","1"),{adv:1}),
  F.s("pos","المكان",[["br","أسفل يمين"],["bl","أسفل شمال"],["tr","أعلى يمين"],["tl","أعلى شمال"],["center","المنتصف"]]),
  Object.assign(F.n("width","عرض التوقيع بالسنتيمتر","","5"),{adv:1})],
 custom:"pdfsign",runLabel:"وقّع ونزّل"},
{id:"imglogo",cat:"media",fresh:1,title:"إضافة شعار أو صورة فوق صورة",desc:"حط لوجو شركتك أو أي صورة فوق صورة تانية بالمكان والحجم والشفافية اللي تختارها.",kw:"شعار لوجو صورة فوق صورة logo overlay علامة",
 fields:[{k:"file",label:"الصورة الأساسية",type:"file",accept:"image/*"},
  {k:"logo",label:"صورة الشعار (PNG شفاف أفضل)",type:"file",accept:"image/*"},
  F.s("pos","مكان الشعار",[["br","أسفل يمين"],["bl","أسفل شمال"],["tr","أعلى يمين"],["tl","أعلى شمال"],["center","المنتصف"]]),
  F.n("size","حجم الشعار % من عرض الصورة","","20"),
  Object.assign(F.n("opacity","شفافية الشعار % (100 = واضح تماماً)","","100"),{adv:1})],
 custom:"imglogo",runLabel:"ركّب ونزّل"},
{id:"excelcompare",cat:"data",fresh:1,title:"مقارنة ملفي Excel أو CSV",desc:"قارن ملفين واعرف الصفوف المضافة والمحذوفة والمشتركة، ونزّل تقرير الفروق CSV.",kw:"مقارنة excel csv فروق ملفين بيانات compare",
 fields:[{k:"file1",label:"الملف الأول (القديم)",type:"file",accept:".xlsx,.xls,.csv"},
  {k:"file2",label:"الملف الثاني (الجديد)",type:"file",accept:".xlsx,.xls,.csv"}],
 custom:"excelcompare",runLabel:"قارن دلوقتي"},
{id:"videoresize",cat:"video",fresh:1,title:"تغيير أبعاد الفيديو",desc:"غيّر عرض الفيديو لأبعاد جاهزة (1920 أو 1280 أو 854 أو 640) مع الحفاظ على النسبة — كل الصيغ مدعومة، على جهازك.",kw:"ابعاد فيديو تغيير مقاس resize scale عرض جودة",
 fields:[{k:"file",label:"اختار الفيديو",type:"file",accept:"video/*"},
  F.s("width","العرض الجديد",[["1920","1920 بكسل (Full HD)"],["1280","1280 بكسل (HD)"],["854","854 بكسل"],["640","640 بكسل"]])],
 custom:"videoresize",runLabel:"غيّر الأبعاد"},
{id:"audioconvert",cat:"video",fresh:1,title:"تحويل صيغة الصوت",desc:"حط الملف يتحول على طول إلى MP3 أو OGG أو WAV أو M4A — كل الصيغ مدعومة، على جهازك ومن غير رفع لأي خادم.",kw:"تحويل صوت mp3 ogg wav m4a صيغة audio convert",
 fields:[{k:"file",label:"اختار الملف — التحويل بيبدأ على طول",type:"file",accept:"video/*,audio/*,.mkv,.avi,.mov,.webm,.mp4,.m4v,.wmv,.flv,.3gp,.3gpp,.mpg,.mpeg,.ts,.m2ts,.mts,.ogv,.vob,.asf,.rm,.rmvb,.m4a,.aac,.flac,.opus,.ogg,.wav,.mp3,.wma,.amr"},
  F.s("format","الصيغة الجديدة",[["mp3","MP3"],["ogg","OGG"],["wav","WAV"],["m4a","M4A"]])],
 custom:"audioconvert",runLabel:"حوّل الصوت"}
);
