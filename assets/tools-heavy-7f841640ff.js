/* ---------- heavy tools ----------
   Background-removal model downloads only after explicit consent.
   The video engine is self-hosted same-origin. It preloads in the
   background ONLY for the auto-convert tools (videomp3/audioconvert);
   the consent-first tools (videocompress/videoconvert/videogif/
   videoresize) must not download the ~12MB engine before the user
   approves the consent card, so for them the engine loads inside the
   runner, after the submit click. Processing is local:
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
      +'<div style="line-height:1.9">صورتك بتتبعت لخادم Cloudflare للمعالجة وترجع شفافة PNG في ثواني، من غير أي تنزيل على جهازك، والصورة <b>لا تُحفظ</b> على الخادم. ولو خلصت حصة المعالجة الخادمية الشهرية، هنعرض عليك البديل المحلي على جهازك (تنزيل نموذج حوالي 56 ميجا أول مرة بس). الحد الأقصى للصورة 15 ميجا.</div>'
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

/* ----- video engine: ffmpeg.wasm single-thread core, SELF-HOSTED -----
   Engine files live same-origin under /assets/ffmpeg/ (no CDN dependency:
   cross-origin module workers + CDN reachability were the main failure
   for first-time visitors, in-app webviews and Safari). The wasm core is
   stored gzipped (~12MB) and decompressed in-browser; if that path is
   unavailable the jsDelivr copy is tried, and for audio tools a WebAudio
   decode + MP3 encode fallback runs if the engine cannot load at all.
   The engine preloads in the background only for the auto-convert
   tools (videomp3/audioconvert), so their conversion starts
   immediately when a file is chosen; consent-first tools load it
   inside the runner after the user's consent click. */
var FF_LICENSE='محرك الفيديو <b>ffmpeg.wasm</b> (الغلاف برخصة MIT ونواة FFmpeg برخصة '
  +'<a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html" target="_blank" rel="noopener">GPL-2.0-or-later</a>) — '
  +'المصدر: <a href="https://github.com/ffmpegwasm/ffmpeg.wasm" target="_blank" rel="noopener">github.com/ffmpegwasm/ffmpeg.wasm</a> و'
  +'<a href="https://ffmpeg.org" target="_blank" rel="noopener">ffmpeg.org</a>. '
  +'المعالجة على جهازك وملفاتك لا تغادر جهازك أبداً.';
var FF_BASE="/assets/ffmpeg/";
var FF_CDN="https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.13.0/dist/esm";
var ffState={promise:null,ff:null,progressCb:null,logCb:null,busy:false,ready:false,toolId:null};
var ffRunSeq=0; /* latest accepted run wins; stale renders are dropped */
function ffWasmBlobURL(){
  /* same-origin gzipped core -> blob URL; throws if unsupported */
  if(typeof DecompressionStream==="undefined")
    return Promise.reject(new Error("no DecompressionStream"));
  return fetch(FF_BASE+"ffmpeg-core.wasm.gz").then(function(r){
    if(!r.ok)throw new Error("wasm fetch "+r.status);
    var stream=r.body.pipeThrough(new DecompressionStream("gzip"));
    return new Response(stream).blob();
  }).then(function(b){return URL.createObjectURL(b);});
}
function ffTimeout(p,ms){return Promise.race([p,new Promise(function(_,rej){setTimeout(function(){rej(new Error('ff-timeout'));},ms);})]);}
function loadFfmpegHeavy(){
  if(ffState.ff)return Promise.resolve(ffState.ff);
  if(!ffState.promise){
    ffState.promise=(async function(){
      var ffMod=await import(FF_BASE+"index.js");
      var ff=new ffMod.FFmpeg();
      ff.on("progress",function(d){if(ffState.progressCb)ffState.progressCb(d);});
      ff.on("log",function(d){if(ffState.logCb)ffState.logCb(d&&d.message||"");});
      try{
        await ff.load({
          classWorkerURL:FF_BASE+"worker.js",
          coreURL:FF_BASE+"ffmpeg-core.js",
          wasmURL:await ffWasmBlobURL()
        });
      }catch(e1){
        /* fallback: CDN core (older Safari without DecompressionStream) */
        try{ff.terminate();}catch(e){}
        ff=new ffMod.FFmpeg();
        ff.on("progress",function(d){if(ffState.progressCb)ffState.progressCb(d);});
        ff.on("log",function(d){if(ffState.logCb)ffState.logCb(d&&d.message||"");});
        await ff.load({
          classWorkerURL:FF_BASE+"worker.js",
          coreURL:FF_CDN+"/ffmpeg-core.js",
          wasmURL:FF_CDN+"/ffmpeg-core.wasm"
        });
      }
      ffState.ff=ff;ffState.ready=true;
      return ff;
    })().catch(function(e){ffState.promise=null;throw e;});
  }
  return ffState.promise;
}
/* preload ONLY for the auto-convert tools (videomp3/audioconvert start
   on file select). videocompress/videoconvert/videogif/videoresize are
   consent-first: preloading here would download the ~12MB engine
   before the consent card is approved, so they are deliberately absent
   and load the engine inside runFfmpegTool after the consent submit. */
