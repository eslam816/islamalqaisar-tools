/* ---------- phase 4 tools: prayer/qibla, short links, document translation ---------- */
var AUTH_API="https://islamalqaisar-auth.es349711.workers.dev";
function iqToken(){try{return localStorage.getItem("iq_token")||sessionStorage.getItem("iq_token")||"";}catch(e){return "";}}
function authHeaders(){var h={"Content-Type":"application/json"};var t=iqToken();if(t)h.Authorization="Bearer "+t;return h;}

/* ===== prayer times + qibla (local astronomical calculation) ===== */
var PRAYER_CITIES=[
 ["cairo","القاهرة / Cairo",30.0444,31.2357,"Africa/Cairo"],
 ["giza","الجيزة / Giza",30.0131,31.2089,"Africa/Cairo"],
 ["alex","الإسكندرية / Alexandria",31.2001,29.9187,"Africa/Cairo"],
 ["mansoura","المنصورة / Mansoura",31.0409,31.3785,"Africa/Cairo"],
 ["tanta","طنطا / Tanta",30.7865,31.0004,"Africa/Cairo"],
 ["zagazig","الزقازيق / Zagazig",30.5877,31.5020,"Africa/Cairo"],
 ["ismailia","الإسماعيلية / Ismailia",30.5965,32.2715,"Africa/Cairo"],
 ["portsaid","بورسعيد / Port Said",31.2653,32.3019,"Africa/Cairo"],
 ["fayoum","الفيوم / Fayoum",29.3084,30.8428,"Africa/Cairo"],
 ["minya","المنيا / Minya",28.1099,30.7503,"Africa/Cairo"],
 ["asyut","أسيوط / Asyut",27.1783,31.1859,"Africa/Cairo"],
 ["sohag","سوهاج / Sohag",26.5570,31.6948,"Africa/Cairo"],
 ["qena","قنا / Qena",26.1642,32.7267,"Africa/Cairo"],
 ["luxor","الأقصر / Luxor",25.6872,32.6396,"Africa/Cairo"],
 ["edfu","إدفو / Edfu",24.9780,32.8730,"Africa/Cairo"],
 ["aswan","أسوان / Aswan",24.0889,32.8998,"Africa/Cairo"],
 ["hurghada","الغردقة / Hurghada",27.2579,33.8116,"Africa/Cairo"],
 ["sharm","شرم الشيخ / Sharm El Sheikh",27.9158,34.3310,"Africa/Cairo"],
 ["makkah","مكة المكرمة / Makkah",21.4225,39.8262,"Asia/Riyadh"],
 ["madinah","المدينة المنورة / Madinah",24.4672,39.6111,"Asia/Riyadh"],
 ["riyadh","الرياض / Riyadh",24.7136,46.6753,"Asia/Riyadh"],
 ["jeddah","جدة / Jeddah",21.4858,39.1925,"Asia/Riyadh"],
 ["dubai","دبي / Dubai",25.2048,55.2708,"Asia/Dubai"],
 ["abudhabi","أبوظبي / Abu Dhabi",24.4539,54.3773,"Asia/Dubai"],
 ["kuwait","الكويت / Kuwait City",29.3759,47.9774,"Asia/Kuwait"],
 ["doha","الدوحة / Doha",25.2854,51.5310,"Asia/Qatar"],
 ["muscat","مسقط / Muscat",23.5880,58.3829,"Asia/Muscat"],
 ["amman","عمّان / Amman",31.9454,35.9284,"Asia/Amman"],
 ["jerusalem","القدس / Jerusalem",31.7683,35.2137,"Asia/Jerusalem"],
 ["beirut","بيروت / Beirut",33.8938,35.5016,"Asia/Beirut"],
 ["damascus","دمشق / Damascus",33.5138,36.2765,"Asia/Damascus"],
 ["baghdad","بغداد / Baghdad",33.3152,44.3661,"Asia/Baghdad"],
 ["khartoum","الخرطوم / Khartoum",15.5007,32.5599,"Africa/Khartoum"],
 ["tripoli","طرابلس / Tripoli",32.8966,13.1930,"Africa/Tripoli"],
 ["tunis","تونس / Tunis",36.8065,10.1815,"Africa/Tunis"],
 ["algiers","الجزائر / Algiers",36.7538,3.0588,"Africa/Algiers"],
 ["rabat","الرباط / Rabat",34.0209,-6.8416,"Africa/Casablanca"],
 ["istanbul","إسطنبول / Istanbul",41.0082,28.9784,"Europe/Istanbul"],
 ["london","لندن / London",51.5074,-0.1278,"Europe/London"],
 ["custom","إحداثيات يدوية / Manual coordinates",null,null,null]
];
var PRAYER_METHODS={
 egypt:{fajr:19.5,isha:17.5},makkah:{fajr:18.5,ishaMin:90},mwl:{fajr:18,isha:17},
 isna:{fajr:15,isha:15},karachi:{fajr:18,isha:18},dubai:{fajr:18.2,isha:18.2},
 kuwait:{fajr:18,isha:17.5},qatar:{fajr:18,ishaMin:90},turkey:{fajr:18,isha:17}
};
function dtr(d){return d*Math.PI/180;}function rtd(r){return r*180/Math.PI;}
function fixAngle(a){a=a%360;return a<0?a+360:a;}
function fixHour(h){h=h%24;return h<0?h+24:h;}
function julianDay(y,m,d){
 if(m<=2){y-=1;m+=12;}
 var A=Math.floor(y/100),B=2-A+Math.floor(A/4);
 return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5;
}
function sunPosition(jd){
 var D=jd-2451545.0;
 var g=fixAngle(357.529+0.98560028*D);
 var q=fixAngle(280.459+0.98564736*D);
 var L=fixAngle(q+1.915*Math.sin(dtr(g))+0.020*Math.sin(dtr(2*g)));
 var e=23.439-0.00000036*D;
 var RA=rtd(Math.atan2(Math.cos(dtr(e))*Math.sin(dtr(L)),Math.cos(dtr(L))))/15;
 var decl=rtd(Math.asin(Math.sin(dtr(e))*Math.sin(dtr(L))));
 var eqt=q/15-fixHour(RA);
 if(eqt>12)eqt-=24;if(eqt<-12)eqt+=24;
 return {decl:decl,eqt:eqt};
}
function tzOffsetHours(tz,date){
 try{
  var parts=new Intl.DateTimeFormat("en-US",{timeZone:tz,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).formatToParts(date);
  var o={};parts.forEach(function(p){o[p.type]=p.value;});
  var asUTC=Date.UTC(+o.year,+o.month-1,+o.day,(+o.hour)%24,+o.minute,+o.second);
  return (asUTC-date.getTime())/3600000;
 }catch(e){return -date.getTimezoneOffset()/60;}
}
function prayerTimes(lat,lng,tz,date,method,asrFactor){
 var y=date.getFullYear(),m=date.getMonth()+1,d=date.getDate();
 var jd=julianDay(y,m,d)-lng/(15*24);
 var sun=sunPosition(jd);
 var offset=tzOffsetHours(tz,new Date(Date.UTC(y,m-1,d,12)));
 var noon=12-sun.eqt;
 function hourAngle(angle){
  var cosH=(Math.sin(dtr(-angle))-Math.sin(dtr(sun.decl))*Math.sin(dtr(lat)))/
           (Math.cos(dtr(sun.decl))*Math.cos(dtr(lat)));
  if(cosH<-1||cosH>1)return null;
  return rtd(Math.acos(cosH))/15;
 }
 function asrTime(){
  var angle=rtd(Math.atan(1/(asrFactor+Math.tan(dtr(Math.abs(lat-sun.decl))))));
  var cosH=(Math.sin(dtr(angle))-Math.sin(dtr(sun.decl))*Math.sin(dtr(lat)))/
           (Math.cos(dtr(sun.decl))*Math.cos(dtr(lat)));
  if(cosH<-1||cosH>1)return null;
  return noon+rtd(Math.acos(cosH))/15;
 }
 var meth=PRAYER_METHODS[method]||PRAYER_METHODS.egypt;
 var sunriseH=hourAngle(0.833),fajrH=hourAngle(meth.fajr);
 var maghrib=sunriseH===null?null:noon+sunriseH;
 var isha;
 if(meth.ishaMin)isha=maghrib===null?null:maghrib+meth.ishaMin/60;
 else{var ih=hourAngle(meth.isha);isha=ih===null?null:noon+ih;}
 var raw={
  fajr:fajrH===null?null:noon-fajrH,
  sunrise:sunriseH===null?null:noon-sunriseH,
  dhuhr:noon+2/60,
  asr:asrTime(),
  maghrib:maghrib,
  isha:isha
 };
 var adjust=offset-lng/15;
 var out={};
 Object.keys(raw).forEach(function(k){out[k]=raw[k]===null?null:fixHour(raw[k]+adjust);});
 return out;
}
function qiblaBearing(lat,lng){
 var kaabaLat=21.4225,kaabaLng=39.8262;
 var dLng=dtr(kaabaLng-lng);
 var y=Math.sin(dLng);
 var x=Math.cos(dtr(lat))*Math.tan(dtr(kaabaLat))-Math.sin(dtr(lat))*Math.cos(dLng);
 return fixAngle(rtd(Math.atan2(y,x)));
}
function fmtTime(h){
 if(h===null||h===undefined||!isFinite(h))return "—";
 var mins=Math.round(h*60)%(24*60);if(mins<0)mins+=24*60;
 var hh=Math.floor(mins/60),mm=mins%60;
 var suffix=LANG==="en"?(hh<12?" AM":" PM"):(hh<12?" ص":" م");
 var h12=hh%12;if(h12===0)h12=12;
 return h12+":"+(mm<10?"0":"")+mm+suffix;
}

/* ----- prayer pro UI: live compass, alerts, share ----- */
var prayerHeading=null,prayerQiblaDeg=null,prayerAlertFired={},prayerCompassOn=false;
var prayerAlignSince=null,prayerAlignAnnounced=false,prayerAlignArmed=true,prayerHeadingSeen=false;
var prayerSmoothX=null,prayerSmoothY=null,prayerDialAngle=null,prayerRafId=null;
var prayerAbsSeenAt=0,prayerRelativeOnly=false,prayerAccuracy=null,prayerArVoice=null,prayerVoicesReady=false,prayerVoicePitch=0.8;
var prayerSensorState="off",prayerEventCount=0,prayerNullCount=0,prayerLastEventAt=0,prayerListenersOn=false;
var prayerDiagTimer=null,prayerGenericSensor=null,prayerGenericTried=false,prayerLastDiagShown="";
function prayerAngDiff(a,b){return ((a-b+540)%360)-180;}
function prayerScreenAngle(){
 try{
  if(window.screen&&screen.orientation&&typeof screen.orientation.angle==="number")return screen.orientation.angle;
 }catch(e){}
 if(typeof window.orientation==="number")return window.orientation;
 return 0;
}
function prayerExtractHeading(e){
 var h=null,acc=null,absolute=false;
 if(typeof e.webkitCompassHeading==="number"&&isFinite(e.webkitCompassHeading)){
  h=e.webkitCompassHeading;absolute=true;
  if(typeof e.webkitCompassAccuracy==="number")acc=e.webkitCompassAccuracy;
 }else if(typeof e.alpha==="number"&&e.alpha!==null&&isFinite(e.alpha)){
  h=(360-e.alpha)%360;absolute=!!e.absolute;
 }
 if(h===null)return null;
 h=(h+prayerScreenAngle())%360;if(h<0)h+=360;
 return {heading:h,absolute:absolute,accuracy:acc};
}
function prayerFeedHeading(raw){
 /* circular low-pass on unit vector; adaptive: steady when still, responsive on real turns */
 var rad=raw*Math.PI/180,x=Math.cos(rad),y=Math.sin(rad);
 if(prayerSmoothX===null){prayerSmoothX=x;prayerSmoothY=y;}
 else{
  var cur=Math.atan2(prayerSmoothY,prayerSmoothX)*180/Math.PI;
  var d=Math.abs(prayerAngDiff(raw,cur));
  var a=d<2?0.06:d<8?0.14:d<25?0.30:0.55;
  prayerSmoothX+=(x-prayerSmoothX)*a;
  prayerSmoothY+=(y-prayerSmoothY)*a;
  var n=Math.hypot(prayerSmoothX,prayerSmoothY)||1;
  prayerSmoothX/=n;prayerSmoothY/=n;
 }
 var sm=Math.atan2(prayerSmoothY,prayerSmoothX)*180/Math.PI;
 if(sm<0)sm+=360;
 prayerHeading=sm;
 if(prayerDialAngle===null)prayerDialAngle=-sm;
 /* draw directly too: rAF can be paused in webviews/background, needle must never freeze */
 var dialEl=document.getElementById("prayerDial");
 if(dialEl){
  prayerDialAngle+=prayerAngDiff(-sm,prayerDialAngle)*0.35;
  dialEl.setAttribute("transform","rotate("+prayerDialAngle.toFixed(2)+" 90 90)");
 }
 prayerStartRaf();
}
function prayerStartRaf(){
 if(prayerRafId!==null)return;
 function frame(){
  prayerRafId=null;
  if(prayerHeading===null||prayerQiblaDeg===null)return;
  var target=-prayerHeading;
  var delta=prayerAngDiff(target,prayerDialAngle);
  if(Math.abs(delta)>0.05){
   prayerDialAngle+=delta*0.20;
   var dial=document.getElementById("prayerDial");
   if(dial)dial.setAttribute("transform","rotate("+prayerDialAngle.toFixed(2)+" 90 90)");
   prayerRafId=requestAnimationFrame(frame);
  }else if(prayerDialAngle!==target){
   prayerDialAngle=target;
   var dial2=document.getElementById("prayerDial");
   if(dial2)dial2.setAttribute("transform","rotate("+prayerDialAngle.toFixed(2)+" 90 90)");
  }
 }
 prayerRafId=requestAnimationFrame(frame);
}
function prayerQiblaVoiceOn(){
 try{var v=localStorage.getItem("alqaisar:qibla-voice");return v===null?true:v==="1";}catch(e){return true;}
}
function prayerToggleQiblaVoice(el){
 try{localStorage.setItem("alqaisar:qibla-voice",el.checked?"1":"0");}catch(e){}
 if(el.checked){prayerUnlockAudio();toast(L("صوت القبلة شغال 🔊","Qibla voice on 🔊"));}
 else toast(L("صوت القبلة متوقف — الاهتزاز والعلامة شغالين.","Qibla voice off — vibration and the marker still work."));
}
/* Male-voice preference for the qibla announcement (Islam 2026-12-30):
   pick a known male Arabic voice when the device has one; otherwise use the
   available Arabic voice with a lowered pitch so it leans male. */
function prayerVoiceGender(voice){
 var n=(" "+((voice&&voice.name)||"")+" "+((voice&&voice.voiceURI)||"")+" ").toLowerCase();
 /* check female markers first: "female" contains "male" */
 if(/female|woman|أنثى|امرأة|نسائي/.test(n))return "female";
 if(/\bmale\b|\bman\b|رجل|رجالي|ذكوري/.test(n))return "male";
 var maleNames=["hamed","naayf","naif","shakir","maged","majed","tarik","tarek","bassel","omar","ahmed","mohamed","mohammed","youssef","yusuf","karim","samir","hassan","khalid","faisal","abdullah","ibrahim","mustafa","mostafa","ali","david","daniel","james","george","thomas"];
 var femaleNames=["salma","hoda","amira","laila","layla","zeina","amina","maryam","fatima","noura","nora","sara","sarah","hala","rana","dina","mona","yasmin","yasmeen","magda","aisha","khadija","farah","reem","samantha","zira","susan","karen","moira","fiona"];
 var i;
 for(i=0;i<maleNames.length;i++)if(new RegExp("\\b"+maleNames[i]+"\\b").test(n))return "male";
 for(i=0;i<femaleNames.length;i++)if(new RegExp("\\b"+femaleNames[i]+"\\b").test(n))return "female";
 return "unknown";
}
function prayerPickVoice(){
 try{
  if(!("speechSynthesis" in window))return;
  var voices=speechSynthesis.getVoices()||[];
  if(voices.length)prayerVoicesReady=true;
  var want=LANG==="en"?"en":"ar";
  var pool=voices.filter(function(x){return x.lang&&x.lang.toLowerCase().indexOf(want)===0;});
  var best=null,bestScore=-1;
  pool.forEach(function(v){
   var g=prayerVoiceGender(v);
   var score=g==="male"?100:(g==="unknown"?50:10);
   var lang=(v.lang||"").toLowerCase();
   if(lang==="ar-sa"||lang==="ar-eg")score+=5;
   if(v.localService)score+=2;
   if(score>bestScore){bestScore=score;best=v;}
  });
  prayerArVoice=best;
  /* known male voice speaks near-natural; unknown/female-only gets a
     lowered pitch so the announcement still sounds male-leaning */
  prayerVoicePitch=(best&&prayerVoiceGender(best)==="male")?0.9:0.8;
 }catch(e){}
}
function prayerUnlockAudio(){
 prayerPrimeQiblaAudio();
 try{
  if("speechSynthesis" in window){
   prayerPickVoice();
   if(speechSynthesis.addEventListener&&!window.__prayerVoicesHook){
    window.__prayerVoicesHook=true;
    speechSynthesis.addEventListener("voiceschanged",prayerPickVoice);
   }
   speechSynthesis.resume();
   /* prime TTS inside the user gesture so later announcements are allowed */
   var u=new SpeechSynthesisUtterance(L("القبلة","Qibla"));
   u.lang=LANG==="en"?"en-US":"ar-SA";u.volume=0.01;u.rate=1.4;u.pitch=prayerVoicePitch;
   if(prayerArVoice)try{u.voice=prayerArVoice;}catch(e){}
   speechSynthesis.speak(u);
  }
 }catch(e){}
 try{
  var AC=window.AudioContext||window.webkitAudioContext;
  if(AC){if(!window.__prayerAudioCtx)window.__prayerAudioCtx=new AC();
   if(window.__prayerAudioCtx.state==="suspended")window.__prayerAudioCtx.resume();}
 }catch(e){}
}
function prayerChime(){
 try{
  var AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return;
  var ctx=window.__prayerAudioCtx||new AC();window.__prayerAudioCtx=ctx;
  if(ctx.state==="suspended")ctx.resume();
  [660,880,1174].forEach(function(f,i){
   var o=ctx.createOscillator(),g=ctx.createGain();
   o.frequency.value=f;o.connect(g);g.connect(ctx.destination);
   var t=ctx.currentTime+i*.18;
   g.gain.setValueAtTime(.14,t);
   g.gain.exponentialRampToValueAtTime(.001,t+.55);
   o.start(t);o.stop(t+.55);
  });
 }catch(e){}
}
var prayerQiblaAudio=null;
function prayerQiblaAudioEl(){
 if(!prayerQiblaAudio){
  try{prayerQiblaAudio=new Audio("/assets/qibla-voice-male.mp3");prayerQiblaAudio.preload="auto";}catch(e){prayerQiblaAudio=null;}
 }
 return prayerQiblaAudio;
}
function prayerPrimeQiblaAudio(){
 /* inside a user tap: load + muted play/pause unlocks later playback on mobile */
 var a=prayerQiblaAudioEl();if(!a)return;
 try{a.load();a.muted=true;var pr=a.play();
  if(pr&&pr.then)pr.then(function(){try{a.pause();a.currentTime=0;a.muted=false;}catch(e){}}).catch(function(){try{a.muted=false;}catch(e){}});
  else{a.pause();a.muted=false;}
 }catch(e){try{a.muted=false;}catch(e2){}}
}
function prayerSpeakQibla(){
 /* embedded recorded MALE voice first (device TTS may only have a female
    Arabic voice); fall back to device TTS, then chime */
 if(LANG!=="en"){
  var a=prayerQiblaAudioEl();
  if(a){
   try{
    a.muted=false;a.currentTime=0;
    var pr=a.play();
    if(pr&&pr.catch)pr.catch(function(){prayerSpeakQiblaTTS();});
    return true;
   }catch(e){}
  }
 }
 return prayerSpeakQiblaTTS();
}
function prayerSpeakQiblaTTS(){
 var spoke=false,hasVoice=false;
 try{
  if("speechSynthesis" in window&&typeof SpeechSynthesisUtterance!=="undefined"){
   prayerPickVoice();hasVoice=!!prayerArVoice;
   var u=new SpeechSynthesisUtterance(L("أنت على القبلة الصحيحة","You are facing the correct qibla direction"));
   u.lang=LANG==="en"?"en-US":"ar-SA";u.rate=.92;u.pitch=prayerVoicePitch;u.volume=1;
   if(prayerArVoice)try{u.voice=prayerArVoice;}catch(e){}
   /* Chrome Android drops an utterance spoken immediately after cancel():
      cancel only when busy, then speak after a short delay */
   var busy=speechSynthesis.speaking||speechSynthesis.pending;
   if(busy)speechSynthesis.cancel();
   speechSynthesis.resume();
   setTimeout(function(){
    try{speechSynthesis.resume();speechSynthesis.speak(u);}catch(e){}
   },busy?120:0);
   spoke=true;
  }
 }catch(e){spoke=false;}
 /* no Arabic voice on this device: chime too, so the user always hears a signal */
 if(!spoke||!hasVoice)prayerChime();
 return spoke;
}
function prayerAnnounceQibla(){
 if(navigator.vibrate)try{navigator.vibrate([140,70,140]);}catch(e){}
 if(!prayerQiblaVoiceOn())return;
 prayerSpeakQibla();
}
function prayerTestQiblaVoice(){
 prayerUnlockAudio();
 if(!prayerQiblaVoiceOn())
  toast(L("صوت القبلة متوقف من المفتاح — ده اختبار بس، فعّله عشان يشتغل مع البوصلة.","Qibla voice is off — this is only a test; enable the toggle for the compass."));
 setTimeout(function(){prayerSpeakQibla();},250);
}
var prayerAlignTimer=null,prayerLastDiff=null;
function prayerQiblaAlignCheck(diff){
 var ad=Math.abs(diff),now=Date.now();
 prayerLastDiff=diff;
 if(ad>10){prayerAlignArmed=true;prayerAlignAnnounced=false;prayerAlignSince=null;
  if(prayerAlignTimer){clearTimeout(prayerAlignTimer);prayerAlignTimer=null;}return;}
 if(ad<=4){
  if(prayerAlignSince===null)prayerAlignSince=now;
  if(prayerAlignArmed&&!prayerAlignAnnounced){
   if(now-prayerAlignSince>=700){
    prayerAlignAnnounced=true;prayerAlignArmed=false;
    prayerAnnounceQibla();
   }else if(!prayerAlignTimer){
    prayerAlignTimer=setTimeout(function(){
     prayerAlignTimer=null;
     if(prayerLastDiff!==null&&Math.abs(prayerLastDiff)<=4)
      prayerQiblaAlignCheck(prayerLastDiff);
    },750);
   }
  }
 }else{prayerAlignSince=null;
  if(prayerAlignTimer){clearTimeout(prayerAlignTimer);prayerAlignTimer=null;}}
}
function prayerShareText(){return window.__prayerShareText||"";}
function prayerCopy(){
 var t=prayerShareText();if(!t)return;
 if(typeof copyText==="function")copyText(t,function(){toast(L("اتنسخت المواقيت ✓","Prayer times copied ✓"));});
}
function prayerShare(){
 var t=prayerShareText();if(!t)return;
 if(navigator.share)navigator.share({title:L("مواقيت الصلاة والقبلة","Prayer times & qibla"),text:t}).catch(function(){});
 else prayerCopy();
}
function prayerAlertSetting(){
 try{return JSON.parse(localStorage.getItem("alqaisar:prayer-alert")||"null")||{on:false,mins:10};}catch(e){return {on:false,mins:10};}
}
function prayerToggleAlert(el){
 var minsEl=document.getElementById("prayerAlertMins");
 var set={on:!!el.checked,mins:minsEl?parseInt(minsEl.value,10)||10:10};
 try{localStorage.setItem("alqaisar:prayer-alert",JSON.stringify(set));}catch(e){}
 if(set.on){
  if("Notification" in window&&Notification.permission==="default")Notification.requestPermission();
  toast(L("هيوصلك تنبيه قبل الأذان بـ","You will be alerted ")+set.mins+L(" دقائق طول ما الصفحة مفتوحة."," minutes before adhan while this page is open."));
 }
}
function prayerAlertMinsChange(el){
 var set=prayerAlertSetting();set.mins=parseInt(el.value,10)||10;
 try{localStorage.setItem("alqaisar:prayer-alert",JSON.stringify(set));}catch(e){}
}
function prayerFireAlert(label){
 var title=L("اقترب وقت ","Approaching ")+label;
 var body=L("باقي دقائق على الأذان — استعد للصلاة.","A few minutes to adhan — get ready for prayer.");
 try{
  if("Notification" in window&&Notification.permission==="granted")
   new Notification(title,{body:body,icon:"/icons/icon-192.png"});
 }catch(e){}
 toast("🕌 "+title);
 try{
  var AC=window.AudioContext||window.webkitAudioContext;
  if(AC){var ctx=new AC(),o=ctx.createOscillator(),g=ctx.createGain();
   o.frequency.value=880;o.connect(g);g.connect(ctx.destination);
   g.gain.setValueAtTime(.12,ctx.currentTime);
   g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+1.2);
   o.start();o.stop(ctx.currentTime+1.2);}
 }catch(e){}
 if(navigator.vibrate)navigator.vibrate([200,100,200]);
}
var prayerLastShownHeading=null,prayerLastShownDiff=null;
function prayerCompassUpdate(){
 var headEl=document.getElementById("prayerHeading");
 var align=document.getElementById("prayerAlign");
 var calib=document.getElementById("prayerCalib");
 if(prayerHeading===null||prayerQiblaDeg===null)return;
 var diff=prayerAngDiff(prayerQiblaDeg,prayerHeading);
 var shownH=Math.round(prayerHeading),shownD=Math.round(Math.abs(diff));
 if(headEl&&(shownH!==prayerLastShownHeading||shownD!==prayerLastShownDiff)){
  prayerLastShownHeading=shownH;prayerLastShownDiff=shownD;
  headEl.textContent=L("اتجاه هاتفك: ","Your phone heading: ")+fmt(shownH)+"° · "+
   L("القبلة على بُعد ","Qibla is ")+fmt(shownD)+"° "+
   (Math.abs(diff)<=4?"":diff>0?L("يمينك","to your right"):L("شمالك","to your left"));
 }
 prayerQiblaAlignCheck(diff);
 if(align){
  var ok=Math.abs(diff)<=4;
  var txt=ok?L("✅ أنت على القبلة الصحيحة","✅ You are facing the correct qibla direction"):
   Math.abs(diff)<=10?L("قريب جداً… ظبّط لفّة بسيطة","Very close… adjust slightly"):
   L("لفّ الهاتف حتى يصل السهم الذهبي لأعلى","Turn your phone until the gold arrow points up");
  if(align.textContent!==txt)align.textContent=txt;
  align.style.color=ok?"var(--ok)":"var(--muted)";
  align.style.fontWeight=ok?"800":"600";
  align.style.fontSize=ok?"1.15rem":"";
 }
 if(calib){
  var poor=(prayerAccuracy!==null&&(prayerAccuracy<0||prayerAccuracy>25))||prayerRelativeOnly;
  var msg=poor?L("⚠️ دقة البوصلة ضعيفة دلوقتي — حرّك الموبايل على شكل 8 كذا مرة وابعد عن المعادن والمغناطيس والسماعات.",
   "⚠️ Compass accuracy is low — move the phone in a figure-8 a few times, away from metal, magnets and speakers."):"";
  if(calib.textContent!==msg)calib.textContent=msg;
  calib.style.display=msg?"block":"none";
 }
}

