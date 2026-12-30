/* ---------- custom tools ---------- */
function runImage(v){
  var file=v.file;
  if(!file)throw "من فضلك اختار صورة الأول.";
  if(file.type.indexOf("image/")!==0)throw "الملف ده مش صورة. اختار صورة JPG أو PNG أو WebP.";
  var url=URL.createObjectURL(file),img=new Image();
  img.onload=function(){
    try{
      var w=img.naturalWidth,h=img.naturalHeight;
      var tw=num(v.width),th=num(v.height);
      if(tw&&tw>0&&th&&th>0){w=Math.round(tw);h=Math.round(th);}
      else if(tw&&tw>0){h=Math.round(h*tw/w);w=Math.round(tw);}
      else if(th&&th>0){w=Math.round(w*th/h);h=Math.round(th);}
      var canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
      var ctx=canvas.getContext("2d");
      if(v.format==="image/jpeg"){ctx.fillStyle="#fff";ctx.fillRect(0,0,w,h);}
      ctx.drawImage(img,0,0,w,h);
      var q=v.quality!==undefined?Math.min(100,Math.max(5,num(v.quality)||75))/100:0.9;
      canvas.toBlob(function(blob){
        URL.revokeObjectURL(url);
        if(!blob){showError("حصلت مشكلة أثناء معالجة الصورة، جرّب صورة تانية.");return;}
        var ext=v.format==="image/png"?"png":v.format==="image/webp"?"webp":"jpg";
        var name="islam-alqaisar-"+w+"x"+h+"."+ext;
        var saved=file.size-blob.size;
        var isCompress=(typeof current!=="undefined"&&current&&current.id==="imgcompress");
        if(isCompress)downloadBlobSafe(blob,name);
        var previewUrl=URL.createObjectURL(blob);
        var html=big(isCompress?"تم! الصورة اتنزّلت":"النتيجة جاهزة")
          +'<div style="text-align:center"><img src="'+previewUrl+'" alt="معاينة النتيجة" style="max-width:100%;border-radius:12px;border:1px solid var(--line)"></div>'
          +rows([["الأبعاد الجديدة",fmt(w)+" × "+fmt(h)+" بكسل"],
                 ["الحجم الأصلي",fmt(file.size/1024)+" KB"],
                 ["الحجم الجديد",fmt(blob.size/1024)+" KB"],
                 ["التوفير",saved>0?fmt(saved/1024)+" KB ("+fmt(saved/file.size*100)+"%)":"—"]])
          +note("المعالجة تمت على جهازك، والصورة ما اترفعتش لأي مكان.");
        if(isCompress)showResult(html);
        else iqShowDownloadResult(html,blob,name);
      },v.format,q);
    }catch(e){showError("حصلت مشكلة أثناء معالجة الصورة، جرّب صورة تانية.");}
  };
  img.onerror=function(){URL.revokeObjectURL(url);showError("مش قادرين نقرأ الصورة دي، جرّب صيغة تانية.");};
  img.src=url;
}
function runQr(v){
  var text=(v.text||"").trim();
  if(!text)throw "من فضلك اكتب النص أو الرابط الأول.";
  if(typeof QRCode==="undefined")throw "مكتبة الـQR لسه بتحمّل، استنى ثانية وجرّب تاني.";
  var size=Math.min(1024,Math.max(128,Math.round(num(v.size)||512)));
  showResult('<div id="qrOut"></div>'+note("اضغط مطولاً على الكود لحفظه، أو استخدم زرار التنزيل."));
  new QRCode($("qrOut"),{text:text,width:size,height:size,correctLevel:QRCode.CorrectLevel.M});
  setTimeout(function(){
    var img=$("qrOut").querySelector("img"),canvas=$("qrOut").querySelector("canvas");
    var src=img&&img.src?img.src:(canvas?canvas.toDataURL("image/png"):null);
    if(!src)return;
    var btn=document.createElement("button");
    btn.type="button";btn.className="btn";btn.textContent="نزّل الكود PNG";
    btn.style.marginTop="14px";
    btn.addEventListener("click",function(){
      /* Samsung-safe delivery: blob via downloadBlobSafe (data:/share paths),
         never a raw blob: navigation. */
      if(canvas&&typeof canvasBlob==="function"&&typeof downloadBlobSafe==="function"){
        canvasBlob(canvas,"image/png").then(function(b){downloadBlobSafe(b,"qr-islam-alqaisar.png");});
      }else{
        var a=document.createElement("a");a.href=src;a.download="qr-islam-alqaisar.png";
        document.body.appendChild(a);a.click();a.remove();
      }
    });
    $("toolResult").appendChild(btn);
  },120);
}
function stopTimer(){if(timerId){clearInterval(timerId);timerId=null;}}
function runPomodoro(v){
  /* Phase 4 instant-ready: the face + controls show the moment the tool
     opens (auto-open passes __iqAutoRun and does NOT start counting);
     pressing the main button or «ابدأ» starts, pause/resume/reset are
     in-result, and editing minutes updates the face live while idle. */
  var raw=num(v.minutes);
  if(raw===null||raw<=0||raw>180)
    throw "مدة التركيز لازم تكون بين دقيقة و180 دقيقة.";
  var mins=Math.round(raw);
  var autostart=!window.__iqAutoRun;
  stopTimer();
  var remain=mins*60,running=false,finished=false;
  function face(s){var m=String(Math.floor(s/60)).padStart(2,"0"),ss=String(s%60).padStart(2,"0");return m+":"+ss;}
  showResult('<div class="timer-face" id="timerFace">'+face(remain)+'</div>'
    +'<div class="actions"><button type="button" class="btn" id="pomoToggle">ابدأ التركيز</button>'
    +'<button type="button" class="btn ghost" id="pomoReset">إعادة</button></div>'
    +note("ركّز لحد ما المؤقّت يخلص، وبعدها خد بريك 5 دقائق. تقدر توقّف مؤقتاً وتكمّل من نفس المكان."));
  var toggle=$("pomoToggle"),reset=$("pomoReset"),faceEl=$("timerFace");
  function paint(){
    if(faceEl)faceEl.textContent=face(remain);
    if(toggle)toggle.textContent=running?"إيقاف مؤقت":(finished?"ابدأ من جديد":(remain<mins*60?"استئناف":"ابدأ التركيز"));
    $("runBtn").textContent=running?"أعد المؤقّت":"ابدأ المؤقّت";
  }
  function finish(){
    running=false;finished=true;stopTimer();remain=0;paint();
    try{
      var AC=window.AudioContext||window.webkitAudioContext;
      if(AC){var ctx=new AC(),o=ctx.createOscillator(),g=ctx.createGain();
        o.connect(g);g.connect(ctx.destination);o.frequency.value=880;
        g.gain.setValueAtTime(.25,ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+1.2);
        o.start();o.stop(ctx.currentTime+1.2);}
    }catch(e){}
    if(navigator.vibrate)navigator.vibrate([200,100,200]);
    if(faceEl&&!$("pomoDone"))
      faceEl.insertAdjacentHTML("afterend",'<div id="pomoDone">'+big("خلصت الجلسة، أحسنت! خد بريك.")+"</div>");
  }
  function start(){
    if(finished||remain<=0){remain=mins*60;finished=false;
      var d=$("pomoDone");if(d)d.remove();}
    running=true;paint();
    stopTimer();
    timerId=setInterval(function(){
      if(!running)return;
      if(!$("timerFace")){stopTimer();return;}
      remain--;
      if(remain<=0){finish();return;}
      paint();
    },1000);
  }
  function pause(){running=false;paint();}
  if(toggle)toggle.addEventListener("click",function(){running?pause():start();});
  if(reset)reset.addEventListener("click",function(){
    stopTimer();running=false;finished=false;remain=mins*60;
    var d=$("pomoDone");if(d)d.remove();paint();
  });
  /* live face while typing minutes (only when not counting) */
  var minEl=$("f_minutes");
  if(minEl){
    minEl._iqPomoSync=function(){
      if(running)return;
      var m=num(minEl.value);
      if(m===null||m<=0||m>180)return; /* silent while typing */
      mins=Math.round(m);remain=mins*60;finished=false;paint();
    };
    if(!minEl.dataset.iqPomoBound){
      minEl.dataset.iqPomoBound="1";
      minEl.addEventListener("input",function(){
        if(minEl._iqPomoSync)minEl._iqPomoSync();
      });
    }
  }
  paint();
  if(autostart)start();
}