var FF_TOOLS={videomp3:1,audioconvert:1};
function ffMaybePreload(){
  try{
    var id=(typeof current!=="undefined"&&current&&(current.custom||current.id))||"";
    if(!id){
      var m=/tool=([a-z0-9]+)/i.exec(location.hash||"");
      id=m?m[1]:"";
    }
    if(FF_TOOLS[id])loadFfmpegHeavy().catch(function(){});
  }catch(e){}
}
ffMaybePreload();
window.addEventListener("hashchange",ffMaybePreload);
document.addEventListener("click",function(){setTimeout(ffMaybePreload,300);},true);
var ffPreloadTries=0;
var ffPreloadTimer=setInterval(function(){
  ffMaybePreload();
  if(ffState.ready||++ffPreloadTries>20)clearInterval(ffPreloadTimer);
},1000);

/* ----- fallback: WebAudio decode + MP3/WAV encode (audio tools only) ----- */
var lamePromise=null;
function loadLame(){
  if(window.lamejs)return Promise.resolve(window.lamejs);
  if(!lamePromise){
    lamePromise=new Promise(function(resolve,reject){
      var s=document.createElement("script");
      s.src=FF_BASE+"lame.min.js";
      s.onload=function(){resolve(window.lamejs);};
      s.onerror=function(){lamePromise=null;reject(new Error("lame load"));};
      document.head.appendChild(s);
    });
  }
  return lamePromise;
}
function pcmToInt16(ch){
  var out=new Int16Array(ch.length);
  for(var i=0;i<ch.length;i++){
    var s=Math.max(-1,Math.min(1,ch[i]));
    out[i]=s<0?s*0x8000:s*0x7FFF;
  }
  return out;
}
function encodeWavBlob(buffer){
  var nCh=Math.min(2,buffer.numberOfChannels),sr=buffer.sampleRate;
  var len=buffer.length,bytes=44+len*nCh*2;
  var ab=new ArrayBuffer(bytes),v=new DataView(ab);
  function wstr(o,s){for(var i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));}
  wstr(0,"RIFF");v.setUint32(4,bytes-8,true);wstr(8,"WAVEfmt ");
  v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,nCh,true);
  v.setUint32(24,sr,true);v.setUint32(28,sr*nCh*2,true);
  v.setUint16(32,nCh*2,true);v.setUint16(34,16,true);
  wstr(36,"data");v.setUint32(40,len*nCh*2,true);
  var chans=[];for(var c=0;c<nCh;c++)chans.push(buffer.getChannelData(c));
  var off=44;
  for(var i=0;i<len;i++)for(var c2=0;c2<nCh;c2++){
    var s=Math.max(-1,Math.min(1,chans[c2][i]));
    v.setInt16(off,s<0?s*0x8000:s*0x7FFF,true);off+=2;
  }
  return new Blob([ab],{type:"audio/wav"});
}
function fallbackAudioConvert(file,wantFormat,bitrate,onProgress){
  /* returns {blob,outName,note} or throws "NO_AUDIO" / Error */
  var AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return Promise.reject(new Error("no webaudio"));
  return file.arrayBuffer().then(function(buf){
    var ctx=new AC();
    return ctx.decodeAudioData(buf).then(function(buffer){
      try{ctx.close();}catch(e){}
      if(!buffer||!buffer.length)throw "NO_AUDIO";
      if(wantFormat==="wav"){
        return{blob:encodeWavBlob(buffer),
               outName:"converted-islam-alqaisar.wav",note:""};
      }
      return loadLame().then(function(lamejs){
        var nCh=Math.min(2,buffer.numberOfChannels);
        var left=pcmToInt16(buffer.getChannelData(0));
        var right=nCh>1?pcmToInt16(buffer.getChannelData(1)):null;
        var enc=new lamejs.Mp3Encoder(nCh,buffer.sampleRate,bitrate||128);
        var parts=[],block=1152*16;
        for(var i=0;i<left.length;i+=block){
          var l=left.subarray(i,i+block);
          var r=right?right.subarray(i,i+block):null;
          var d=r?enc.encodeBuffer(l,r):enc.encodeBuffer(l);
          if(d.length)parts.push(new Uint8Array(d));
          if(onProgress&&i%(block*20)===0)
            onProgress(Math.min(99,i/left.length*100));
        }
        var end=enc.flush();
        if(end.length)parts.push(new Uint8Array(end));
        return{blob:new Blob(parts,{type:"audio/mpeg"}),
               outName:"audio-islam-alqaisar.mp3",
               note:wantFormat&&wantFormat!=="mp3"
                 ?"متصفحك ما قدرش يشغّل محرك التحويل الكامل، فطلعنا الصوت MP3 بدل "+wantFormat.toUpperCase()+" — الجودة نفسها تقريباً. ":""};
      });
    },function(){try{ctx.close();}catch(e){}throw "NO_AUDIO";});
  });
}