function prayerInAppBrowser(){
 var ua=navigator.userAgent||"";
 if(/FBAN|FBAV|FB_IAB|Instagram/i.test(ua))return "facebook";
 if(/WhatsApp/i.test(ua))return "whatsapp";
 if(/Telegram/i.test(ua))return "telegram";
 if(/; wv\)/.test(ua))return "webview";
 return "";
}
function prayerBrowserName(){
 var ua=navigator.userAgent||"";
 if(prayerInAppBrowser())return L("متصفح داخل تطبيق","in-app browser");
 if(/SamsungBrowser/i.test(ua))return "Samsung Internet";
 if(/EdgA|EdgiOS|Edg\//i.test(ua))return "Edge";
 if(/FxiOS|Firefox/i.test(ua))return "Firefox";
 if(/CriOS|Chrome/i.test(ua))return "Chrome";
 if(/Safari/i.test(ua))return "Safari";
 return L("متصفحك","your browser");
}
function prayerSensorLine(){
 var el=document.getElementById("prayerSensorLine");if(!el)return;
 var st=prayerSensorState==="absolute"?L("قراءة مطلقة ✅","absolute reading ✅"):
  prayerSensorState==="relative"?L("قراءة تقريبية ⚠️","approximate reading ⚠️"):
  prayerSensorState==="generic"?L("قراءة مطلقة ✅","absolute reading ✅"):
  prayerSensorState==="waiting"?L("مستني قراءة الحساس…","waiting for sensor…"):
  prayerSensorState==="none"?L("لا توجد قراءة ❌","no reading ❌"):
  L("مش مفعّلة","off");
 var h=prayerHeading===null?"—":Math.round(prayerHeading)+"°";
 var txt=L("حالة الحساس: ","Sensor: ")+st+" · "+L("اتجاهك: ","heading: ")+h+" · "+prayerBrowserName()+" · v2";
 if(txt!==prayerLastDiagShown){prayerLastDiagShown=txt;el.textContent=txt;}
}
function prayerShowDiagnosis(kind){
 var el=document.getElementById("prayerDiag");if(!el)return;
 var inApp=prayerInAppBrowser();
 var steps=[];
 if(inApp){
  steps.push(L("إنت فاتح الموقع من جوه تطبيق، والتطبيقات دي بتمنع حساس البوصلة.","You opened the site inside an app, and those apps block the compass sensor."));
  steps.push(L("١) اضغط ⋮ أو زر المشاركة واختار «فتح في المتصفح» (Chrome أو Samsung Internet).","1) Tap ⋮ or Share and choose \"Open in browser\" (Chrome or Samsung Internet)."));
  steps.push(L("٢) أو انسخ الرابط islamalqaisar.live والصقه في المتصفح مباشرة.","2) Or copy islamalqaisar.live and paste it directly in your browser."));
 }else if(kind==="null"){
  steps.push(L("المتصفح بيبعت قراءات فاضية — إذن حساسات الحركة مقفول للموقع ده.","The browser sends empty readings — motion sensors are blocked for this site."));
  steps.push(L("١) افتح إعدادات المتصفح ← إعدادات المواقع ← حساسات الحركة، واسمح بيها.","1) Browser settings → Site settings → Motion sensors → Allow."));
  steps.push(L("٢) حدّث الصفحة واضغط «فعّل البوصلة الحية» تاني.","2) Refresh the page and tap Enable again."));
 }else{
  steps.push(L("مفيش أي قراءة وصلت من حساس البوصلة لحد دلوقتي.","No compass reading has arrived yet."));
  steps.push(L("١) اتأكد إنك فاتح الموقع في المتصفح نفسه (Chrome أو Samsung Internet) مش من جوه فيسبوك أو واتساب.","1) Make sure you opened the site in the browser itself (Chrome/Samsung Internet), not inside Facebook/WhatsApp."));
  steps.push(L("٢) من إعدادات المتصفح ← إعدادات المواقع ← حساسات الحركة: اسمح بيها، وبعدين حدّث الصفحة.","2) Browser settings → Site settings → Motion sensors: allow, then refresh."));
  steps.push(L("٣) حرّك الموبايل على شكل 8 كذا مرة للمعايرة، وابعد عن المعادن والمغناطيس.","3) Move the phone in a figure-8 to calibrate, away from metal and magnets."));
  steps.push(L("٤) لو لسه واقفة، جرّب متصفح تاني (Chrome) — ولحد ما تشتغل اعتمد درجة القبلة والسهم الذهبي الثابت فوق.","4) If still frozen, try another browser (Chrome) — meanwhile use the qibla degree and fixed gold arrow above."));
 }
 el.innerHTML="<b>"+L("🧭 البوصلة مش واصلها قراءة — اعمل كده:","🧭 No compass reading — do this:")+"</b><br>"+steps.join("<br>");
 el.style.display="block";
}
function prayerHideDiagnosis(){
 var el=document.getElementById("prayerDiag");
 if(el){el.style.display="none";el.innerHTML="";}
}
function prayerTryGenericSensor(){
 /* Chromium/Samsung fallback: AbsoluteOrientationSensor when orientation events stay silent */
 if(prayerGenericTried||typeof window.AbsoluteOrientationSensor==="undefined")return;
 prayerGenericTried=true;
 try{
  var sensor=new AbsoluteOrientationSensor({frequency:20,referenceFrame:"screen"});
  prayerGenericSensor=sensor;
  sensor.addEventListener("reading",function(){
   var q=sensor.quaternion;if(!q)return;
   var x=q[0],y=q[1],z=q[2],w=q[3];
   var m01=2*(x*y-z*w),m11=1-2*(x*x+z*z);
   var h=Math.atan2(m01,m11)*180/Math.PI;if(h<0)h+=360;
   prayerSensorState="generic";prayerRelativeOnly=false;prayerHeadingSeen=true;
   prayerLastEventAt=Date.now();prayerEventCount++;
   prayerHideDiagnosis();
   prayerFeedHeading(h);prayerCompassUpdate();prayerSensorLine();
  });
  sensor.addEventListener("error",function(){prayerGenericSensor=null;});
  sensor.start();
 }catch(e){prayerGenericSensor=null;}
}
function prayerCompassWatchdog(){
 if(prayerDiagTimer)clearTimeout(prayerDiagTimer);
 prayerDiagTimer=setTimeout(function(){
  prayerDiagTimer=null;
  if(prayerHeadingSeen){prayerHideDiagnosis();return;}
  prayerTryGenericSensor();
  setTimeout(function(){
   if(prayerHeadingSeen){prayerHideDiagnosis();prayerSensorLine();return;}
   prayerSensorState="none";prayerSensorLine();
   prayerShowDiagnosis(prayerEventCount>0&&prayerNullCount>=prayerEventCount?"null":"none");
  },1500);
 },2500);
}
function prayerEnableCompass(){
 prayerUnlockAudio();
 var btn=document.getElementById("prayerCompassBtn");
 /* pull any newer service worker so a stale cached build cannot keep the needle dead */
 try{
  if("serviceWorker" in navigator&&navigator.serviceWorker.getRegistration){
   navigator.serviceWorker.getRegistration().then(function(reg){if(reg)reg.update();}).catch(function(){});
  }
 }catch(e){}
 function start(){
  prayerCompassOn=true;
  prayerSensorState=prayerHeadingSeen?(prayerRelativeOnly?"relative":"absolute"):"waiting";
  prayerSensorLine();
  if(!prayerListenersOn){
   prayerListenersOn=true;
   function handler(e){
    prayerEventCount++;prayerLastEventAt=Date.now();
    var r=prayerExtractHeading(e);
    if(!r){prayerNullCount++;return;}
    var now=Date.now();
    if(r.absolute){prayerAbsSeenAt=now;prayerRelativeOnly=false;prayerSensorState="absolute";}
    else{
     /* relative alpha has an arbitrary origin: never let it fight the absolute compass,
        but when ONLY relative events exist the needle must still move (approximate) */
     if(now-prayerAbsSeenAt<3000)return;
     prayerRelativeOnly=true;prayerSensorState="relative";
    }
    if(r.accuracy!==null)prayerAccuracy=r.accuracy;
    prayerHeadingSeen=true;
    prayerHideDiagnosis();
    prayerFeedHeading(r.heading);
    prayerCompassUpdate();
    prayerSensorLine();
   }
   window.addEventListener("deviceorientationabsolute",handler,true);
   window.addEventListener("deviceorientation",handler,true);
  }
  if(btn)btn.textContent=L("🧭 البوصلة الحية شغالة — اضغط تاني لو واقفة","🧭 Live compass on — tap again if frozen");
  toast(L("حرّك الهاتف على شكل 8 للمعايرة، وابعد عن المعادن.","Move the phone in a figure-8 to calibrate, away from metal."));
  prayerCompassWatchdog();
 }
 if(typeof DeviceOrientationEvent!=="undefined"&&
    typeof DeviceOrientationEvent.requestPermission==="function"){
  DeviceOrientationEvent.requestPermission().then(function(res){
   if(res==="granted")start();
   else{
    /* denied prompt must not leave a dead needle: attach listeners + watchdog anyway,
       events may still arrive (settings change, generic sensor) and diagnosis stays visible */
    start();
    prayerSensorState="none";prayerSensorLine();prayerShowDiagnosis("null");
    toast(L("رفضت إذن البوصلة — اسمح بالحركة والاتجاه من إعدادات المتصفح، أو اعتمد الدرجات والسهم الثابت.","Compass permission denied — allow motion & orientation in browser settings, or use the bearing and fixed arrow."));
   }
  }).catch(function(){start();});
 }else if(typeof DeviceOrientationEvent!=="undefined")start();
 else{
  prayerSensorState="none";prayerSensorLine();prayerShowDiagnosis("none");
  toast(L("جهازك لا يدعم بوصلة حية — اعتمد الدرجات والخريطة.","Your device has no live compass — use the bearing and map."));
 }
}
var prayerTimer=null;
function runPrayer(v){
 var city=PRAYER_CITIES.filter(function(c){return c[0]===v.city;})[0]||PRAYER_CITIES[0];
 var lat=num(v.lat),lng=num(v.lng);
 if(lat===null&&city[2]!==null)lat=city[2];
 if(lng===null&&city[3]!==null)lng=city[3];
 if(lat===null||lng===null)throw L("دخّل خط العرض وخط الطول، أو اختار مدينة من القائمة.","Enter latitude and longitude, or pick a city.");
 if(lat<-90||lat>90||lng<-180||lng>180)throw L("الإحداثيات غير صحيحة.","Invalid coordinates.");
 var tz=(v.tz||"").trim()||city[4]||Intl.DateTimeFormat().resolvedOptions().timeZone||"Africa/Cairo";
 var date=v.date?new Date(v.date+"T12:00:00"):new Date();
 if(isNaN(date.getTime()))date=new Date();
 var times=prayerTimes(lat,lng,tz,date,v.method||"egypt",v.asr==="hanafi"?2:1);
 var names={fajr:L("الفجر","Fajr"),sunrise:L("الشروق","Sunrise"),dhuhr:L("الظهر","Dhuhr"),
  asr:L("العصر","Asr"),maghrib:L("المغرب","Maghrib"),isha:L("العشاء","Isha")};
 var order=["fajr","sunrise","dhuhr","asr","maghrib","isha"];
 var qibla=qiblaBearing(lat,lng);
 var dirs=[L("شمال","North"),L("شمال شرق","Northeast"),L("شرق","East"),L("جنوب شرق","Southeast"),
  L("جنوب","South"),L("جنوب غرب","Southwest"),L("غرب","West"),L("شمال غرب","Northwest")];
 var dirName=dirs[Math.round(qibla/45)%8];
 var icons={fajr:"🌅",sunrise:"☀️",dhuhr:"🌞",asr:"🌤️",maghrib:"🌇",isha:"🌙"};
 var cardsHtml=order.map(function(k){
  return '<div class="pq-card" data-prayer="'+k+'" style="background:var(--surface);border:1.5px solid var(--line);'+
   'border-radius:16px;padding:14px 8px;text-align:center;transition:all .3s">'+
   '<div style="font-size:22px;line-height:1">'+icons[k]+'</div>'+
   '<div style="font-weight:800;margin-top:6px">'+names[k]+'</div>'+
   '<div dir="ltr" style="font-size:1.12rem;font-weight:900;color:var(--brand);margin-top:2px">'+fmtTime(times[k])+'</div>'+
   '<div class="pq-tag" style="font-size:.72rem;font-weight:800;min-height:1em;color:var(--accent)"></div></div>';
 }).join("");
 prayerQiblaDeg=qibla;prayerSensorState=prayerCompassOn?(prayerHeadingSeen?(prayerRelativeOnly?"relative":"absolute"):"waiting"):"off";prayerAlignSince=null;prayerAlignAnnounced=false;prayerAlignArmed=true;prayerSmoothX=null;prayerSmoothY=null;prayerDialAngle=null;prayerHeading=null;prayerLastShownHeading=null;prayerLastShownDiff=null;
 var compass='<svg width="180" height="180" viewBox="0 0 180 180" role="img" aria-label="'+
  L("بوصلة اتجاه القبلة","Qibla compass")+'" style="display:block;margin:6px auto;max-width:100%">'+
  '<circle cx="90" cy="90" r="84" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>'+
  '<g id="prayerDial">'+
  '<text x="90" y="24" text-anchor="middle" font-size="15" font-weight="800" fill="var(--danger)">N</text>'+
  '<text x="90" y="166" text-anchor="middle" font-size="14" fill="var(--muted)">S</text>'+
  '<text x="160" y="95" text-anchor="middle" font-size="14" fill="var(--muted)">E</text>'+
  '<text x="20" y="95" text-anchor="middle" font-size="14" fill="var(--muted)">W</text>'+
  '<g transform="rotate('+qibla.toFixed(1)+' 90 90)">'+
  '<polygon points="90,16 100,90 80,90" fill="#c9a227"/>'+
  '<text x="90" y="12" text-anchor="middle" font-size="15">🕋</text></g></g>'+
  '<polygon points="90,4 96,18 84,18" fill="var(--brand)"/>'+
  '<circle cx="90" cy="90" r="6" fill="var(--brand)"/></svg>';
 var alertSet=prayerAlertSetting();
 var placeLabel=prayerPlaceLabel(lat,lng,city);
 window.__prayerShareText=
  L("🕌 مواقيت الصلاة — ","🕌 Prayer times — ")+placeLabel+"\n"+
  order.map(function(k){return names[k]+": "+fmtTime(times[k]);}).join("\n")+"\n"+
  L("اتجاه القبلة: ","Qibla: ")+fmt(qibla,1)+"° "+L("من الشمال","from North")+"\n"+
  "https://islamalqaisar.live/tools/prayer.html";
 showResult(
  '<div style="background:linear-gradient(135deg,var(--brand-deep),var(--brand));color:#fff;'+
  'border-radius:20px;padding:20px 16px;text-align:center;box-shadow:var(--shadow)">'+
  '<div style="opacity:.85;font-size:.9rem">📍 <span id="prayerPlaceName">'+esc(placeLabel)+"</span></div>"+
  '<div id="prayerNext" style="font-size:1.35rem;font-weight:900;margin-top:6px"></div>'+
  '<div style="background:rgba(255,255,255,.25);border-radius:999px;height:8px;margin-top:14px;overflow:hidden">'+
  '<div id="prayerProgress" style="background:#e8a13a;height:100%;width:0%;border-radius:999px;transition:width 1s linear"></div></div>'+
  '<div id="prayerProgressLabel" style="opacity:.85;font-size:.82rem;margin-top:6px"></div></div>'
  +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:10px;margin-top:14px">'
  +cardsHtml+"</div>"
  +'<div style="background:var(--surface);border:1.5px solid var(--line);border-radius:20px;'+
  'padding:16px;margin-top:14px;text-align:center">'
  +big(L("اتجاه القبلة: ","Qibla direction: ")+fmt(qibla,1)+"° "+L("من الشمال","from North")+" ("+dirName+")")
  +compass
  +'<div id="prayerHeading" style="color:var(--muted);font-size:.9rem"></div>'
  +'<div id="prayerAlign" style="margin-top:4px">'+
   L("فعّل البوصلة الحية ولفّ حتى يصل السهم الذهبي لأعلى","Enable the live compass and turn until the gold arrow points up")+"</div>"
  +'<button type="button" class="btn" id="prayerCompassBtn" style="margin-top:12px" onclick="prayerEnableCompass()">'+
   L("🧭 فعّل البوصلة الحية","🧭 Enable live compass")+"</button>"
  +'<label style="display:inline-flex;gap:6px;align-items:center;font-weight:700;margin-inline-start:12px;vertical-align:middle">'+
   '<input type="checkbox" id="prayerQiblaVoice" '+(prayerQiblaVoiceOn()?"checked":"")+' onchange="prayerToggleQiblaVoice(this)">'+
   L("🔊 صوت «أنت على القبلة الصحيحة»","🔊 Voice announcement")+"</label>"
  +'<button type="button" class="btn ghost" style="margin-top:12px;margin-inline-start:8px" onclick="prayerTestQiblaVoice()">'+
   L("🔊 جرّب الصوت","🔊 Test voice")+'</button>'
  +'<div id="prayerCalib" style="display:none;color:var(--danger);font-weight:700;margin-top:10px"></div>'
  +'<div id="prayerSensorLine" style="color:var(--muted);font-size:.82rem;margin-top:10px"></div>'
  +'<div id="prayerDiag" style="display:none;text-align:start;background:var(--surface);border:1.5px solid var(--danger);border-radius:12px;padding:12px;margin-top:10px;line-height:1.9"></div>'
  +'<div class="note" style="margin-top:10px">'+
   L("لما تقف على القبلة الصحيحة هتسمع صوت يقولك «أنت على القبلة الصحيحة» مع اهتزاز. للمعايرة: حرّك الهاتف على شكل 8 وابعد عن المعادن والمغناطيس. إن لم يدعم جهازك البوصلة، اعتمد الدرجات والسهم الثابت.",
     "When you stand aligned with the qibla you will hear a voice announcement with vibration. To calibrate, move the phone in a figure-8 away from metal and magnets. If your device has no compass, use the bearing and fixed arrow.")+"</div></div>"
  +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;align-items:center">'+
  '<label style="display:inline-flex;gap:6px;align-items:center;font-weight:700">'+
  '<input type="checkbox" id="prayerAlertOn" '+(alertSet.on?"checked":"")+' onchange="prayerToggleAlert(this)">'+
  L("تنبيه قبل الأذان","Alert before adhan")+"</label>"+
  '<select id="prayerAlertMins" onchange="prayerAlertMinsChange(this)" style="padding:8px;border-radius:10px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink)">'+
  [5,10,15,30].map(function(m){return '<option value="'+m+'"'+(alertSet.mins===m?" selected":"")+">"+m+" "+L("دقائق","min")+"</option>";}).join("")+
  "</select>"+
  '<button type="button" class="btn ghost" onclick="prayerShare()">'+L("مشاركة","Share")+"</button>"+
  '<button type="button" class="btn ghost" onclick="prayerCopy()">'+L("نسخ المواقيت","Copy times")+"</button></div>"
  +rows([[L("المكان","Location"),esc(placeLabel)+" ("+fmt(lat,5)+", "+fmt(lng,5)+")"],
         [L("مصدر الموقع","Location source"),esc(prayerSourceLabel(lat,lng))],
         [L("المسافة إلى الكعبة","Distance to the Kaaba"),fmt(Math.round(prayerDistKm(lat,lng,21.4225,39.8262)))+" "+L("كم","km")],
         [L("المنطقة الزمنية","Time zone"),esc(tz)],
         [L("التاريخ","Date"),date.toLocaleDateString(LANG==="en"?"en-GB":"ar-EG-u-nu-latn")]])
  +note(L("حساب فلكي محلي على جهازك. قد تختلف دقيقة أو دقيقتان عن التقويم الرسمي المحلي، فاعتمد أذان مسجدك عند الاختلاف. التنبيه يعمل طول ما الصفحة مفتوحة.",
          "Calculated locally on your device. It may differ by a minute or two from your official local calendar — follow your mosque's adhan if they differ. Alerts work while this page stays open.")));
 if(prayerTimer)clearInterval(prayerTimer);
 function tick(){
  var el=document.getElementById("prayerNext");
  if(!el){clearInterval(prayerTimer);prayerTimer=null;return;}
  var now=new Date();
  var local=new Date(now.toLocaleString("en-US",{timeZone:tz}));
  var nowH=local.getHours()+local.getMinutes()/60+local.getSeconds()/3600;
  var seq=["fajr","dhuhr","asr","maghrib","isha"];
  var next=null,prev=null;
  seq.forEach(function(k){
   if(times[k]===null)return;
   if(times[k]>nowH&&next===null)next={k:k,h:times[k]};
   if(times[k]<=nowH)prev={k:k,h:times[k]};
  });
  var label,diff,span,elapsed;
  if(next){label=names[next.k];diff=next.h-nowH;
   var prevH=prev?prev.h:(times.isha!==null?times.isha-24:next.h-6);
   span=next.h-prevH;elapsed=nowH-prevH;
  }else{label=names.fajr+" "+L("غدًا","tomorrow");
   diff=(times.fajr===null?0:times.fajr+24-nowH);
   span=diff+(prev?nowH-prev.h:0);elapsed=prev?nowH-prev.h:0;}
  var s=Math.max(0,Math.round(diff*3600));
  var hh=Math.floor(s/3600),mm=Math.floor(s%3600/60),ss=s%60;
  el.textContent=L("الصلاة التالية: ","Next prayer: ")+label+" — "+
   L("بعد ","in ")+hh+":"+(mm<10?"0":"")+mm+":"+(ss<10?"0":"")+ss;
  var pct=span>0?Math.min(100,Math.max(0,elapsed/span*100)):0;
  var bar=document.getElementById("prayerProgress");
  if(bar)bar.style.width=pct.toFixed(1)+"%";
  var pl=document.getElementById("prayerProgressLabel");
  if(pl)pl.textContent=(prev?L("الصلاة الحالية: ","Current prayer: ")+names[prev.k]+" · ":"")+
   fmt(Math.round(pct))+"% "+L("من الوقت حتى الصلاة التالية","of the way to the next prayer");
  order.forEach(function(k){
   var card=document.querySelector('.pq-card[data-prayer="'+k+'"]');
   if(!card)return;
   var tag=card.querySelector(".pq-tag");
   var isNext=next&&next.k===k,isCur=prev&&prev.k===k;
   card.style.borderColor=isNext?"#c9a227":isCur?"var(--brand)":"var(--line)";
   card.style.boxShadow=isNext?"0 8px 24px rgba(201,162,39,.35)":"none";
   card.style.transform=isNext?"translateY(-3px)":"none";
   if(tag)tag.textContent=isNext?L("التالية ⏳","Next ⏳"):isCur?L("الحالية","Current"):"";
  });
  var set=prayerAlertSetting();
  if(set.on&&next){
   var minsLeft=diff*60;
   var key=local.toDateString()+"-"+next.k;
   if(minsLeft<=set.mins&&minsLeft>0&&!prayerAlertFired[key]){
    prayerAlertFired[key]=1;prayerFireAlert(names[next.k]);
   }
  }
 }
 tick();prayerTimer=setInterval(tick,1000);
 prayerCompassUpdate();
}
/* ----- prayer location state, map (Leaflet + OpenStreetMap), reverse geocoding ----- */
var PRAYER_LS_KEY="alqaisar:prayer-location";
var prayerState=null;      /* {lat,lng,accuracy,source,name,tz} */
var prayerMap=null,prayerMarker=null,prayerCircle=null,prayerLine=null,prayerKaabaMarker=null;
var leafletPromise=null;
function prayerSaveState(){
 try{if(prayerState)localStorage.setItem(PRAYER_LS_KEY,JSON.stringify(prayerState));}catch(e){}
}
function prayerLoadState(){
 try{
  var raw=localStorage.getItem(PRAYER_LS_KEY);
  if(!raw)return null;
  var st=JSON.parse(raw);
  if(st&&isFinite(st.lat)&&isFinite(st.lng))return st;
 }catch(e){}
 return null;
}
function prayerDistKm(lat1,lng1,lat2,lng2){
 var R=6371,dLat=dtr(lat2-lat1),dLng=dtr(lng2-lng1);
 var a=Math.sin(dLat/2)*Math.sin(dLat/2)+
  Math.cos(dtr(lat1))*Math.cos(dtr(lat2))*Math.sin(dLng/2)*Math.sin(dLng/2);
 return 2*R*Math.asin(Math.sqrt(a));
}
function prayerNearestCity(lat,lng){
 var best=null,bestD=1e9;
 PRAYER_CITIES.forEach(function(c){
  if(c[2]===null)return;
  var d=prayerDistKm(lat,lng,c[2],c[3]);
  if(d<bestD){bestD=d;best=c;}
 });
 return {city:best,distKm:bestD};
}
function prayerPlaceLabel(lat,lng,city){
 if(prayerState&&Math.abs(prayerState.lat-lat)<1e-9&&Math.abs(prayerState.lng-lng)<1e-9&&prayerState.name)
  return prayerState.name;
 if(city&&city[0]!=="custom"&&city[2]!==null&&Math.abs(city[2]-lat)<1e-9&&Math.abs(city[3]-lng)<1e-9)
  return city[1];
 var near=prayerNearestCity(lat,lng);
 return L("بالقرب من ","Near ")+near.city[1].split(" / ")[LANG==="en"?1:0]+
  " ("+fmt(near.distKm,0)+" "+L("كم","km")+")";
}
function prayerSourceLabel(lat,lng){
 if(prayerState&&Math.abs(prayerState.lat-lat)<1e-9&&Math.abs(prayerState.lng-lng)<1e-9){
  if(prayerState.source==="gps")
   return L("موقعك الحقيقي من جهازك","Your real device location")+
    (prayerState.accuracy?" — "+L("الدقة ±","accuracy ±")+fmt(Math.round(prayerState.accuracy))+" "+L("متر","m"):"");
  if(prayerState.source==="map")return L("نقطة اخترتها على الخريطة","Point you picked on the map");
  if(prayerState.source==="saved")return L("موقعك المحفوظ على هذا الجهاز","Your location saved on this device")+
   (prayerState.accuracy?" — "+L("الدقة ±","accuracy ±")+fmt(Math.round(prayerState.accuracy))+" "+L("متر","m"):"");
 }
 return L("مدينة مختارة يدويًا — ليست موقعك بالضرورة","Manually chosen city — not necessarily your location");
}
function prayerStatus(html){
 var el=document.getElementById("prayerGeoStatus");
 if(el)el.innerHTML=html;
}
function prayerSetFields(lat,lng){
 var la=document.getElementById("f_lat"),ln=document.getElementById("f_lng"),
     ci=document.getElementById("f_city"),tz=document.getElementById("f_tz");
 if(la)la.value=Number(lat).toFixed(5);
 if(ln)ln.value=Number(lng).toFixed(5);
 if(ci)ci.value="custom";
 if(tz&&prayerState&&prayerState.tz)tz.value=prayerState.tz;
}
function prayerRecalc(){
 try{
  if(typeof gather==="function"&&typeof current!=="undefined"&&current&&current.custom==="prayer")
   runPrayer(gather());
 }catch(e){if(typeof showError==="function")showError(typeof e==="string"?e:String(e));}
}
function prayerReverseGeocode(lat,lng){
 /* Free OpenStreetMap Nominatim; disclosed in the tool UI. Coordinates are
    sent only to resolve the nearest place name. */
 var url="https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=12&lat="+
  encodeURIComponent(lat)+"&lon="+encodeURIComponent(lng)+
  "&accept-language="+(LANG==="en"?"en":"ar");
 return fetch(url,{headers:{"Accept":"application/json"}})
  .then(function(r){if(!r.ok)throw new Error(r.status);return r.json();})
  .then(function(d){
   var a=(d&&d.address)||{};
   var parts=[a.city||a.town||a.village||a.municipality||a.county,a.state,a.country]
    .filter(function(x,i,arr){return x&&arr.indexOf(x)===i;});
   var name=parts.length?parts.join("، "):(d&&d.display_name?String(d.display_name).split(",").slice(0,3).join("، "):null);
   if(name&&prayerState&&Math.abs(prayerState.lat-lat)<1e-9&&Math.abs(prayerState.lng-lng)<1e-9){
    prayerState.name=name;prayerSaveState();
    var el=document.getElementById("prayerPlaceName");
    if(el)el.textContent=name;
    prayerShowStatus();
   }
   return name;
  }).catch(function(){
   if(prayerState&&!prayerState.name&&
      Math.abs(prayerState.lat-lat)<1e-9&&Math.abs(prayerState.lng-lng)<1e-9){
    var near=prayerNearestCity(lat,lng);
    prayerState.name=L("بالقرب من ","Near ")+near.city[1].split(" / ")[LANG==="en"?1:0];
    prayerSaveState();prayerShowStatus();
    var el=document.getElementById("prayerPlaceName");
    if(el)el.textContent=prayerState.name;
   }
   return null;
  });
}
function prayerShowStatus(){
 if(!prayerState)return;
 var acc=prayerState.accuracy?
  " · "+L("الدقة ±","accuracy ±")+fmt(Math.round(prayerState.accuracy))+" "+L("متر","m"):"";
 var src=prayerState.source==="gps"?L("موقعك الحقيقي","Your real location"):
  prayerState.source==="map"?L("نقطة على الخريطة","Map point"):
  L("موقعك المحفوظ","Your saved location");
 prayerStatus("📍 <b>"+esc(prayerState.name||L("جارٍ معرفة اسم المكان…","Resolving place name…"))+
  "</b> · "+src+acc+" · <span dir=\"ltr\">"+fmt(prayerState.lat,5)+", "+fmt(prayerState.lng,5)+"</span>");
}
function prayerTzFor(lat,lng,fallback){
 /* Egypt has a single time zone; trust the coordinates over a phone
    whose clock zone may be set elsewhere. */
 if(lat>=22&&lat<=31.7&&lng>=24.7&&lng<=36.9)return "Africa/Cairo";
 return fallback||Intl.DateTimeFormat().resolvedOptions().timeZone||"Africa/Cairo";
}
function prayerApplyLocation(lat,lng,opts){
 opts=opts||{};
 prayerState={lat:lat,lng:lng,accuracy:opts.accuracy||null,
  source:opts.source||"map",name:opts.name||null,
  tz:prayerTzFor(lat,lng,opts.tz)};
 prayerSaveState();
 prayerSetFields(lat,lng);
 prayerShowStatus();
 prayerUpdateMap(true);
 if(opts.recalc!==false)prayerRecalc();
 if(!prayerState.name)prayerReverseGeocode(lat,lng);
}
function prayerUseLocation(){
 var btn=document.getElementById("prayerGeoBtn");
 if(!navigator.geolocation){
  prayerStatus(L("المتصفح لا يدعم تحديد الموقع. اختر مدينتك يدويًا من القائمة بالأسفل — لن ندّعي أنها موقعك.",
   "This browser does not support geolocation. Pick your city manually below — we will not claim it is your location."));
  return;
 }
 if(btn){btn.disabled=true;btn.textContent=L("جاري تحديد موقعك بدقة…","Locating you precisely…");}
 prayerStatus(L("اسمح للمتصفح بالوصول لموقعك…","Allow the browser to access your location…"));
 navigator.geolocation.getCurrentPosition(function(pos){
  if(btn){btn.disabled=false;btn.textContent=L("📍 حدّد موقعي","📍 Locate me");}
  prayerApplyLocation(pos.coords.latitude,pos.coords.longitude,{
   source:"gps",accuracy:pos.coords.accuracy,
   tz:Intl.DateTimeFormat().resolvedOptions().timeZone||"Africa/Cairo"});
  toast(L("اتحدد موقعك الحقيقي واتحسبت المواقيت عليه.","Your real location was used for the times."));
 },function(err){
  if(btn){btn.disabled=false;btn.textContent=L("📍 حدّد موقعي","📍 Locate me");}
  var msg;
  if(err&&err.code===1)
   msg=L("رفضت إذن الموقع، فمش هنعرف مكانك الحقيقي. اختر مدينتك يدويًا من القائمة أو انقر على الخريطة — المدينة الافتراضية ليست موقعك.",
    "Location permission was denied, so we cannot know your real place. Pick your city manually or tap the map — the default city is not your location.");
  else if(err&&err.code===3)
   msg=L("تحديد الموقع أخذ وقتًا طويلًا. جرّب تاني في مكان مفتوح، أو اختر مدينتك يدويًا من القائمة.",
    "Locating timed out. Try again outdoors, or pick your city manually.");
  else
   msg=L("تعذّر تحديد موقعك دلوقتي. اختر مدينتك يدويًا من القائمة أو انقر على الخريطة.",
    "Could not determine your location now. Pick your city manually or tap the map.");
  prayerStatus("⚠️ "+esc(msg));
  var ci=document.getElementById("f_city");
  if(ci)ci.focus();
 },{enableHighAccuracy:true,timeout:15000,maximumAge:0});
}
var prayerLeaflet=null;
function loadLeaflet(){
 /* NOTE: window.L is the site's translation helper; Leaflet also wants
    the global L, so capture Leaflet and restore the helper. */
 if(prayerLeaflet)return Promise.resolve(prayerLeaflet);
 if(leafletPromise)return leafletPromise;
 var siteL=window.L;
 leafletPromise=new Promise(function(resolve,reject){
  var css=document.createElement("link");
  css.rel="stylesheet";
  css.href="/assets/leaflet-1.9.4.css";
  document.head.appendChild(css);
  var s=document.createElement("script");
  s.src="/assets/leaflet-1.9.4.js";
  s.onload=function(){prayerLeaflet=window.L;window.L=siteL;resolve(prayerLeaflet);};
  s.onerror=function(){leafletPromise=null;reject(new Error("leaflet"));};
  document.head.appendChild(s);
 });
 return leafletPromise;
}
function prayerGreatCircle(lat,lng){
 /* points along the great circle from the user to the Kaaba */
 var pts=[],phi1=dtr(lat),lam1=dtr(lng),phi2=dtr(21.4225),lam2=dtr(39.8262);
 var d=2*Math.asin(Math.sqrt(Math.pow(Math.sin((phi2-phi1)/2),2)+
  Math.cos(phi1)*Math.cos(phi2)*Math.pow(Math.sin((lam2-lam1)/2),2)));
 if(!d)return [[lat,lng],[21.4225,39.8262]];
 for(var i=0;i<=60;i++){
  var f=i/60;
  var A=Math.sin((1-f)*d)/Math.sin(d),B=Math.sin(f*d)/Math.sin(d);
  var x=A*Math.cos(phi1)*Math.cos(lam1)+B*Math.cos(phi2)*Math.cos(lam2);
  var y=A*Math.cos(phi1)*Math.sin(lam1)+B*Math.cos(phi2)*Math.sin(lam2);
  var z=A*Math.sin(phi1)+B*Math.sin(phi2);
  pts.push([rtd(Math.atan2(z,Math.sqrt(x*x+y*y))),rtd(Math.atan2(y,x))]);
 }
 return pts;
}
function prayerUpdateMap(center){
 var box=document.getElementById("prayerMap");
 if(!box)return;
 loadLeaflet().then(function(LF){
  if(!document.getElementById("prayerMap"))return;
  if(!prayerMap){
   prayerMap=LF.map(box,{scrollWheelZoom:false});
   LF.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{
    maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(prayerMap);
   prayerMap.on("click",function(e){
    prayerApplyLocation(e.latlng.lat,e.latlng.lng,{source:"map"});
   });
  }
  var lat=prayerState?prayerState.lat:26.8,lng=prayerState?prayerState.lng:30.8;
  if(prayerState){
   var icon=LF.divIcon({className:"",html:'<div style="font-size:30px;line-height:1;text-shadow:0 1px 3px #000">📍</div>',
    iconSize:[30,30],iconAnchor:[15,28]});
   if(!prayerMarker){
    prayerMarker=LF.marker([lat,lng],{draggable:true,icon:icon}).addTo(prayerMap);
    prayerMarker.on("dragend",function(){
     var ll=prayerMarker.getLatLng();
     prayerApplyLocation(ll.lat,ll.lng,{source:"map"});
    });
   }else prayerMarker.setLatLng([lat,lng]);
   if(prayerCircle){prayerCircle.remove();prayerCircle=null;}
   if(prayerState.accuracy&&prayerState.accuracy>0)
    prayerCircle=LF.circle([lat,lng],{radius:prayerState.accuracy,color:"#0a7d5c",weight:1,fillOpacity:.12}).addTo(prayerMap);
   if(prayerLine)prayerLine.remove();
   prayerLine=LF.polyline(prayerGreatCircle(lat,lng),
    {color:"#c9a227",weight:3,dashArray:"8 6"}).addTo(prayerMap);
   if(!prayerKaabaMarker)
    prayerKaabaMarker=LF.marker([21.4225,39.8262],{icon:LF.divIcon({className:"",
     html:'<div style="font-size:24px;line-height:1;text-shadow:0 1px 3px #000">🕋</div>',
     iconSize:[24,24],iconAnchor:[12,22]})}).addTo(prayerMap)
     .bindPopup(L("الكعبة المشرفة","The Kaaba"));
   if(center)prayerMap.setView([lat,lng],Math.max(prayerMap.getZoom()||0,12));
  }else{
   prayerMap.setView([lat,lng],6);
  }
  setTimeout(function(){if(prayerMap)prayerMap.invalidateSize();},80);
 }).catch(function(err){
  if(window.console)console.error("prayer map",err);
  box.innerHTML='<div class="note">'+L("تعذّر تحميل الخريطة، لكن المواقيت والقبلة شغالين بالإحداثيات.",
   "The map could not load, but times and qibla still work from coordinates.")+"</div>";
 });
}
function prayerFitQibla(){
 if(prayerMap&&prayerLine)prayerMap.fitBounds(prayerLine.getBounds(),{padding:[30,30]});
}
function prayerInit(){
 var btn=document.getElementById("prayerGeoBtn");
 if(!btn||btn.dataset.iqInit)return;
 btn.dataset.iqInit="1";
 var ci=document.getElementById("f_city");
 if(ci)ci.addEventListener("change",function(){
  var city=PRAYER_CITIES.filter(function(c){return c[0]===ci.value;})[0];
  if(city&&city[2]!==null){
   prayerState=null;
   var la=document.getElementById("f_lat"),ln=document.getElementById("f_lng"),tz=document.getElementById("f_tz");
   if(la)la.value=city[2];if(ln)ln.value=city[3];if(tz)tz.value=city[4];
   prayerStatus(L("مدينة مختارة يدويًا: ","Manually chosen city: ")+"<b>"+esc(city[1])+"</b> — "+
    L("دي مش بالضرورة موقعك الحقيقي. اضغط «حدّد موقعي» للدقة.","this is not necessarily your real location. Tap “Locate me” for accuracy."));
   prayerState={lat:city[2],lng:city[3],accuracy:null,source:"city",name:city[1],tz:city[4]};
   prayerUpdateMap(true);prayerRecalc();
   prayerState=null;
  }
 });
 ["f_lat","f_lng"].forEach(function(id){
  var el=document.getElementById(id);
  if(el)el.addEventListener("change",function(){
   var la=num((document.getElementById("f_lat")||{}).value),
       ln=num((document.getElementById("f_lng")||{}).value);
   if(la!==null&&ln!==null)prayerApplyLocation(la,ln,{source:"map"});
  });
 });
 var saved=prayerLoadState();
 if(saved){
  prayerState=saved;
  if(!saved.source||saved.source==="gps")prayerState.source="saved";
  prayerSetFields(saved.lat,saved.lng);
  prayerShowStatus();
  prayerUpdateMap(true);
  prayerRecalc();
  if(!saved.name)prayerReverseGeocode(saved.lat,saved.lng);
 }else{
  prayerStatus(L("لسه ما حددناش موقعك. اضغط «حدّد موقعي» عشان نحسب على مكانك الحقيقي، أو اختر مدينتك يدويًا — القاهرة مجرد افتراضي وليست موقعك.",
   "We have not located you yet. Tap “Locate me” to calculate for your real place, or pick your city manually — Cairo is only a default, not your location."));
  prayerUpdateMap(false);
 }
}
setInterval(function(){
 if(document.getElementById("prayerGeoBtn"))prayerInit();
 else if(prayerMap){try{prayerMap.remove();}catch(e){}prayerMap=null;prayerMarker=null;prayerCircle=null;prayerLine=null;prayerKaabaMarker=null;}
},600);

/* ===== short links with stats ===== */
function linkApi(path,opts){
 opts=opts||{};
 var ctrl=(typeof AbortController!=="undefined")?new AbortController():null;
 var timer=ctrl?setTimeout(function(){ctrl.abort();},30000):null;
 var req={method:opts.method||"GET",headers:authHeaders(),
  body:opts.body?JSON.stringify(opts.body):undefined};
 if(ctrl)req.signal=ctrl.signal;
 return fetch(AUTH_API+path,req).then(function(res){
  if(timer)clearTimeout(timer);
  return res.json().catch(function(){return {};}).then(function(data){
   if(!res.ok)throw (data&&data.error)||L("حصلت مشكلة، جرّب تاني.","Something went wrong, try again.");
   return data;
  });
 }).catch(function(e){if(timer)clearTimeout(timer);throw e;});
}
var linkBusy=false;
function linkStillHere(){return current&&current.id==="shortlink";}
function linkHideGlobals(done){
  ["copyBtn","dlResultBtn","shareBtn"].forEach(function(id){
    var el=$(id);if(el)el.style.display="none";
  });
  if(done&&typeof setBusy==="function")setBusy(false);
}
function linkLoading(msg){
  showResult('<div style="display:flex;align-items:center;gap:12px;font-weight:700">'
    +'<span class="spinner" aria-hidden="true"></span><span>'+esc(msg)+"</span></div>");
  linkHideGlobals(false);
}
function linkErrText(e,fallback){
  if(typeof e==="string"&&e)return e;
  if(e&&e.name==="AbortError")
    return L("الخادم أخد وقت طويل ومردّش. تأكد من اتصالك وجرّب تاني.",
             "The server took too long to reply. Check your connection and try again.");
  if(e&&/^turnstile-/.test(String(e.message||"")))
    return L("التحقق الأمني ما كملش، فالطلب ما اتبعتش. جرّب تاني، ولو ظهر تحقق على الشاشة كمّله.",
             "The security check did not complete, so the request was not sent. Try again and complete any check shown on screen.");
  return fallback;
}
function linkErrorCard(msg,retryFn){
  showResult('<div class="note" role="alert"><b>'
    +L("⚠️ ما قدرناش نكمل","⚠️ We could not finish")
    +"</b><br>"+esc(msg)+"</div>"
    +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">'
    +'<button type="button" class="btn" id="linkRetryBtn">'+L("جرّب تاني","Try again")+"</button></div>");
  linkHideGlobals(true);
  var btn=$("linkRetryBtn");
  if(btn&&retryFn)btn.addEventListener("click",retryFn);
}
function linkNormalizeUrl(raw){
  var url=String(raw||"").trim();
  if(!url)throw L("دخّل الرابط الطويل الأول.","Enter the long URL first.");
  if(url.length>2048)
    throw L("الرابط أطول من الحد المسموح (2048 حرف).","The URL is longer than the 2,048-character limit.");
  if(!/^[a-z][a-z0-9+.-]*:\/\//i.test(url))url="https://"+url;
  var u=null;
  try{u=new URL(url);}catch(e){}
  if(!u||(u.protocol!=="http:"&&u.protocol!=="https:")||u.hostname.indexOf(".")<0)
    throw L("الرابط غير صالح. تأكد إنه رابط ويب كامل زي https://example.com/page",
            "That URL is not valid. Make sure it is a full web link like https://example.com/page");
  if(u.username||u.password)
    throw L("شيل اسم المستخدم وكلمة السر من الرابط قبل اختصاره، عشان ما تتشاركش مع أي حد يفتحه.",
            "Remove the username and password from the URL before shortening it, so they are not shared with anyone who opens it.");
  return u.toString();
}
function runShortlink(v){
  var action=(v&&v.action)||"create";
  if(linkBusy){
    toast(L("استنى العملية الحالية تخلص الأول.","Wait for the current action to finish first."));
    return;
  }
  if(action==="mine"){
    if(!iqToken())throw L("سجّل دخولك الأول عشان تشوف روابطك وإحصائياتها.","Log in first to see your links and stats.");
    linkBusy=true;
    linkLoading(L("جاري تحميل روابطك…","Loading your links…"));
    linkApi("/api/links").then(function(data){
      linkBusy=false;
      if(!linkStillHere())return;
      var refreshBtn='<div style="margin-top:12px"><button type="button" class="btn ghost" id="linkRefreshBtn">'
        +L("تحديث القائمة","Refresh list")+"</button></div>";
      if(!data.links||!data.links.length){
        showResult(note(L("لسه ما عملتش روابط قصيرة بحسابك. اختار «إنشاء رابط قصير» واعمل أول رابط.",
                          "You have no short links yet. Choose “Create short link” to make your first one."))
          +refreshBtn);
        linkHideGlobals(true);
        var rb0=$("linkRefreshBtn");
        if(rb0)rb0.addEventListener("click",function(){runShortlink({action:"mine"});});
        return;
      }
      var byCode={};
      var html=data.links.map(function(l){
        byCode[l.code]=l;
        return '<div class="note" style="text-align:start"><b dir="ltr">'+esc(l.short)+"</b>"+
         (l.disabled?" ("+L("معطّل","disabled")+")":"")+"<br>"+
         '<span dir="ltr" style="word-break:break-all">'+esc(l.url)+"</span><br>"+
         L("النقرات: ","Clicks: ")+fmt(l.clicks)+" · "+L("أُنشئ: ","Created: ")+
         new Date(l.created_at).toLocaleDateString(LANG==="en"?"en-GB":"ar-EG-u-nu-latn")+"<br>"+
         '<button type="button" class="btn" data-link-act="copy" data-link-code="'+esc(l.code)+'">'+L("انسخ","Copy")+"</button> "+
         '<button type="button" class="btn" data-link-act="stats" data-link-code="'+esc(l.code)+'">'+L("الإحصائيات","Stats")+"</button> "+
         '<button type="button" class="btn" data-link-act="toggle" data-link-code="'+esc(l.code)+'">'+
         (l.disabled?L("تفعيل","Enable"):L("تعطيل","Disable"))+"</button> "+
         '<button type="button" class="btn" data-link-act="delete" data-link-code="'+esc(l.code)+'">'+L("حذف","Delete")+"</button></div>";
      }).join("");
      showResult(html
       +note(L("النقرات تُسجَّل بالبلد ونوع الجهاز فقط، دون حفظ عنوان IP.",
        "Clicks are recorded by country and device type only — no IP address is stored."))
       +refreshBtn);
      linkHideGlobals(true);
      var rb=$("linkRefreshBtn");
      if(rb)rb.addEventListener("click",function(){runShortlink({action:"mine"});});
      var box=$("toolResult");
      if(box)box.querySelectorAll("[data-link-act]").forEach(function(btn){
        btn.addEventListener("click",function(){
          var l=byCode[btn.getAttribute("data-link-code")];
          if(!l)return;
          var act=btn.getAttribute("data-link-act");
          if(act==="copy")copyText(l.short,function(){toast(L("اتنسخ الرابط ✓","Link copied ✓"));});
          else if(act==="stats")linkStats(l.code);
          else if(act==="toggle")linkToggle(l.code,!l.disabled);
          else if(act==="delete")linkDelete(l.code);
        });
      });
    }).catch(function(e){
      linkBusy=false;
      if(!linkStillHere())return;
      linkErrorCard(linkErrText(e,L("تعذّر تحميل روابطك. تأكد من اتصالك وجرّب تاني.",
                                     "Could not load your links. Check your connection and try again.")),
        function(){runShortlink({action:"mine"});});
    });
    return;
  }
  var url=linkNormalizeUrl(v&&v.url); /* throws Arabic validation errors */
  linkBusy=true;
  linkLoading(L("جاري إنشاء الرابط القصير…","Creating your short link…"));
  getTurnstileToken().then(function(token){
    return linkApi("/api/links",{method:"POST",body:{url:url,turnstileToken:token}});
  }).then(function(data){
    linkBusy=false;
    if(!linkStillHere())return;
    /* Result + copy immediately; nothing is downloaded and the page does
       not navigate anywhere on its own. */
    showResult(
      '<div class="field wide"><label for="linkShortOut">'
      +L("رابطك القصير جاهز","Your short link is ready")
      +'</label><input id="linkShortOut" type="text" readonly dir="ltr" value="'+esc(data.short)+'"></div>'
      +rows([[L("الرابط الأصلي","Original URL"),'<span dir="ltr" style="word-break:break-all">'+esc(data.url)+"</span>"],
             [L("النقرات","Clicks"),"0"]])
      +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">'
      +'<button type="button" class="btn" id="linkCopyBtn">'+L("انسخ الرابط القصير","Copy short link")+"</button>"
      +'<a class="btn ghost" href="'+esc(data.short)+'" target="_blank" rel="noopener noreferrer">'
      +L("افتح الرابط للتجربة","Open link to test")+"</a>"
      +'<button type="button" class="btn ghost" id="linkAnotherBtn">'+L("اعمل رابط تاني","Create another")+"</button>"
      +"</div>"
      +note(iqToken()
        ?L("الرابط محفوظ في حسابك: اختار «روابطي وإحصائياتها» لمتابعة النقرات أو التعطيل أو الحذف.",
           "Saved to your account: choose “My links & stats” to track clicks, disable or delete it.")
        :L("أنت غير مسجل: الرابط يعمل، لكن إدارته وإحصائياته تحتاج إنشاءه وأنت مسجل دخولك.",
           "You are not logged in: the link works, but managing it and viewing stats requires creating it while logged in."))
      +note(L("الرابط القصير على نطاق خدمة الموقع (workers.dev) وليس على islamalqaisar.live نفسه حاليًا.",
              "The short link is on the site's service domain (workers.dev), not on islamalqaisar.live itself yet.")));
    linkHideGlobals(true);
    var copyBtn=$("linkCopyBtn");
    if(copyBtn)copyBtn.addEventListener("click",function(){
      copyText(data.short,function(){toast(L("اتنسخ الرابط ✓","Link copied ✓"));});
    });
    var anotherBtn=$("linkAnotherBtn");
    if(anotherBtn)anotherBtn.addEventListener("click",function(){
      var urlEl=$("f_url"),actionEl=$("f_action");
      if(actionEl)actionEl.value="create";
      if(urlEl){urlEl.value="";urlEl.focus();}
    });
    var out=$("linkShortOut");
    if(out)out.addEventListener("click",function(){out.select();});
  }).catch(function(e){
    linkBusy=false;
    if(!linkStillHere())return;
    linkErrorCard(linkErrText(e,L("تعذّر إنشاء الرابط. تأكد من اتصالك ومن الرابط وجرّب تاني.",
                                   "Could not create the link. Check your connection and the URL, then try again.")),
      function(){runShortlink({action:"create",url:url});});
  });
}
function linkStats(code){
  if(linkBusy){toast(L("استنى العملية الحالية تخلص الأول.","Wait for the current action to finish first."));return;}
  linkBusy=true;
  linkLoading(L("جاري جلب الإحصائيات…","Loading stats…"));
  linkApi("/api/links/"+encodeURIComponent(code)+"/stats").then(function(d){
    linkBusy=false;
    if(!linkStillHere())return;
    var countries=(d.byCountry||[]).map(function(c){return [esc(c.country||"—"),fmt(c.n)];});
    var devices=(d.byDevice||[]).map(function(c){return [esc(c.device||"—"),fmt(c.n)];});
    showResult(big(L("إجمالي النقرات: ","Total clicks: ")+fmt(d.total))
     +(countries.length?rows([[L("حسب البلد","By country"),""]].concat(countries)):"")
     +(devices.length?rows([[L("حسب الجهاز","By device"),""]].concat(devices)):"")
     +note(L("آخر نقرة: ","Last click: ")+(d.lastClick?new Date(d.lastClick).toLocaleString(LANG==="en"?"en-GB":"ar-EG-u-nu-latn"):L("لا نقرات بعد","none yet"))
       +" · "+L("آخر تحديث للإحصائيات: ","Stats updated: ")
       +new Date().toLocaleTimeString(LANG==="en"?"en-GB":"ar-EG-u-nu-latn"))
     +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">'
     +'<button type="button" class="btn" id="linkStatsRefreshBtn">'+L("تحديث الإحصائيات","Refresh stats")+"</button>"
     +'<button type="button" class="btn ghost" id="linkBackBtn">'+L("رجوع لروابطي","Back to my links")+"</button></div>");
    linkHideGlobals(true);
    var refreshBtn=$("linkStatsRefreshBtn");
    if(refreshBtn)refreshBtn.addEventListener("click",function(){linkStats(code);});
    var backBtn=$("linkBackBtn");
    if(backBtn)backBtn.addEventListener("click",function(){runShortlink({action:"mine"});});
  }).catch(function(e){
    linkBusy=false;
    if(!linkStillHere())return;
    linkErrorCard(linkErrText(e,L("تعذّر جلب الإحصائيات. تأكد من اتصالك وجرّب تاني.",
                                   "Could not load stats. Check your connection and try again.")),
      function(){linkStats(code);});
  });
}
function linkToggle(code,disable){
  if(linkBusy){toast(L("استنى العملية الحالية تخلص الأول.","Wait for the current action to finish first."));return;}
  linkBusy=true;
  linkLoading(disable?L("جاري تعطيل الرابط…","Disabling the link…")
                     :L("جاري تفعيل الرابط…","Enabling the link…"));
  linkApi("/api/links/"+encodeURIComponent(code)+"/disable",{method:"POST",body:{disabled:!!disable}})
   .then(function(){
     linkBusy=false;
     toast(disable?L("اتعطّل الرابط","Link disabled"):L("اتفعّل الرابط","Link enabled"));
     if(linkStillHere())runShortlink({action:"mine"});
   })
   .catch(function(e){
     linkBusy=false;
     if(!linkStillHere())return;
     linkErrorCard(linkErrText(e,L("تعذّر تنفيذ العملية. جرّب تاني.","Could not complete that action. Try again.")),
       function(){linkToggle(code,disable);});
   });
}
function linkDelete(code){
  if(linkBusy){toast(L("استنى العملية الحالية تخلص الأول.","Wait for the current action to finish first."));return;}
  if(!window.confirm(L("حذف الرابط القصير نهائي ومش هيشتغل بعدها. متأكد؟",
                        "Deleting the short link is permanent and it will stop working. Are you sure?")))return;
  linkBusy=true;
  linkLoading(L("جاري حذف الرابط…","Deleting the link…"));
  linkApi("/api/links/"+encodeURIComponent(code),{method:"DELETE"})
   .then(function(){
     linkBusy=false;
     toast(L("اتحذف الرابط","Link deleted"));
     if(linkStillHere())runShortlink({action:"mine"});
   })
   .catch(function(e){
     linkBusy=false;
     if(!linkStillHere())return;
     linkErrorCard(linkErrText(e,L("تعذّر حذف الرابط. جرّب تاني.","Could not delete the link. Try again.")),
       function(){linkDelete(code);});
   });
}

/* ===== document translation preserving paragraph structure ===== */
var DOC_LANGS={ar:"العربية / Arabic",en:"English / الإنجليزية",fr:"Français / الفرنسية",
 de:"Deutsch / الألمانية",es:"Español / الإسبانية",tr:"Türkçe / التركية",
 ur:"اردو / الأردية",id:"Bahasa Indonesia / الإندونيسية"};
function docParagraphsFromText(text){
 return text.replace(/\r\n?/g,"\n").split(/\n{2,}|\n/).map(function(p){return p.trim();})
  .filter(Boolean).map(function(p){
   var style=/^#{1,3}\s/.test(p)?"h"+(p.match(/^#+/)[0].length):"p";
   return {t:p.replace(/^#{1,6}\s+/,""),style:style};
  });
}
function extractDoc(file){
 var name=(file.name||"").toLowerCase();
 if(file.size>5*1024*1024)throw L("الملف أكبر من 5 ميجا، وهو الحد الأقصى الحالي.","File is over the current 5 MB limit.");
 if(name.endsWith(".txt")||name.endsWith(".md")){
  return file.text().then(function(t){return docParagraphsFromText(t);});
 }
 if(name.endsWith(".docx")){
  if(typeof mammoth==="undefined")throw L("مكتبة قراءة Word لسه بتحمّل، استنى ثواني.","Word reader is still loading.");
  return file.arrayBuffer().then(function(buf){
   return mammoth.convertToHtml({arrayBuffer:buf});
  }).then(function(res){
   var doc=new DOMParser().parseFromString(res.value,"text/html");
   var paras=[];
   doc.body.querySelectorAll("h1,h2,h3,h4,p,li").forEach(function(el){
    var t=el.textContent.trim();if(!t)return;
    var tag=el.tagName.toLowerCase();
    paras.push({t:t,style:tag[0]==="h"?"h"+Math.min(3,+tag[1]):"p"});
   });
   return paras;
  });
 }
 if(name.endsWith(".pdf")){
  if(!window.pdfjsLib)throw L("مكتبة قراءة PDF لسه بتحمّل، استنى ثواني.","PDF reader is still loading.");
  return file.arrayBuffer().then(function(buf){
   return window.pdfjsLib.getDocument({data:new Uint8Array(buf)}).promise;
  }).then(function(pdf){
   if(pdf.numPages>30)throw L("الحد الأقصى الحالي 30 صفحة PDF.","Current limit is 30 PDF pages.");
   var paras=[],chain=Promise.resolve();
   for(var p=1;p<=pdf.numPages;p++)(function(pageNum){
    chain=chain.then(function(){return pdf.getPage(pageNum);})
     .then(function(page){return page.getTextContent();})
     .then(function(tc){
      var lines={},order=[];
      tc.items.forEach(function(it){
       var y=Math.round(it.transform[5]);
       if(!lines[y]){lines[y]=[];order.push(y);}
       lines[y].push(it.str);
      });
      order.sort(function(a,b){return b-a;}).forEach(function(y){
       var t=lines[y].join(" ").replace(/\s+/g," ").trim();
       if(t)paras.push({t:t,style:"p"});
      });
     });
   })(p);
   return chain.then(function(){return paras;});
  });
 }
 throw L("الصيغ المدعومة: TXT وDOCX وPDF نصي.","Supported formats: TXT, DOCX and text-based PDF.");
}
function translateBatch(paras,from,to,signal){
 var joined=paras.map(function(p){return p.t;}).join("\n@@@\n");
 var prompt="Translate the following document paragraphs from "+from+" to "+to+". "+
  "Paragraphs are separated by a line containing only @@@. Return ONLY the translation, "+
  "keeping exactly the same number of paragraphs separated by a line containing only @@@. "+
  "Do not add explanations, numbering or markdown. Preserve names, numbers and meaning faithfully.\n\n"+joined;
 return aiPost(prompt,signal).then(function(res){
  return res.text().then(function(body){
   var data=null;try{data=JSON.parse(body);}catch(e){}
   if(!res.ok)throw aiFail(res.status,data&&(data.error||data.message));
   var text=data&&typeof data.text==="string"?data.text.trim():"";
   if(!text)throw L("خدمة الترجمة رجّعت رد فاضي.","Translation service returned an empty reply.");
   var parts=text.split(/\n@@@\n|\n@@@|@@@\n/).map(function(s){return s.trim();});
   if(parts.length!==paras.length){
    if(paras.length===1)return [text];
    var mid=Math.ceil(paras.length/2);
    return translateBatch(paras.slice(0,mid),from,to,signal).then(function(a){
     return translateBatch(paras.slice(mid),from,to,signal).then(function(b){return a.concat(b);});
    });
   }
   return parts;
  });
 });
}
function buildDocx(paras,rtl){
 if(typeof JSZip==="undefined")throw L("مكتبة إنشاء Word لسه بتحمّل.","Word builder is still loading.");
 var zip=new JSZip();
 zip.file("[Content_Types].xml",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
  '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'+
  '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'+
  '<Default Extension="xml" ContentType="application/xml"/>'+
  '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'+
  '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>');
 zip.folder("_rels").file(".rels",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
  '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+
  '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
 var word=zip.folder("word");
 word.folder("_rels").file("document.xml.rels",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
  '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+
  '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>');
 word.file("styles.xml",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
  '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'+
  '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/>'+
  '<w:rPr><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr></w:style>'+
  [1,2,3].map(function(n){
   return '<w:style w:type="paragraph" w:styleId="Heading'+n+'"><w:name w:val="heading '+n+'"/>'+
    '<w:pPr><w:outlineLvl w:val="'+(n-1)+'"/></w:pPr>'+
    '<w:rPr><w:b/><w:sz w:val="'+(36-n*4)+'"/><w:szCs w:val="'+(36-n*4)+'"/></w:rPr></w:style>';
  }).join("")+"</w:styles>");
 var body=paras.map(function(p){
  var style=p.style&&p.style[0]==="h"?' w:val="Heading'+p.style[1]+'"':null;
  return "<w:p><w:pPr>"+(style?"<w:pStyle"+style+"/>":"")+(rtl?"<w:bidi/>":"")+
   '<w:spacing w:after="160"/></w:pPr><w:r>'+(rtl?"<w:rPr><w:rtl/></w:rPr>":"")+
   '<w:t xml:space="preserve">'+xmlEsc(p.t)+"</w:t></w:r></w:p>";
 }).join("");
 word.file("document.xml",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
  '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+
  body+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/>'+
  '<w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr></w:body></w:document>');
 return zip.generateAsync({type:"blob",
  mimeType:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
}
var docBusy=false,docCancelRequested=false,docCtrl=null,docState=null;
function docStillHere(){return current&&current.id==="doctran";}
function docHideGlobals(done){
  ["copyBtn","dlResultBtn","shareBtn"].forEach(function(id){
    var el=$(id);if(el)el.style.display="none";
  });
  if(done&&typeof setBusy==="function")setBusy(false);
}
function docMessageCard(msg,v,btnLabel){
  showResult('<div class="note" role="alert">'+esc(msg)+"</div>"
    +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">'
    +'<button type="button" class="btn" id="docRetryBtn">'
    +esc(btnLabel||L("جرّب تاني","Try again"))+"</button></div>");
  docHideGlobals(true);
  var btn=$("docRetryBtn");
  if(btn)btn.addEventListener("click",function(){runDocTranslate(v);});
}
function docFileKey(file){
  return [file.name||"",file.size||0,file.lastModified||0].join("|");
}
function docConsentAlreadyGiven(v,file){
  /* Safe either way: if core already showed a consent card on select it
     can mark consent via v.__iqConsent / window.__iqDoctranConsent /
     the file input dataset; otherwise this runner shows its own card
     before any text leaves the device. */
  if(v&&(v.__iqConsent===true||v.consent===true))return true;
  try{
    if(window.__iqDoctranConsent&&window.__iqDoctranConsent===docFileKey(file))return true;
  }catch(e){}
  var input=$("f_file");
  if(input&&input.dataset&&(input.dataset.iqConsent==="1"||input.dataset.consent==="1"))return true;
  return false;
}
function docClearConsentMarker(){
  try{window.__iqDoctranConsent=null;}catch(e){}
  var input=$("f_file");
  if(input&&input.dataset){
    delete input.dataset.iqConsent;
    delete input.dataset.consent;
  }
}
function runDocTranslate(v){
  var file=v&&v.file;
  if(!file)throw L("اختار ملف المستند الأول.","Choose the document file first.");
  var from=(v&&v.from)||"auto",to=(v&&v.to)||"en";
  if(from===to)throw L("اختار لغة هدف مختلفة عن لغة المصدر.","Choose a target language different from the source.");
  if(docBusy){
    var consentCard=$("docConsentStartBtn");
    if(docState==="consent"&&(!consentCard||consentCard.isConnected===false)){
      /* User left the tool while the consent card was waiting and came
         back — the card is gone, so do not stay stuck. Nothing was sent. */
      docBusy=false;docState=null;
    }else{
      toast(L("فيه ترجمة شغالة أو بطاقة موافقة مستنية ردك — كمّلها أو ألغيها الأول.",
              "A translation is running or a consent card is waiting — finish or cancel it first."));
      return;
    }
  }
  var snapshot={file:file,from:from,to:to};
  docBusy=true;docCancelRequested=false;docCtrl=null;docState="reading";
  showResult('<div style="display:flex;align-items:center;gap:12px;font-weight:700">'
    +'<span class="spinner" aria-hidden="true"></span><span>'
    +L("جاري قراءة المستند على جهازك… لسه ما اتبعتش حاجة برّه الجهاز.",
       "Reading the document on your device… nothing has been sent anywhere yet.")
    +"</span></div>");
  docHideGlobals(false);
  Promise.resolve().then(function(){return extractDoc(file);}).then(function(paras){
    if(!paras.length)throw L("ما لقيناش نص قابل للقراءة في الملف. لو PDF ممسوح ضوئيًا جرّب أداة OCR الأول.",
     "No readable text found. For a scanned PDF, try the OCR tool first.");
    var total=paras.reduce(function(s,p){return s+p.t.length;},0);
    if(total>30000)throw L("نص المستند أطول من 30 ألف حرف، وهو الحد الأقصى الحالي. قسّمه لأجزاء أصغر.",
     "Document text exceeds the current 30,000-character limit. Split it into smaller parts.");
    var batches=[],cur=[],curLen=0;
    paras.forEach(function(p){
      if(curLen+p.t.length>2400&&cur.length){batches.push(cur);cur=[];curLen=0;}
      cur.push(p);curLen+=p.t.length;
    });
    if(cur.length)batches.push(cur);
    var fromName=from==="auto"?"the source language (detect it)":(DOC_LANGS[from]||from);
    var toName=DOC_LANGS[to]||to;

    function startTranslation(){
      docClearConsentMarker();docState="translating";
      docCtrl=(typeof AbortController!=="undefined")?new AbortController():null;
      var done=0,translated=[];
      var chain=Promise.resolve();
      batches.forEach(function(batch){
        chain=chain.then(function(){
          if(docCancelRequested||!docStillHere()){
            var cancelled=new Error("doc-cancelled");cancelled.docCancelled=true;
            throw cancelled;
          }
          showResult('<div style="display:flex;align-items:center;gap:12px;font-weight:700">'
            +'<span class="spinner" aria-hidden="true"></span><span>'
            +L("جاري الترجمة… دفعة ","Translating… batch ")+(done+1)+"/"+batches.length
            +"</span></div>"
            +'<div style="margin-top:12px"><button type="button" class="btn ghost" id="docCancelBtn">'
            +L("إلغاء الترجمة","Cancel translation")+"</button></div>");
          docHideGlobals(false);
          var cancelBtn=$("docCancelBtn");
          if(cancelBtn)cancelBtn.addEventListener("click",function(){
            docCancelRequested=true;
            cancelBtn.disabled=true;
            cancelBtn.textContent=L("جاري الإلغاء…","Cancelling…");
            if(docCtrl)docCtrl.abort();
          });
          return translateBatch(batch,fromName,toName,docCtrl?docCtrl.signal:null)
            .then(function(parts){
              batch.forEach(function(p,i){translated.push({t:parts[i]||p.t,style:p.style});});
              done++;
            });
        });
      });
      return chain.then(function(){
        return buildDocx(translated,to==="ar"||to==="ur");
      }).then(function(blob){
        docBusy=false;docCtrl=null;docState=null;
        if(!docStillHere())return;
        var base=(file.name||"document").replace(/\.[^.]+$/,"");
        var outName=base+"-"+to+".docx";
        var previewCount=Math.min(6,translated.length);
        var preview=translated.slice(0,previewCount).map(function(p){
          return (p.style[0]==="h"?"<strong>":"")+esc(p.t)+(p.style[0]==="h"?"</strong>":"");
        }).join("<br><br>");
        var fullText=translated.map(function(p){return p.t;}).join("\n\n");
        /* Preview + explicit download button — no auto-download. */
        var html=big(L("تمت الترجمة — ملف Word جاهز ✓","Translated — your Word file is ready ✓"))
          +rows([[L("الفقرات","Paragraphs"),fmt(translated.length)],
                 [L("دفعات الترجمة","Translation batches"),fmt(batches.length)],
                 [L("الملف","File"),esc(outName)]])
          +'<div class="out-text">'+preview+"</div>"
          +(translated.length>previewCount
            ?note(L("دي معاينة أول ","This is a preview of the first ")+fmt(previewCount)
                  +L(" فقرات من "," of ")+fmt(translated.length)
                  +L(" — النص الكامل في ملف Word اللي هتنزّله."," paragraphs — the full text is in the Word file you download."))
            :"")
          +'<div style="margin-top:12px"><button type="button" class="btn ghost" id="docCopyBtn">'
          +L("انسخ النص المترجم كامل","Copy the full translated text")+"</button></div>"
          +note(L("حافظنا على ترتيب الفقرات والعناوين، لكن التنسيق المعقد (جداول، أعمدة، صور، ألوان) لا يُنقل كاملًا في هذه النسخة. الترجمة بالذكاء الاصطناعي وقد تخطئ — راجعها قبل الاعتماد عليها.",
                  "Paragraph order and headings are preserved, but complex formatting (tables, columns, images, colors) is not fully carried over yet. AI translation can make mistakes — review before relying on it."));
        if(typeof iqShowDownloadResult==="function"){
          iqShowDownloadResult(html,blob,outName,L("نزّل ملف Word المترجم","Download translated Word file"));
        }else{
          showResult(html+'<button type="button" class="btn" id="docDlBtn" style="margin-top:14px">'
            +L("نزّل ملف Word المترجم","Download translated Word file")+"</button>");
          var dlBtn=$("docDlBtn");
          if(dlBtn)dlBtn.addEventListener("click",function(){
            if(typeof downloadBlobSafe==="function")downloadBlobSafe(blob,outName);
            else downloadBlob(blob,outName);
          });
        }
        docHideGlobals(true);
        var copyBtn=$("docCopyBtn");
        if(copyBtn)copyBtn.addEventListener("click",function(){
          copyText(fullText,function(){toast(L("اتنسخ النص المترجم ✓","Translated text copied ✓"));});
        });
      }).catch(function(e){
        docBusy=false;docCtrl=null;docState=null;
        if(!docStillHere())return;
        if(docCancelRequested||(e&&e.docCancelled)||(e&&e.name==="AbortError")){
          docMessageCard(L("اتلغت الترجمة، وما نزلش أي ملف. تقدر تبدأ من جديد وقت ما تحب.",
                           "Translation cancelled — no file was downloaded. You can start again whenever you like."),
            snapshot,L("ابدأ من جديد","Start again"));
          return;
        }
        docMessageCard(typeof e==="string"?e
          :L("تعذّرت ترجمة المستند. تأكد من اتصالك وجرّب تاني، أو جرّب ملفًا أصغر.",
             "Could not translate the document. Check your connection and try again, or try a smaller file."),
          snapshot);
      });
    }

    if(docConsentAlreadyGiven(v,file)){
      startTranslation();
      return;
    }
    if(!docStillHere()){docBusy=false;docState=null;return;}
    /* Consent card: shown after local extraction, before any text is
       sent to the AI translation service. */
    var fromLabel=from==="auto"?L("اكتشاف تلقائي","Auto-detect"):(DOC_LANGS[from]||from);
    var toLabel=DOC_LANGS[to]||to;
    docState="consent";
    showResult(big(L("قبل ما نبدأ الترجمة","Before we start translating"))
      +rows([[L("الملف","File"),esc(file.name||"document")],
             [L("حجم الملف","File size"),fmtSize(file.size||0)],
             [L("الفقرات","Paragraphs"),fmt(paras.length)],
             [L("حروف النص","Text characters"),fmt(total)],
             [L("الترجمة","Translation"),'<span dir="ltr">'+esc(fromLabel)+" → "+esc(toLabel)+"</span>"]])
      +note(L("الملف نفسه ما بيترفعش: قريناه على جهازك، والنص المستخرج منه بس هو اللي هيتبعت لخدمة الذكاء الاصطناعي عشان يترجم. لو المستند فيه بيانات حساسة مش عايز تبعتها، ألغي وما تكملش.",
              "The file itself is not uploaded: we read it on your device, and only the extracted text will be sent to the AI service for translation. If the document contains sensitive data you do not want to send, cancel and do not continue."))
      +note(L("هنحافظ على ترتيب الفقرات والعناوين، والتنسيق المعقد (جداول، أعمدة، صور) مش بيتنقل كامل. بعد الترجمة هتشوف معاينة وزرار تنزيل — مفيش تنزيل تلقائي.",
              "Paragraph order and headings are preserved; complex formatting (tables, columns, images) is not fully carried over. After translation you will see a preview and a download button — nothing downloads automatically."))
      +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">'
      +'<button type="button" class="btn" id="docConsentStartBtn">'
      +L("موافق — ابدأ الترجمة وإرسال النص","I agree — start translating and send the text")+"</button>"
      +'<button type="button" class="btn ghost" id="docConsentCancelBtn">'
      +L("إلغاء — ما تبعتش حاجة","Cancel — send nothing")+"</button></div>");
    docHideGlobals(true);
    var startBtn=$("docConsentStartBtn");
    if(startBtn)startBtn.addEventListener("click",function(){
      var input=$("f_file"),fromEl=$("f_from"),toEl=$("f_to");
      var fileChanged=input&&input.files&&input.files[0]&&input.files[0]!==file;
      var langChanged=(fromEl&&fromEl.value!==from)||(toEl&&toEl.value!==to);
      if(fileChanged||langChanged){
        docBusy=false;docState=null;
        docMessageCard(L("غيّرت الملف أو لغة الترجمة بعد ما ظهرت بطاقة الموافقة، فما بعتنا حاجة. راجع اختياراتك واضغط زرار الترجمة من جديد عشان توافق على البيانات الصح.",
                         "You changed the file or translation language after the consent card appeared, so nothing was sent. Review your choices and press the translate button again to consent to the correct details."),
          {file:(input&&input.files&&input.files[0])||file,
           from:fromEl?fromEl.value:from,to:toEl?toEl.value:to},
          L("راجع وابدأ من جديد","Review and start again"));
        return;
      }
      startTranslation();
    });
    var cancelBtn=$("docConsentCancelBtn");
    if(cancelBtn)cancelBtn.addEventListener("click",function(){
      docBusy=false;docState=null;
      docMessageCard(L("اتلغت الترجمة قبل ما يتبعت أي نص برّه جهازك. تقدر تبدأ من جديد وقت ما تحب.",
                       "Translation cancelled before any text left your device. You can start again whenever you like."),
        snapshot,L("ابدأ من جديد","Start again"));
    });
  }).catch(function(e){
    docBusy=false;docCtrl=null;docState=null;
    if(!docStillHere())return;
    docMessageCard(typeof e==="string"?e
      :L("تعذّرت قراءة المستند. جرّب ملفًا أصغر أو صيغة أخرى (TXT أو DOCX أو PDF نصي).",
         "Could not read the document. Try a smaller file or another format (TXT, DOCX or text-based PDF)."),
      snapshot);
  });
}


registerTools([
{id:"prayer",cat:"time",fresh:1,hot:1,title:"مواقيت الصلاة واتجاه القبلة",
 desc:"مواقيت الصلوات الخمس والشروق لمدينتك مع عدّ تنازلي للصلاة التالية واتجاه القبلة بالدرجات وبوصلة وخريطة تفاعلية بموقعك الحقيقي وخط نحو الكعبة — حساب فلكي محلي على جهازك.",
 kw:"مواقيت الصلاة اذان قبلة اتجاه القبلة فجر ظهر عصر مغرب عشاء prayer qibla",
 fields:[
  {k:"geo",type:"html",html:'<button type="button" class="btn" id="prayerGeoBtn" onclick="prayerUseLocation()">📍 حدّد موقعي / Locate me</button>'
   +'<div class="note" id="prayerGeoStatus" style="margin-top:8px"></div>'
   +'<div id="prayerMap" style="height:320px;border-radius:14px;margin-top:10px;z-index:0" role="application" aria-label="خريطة الموقع واتجاه القبلة / Location and qibla map"></div>'
   +'<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn ghost" onclick="prayerFitQibla()">🧭 اعرض خط القبلة كاملًا / Show full qibla line</button></div>'
   +'<div class="note" style="margin-top:8px">اسحب الدبوس أو انقر على الخريطة لتعديل موقعك وستُعاد الحسابات فورًا. الخريطة من OpenStreetMap، وإحداثياتك تُرسل لخدمة Nominatim التابعة لها فقط لمعرفة اسم أقرب مكان، ويُحفظ موقعك على جهازك فقط. / Drag the pin or tap the map to adjust your location; times recalculate instantly. Map by OpenStreetMap; your coordinates are sent to its Nominatim service only to name the nearest place, and your location is saved only on your device.</div>'},
  F.s("city","أو اختر مدينة يدويًا / Or pick a city manually",PRAYER_CITIES.map(function(c){return [c[0],c[1]];})),
  F.n("lat","خط العرض (اختياري) / Latitude (optional)","30.0444"),
  F.n("lng","خط الطول (اختياري) / Longitude (optional)","31.2357"),
  F.t("tz","المنطقة الزمنية (اختياري) / Time zone (optional)","Africa/Cairo"),
  F.s("method","طريقة الحساب / Calculation method",[
   ["egypt","الهيئة المصرية العامة للمساحة / Egyptian Authority"],
   ["makkah","أم القرى / Umm al-Qura"],["mwl","رابطة العالم الإسلامي / Muslim World League"],
   ["isna","أمريكا الشمالية ISNA"],["karachi","كراتشي / Karachi"],
   ["dubai","دبي / Dubai"],["kuwait","الكويت / Kuwait"],["qatar","قطر / Qatar"],
   ["turkey","تركيا / Turkey"]]),
  F.s("asr","مذهب العصر / Asr method",[["shafi","الجمهور (شافعي/مالكي/حنبلي) / Standard"],
   ["hanafi","حنفي / Hanafi"]]),
  F.d("date","التاريخ (اختياري) / Date (optional)")],
 custom:"prayer",runLabel:"احسب المواقيت والقبلة"},
{id:"shortlink",cat:"text",fresh:1,title:"روابط مختصرة بإحصائيات",
 desc:"اختصر أي رابط طويل وتابع عدد النقرات والبلدان والأجهزة، مع تعطيل أو حذف رابطك في أي وقت وأنت مسجل.",
 kw:"رابط مختصر اختصار روابط احصائيات نقرات short link url shortener",
 fields:[
  F.s("action","عايز تعمل إيه؟ / Action",[["create","إنشاء رابط قصير / Create short link"],
   ["mine","روابطي وإحصائياتها / My links & stats"]]),
  F.t("url","الرابط الطويل / Long URL","https://example.com/...")],
 custom:"shortlink",runLabel:"نفّذ"},
{id:"doctran",cat:"ai",fresh:1,title:"ترجمة مستندات بتنسيقها",
 desc:"ارفع مستند TXT أو Word أو PDF نصي وترجمه بالذكاء الاصطناعي مع الحفاظ على ترتيب الفقرات والعناوين، ونزّله ملف Word جاهز.",
 kw:"ترجمة مستند ملف وورد pdf ترجمة مستندات document translation docx",
 fields:[
  {k:"file",label:"اختار المستند (TXT/DOCX/PDF — حد أقصى 5 ميجا) / Document (max 5 MB)",
   type:"file",accept:".txt,.md,.docx,.pdf,text/plain,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"},
  F.s("from","من لغة / From",[["auto","اكتشاف تلقائي / Auto-detect"]].concat(
   Object.keys(DOC_LANGS).map(function(k){return [k,DOC_LANGS[k]];}))),
  F.s("to","إلى لغة / To",Object.keys(DOC_LANGS).map(function(k){return [k,DOC_LANGS[k]];}))],
 custom:"doctran",runLabel:"راجع وترجم المستند"}
]);
CUSTOM_RUN.prayer=runPrayer;
CUSTOM_RUN.shortlink=runShortlink;
CUSTOM_RUN.doctran=runDocTranslate;
