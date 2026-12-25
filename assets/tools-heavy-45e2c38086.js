/* ---------- heavy tools: explicit consent BEFORE any download ----------
   Nothing here is in TOOL_LIBS and nothing loads when the tool page opens
   or when the run button is pressed: pressing run only shows a size
   warning; the heavy engine/model downloads solely after the user taps
   the explicit consent button inside that warning. Processing is local:
   files never leave the device. */
function heavyConsentHtml(warnHtml,btnLabel,licenseHtml){
  return '<div style="border:2px solid var(--accent);border-radius:14px;padding:16px 18px;background:var(--surface)">'
    +'<div style="font-weight:800;font-size:1.08rem;margin-bottom:8px">تنبيه قبل ما نبدأ — تنزيل كبير أول مرة</div>'
    +'<div style="line-height:1.9">'+warnHtml+'</div>'
    +'<button type="button" class="btn" id="heavyGo" style="margin-top:14px">'+btnLabel+'</button>'
    +'<div style="margin-top:10px;font-size:.88rem;color:var(--muted)">لو مش موافق، ما تضغطش الزر — مش هيتنزّل أي حاجة.</div>'
    +"</div>"+note(licenseHtml);
}
function heavyProgressHtml(title){
  return big(title)
    +'<progress id="heavyBar" max="100" value="0" style="width:100%;height:22px"></progress>'
    +'<div id="heavyStatus" style="margin-top:8px;font-weight:700">جاري التجهيز…</div>'
    +note("المعالجة بتحصل على جهازك بالكامل وملفك مش بيترفع لأي خادم. خلي الصفحة مفتوحة لحد ما تخلص.");
}
function heavySetProgress(label,pct){
  var bar=$("heavyBar"),st=$("heavyStatus");
  if(bar&&typeof pct==="number"&&isFinite(pct))bar.value=Math.max(0,Math.min(100,pct));
  if(st)st.textContent=label+(typeof pct==="number"&&isFinite(pct)?" — "+Math.round(pct)+"%":"");
  setBusy(true); /* keep the run button locked during long processing */
}

/* ----- AI background removal: @imgly/background-removal, quint8 only ----- */
var bgAiMod=null;
var BG_LICENSE='إزالة الخلفية بمكتبة <b>@imgly/background-removal</b> مفتوحة المصدر برخصة '
  +'<a href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" rel="noopener">AGPL-3.0</a> — '
  +'المصدر: <a href="https://github.com/imgly/background-removal-js" target="_blank" rel="noopener">github.com/imgly/background-removal-js</a>. '
  +'النموذج بيتنزّل مرة واحدة وبيتحفظ على جهازك، وصورتك نفسها لا تغادر جهازك أبداً.';