/* ---------- heavy custom handlers ---------- */
function downloadBlob(blob,name){
  /* core's Samsung-safe delivery (data:/Web Share, never blob: navigation);
     this bundle loads after core, so delegating keeps every tool fixed */
  if(typeof downloadBlobSafe==="function")return downloadBlobSafe(blob,name);
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href);},120000);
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
function runEditor(v){
  if(!v.file)throw "اختار صورة الأول.";
  loadImage(v.file).then(function(o){
    var img=o.img,rot=parseInt(v.rotate,10)||0;
    var swap=rot===90||rot===270;
    var canvas=document.createElement("canvas");
    canvas.width=swap?img.naturalHeight:img.naturalWidth;
    canvas.height=swap?img.naturalWidth:img.naturalHeight;
    var ctx=canvas.getContext("2d");
    if(v.format==="image/jpeg"){ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);}
    var filters="brightness("+(100+parseInt(v.bright,10))+"%) contrast("+(100+parseInt(v.contrast,10))
      +"%) saturate("+(100+parseInt(v.sat,10))+"%)";
    if(v.preset==="gray")filters+=" grayscale(100%)";
    else if(v.preset==="sepia")filters+=" sepia(70%)";
    else if(v.preset==="warm")filters+=" sepia(30%) saturate(120%)";
    else if(v.preset==="cool")filters+=" hue-rotate(15deg) saturate(110%)";
    ctx.filter=filters;
    ctx.translate(canvas.width/2,canvas.height/2);
    ctx.rotate(rot*Math.PI/180);
    ctx.scale(v.flip==="h"?-1:1,v.flip==="v"?-1:1);
    ctx.drawImage(img,-img.naturalWidth/2,-img.naturalHeight/2);
    URL.revokeObjectURL(o.url);
    canvasBlob(canvas,v.format,0.92).then(function(blob){
      if(!blob){showError("حصلت مشكلة في معالجة الصورة.");return;}
      var url=URL.createObjectURL(blob);
      var ext=v.format==="image/png"?"png":v.format==="image/webp"?"webp":"jpg";
      showResult(big("معاينة الصورة بعد التعديل")
        +'<div style="text-align:center"><img src="'+url+'" alt="معاينة" style="max-width:100%;border-radius:12px"></div>'
        +rows([["الأبعاد",fmt(canvas.width)+" × "+fmt(canvas.height)+" بكسل"],
               ["الحجم",fmt(blob.size/1024)+" KB"]])
        +'<button type="button" class="btn" id="dlEdited" style="margin-top:14px">نزّل الصورة المعدّلة</button>');
      $("dlEdited").addEventListener("click",function(){downloadBlobSafe(blob,"edited-islam-alqaisar."+ext);});
    });
  }).catch(function(){showError("مش قادرين نقرأ الصورة دي، جرّب صيغة تانية.");});
}
function runBatch(v){
  var files=v.files||[];
  if(!files.length)throw "اختار صورة واحدة على الأقل.";
  var q=Math.min(100,Math.max(5,num(v.quality)||80))/100,maxw=num(v.maxw);
  var ext=v.format==="image/png"?"png":v.format==="image/webp"?"webp":"jpg";
  var done=0,before=0,after=0,outputs=[];
  showResult(big("جاري تحويل "+fmt(files.length)+" صورة…"));
  var chain=Promise.resolve();
  files.forEach(function(file,i){
    chain=chain.then(function(){return loadImage(file).then(function(o){
      var img=o.img,w=img.naturalWidth,h=img.naturalHeight;
      if(maxw&&w>maxw){h=Math.round(h*maxw/w);w=Math.round(maxw);}
      var canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
      var ctx=canvas.getContext("2d");
      if(v.format==="image/jpeg"){ctx.fillStyle="#fff";ctx.fillRect(0,0,w,h);}
      ctx.drawImage(img,0,0,w,h);URL.revokeObjectURL(o.url);
      return canvasBlob(canvas,v.format,q).then(function(blob){
        if(blob){before+=file.size;after+=blob.size;done++;
          outputs.push({name:file.name.replace(/\.[^.]+$/,"")+"-converted."+ext,blob:blob});}
      });
    }).catch(function(){});});
  });
  chain.then(function(){
    var finish=function(blob,name){
    var html=big("النتيجة جاهزة: "+fmt(done)+" من "+fmt(files.length)+" صورة")
      +rows([["الحجم قبل",fmt(before/1024)+" KB"],["الحجم بعد",fmt(after/1024)+" KB"],
             ["التوفير",before>after?fmt((before-after)/before*100)+" %":"—"]])
      +note(outputs.length>1?"كل الصور المحوّلة في ملف ZIP واحد.":"المعالجة تمت على جهازك.");
    if(blob)iqShowDownloadResult(html,blob,name,"نزّل النتيجة");
    else{
      showResult(html+outputs.map(function(o,i){
        return '<button type="button" class="btn" data-batch-dl="'+i+'" style="margin:8px 4px 0">'+esc(o.name)+"</button>";
      }).join(""));
      document.querySelectorAll("[data-batch-dl]").forEach(function(b){
        b.addEventListener("click",function(){
          var o=outputs[+b.getAttribute("data-batch-dl")];
          downloadBlobSafe(o.blob,o.name);
        });
      });
    }
    };
    if(outputs.length>1&&typeof JSZip!=="undefined"){
      var zip=new JSZip(),seen={};
      outputs.forEach(function(o){
        var name=o.name,i=2;
        while(seen[name]){name=o.name.replace(/(\.[^.]+)$/,"-"+(i++)+"$1");}
        seen[name]=1;zip.file(name,o.blob);
      });
      zip.generateAsync({type:"blob"}).then(function(zb){
        finish(zb,"converted-images-islam-alqaisar.zip");
      }).catch(function(){finish(null);});
    }else if(outputs.length===1){
      finish(outputs[0].blob,outputs[0].name);
    }else{
      finish(null);
    }
  });
}
function runOcr(v){
  if(!v.file)throw "اختار صورة الأول.";
  if(typeof Tesseract==="undefined")throw "مكتبة OCR لسه بتحمّل، استنى ثواني وجرّب تاني.";
  var ocrSizes={ara:"2.8",eng:"4.1","ara+eng":"5.8"};
  showResult(big("جاري قراءة النص من الصورة…")+note("أول مرة للغة دي تنزيل نموذج بحوالي "+(ocrSizes[v.lang]||"5.8")+" ميجا (بيتحفظ على جهازك بعدها، فالمرات الجاية أسرع). الصورة بتتعالج على جهازك ومش بتترفع لأي خادم."));
  Tesseract.recognize(v.file,v.lang,{logger:function(m){
    if(m.status==="recognizing text"){
      var el=$("toolResult").querySelector(".big");
      if(el)el.textContent="جاري الاستخراج… "+Math.round(m.progress*100)+"%";
    }
  }}).then(function(res){
    var text=(res.data.text||"").trim();
    if(!text){showError("ما لقيناش نص واضح في الصورة. جرّب صورة أوضح وإضاءة أحسن.");return;}
    showResult(big("النص المستخرج")
      +'<div class="out-text" id="ocrText">'+esc(text)+"</div>"
      +'<button type="button" class="btn" id="ocrCopy" style="margin-top:14px">انسخ النص</button>'
      +note("راجع النص قبل الاستخدام، خصوصاً الأرقام والأسماء. الاستخراج بمكتبة Tesseract.js مفتوحة المصدر (Apache-2.0)."));
    $("ocrCopy").addEventListener("click",function(){
      copyText(text,function(){toast("اتنسخ النص ✓");});
    });
  }).catch(function(){showError("حصلت مشكلة أثناء الاستخراج، جرّب صورة تانية أو لغة مختلفة.");});
}
function needPdfLib(){
  if(typeof PDFLib==="undefined")throw "مكتبة PDF لسه بتحمّل، استنى ثواني وجرّب تاني.";
}
function runPdfMerge(v){
  needPdfLib();
  var files=v.files||[];
  if(files.length<2)throw "اختار ملفين PDF على الأقل للدمج.";
  showResult(big("جاري دمج "+fmt(files.length)+" ملفات…"));
  PDFLib.PDFDocument.create().then(function(out){
    var chain=Promise.resolve(),pages=0;
    files.forEach(function(f){
      chain=chain.then(function(){return f.arrayBuffer().then(function(buf){
        return PDFLib.PDFDocument.load(buf).then(function(src){
          return out.copyPages(src,src.getPageIndices()).then(function(copied){
            copied.forEach(function(p){out.addPage(p);pages++;});
          });
        });
      });});
    });
    return chain.then(function(){return out.save().then(function(bytes){
      iqShowDownloadResult(big("تم الدمج — النتيجة جاهزة")+rows([
        ["عدد الملفات",fmt(files.length)],["إجمالي الصفحات",fmt(pages)]]),
        new Blob([bytes],{type:"application/pdf"}),"merged-islam-alqaisar.pdf");
    });});
  }).catch(function(){showError("حصلت مشكلة: تأكد إن كل الملفات PDF سليمة ومش محمية بكلمة سر.");});
}
function runPdfSplit(v){
  needPdfLib();
  if(!v.file)throw "اختار ملف PDF الأول.";
  var from=Math.max(1,Math.round(num(v.from)||1)),to=num(v.to);
  v.file.arrayBuffer().then(function(buf){
    return PDFLib.PDFDocument.load(buf).then(function(src){
      var total=src.getPageCount();
      var end=to?Math.min(total,Math.round(to)):total;
      if(from>total)throw "رقم صفحة البداية أكبر من عدد صفحات الملف ("+total+").";
      if(end<from)throw "صفحة النهاية لازم تكون بعد صفحة البداية.";
      return PDFLib.PDFDocument.create().then(function(out){
        var idx=[];for(var i=from-1;i<end;i++)idx.push(i);
        return out.copyPages(src,idx).then(function(copied){
          copied.forEach(function(p){out.addPage(p);});
          return out.save().then(function(bytes){
            iqShowDownloadResult(big("تم استخراج الصفحات — النتيجة جاهزة")+rows([
              ["صفحات الملف الأصلي",fmt(total)],
              ["الصفحات المستخرجة",fmt(from)+" إلى "+fmt(end)]]),
              new Blob([bytes],{type:"application/pdf"}),
              "pages-"+from+"-"+end+"-islam-alqaisar.pdf");
          });
        });
      });
    });
  }).catch(function(e){showError(typeof e==="string"?e:"حصلت مشكلة: تأكد إن الملف PDF سليم ومش محمي بكلمة سر.");});
}
function runImgPdf(v){
  needPdfLib();
  var files=v.files||[];
  if(!files.length)throw "اختار صورة واحدة على الأقل.";
  showResult(big("جاري إنشاء ملف PDF…"));
  PDFLib.PDFDocument.create().then(function(doc){
    var chain=Promise.resolve();
    files.forEach(function(f){
      chain=chain.then(function(){return loadImage(f).then(function(o){
        var img=o.img,canvas=document.createElement("canvas");
        canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
        var ctx=canvas.getContext("2d");
        ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.drawImage(img,0,0);URL.revokeObjectURL(o.url);
        return canvasBlob(canvas,"image/jpeg",0.9).then(function(blob){
          return blob.arrayBuffer().then(function(buf){
            return doc.embedJpg(buf).then(function(emb){
              var page=doc.addPage([595,842]);
              var scale=Math.min(555/emb.width,802/emb.height);
              var w=emb.width*scale,h=emb.height*scale;
              page.drawImage(emb,{x:(595-w)/2,y:(842-h)/2,width:w,height:h});
            });
          });
        });
      });});
    });
    return chain.then(function(){return doc.save().then(function(bytes){
      iqShowDownloadResult(big("تم إنشاء PDF — النتيجة جاهزة")+rows([["عدد الصفحات",fmt(files.length)]]),
        new Blob([bytes],{type:"application/pdf"}),"images-islam-alqaisar.pdf");
    });});
  }).catch(function(){showError("حصلت مشكلة أثناء إنشاء الملف، جرّب صور تانية.");});
}
var excelRunSeq=0;
function runExcel(v){
  if(!v.file)throw "اختار ملف Excel أو CSV الأول.";
  if(typeof XLSX==="undefined")throw "مكتبة Excel لسه بتحمّل، استنى ثواني وجرّب تاني.";
  /* auto-process on select + re-process on option change: only the
     latest run may render (stale completions are dropped), and the
     result waits behind a download button — nothing auto-downloads */
  var seq=++excelRunSeq,startedId=current.id;
  function stale(){return seq!==excelRunSeq||!current||current.id!==startedId;}
  showResult(big("جاري معالجة الملف…"));
  v.file.arrayBuffer().then(function(buf){
    if(stale())return;
    var wb=XLSX.read(buf,{type:"array"});
    var sheet=wb.Sheets[wb.SheetNames[0]];
    var rowsData=XLSX.utils.sheet_to_json(sheet,{header:1,defval:""});
    var before=rowsData.length;
    if(v.clean==="empty"||v.clean==="both")
      rowsData=rowsData.filter(function(r){return r.some(function(c){return String(c).trim()!=="";});});
    if(v.clean==="dup"||v.clean==="both"){
      var seen={};rowsData=rowsData.filter(function(r){var k=JSON.stringify(r);
        if(seen[k])return false;seen[k]=1;return true;});
    }
    if(!rowsData.length){showError("الملف فاضي أو ما فيهوش بيانات بعد التنظيف.");return;}
    var head=rowsData[0];
    var preview='<div style="overflow-x:auto"><table>'+rowsData.slice(0,16).map(function(r,i){
      return "<tr>"+r.map(function(c){return "<td"+(i===0?' style="font-weight:800"':"")+">"+esc(c)+"</td>";}).join("")+"</tr>";
    }).join("")+"</table></div>";
    var ws=XLSX.utils.aoa_to_sheet(rowsData);
    var csvBlob=new Blob(["\ufeff"+XLSX.utils.sheet_to_csv(ws)],
      {type:"text/csv;charset=utf-8"});
    iqShowDownloadResult(big(fmt(rowsData.length)+" صف × "+fmt(head.length)+" عمود")
      +rows([["الصفوف قبل التنظيف",fmt(before)],["الصفوف بعد التنظيف",fmt(rowsData.length)]])
      +preview
      +'<div class="actions"><button type="button" class="btn ghost" id="dlJson">نزّل JSON</button></div>'
      +note("المعالجة تمت على جهازك، والملف ما اترفعش لأي مكان."),
      csvBlob,"cleaned-islam-alqaisar.csv","نزّل CSV");
    $("dlJson").addEventListener("click",function(){
      var objs=rowsData.slice(1).map(function(r){var o={};
        head.forEach(function(h,i){o[h||("col"+(i+1))]=r[i];});return o;});
      downloadBlob(new Blob([JSON.stringify(objs,null,2)],{type:"application/json"}),
        "data-islam-alqaisar.json");
    });
  }).catch(function(){if(!stale())
    showError("مش قادرين نقرأ الملف ده، تأكد إنه Excel أو CSV سليم.");});
}
function runQrAdv(v){
  var main=(v.main||"").trim(),extra=(v.extra||"").trim();
  if(!main)throw "دخّل الرابط أو الرقم أو اسم الشبكة الأول.";
  var payload=main;
  if(v.type==="whatsapp"){
    var digits=main.replace(/[^\d]/g,"");
    if(digits.length<8)throw "دخّل رقم موبايل صحيح بكود الدولة.";
    payload="https://wa.me/"+digits+(extra?"?text="+encodeURIComponent(extra):"");
  }else if(v.type==="wifi"){
    payload="WIFI:T:WPA;S:"+main.replace(/([\\;,:"])/g,"\\$1")+";P:"+extra.replace(/([\\;,:"])/g,"\\$1")+";;";
  }else if(v.type==="vcard"){
    payload="BEGIN:VCARD\nVERSION:3.0\nFN:"+main
      +(extra?"\nTEL:"+extra.replace(/\s/g,""):"")+"\nEND:VCARD";
  }else if(v.type==="geo"){
    payload="geo:"+main.replace(/\s/g,"");
  }else if(v.type==="sms"){
    payload="SMSTO:"+main.replace(/\s/g,"")+":"+extra;
  }else if(v.type==="email")payload="mailto:"+main;
  else if(v.type==="phone")payload="tel:"+main.replace(/\s/g,"");
  if(typeof QRCode==="undefined")throw "مكتبة الـQR لسه بتحمّل، استنى ثانية وجرّب تاني.";
  var size=Math.min(1024,Math.max(128,Math.round(num(v.size)||512)));
  showResult('<div id="qrOut"></div>'+note("محتوى الكود: "+esc(payload)));
  new QRCode($("qrOut"),{text:payload,width:size,height:size,
    colorDark:v.color,colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M});
  setTimeout(function(){
    var img=$("qrOut").querySelector("img"),canvas=$("qrOut").querySelector("canvas");
    var src=img&&img.src?img.src:(canvas?canvas.toDataURL("image/png"):null);
    if(!src)return;
    var btn=document.createElement("button");
    btn.type="button";btn.className="btn";btn.textContent="نزّل الكود PNG";btn.style.marginTop="14px";
    btn.addEventListener("click",function(){
      /* Samsung-safe delivery: blob via downloadBlobSafe (data:/share paths),
         never a raw blob: navigation. */
      if(canvas&&typeof canvasBlob==="function"&&typeof downloadBlobSafe==="function"){
        canvasBlob(canvas,"image/png").then(function(b){downloadBlobSafe(b,"qr-advanced-islam-alqaisar.png");});
      }else{
        var a=document.createElement("a");a.href=src;a.download="qr-advanced-islam-alqaisar.png";
        document.body.appendChild(a);a.click();a.remove();
      }
    });
    $("toolResult").appendChild(btn);
  },120);
}
CUSTOM_RUN.image=runImage;
CUSTOM_RUN.qr=runQr;
CUSTOM_RUN.pomodoro=runPomodoro;
CUSTOM_RUN.editor=runEditor;
CUSTOM_RUN.batch=runBatch;
CUSTOM_RUN.ocr=runOcr;
CUSTOM_RUN.pdfmerge=runPdfMerge;
CUSTOM_RUN.pdfsplit=runPdfSplit;
CUSTOM_RUN.imgpdf=runImgPdf;
CUSTOM_RUN.excel=runExcel;
CUSTOM_RUN.qradv=runQrAdv;