/* Shared ffmpeg runner. opts.noAutoDownload (opt-in, used by the
   consent-first tools compress/convert/gif/resize): the result is a
   preview + iqShowDownloadResult button and nothing downloads by
   itself. Without the flag the historical delivery is unchanged —
   videomp3/audioconvert still auto-download where the browser allows
   gesture-less downloads (never on Samsung Internet / iOS). */
function runFfmpegTool(kind,v,opts){
  if(!v.file)throw "اختار فيديو الأول.";
  if(ffState.busy){
    /* same tool re-submitted while its run is in flight (option change
       / double consent click): keep the live progress, never wipe it
       with an error — core re-submits after the run button unlocks */
    if(ffState.toolId===current.id)return;
    throw "في معالجة شغالة دلوقتي في أداة تانية — استنى لما تخلص الأول.";
  }
  var noAutoDownload=!!(opts&&opts.noAutoDownload);
  var file=v.file,startedId=current.id,seq=++ffRunSeq;
  var titles={compress:"ضغط الفيديو",convert:"تحويل صيغة الفيديو",
              mp3:"استخراج MP3",gif:"إنشاء GIF",resize:"تغيير أبعاد الفيديو",
              audioconvert:"تحويل صيغة الصوت"};
  var isAudio=(kind==="mp3"||kind==="audioconvert");
  ffState.busy=true;ffState.toolId=startedId;
  setBusy(true);
  /* core auto-unlocks the run button after 90s; a long engine download
     or conversion must keep it locked so queued re-runs wait their
     turn instead of colliding with the in-flight run */
  var ffHeartbeat=setInterval(function(){
    if(ffState.busy&&seq===ffRunSeq)setBusy(true);
  },30000);
  function ffDone(){
    clearInterval(ffHeartbeat);
    ffState.busy=false;ffState.toolId=null;
    ffState.progressCb=null;ffState.logCb=null;
  }
  showResult(heavyProgressHtml("جاري "+titles[kind]+"…"));
  if(ffState.ready)heavySetProgress("جاري المعالجة على جهازك",0);
  else heavySetProgress("جاري تنزيل محرك الفيديو (أول مرة بس، حوالي 12 ميجا)…");
  var logs=[];
  ffState.logCb=function(line){if(logs.length<400)logs.push(line);};
  var meta=null;
  var metaP=Promise.race([loadVideoMeta(file),
    new Promise(function(res){setTimeout(function(){res(null);},4000);})])
    .then(function(o){
      if(!o)return null;
      var m={duration:o.video.duration,width:o.video.videoWidth,
             height:o.video.videoHeight};
      URL.revokeObjectURL(o.url);return m;
    }).catch(function(){return null;});
  ffState.progressCb=function(d){
    if(seq!==ffRunSeq||!current||current.id!==startedId)return;
    var pct=typeof d.progress==="number"?d.progress*100:0;
    var expected=kind==="gif"?Math.min(10,Math.max(1,num(v.dur)||3))
      :(meta&&isFinite(meta.duration)?meta.duration:0);
    if(expected>0&&d.time)pct=Math.max(pct,(d.time/1e6)/expected*100);
    heavySetProgress("جاري المعالجة على جهازك",Math.min(99,Math.max(0,pct)));
  };
  function finish(res){
    ffDone();
    if(seq!==ffRunSeq||!current||current.id!==startedId)return;
    if(window.__ffResultUrl)try{URL.revokeObjectURL(window.__ffResultUrl);}catch(e){}
    window.__ffResultUrl=null;
    var ua=navigator.userAgent||"";
    var samsung=/SamsungBrowser/i.test(ua);
    var ios=/iPhone|iPad|iPod/i.test(ua);
    var shareOk=canShareFile(res.blob,res.outName);
    var smallEnough=res.blob.size<=DATA_URL_MAX;
    /* Samsung Internet refuses blob: navigation («البروتوكول غير مدعوم»)
       on the download anchor even with the SW fixed, so there the player
       and the download use a data: URL for reasonably sized results and
       saving goes through Web Share with a real File — never a blob: link.
       Desktop/Chrome keeps the blob anchor + auto-download unchanged. */
    var deliver=function(previewUrl,dlHref){
      /* Samsung data: conversion is async — a newer run may have
         started meanwhile; never let this stale result overwrite it */
      if(seq!==ffRunSeq||!current||current.id!==startedId)return;
      var preview=isAudio
        ?'<audio controls preload="metadata" src="'+previewUrl+'" style="width:100%"></audio>'
        :kind==="gif"
          ?'<div style="text-align:center"><img src="'+previewUrl+'" alt="معاينة GIF" style="max-width:100%;border-radius:12px;border:1px solid var(--line)"></div>'
          :'<video controls playsinline preload="metadata" src="'+previewUrl+'" style="width:100%;border-radius:12px;border:1px solid var(--line)"></video>';
      var statRows=[["حجم الملف الأصلي",fmtSize(file.size)],
                    ["حجم الناتج",fmtSize(res.blob.size)]];
      if(kind==="compress"&&file.size>0)
        statRows.push(["التوفير",fmt(Math.max(0,(1-res.blob.size/file.size)*100))+"%"]);
      if(meta&&isFinite(meta.duration))
        statRows.push(["مدة الفيديو",fmt(meta.duration,1)+" ثانية"]);
      if(kind==="resize")
        statRows.push(["العرض الجديد",fmt(parseInt(v.width,10)||1280)+" بكسل"]);
      var shareBtn='<button type="button" class="btn" id="ffShare" style="margin-top:14px">احفظ / شارك الملف</button>';
      var dlBtn=dlHref
        ?'<a class="btn" id="ffDl" href="'+dlHref+'" download="'+res.outName
          +'" style="margin-top:14px;display:inline-block;text-decoration:none">نزّل النتيجة</a>'
        :"";
      var buttons,guide="";
      if(noAutoDownload){
        /* consent-first tools: preview + Samsung-safe download button
           (iqShowDownloadResult -> downloadBlobSafe data:/share paths);
           the share/save button stays for large results on Samsung/iOS */
        buttons=shareOk?shareBtn:"";
        if(samsung&&!smallEnough&&!shareOk)
          guide=note("النتيجة كبيرة والمتصفح ده مش بيدعم حفظ الملفات الكبيرة من الأدوات — افتح نفس الصفحة في Chrome واعملها تاني هناك.");
        else if(samsung&&!smallEnough)
          guide=note("النتيجة كبيرة على التنزيل المباشر في المتصفح ده — احفظها بزر «احفظ / شارك الملف».");
        iqShowDownloadResult(big("تم "+titles[kind]+" بنجاح ✓")+preview
          +rows(statRows)+buttons+guide
          +note((res.note||"")+FF_LICENSE),res.blob,res.outName);
      }else if(samsung||ios){
        /* share/save is the primary action; download anchor only when it
           points somewhere the browser accepts (data: on Samsung) */
        buttons=(shareOk?shareBtn+" ":"")+dlBtn;
        if(!shareOk&&!dlHref)
          guide=note("المتصفح ده مش بيدعم حفظ الملفات الكبيرة من الأدوات — افتح نفس الصفحة في Chrome وحوّل الملف تاني، النتيجة هتتنزّل على طول.");
        else if(samsung&&!dlHref)
          guide=note("احفظ الملف بزر «احفظ / شارك الملف» واسمعه من جهازك.");
      }else{
        buttons=dlBtn+(shareOk?" "+shareBtn:"");
      }
      if(!noAutoDownload)
        showResult(big("تم "+titles[kind]+" بنجاح ✓")+preview+rows(statRows)
          +buttons+guide
          +note((res.note||"")+FF_LICENSE));
      if(shareOk)$("ffShare").addEventListener("click",function(){
        shareFile(res.blob,res.outName).catch(function(){});
      });
      /* auto-download only for the legacy auto tools (no flag) and only
         where gesture-less blob downloads are honoured; on Samsung
         Internet / iOS the result waits for the button tap */
      if(!noAutoDownload&&!samsung&&!ios){
        try{downloadBlob(res.blob,res.outName);}catch(e){}
      }
    };
    if(samsung&&smallEnough){
      blobToDataUrl(res.blob).then(function(u){deliver(u,u);})
        .catch(function(){deliver(URL.createObjectURL(res.blob),null);});
    }else if(samsung){
      /* large result: no blob: download link at all (it would only show
         «protocol not supported»); preview tries blob media, saving is
         via Web Share, or honest guidance when share is unavailable */
      deliver(URL.createObjectURL(res.blob),null);
    }else{
      var url=URL.createObjectURL(res.blob);
      window.__ffResultUrl=url;
      deliver(url,url);
    }
  }
  function fail(err){
    ffDone();
    if(seq!==ffRunSeq||!current||current.id!==startedId)return;
    var logText=logs.join("\n");
    var noAudio=err==="NO_AUDIO"
      ||/does not contain any stream|Output file.*does not contain|matches no streams/i.test(logText);
    if(err==="ENGINE_LOAD"){
      showError("مش قادرين ننزّل محرك الفيديو (حوالي 12 ميجا أول مرة بس) — تأكد من الاتصال وجرّب تاني. ملفك ما اتعالجش ولسه على جهازك.");
    }else if(isAudio&&noAudio){
      showError("الملف ده مفيهوش مسار صوت أصلاً، فمفيش صوت نطلّعه. جرّب ملف فيه صوت.");
    }else if(isAudio){
      showError("تعذّرت معالجة الصوت في متصفحك — جرّب تاني، أو افتح الأداة في Chrome، أو جرّب ملف بصيغة MP4.");
    }else{
      showError("تعذّرت معالجة الملف في متصفحك — جرّب تاني أو افتح الأداة في Chrome. الملفات الكبيرة جداً قد تحتاج ذاكرة أكثر مما يسمح به الموبايل.");
    }
  }
  metaP.then(function(m){
    meta=m;
    return (async function(){
      var ff;
      try{
        ff=await ffTimeout(loadFfmpegHeavy(),120000);
      }catch(engineErr){
        if(isAudio){
          heavySetProgress("جاري استخراج الصوت على جهازك",5);
          var want=kind==="mp3"?"mp3":(v.format||"mp3");
          return ffTimeout(fallbackAudioConvert(file,want,
            parseInt(v.bitrate,10)||128,function(p){
              if(current&&current.id===startedId)
                heavySetProgress("جاري استخراج الصوت على جهازك",p);
            }),90000);
        }
        throw "ENGINE_LOAD";
      }
      if(current&&current.id===startedId)
        heavySetProgress("جاري المعالجة على جهازك",0);
      var ext=((file.name||"").match(/\.([a-z0-9]{1,5})$/i)||[])[1]||"mp4";
      var inName="in."+ext.toLowerCase(),outName,outType,args;
      var gifDur=Math.min(10,Math.max(1,num(v.dur)||3));
      var gifStart=Math.max(0,num(v.start)||0);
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
      /* Mount the file (WORKERFS) instead of copying it into wasm memory:
         very large videos convert without loading them whole into RAM.
         Fall back to writeFile if mounting is unavailable. */
      var mounted=false,mountPoint="/mnt_in";
      try{
        try{await ff.createDir(mountPoint);}catch(e){}
        await ff.mount("WORKERFS",{files:[file]},mountPoint);
        mounted=true;
        args[args.indexOf(inName)]=mountPoint+"/"+file.name;
      }catch(e){
        mounted=false;
        await ff.writeFile(inName,new Uint8Array(await file.arrayBuffer()));
      }
      heavySetProgress("جاري المعالجة على جهازك",0);
      var code;
      try{
        code=await ff.exec(args);
      }finally{
        if(mounted){try{await ff.unmount(mountPoint);}catch(e){}}
        else{try{await ff.deleteFile(inName);}catch(e){}}
      }
      if(code!==0){
        var logText=logs.join("\n");
        if(isAudio&&/does not contain any stream|Output file.*does not contain|matches no streams/i.test(logText))
          throw "NO_AUDIO";
        if(isAudio){
          /* engine ran but could not handle this file: try WebAudio path */
          heavySetProgress("جاري استخراج الصوت على جهازك",5);
          var want2=kind==="mp3"?"mp3":(v.format||"mp3");
          return ffTimeout(fallbackAudioConvert(file,want2,
            parseInt(v.bitrate,10)||128,function(p){
              if(current&&current.id===startedId)
                heavySetProgress("جاري استخراج الصوت على جهازك",p);
            }),90000);
        }
        throw new Error("ffmpeg exit "+code);
      }
      var data=await ff.readFile(outName);
      try{await ff.deleteFile(outName);}catch(e){}
      return{blob:new Blob([data],{type:outType}),outName:outName,note:""};
    })();
  }).then(finish).catch(fail);
}
/* consent-first tools: preview + download button, no auto-download.
   videomp3 keeps its historical auto-convert + auto-download. */
function runVideoCompress(v){runFfmpegTool("compress",v,{noAutoDownload:true});}
function runVideoConvert(v){runFfmpegTool("convert",v,{noAutoDownload:true});}
function runVideoMp3(v){runFfmpegTool("mp3",v);}
function runVideoGif(v){runFfmpegTool("gif",v,{noAutoDownload:true});}

/* auto-convert: choosing the file starts conversion immediately */
document.addEventListener("change",function(e){
  try{
    var t=e.target;
    if(!t||t.id!=="f_file"||!t.files||!t.files[0])return;
    if(!current||(current.custom!=="videomp3"&&current.custom!=="audioconvert"))
      return;
    if(ffState.busy)return;
    var v=gather();
    setBusy(true);
    CUSTOM_RUN[current.custom](v);
  }catch(err){
    showError(typeof err==="string"?err:"حصلت مشكلة، جرّب تاني.");
  }
},true);

CUSTOM_RUN.imgbgai=runImgBgAi;
CUSTOM_RUN.videocompress=runVideoCompress;
CUSTOM_RUN.videoconvert=runVideoConvert;
CUSTOM_RUN.videomp3=runVideoMp3;
CUSTOM_RUN.videogif=runVideoGif;