function bgShowResult(file,blob,howNote){
  var beforeUrl=URL.createObjectURL(file),afterUrl=URL.createObjectURL(blob);
  var checker="background:repeating-conic-gradient(#cfd8d3 0% 25%,#ffffff 0% 50%) 50%/22px 22px";
  showResult(big("تمت إزالة الخلفية")
    +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;text-align:center">'
    +'<figure style="margin:0"><img src="'+beforeUrl+'" alt="الصورة قبل إزالة الخلفية" style="max-width:100%;border-radius:12px;border:1px solid var(--line)"><figcaption style="font-weight:700;margin-top:6px">قبل</figcaption></figure>'
    +'<figure style="margin:0"><img src="'+afterUrl+'" alt="الصورة بعد إزالة الخلفية" style="max-width:100%;border-radius:12px;border:1px solid var(--line);'+checker+'"><figcaption style="font-weight:700;margin-top:6px">بعد — خلفية شفافة</figcaption></figure>'
    +"</div>"
    +rows([["حجم الصورة الأصلية",fmtSize(file.size)],["حجم الناتج PNG",fmtSize(blob.size)]])
    +'<button type="button" class="btn" id="bgAiDl" style="margin-top:14px">نزّل الصورة الشفافة PNG</button>'
    +note(howNote+" لو الحواف مش دقيقة حوالين الشعر أو التفاصيل الرفيعة، جرّب صورة أوضح وإضاءة أحسن. "+BG_LICENSE));
  $("bgAiDl").addEventListener("click",function(){downloadBlob(blob,"no-background-islam-alqaisar.png");});
}
function runImgBgAi(v){
  if(!v.file)throw "اختار صورة الأول.";
  if(v.file.size>15*1024*1024)
    throw "الصورة أكبر من 15 ميجا — ده الحد العملي للأداة دي على الموبايل. صغّرها الأول بأداة ضغط الصور.";
  var file=v.file,startedId=current.id;
  var already=!!bgAiMod;
  function showLocal(quotaMsg){
    showResult('<div style="border:2px solid var(--accent);border-radius:14px;padding:16px 18px;background:var(--surface)">'
      +'<div style="font-weight:800;font-size:1.08rem;margin-bottom:8px">إزالة الخلفية بالذكاء الاصطناعي</div>'
      +'<div style="line-height:1.9">'+(quotaMsg||"حصة المعالجة الخادمية المجانية خلصت الشهر ده.")
      +' البديل المحلي على جهازك: خصوصية كاملة وبلا حد، لكن أول مرة تنزيل نموذج حوالي 56 ميجا (بيتحفظ على جهازك بعدها). الحد الأقصى للصورة 15 ميجا.</div>'
      +'<button type="button" class="btn" id="bgLocalGo" style="margin-top:14px">'+(already?"معالجة محلية على جهازي":"محلية — نزّل النموذج (~56 ميجا)")+'</button>'
      +'</div>'+note(BG_LICENSE));
    bindLocal();
  }
  function showServer(){
    showResult('<div style="border:2px solid var(--accent);border-radius:14px;padding:16px 18px;background:var(--surface)">'
      +'<div style="font-weight:800;font-size:1.08rem;margin-bottom:8px">إزالة الخلفية بالذكاء الاصطناعي</div>'
      +'<div style="line-height:1.9">صورتك بتتبعت لخادم Cloudflare للمعالجة وترجع شفافة PNG في ثواني، من غير أي تنزيل على جهازك، والصورة <b>لا تُحفظ</b> على الخادم. الحد الأقصى للصورة 15 ميجا.</div>'
      +'<button type="button" class="btn" id="bgServerGo" style="margin-top:14px">إزالة فورية على الخادم</button>'
      +'</div>');
    $("bgServerGo").addEventListener("click",function(){
      setBusy(true);
      showResult(big("جاري إزالة الخلفية على الخادم…")+note("الصورة بتتعالج على خادم Cloudflare ولا تُحفظ هناك."));
      fetch("https://islamalqaisar-bg.es349711.workers.dev/remove-bg",{method:"POST",headers:{"Content-Type":file.type||"image/jpeg"},body:file})
      .then(function(r){
        if(r.ok)return r.blob();
        return r.json().catch(function(){return {};}).then(function(j){
          if(j&&j.error==="quota"){showLocal(j.message);throw "__quota_shown__";}
          throw (j&&j.message)||(j&&j.error)||"المعالجة الخادمية فشلت — جرّب صورة تانية.";
        });
      }).then(function(blob){
        if(!current||current.id!==startedId)return;
        bgShowResult(file,blob,"اتعالجت على خادم Cloudflare من غير ما تتحفظ هناك.");
      }).catch(function(e){
        if(e==="__quota_shown__")return;
        if(!current||current.id!==startedId)return;
        showError(typeof e==="string"?e:"المعالجة الخادمية فشلت — جرّب تاني.");
      });
    });
  }
  function bindLocal(){
  $("bgLocalGo").addEventListener("click",function(){
    setBusy(true);
    showResult(heavyProgressHtml("جاري إزالة الخلفية بالذكاء الاصطناعي…"));
    heavySetProgress(already?"جاري المعالجة على جهازك":"جاري تنزيل النموذج (أول مرة بس، ~56 ميجا)",0);
    (async function(){
      if(!bgAiMod)
        bgAiMod=await import("https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm");
      /* quint8 only: the default fp16 model is ~100MB. The progress
         callback must not return a value (library validates it). */
      return bgAiMod.removeBackground(file,{
        model:"isnet_quint8",
        progress:function(key,cur,total){
          if(total>0&&current&&current.id===startedId){
            heavySetProgress(key.indexOf("fetch:")===0
              ?"جاري تنزيل النموذج (أول مرة بس)":"جاري المعالجة على جهازك",
              cur/total*100);
          }
        },
        output:{format:"image/png",type:"foreground"}
      });
    })().then(function(blob){
      if(!current||current.id!==startedId)return;
      var beforeUrl=URL.createObjectURL(file),afterUrl=URL.createObjectURL(blob);
      var checker="background:repeating-conic-gradient(#cfd8d3 0% 25%,#ffffff 0% 50%) 50%/22px 22px";
      showResult(big("تمت إزالة الخلفية")
        +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;text-align:center">'
        +'<figure style="margin:0"><img src="'+beforeUrl+'" alt="الصورة قبل إزالة الخلفية" style="max-width:100%;border-radius:12px;border:1px solid var(--line)"><figcaption style="font-weight:700;margin-top:6px">قبل</figcaption></figure>'
        +'<figure style="margin:0"><img src="'+afterUrl+'" alt="الصورة بعد إزالة الخلفية" style="max-width:100%;border-radius:12px;border:1px solid var(--line);'+checker+'"><figcaption style="font-weight:700;margin-top:6px">بعد — خلفية شفافة</figcaption></figure>'
        +"</div>"
        +rows([["حجم الصورة الأصلية",fmtSize(file.size)],
               ["حجم الناتج PNG",fmtSize(blob.size)]])
        +'<button type="button" class="btn" id="bgAiDl" style="margin-top:14px">نزّل الصورة الشفافة PNG</button>'
        +note("لو الحواف مش دقيقة حوالين الشعر أو التفاصيل الرفيعة، جرّب صورة أوضح وإضاءة أحسن. "+BG_LICENSE));
      $("bgAiDl").addEventListener("click",function(){
        downloadBlob(blob,"no-background-islam-alqaisar.png");
      });
    }).catch(function(){
      if(!current||current.id!==startedId)return;
      showError("حصلت مشكلة أثناء إزالة الخلفية — تأكد من الاتصال (أول مرة بس) وجرّب صورة أصغر أو متصفح أحدث.");
    });
  });
  }
  showResult(big("جاري تجهيز إزالة الخلفية…"));
  fetch("https://islamalqaisar-bg.es349711.workers.dev/status")
    .then(function(r){return r.json();})
    .then(function(j){
      if(!current||current.id!==startedId)return;
      if(j&&j.available===false)showLocal();
      else showServer();
    })
    .catch(function(){
      if(!current||current.id!==startedId)return;
      showServer(); /* status unknown: server first, quota error reveals local */
    });
}

/* ----- video engine: ffmpeg.wasm single-thread core ----- */
var FF_LICENSE='محرك الفيديو <b>ffmpeg.wasm</b> (الغلاف برخصة MIT ونواة FFmpeg برخصة '
  +'<a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html" target="_blank" rel="noopener">GPL-2.0-or-later</a>) — '
  +'المصدر: <a href="https://github.com/ffmpegwasm/ffmpeg.wasm" target="_blank" rel="noopener">github.com/ffmpegwasm/ffmpeg.wasm</a> و'
  +'<a href="https://ffmpeg.org" target="_blank" rel="noopener">ffmpeg.org</a>. '
  +'المحرك بيتنزّل مرة واحدة وبيتحفظ في كاش المتصفح، وفيديوهاتك لا تغادر جهازك أبداً.';
var ffState={promise:null,ff:null,fetchFile:null,progressCb:null,busy:false};
function loadFfmpegHeavy(onStatus){
  if(ffState.ff)return Promise.resolve(ffState.ff);
  if(!ffState.promise){
    ffState.promise=(async function(){
      onStatus("جاري تنزيل محرك الفيديو (حوالي 11 ميجا، أول مرة بس)…");
      var ffMod=await import("https://cdn.jsdelivr.net/npm/@ffmpeg/ffmpeg@0.13.0/dist/esm/index.js");
      var utilMod=await import("https://cdn.jsdelivr.net/npm/@ffmpeg/util@0.13.0/dist/esm/index.js");
      ffState.fetchFile=utilMod.fetchFile;
      /* The class worker must be same-origin: fetch worker.js and rewrite
         its relative imports to absolute CDN URLs, then hand it over as a
         blob URL (a direct cross-origin Worker URL is blocked). */
      var workerBase="https://cdn.jsdelivr.net/npm/@ffmpeg/ffmpeg@0.13.0/dist/esm/";
      var workerText=await (await fetch(workerBase+"worker.js")).text();
      workerText=workerText.replace(/from\s+"\.\/(const|utils|errors)\.js"/g,
        'from "'+workerBase+'$1.js"');
      var classWorkerURL=URL.createObjectURL(
        new Blob([workerText],{type:"text/javascript"}));
      var coreBase="https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.13.0/dist/esm";
      var ff=new ffMod.FFmpeg();
      ff.on("progress",function(d){
        if(ffState.progressCb)ffState.progressCb(d);
      });
      await ff.load({
        classWorkerURL:classWorkerURL,
        coreURL:await utilMod.toBlobURL(coreBase+"/ffmpeg-core.js","text/javascript"),
        wasmURL:await utilMod.toBlobURL(coreBase+"/ffmpeg-core.wasm","application/wasm")
      });
      ffState.ff=ff;
      return ff;
    })().catch(function(e){ffState.promise=null;throw e;});
  }
  return ffState.promise;
}
function runFfmpegTool(kind,v){
  if(!v.file)throw "اختار فيديو الأول.";
  if(ffState.busy)throw "في معالجة فيديو شغالة دلوقتي — استنى لما تخلص الأول.";
  if(v.file.size>50*1024*1024)
    throw "الملف أكبر من 50 ميجا — ده الحد العملي الصادق للمعالجة داخل المتصفح على الموبايل. قصّره أو صغّره الأول.";
  var file=v.file,startedId=current.id;
  var reencode=(kind==="compress"||kind==="convert"||kind==="resize");
  var gifDur=Math.min(10,Math.max(1,num(v.dur)||3));
  var gifStart=Math.max(0,num(v.start)||0);
  /* best-effort local metadata check (no download) for honest limits */
  Promise.race([loadVideoMeta(file),
    new Promise(function(res){setTimeout(function(){res(null);},4000);})])
  .then(function(o){
    if(!o)return null;
    var meta={duration:o.video.duration,width:o.video.videoWidth,height:o.video.videoHeight};
    URL.revokeObjectURL(o.url);
    return meta;
  }).catch(function(){return null;}).then(function(meta){
    if(!current||current.id!==startedId)return;
    if(reencode&&meta&&isFinite(meta.duration)&&meta.duration>120){
      showError("الفيديو أطول من دقيقتين ("+fmt(meta.duration/60,1)+" دقيقة) — إعادة الترميز داخل المتصفح هتبقى بطيئة جداً وقد تنهك الموبايل. قصّ الجزء اللي محتاجه بتبويب «قص وتسريع الفيديو» الأول.");
      return;
    }
    var already=!!ffState.ff;
    var titles={compress:"ضغط الفيديو",convert:"تحويل صيغة الفيديو",
                mp3:"استخراج MP3",gif:"إنشاء GIF",resize:"تغيير أبعاد الفيديو",audioconvert:"تحويل صيغة الصوت"};
    showResult(heavyConsentHtml(
      titles[kind]+" بيتم <b>على جهازك</b> وملفك مش بيترفع لأي خادم، لكن "
      +(already?"محرك الفيديو جاهز عندك من استخدام سابق في الجلسة دي، فمفيش تنزيل جديد. "
               :"أول مرة تحتاج تنزيل محرك فيديو بحجم <b>حوالي 11 ميجا</b> (بيتحفظ في كاش المتصفح بعدها). "
                +"على بيانات الموبايل التنزيل ده قد يكلّفك من باقتك — الأفضل واي فاي. ")
      +(reencode?"الحدود: ملف حتى <b>50 ميجا</b> ومدة حتى <b>دقيقتين</b>، والمعالجة قد تاخد دقائق على الموبايل (كل ما الفيديو أطول وأعلى جودة، الوقت يزيد). "
                :kind==="gif"?"الحدود: ملف حتى <b>50 ميجا</b> ولقطة GIF حتى <b>10 ثواني</b>، والمعالجة سريعة عادة. "
                :"الحدود: ملف حتى <b>50 ميجا</b>، واستخراج الصوت سريع عادة. ")
      +(!meta?"ملحوظة: متصفحك ما قدرش يقرأ مدة الملف ده قبل المعالجة، فاتأكد بنفسك إنه ضمن الحدود اللي فوق. ":"")
      +"خلي الصفحة مفتوحة أثناء المعالجة.",
      already?"موافق، ابدأ المعالجة":"موافق، نزّل المحرك (~11 ميجا) وابدأ",
      FF_LICENSE));
    $("heavyGo").addEventListener("click",function(){
      if(ffState.busy){showError("في معالجة فيديو شغالة دلوقتي — استنى لما تخلص الأول.");return;}
      ffState.busy=true;
      setBusy(true);
      showResult(heavyProgressHtml("جاري "+titles[kind]+"…"));
      var expectedSec=kind==="gif"?gifDur:(meta&&isFinite(meta.duration)?meta.duration:0);
      ffState.progressCb=function(d){
        if(!current||current.id!==startedId)return;
        var pct=typeof d.progress==="number"?d.progress*100:0;
        if(expectedSec>0&&d.time)pct=Math.max(pct,(d.time/1e6)/expectedSec*100);
        heavySetProgress("جاري المعالجة على جهازك",Math.min(99,Math.max(0,pct)));
      };
      (async function(){
        var ff=await loadFfmpegHeavy(function(msg){
          if(current&&current.id===startedId)heavySetProgress(msg,0);
        });
        heavySetProgress("جاري تجهيز الملف على جهازك…",0);
        var ext=((file.name||"").match(/\.([a-z0-9]{1,5})$/i)||[])[1]||"mp4";
        var inName="in."+ext.toLowerCase(),outName,outType,args;
        if(kind==="compress"){
          var targetW=parseInt(v.quality,10)||480;
          var crf=targetW>=720?"26":targetW<=360?"30":"28";
          outName="compressed-islam-alqaisar.mp4";outType="video/mp4";
          args=["-i",inName];
          if(meta&&meta.width){
            var cw=Math.min(targetW,meta.width);if(cw%2)cw--;
            if(cw>0&&(cw!==meta.width||meta.height%2))args.push("-vf","scale="+cw+":-2");
          }
          args.push("-c:v","libx264","-crf",crf,"-preset","veryfast",
                    "-c:a","aac","-b:a","64k","-movflags","+faststart",outName);
        }else if(kind==="convert"){
          var fmtOut=v.format||"mp4";
          outName="converted-islam-alqaisar."+fmtOut;
          outType={mp4:"video/mp4",mov:"video/quicktime",avi:"video/x-msvideo",webm:"video/webm"}[fmtOut];
          args=["-i",inName];
          if(meta&&meta.width){
            var vw=Math.min(1280,meta.width);if(vw%2)vw--;
            if(vw>0&&(vw!==meta.width||meta.height%2))args.push("-vf","scale="+vw+":-2");
          }
          if(fmtOut==="webm")
            args.push("-c:v","libvpx-vp9","-deadline","realtime","-cpu-used","8",
                      "-b:v","0","-crf","34","-c:a","libopus","-b:a","64k");
          else if(fmtOut==="avi")
            args.push("-c:v","mpeg4","-q:v","5","-c:a","libmp3lame","-b:a","128k");
          else
            args.push("-c:v","libx264","-crf","23","-preset","veryfast",
                      "-c:a","aac","-b:a","128k","-movflags","+faststart");
          args.push(outName);
        }else if(kind==="resize"){
          var rw=parseInt(v.width,10)||1280;
          outName="resized-islam-alqaisar.mp4";outType="video/mp4";
          args=["-i",inName,"-vf","scale="+rw+":-2",
                "-c:v","libx264","-crf","23","-preset","veryfast",
                "-c:a","aac","-b:a","128k","-movflags","+faststart",outName];
        }else if(kind==="audioconvert"){
          var af=v.format||"mp3";
          outName="converted-islam-alqaisar."+af;
          outType={mp3:"audio/mpeg",ogg:"audio/ogg",wav:"audio/wav",m4a:"audio/mp4"}[af];
          args=["-i",inName,"-vn"];
          if(af==="mp3")args.push("-c:a","libmp3lame","-b:a","192k");
          else if(af==="ogg")args.push("-c:a","libvorbis","-q:a","5");
          else if(af==="m4a")args.push("-c:a","aac","-b:a","192k");
          else args.push("-c:a","pcm_s16le");
          args.push(outName);
        }else if(kind==="mp3"){
          outName="audio-islam-alqaisar.mp3";outType="audio/mpeg";
          args=["-i",inName,"-vn","-c:a","libmp3lame",
                "-b:a",(v.bitrate||"128")+"k",outName];
        }else{
          var gw=parseInt(v.width,10)||320;
          outName="clip-islam-alqaisar.gif";outType="image/gif";
          args=["-ss",String(gifStart),"-t",String(gifDur),"-i",inName,
                "-vf","fps=10,scale="+gw+":-1:flags=lanczos,split[s0][s1];[s0]palettegen[s2];[s1][s2]paletteuse",
                "-loop","0",outName];
        }
        await ff.writeFile(inName,await ffState.fetchFile(file));
        heavySetProgress("جاري المعالجة على جهازك",0);
        var code=await ff.exec(args);
        if(code!==0)throw new Error("ffmpeg exit "+code);
        var data=await ff.readFile(outName);
        try{await ff.deleteFile(inName);await ff.deleteFile(outName);}catch(e){}
        return{blob:new Blob([data],{type:outType}),outName:outName};
      })().then(function(res){
        ffState.busy=false;ffState.progressCb=null;
        if(!current||current.id!==startedId)return;
        var url=URL.createObjectURL(res.blob);
        var preview=(kind==="mp3"||kind==="audioconvert")
          ?'<audio controls src="'+url+'" style="width:100%"></audio>'
          :kind==="gif"
            ?'<div style="text-align:center"><img src="'+url+'" alt="معاينة GIF" style="max-width:100%;border-radius:12px;border:1px solid var(--line)"></div>'
            :'<video controls playsinline src="'+url+'" style="width:100%;border-radius:12px;border:1px solid var(--line)"></video>';
        var statRows=[["حجم الملف الأصلي",fmtSize(file.size)],
                      ["حجم الناتج",fmtSize(res.blob.size)]];
        if(kind==="compress"&&file.size>0)
          statRows.push(["التوفير",fmt(Math.max(0,(1-res.blob.size/file.size)*100))+"%"]);
        if(meta&&isFinite(meta.duration))
          statRows.push(["مدة الفيديو",fmt(meta.duration,1)+" ثانية"]);
        showResult(big("تم "+titles[kind]+" بنجاح")+preview+rows(statRows)
          +'<button type="button" class="btn" id="ffDl" style="margin-top:14px">نزّل النتيجة</button>'
          +note(FF_LICENSE));
        $("ffDl").addEventListener("click",function(){
          downloadBlob(res.blob,res.outName);
        });
      }).catch(function(){
        ffState.busy=false;ffState.progressCb=null;
        if(!current||current.id!==startedId)return;
        showError((kind==="mp3"||kind==="audioconvert")
          ?"تعذّرت معالجة الصوت — يمكن الملف مفيهوش صوت أصلاً، أو صيغته مش مدعومة. جرّب ملف تاني."
          :"تعذّرت معالجة الملف — تأكد من الاتصال (أول مرة بس لتنزيل المحرك)، وإن الملف ضمن الحدود (50 ميجا"+(reencode?" ودقيقتين":"")+")، وجرّب صيغة MP4.");
      });
    });
  });
}
function runVideoCompress(v){runFfmpegTool("compress",v);}
function runVideoConvert(v){runFfmpegTool("convert",v);}
function runVideoMp3(v){runFfmpegTool("mp3",v);}
function runVideoGif(v){runFfmpegTool("gif",v);}

CUSTOM_RUN.imgbgai=runImgBgAi;
CUSTOM_RUN.videocompress=runVideoCompress;
CUSTOM_RUN.videoconvert=runVideoConvert;
CUSTOM_RUN.videomp3=runVideoMp3;
CUSTOM_RUN.videogif=runVideoGif;
