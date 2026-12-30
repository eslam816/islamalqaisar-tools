/* ---------- Smart Tools Hub handlers ---------- */
function parsePages(spec,total){
  var out=[];
  String(spec||"").split(",").map(function(s){return s.trim();}).filter(Boolean).forEach(function(part){
    var m=part.match(/^(\d+)\s*-\s*(\d+)$/);
    if(m){var a=+m[1],b=+m[2];if(a>b){var t=a;a=b;b=t;}
      for(var i=a;i<=b;i++)out.push(i);}
    else if(/^\d+$/.test(part))out.push(+part);
    else throw "صيغة الصفحات مش مفهومة: «"+part+"» — اكتب زي 2,5-7";
  });
  out.forEach(function(p){if(p<1||p>total)throw "صفحة رقم "+p+" مش موجودة، الملف فيه "+total+" صفحة.";});
  return out;
}
function loadPdfLib(file){
  needPdfLib();
  return file.arrayBuffer().then(function(buf){
    return PDFLib.PDFDocument.load(buf,{ignoreEncryption:false});
  });
}
function savePdf(doc,name,msg,extraRows){
  return doc.save().then(function(bytes){
    iqShowDownloadResult(big(msg)+(extraRows?rows(extraRows):"")
      +note("المعالجة تمت على جهازك، والملف ما اترفعش لأي مكان."),
      new Blob([bytes],{type:"application/pdf"}),name);
  });
}
function pdfFail(){showError("حصلت مشكلة: تأكد إن الملف PDF سليم ومش محمي بكلمة سر.");}
function runPdfOps(v){
  if(!v.file)throw "اختار ملف PDF الأول.";
  var toolId=current.id;
  showResult(big("جاري معالجة الملف…"));
  loadPdfLib(v.file).then(function(src){
    var total=src.getPageCount();
    if(toolId==="pdfrotate"){
      var angle=parseInt(v.angle,10)||90;
      var targets=(v.pages||"").trim()?parsePages(v.pages,total)
        :src.getPageIndices().map(function(i){return i+1;});
      targets.forEach(function(p){
        var page=src.getPage(p-1);
        page.setRotation(PDFLib.degrees((page.getRotation().angle+angle)%360));
      });
      return savePdf(src,"rotated-islam-alqaisar.pdf","تم التدوير — النتيجة جاهزة",
        [["الصفحات المدوّرة",fmt(targets.length)],["إجمالي الصفحات",fmt(total)]]);
    }
    var keep;
    if(toolId==="pdfdelete"){
      if(!(v.pages||"").trim())throw "اكتب أرقام الصفحات اللي هتتحذف.";
      var del=parsePages(v.pages,total);
      keep=src.getPageIndices().filter(function(i){return del.indexOf(i+1)===-1;});
      if(!keep.length)throw "ما ينفعش تحذف كل الصفحات.";
    }else{
      if(!(v.order||"").trim())throw "اكتب الترتيب الجديد للصفحات.";
      keep=parsePages(v.order,total).map(function(p){return p-1;});
    }
    return PDFLib.PDFDocument.create().then(function(out){
      return out.copyPages(src,keep).then(function(copied){
        copied.forEach(function(p){out.addPage(p);});
        return savePdf(out,(toolId==="pdfdelete"?"cleaned":"reordered")+"-islam-alqaisar.pdf",
          toolId==="pdfdelete"?"تم حذف الصفحات — النتيجة جاهزة":"تم إعادة الترتيب — النتيجة جاهزة",
          [["صفحات الملف الأصلي",fmt(total)],["صفحات الملف الجديد",fmt(keep.length)]]);
      });
    });
  }).catch(function(e){if(typeof e==="string")showError(e);else pdfFail();});
}
function runPdfWatermark(v){
  if(!v.file)throw "اختار ملف PDF الأول.";
  var text=(v.text||"").trim();if(!text)throw "اكتب نص العلامة المائية.";
  var opacity=Math.min(90,Math.max(5,num(v.opacity)||25))/100;
  showResult(big("جاري إضافة العلامة المائية…"));
  loadPdfLib(v.file).then(function(doc){
    var canvas=document.createElement("canvas");canvas.width=1200;canvas.height=360;
    var ctx=canvas.getContext("2d");
    ctx.clearRect(0,0,1200,360);
    ctx.font="900 120px Cairo, Tahoma, sans-serif";
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillStyle="rgba(11,110,93,0.9)";
    ctx.fillText(text,600,180,1140);
    return canvasBlob(canvas,"image/png").then(function(blob){
      return blob.arrayBuffer().then(function(buf){
        return doc.embedPng(buf).then(function(img){
          doc.getPages().forEach(function(page){
            var w=page.getWidth(),h=page.getHeight(),iw=w*0.8,ih=iw*360/1200;
            page.drawImage(img,{x:(w-iw)/2,y:(h-ih)/2,width:iw,height:ih,
              opacity:opacity,rotate:PDFLib.degrees(-28)});
          });
          return savePdf(doc,"watermarked-islam-alqaisar.pdf","تمت إضافة العلامة — النتيجة جاهزة",
            [["عدد الصفحات",fmt(doc.getPageCount())]]);
        });
      });
    });
  }).catch(function(){pdfFail();});
}
function runPdfNumbers(v){
  if(!v.file)throw "اختار ملف PDF الأول.";
  var start=Math.max(0,Math.round(num(v.start)||1));
  showResult(big("جاري ترقيم الصفحات…"));
  loadPdfLib(v.file).then(function(doc){
    return doc.embedFont(PDFLib.StandardFonts.HelveticaBold).then(function(font){
      doc.getPages().forEach(function(page,i){
        var label=String(start+i),w=page.getWidth();
        var tw=font.widthOfTextAtSize(label,12);
        page.drawText(label,{x:(w-tw)/2,y:24,size:12,font:font,
          color:PDFLib.rgb(0.35,0.35,0.35)});
      });
      return savePdf(doc,"numbered-islam-alqaisar.pdf","تم الترقيم — النتيجة جاهزة",
        [["عدد الصفحات",fmt(doc.getPageCount())]]);
    });
  }).catch(function(){pdfFail();});
}
function runPdfMeta(v){
  if(!v.file)throw "اختار ملف PDF الأول.";
  loadPdfLib(v.file).then(function(doc){
    function d(x){return x?x.toLocaleDateString("ar-EG-u-nu-latn"):"—";}
    var info=[["اسم الملف",esc(v.file.name)],["الحجم",fmt(v.file.size/1024)+" KB"],
      ["عدد الصفحات",fmt(doc.getPageCount())],
      ["العنوان الحالي",esc(doc.getTitle()||"—")],
      ["المؤلف الحالي",esc(doc.getAuthor()||"—")],
      ["الموضوع",esc(doc.getSubject()||"—")],
      ["الكلمات المفتاحية",esc(doc.getKeywords()||"—")],
      ["برنامج الإنشاء",esc(doc.getCreator()||"—")],
      ["تاريخ الإنشاء",d(doc.getCreationDate())],
      ["آخر تعديل",d(doc.getModificationDate())]];
    if((v.title||"").trim()||(v.author||"").trim()){
      if((v.title||"").trim())doc.setTitle(v.title.trim());
      if((v.author||"").trim())doc.setAuthor(v.author.trim());
      doc.setModificationDate(new Date());
      return savePdf(doc,"updated-islam-alqaisar.pdf","تم تحديث البيانات — النتيجة جاهزة",info);
    }
    showResult(big("بيانات الملف")+rows(info)
      +note("لو عايز تعدّل العنوان أو المؤلف اكتبهم في الخيارات المتقدمة وهتتجهز نسخة معدّلة على طول."));
  }).catch(function(){pdfFail();});
}
function needPdfJs(){
  if(typeof pdfjsLib==="undefined")throw "مكتبة قراءة PDF لسه بتحمّل، استنى ثواني وجرّب تاني.";
  /* worker file was fetched with SRI in loadLib and handed over as a blob URL */
  pdfjsLib.GlobalWorkerOptions.workerSrc=window.__alqaisarPdfWorkerSrc
    ||"https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/build/pdf.worker.min.mjs";
}
function openPdfJs(file){
  needPdfJs();
  return file.arrayBuffer().then(function(buf){
    return pdfjsLib.getDocument({data:buf,
      standardFontDataUrl:"https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/standard_fonts/",
      cMapUrl:"https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/cmaps/",cMapPacked:true}).promise;
  });
}
function renderPdfPage(pdf,pageNum,scale){
  return pdf.getPage(pageNum).then(function(page){
    var viewport=page.getViewport({scale:scale});
    var canvas=document.createElement("canvas");
    canvas.width=Math.round(viewport.width);canvas.height=Math.round(viewport.height);
    var ctx=canvas.getContext("2d");
    ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
    return page.render({canvas:canvas,viewport:viewport}).promise.then(function(){
      return{canvas:canvas,page:page};
    });
  });
}
function runPdfCompress(v){
  if(!v.file)throw "اختار ملف PDF الأول.";
  needPdfLib();
  var conf={strong:{scale:1.1,q:0.55},balanced:{scale:1.5,q:0.72},light:{scale:2,q:0.85}}[v.level]
    ||{scale:1.5,q:0.72};
  showResult(big("جاري ضغط الملف…"));
  openPdfJs(v.file).then(function(pdf){
    var total=pdf.numPages;
    if(total>200)throw "الملف كبير قوي على المتصفح (أكتر من 200 صفحة).";
    return PDFLib.PDFDocument.create().then(function(out){
      var chain=Promise.resolve();
      for(var i=1;i<=total;i++)(function(pageNum){
        chain=chain.then(function(){
          var el=$("toolResult").querySelector(".big");
          if(el)el.textContent="جاري ضغط صفحة "+pageNum+" من "+total+"…";
          return renderPdfPage(pdf,pageNum,conf.scale).then(function(r){
            var base=r.page.getViewport({scale:1});
            return canvasBlob(r.canvas,"image/jpeg",conf.q).then(function(blob){
              return blob.arrayBuffer().then(function(buf){
                return out.embedJpg(buf).then(function(img){
                  var page=out.addPage([base.width,base.height]);
                  page.drawImage(img,{x:0,y:0,width:base.width,height:base.height});
                });
              });
            });
          });
        });
      })(i);
      return chain.then(function(){return out.save({useObjectStreams:true});}).then(function(bytes){
        var blob=new Blob([bytes],{type:"application/pdf"});
        var saved=v.file.size-blob.size;
        iqShowDownloadResult(big("تم الضغط — النتيجة جاهزة")+rows([
          ["الحجم قبل",fmt(v.file.size/1024)+" KB"],
          ["الحجم بعد",fmt(blob.size/1024)+" KB"],
          ["التوفير",saved>0?fmt(saved/v.file.size*100)+"%":"الملف كان مضغوط أصلاً"],
          ["عدد الصفحات",fmt(total)]])
          +note("الضغط بيحوّل الصفحات لصور، فالنص مش هيبقى قابل للنسخ في النسخة المضغوطة. خلي الأصل عندك."),
          blob,"compressed-islam-alqaisar.pdf");
      });
    });
  }).catch(function(e){showError(typeof e==="string"?e:"حصلت مشكلة: تأكد إن الملف PDF سليم ومش محمي بكلمة سر.");});
}
function runPdf2Img(v){
  if(!v.file)throw "اختار ملف PDF الأول.";
  var ext=v.format==="image/png"?"png":"jpg";
  showResult(big("جاري تحويل الصفحات لصور…"));
  openPdfJs(v.file).then(function(pdf){
    var total=Math.min(pdf.numPages,60),chain=Promise.resolve(),outputs=[];
    for(var i=1;i<=total;i++)(function(pageNum){
      chain=chain.then(function(){
        var el=$("toolResult").querySelector(".big");
        if(el)el.textContent="جاري تحويل صفحة "+pageNum+" من "+total+"…";
        return renderPdfPage(pdf,pageNum,2).then(function(r){
          return canvasBlob(r.canvas,v.format,0.92).then(function(blob){
            if(blob)outputs.push({name:"page-"+pageNum+"-islam-alqaisar."+ext,blob:blob});
          });
        });
      });
    })(i);
    return chain.then(function(){
      if(!outputs.length)throw "مش قادرين نحوّل صفحات الملف ده لصور.";
      var thumbs=outputs.slice(0,12).map(function(o){
        return '<img src="'+URL.createObjectURL(o.blob)+'" alt="'+esc(o.name)
          +'" style="width:31%;margin:1%;border-radius:8px;border:1px solid var(--line);vertical-align:top">';
      }).join("");
      var html=big("النتيجة جاهزة: "+fmt(outputs.length)+" صورة")
        +'<div style="text-align:center">'+thumbs+"</div>"
        +(pdf.numPages>60?note("حوّلنا أول 60 صفحة بس عشان المتصفح ما يهنّجش."):"")
        +note(outputs.length>1?"كل الصور في ملف ZIP واحد عند التنزيل.":"المعالجة تمت على جهازك.");
      if(outputs.length===1){
        iqShowDownloadResult(html,outputs[0].blob,outputs[0].name,"نزّل الصورة");
      }else if(typeof JSZip!=="undefined"){
        var zip=new JSZip();
        outputs.forEach(function(o){zip.file(o.name,o.blob);});
        return zip.generateAsync({type:"blob"}).then(function(zb){
          iqShowDownloadResult(html,zb,"pdf-images-islam-alqaisar.zip","نزّل كل الصور ZIP");
        });
      }else{
        showResult(html+outputs.map(function(o,i){
          return '<button type="button" class="btn" data-page-dl="'+i+'" style="margin:8px 4px 0">صفحة '+(i+1)+"</button>";
        }).join(""));
        document.querySelectorAll("[data-page-dl]").forEach(function(b){
          b.addEventListener("click",function(){
            var o=outputs[+b.getAttribute("data-page-dl")];
            downloadBlobSafe(o.blob,o.name);
          });
        });
      }
    });
  }).catch(function(e){showError(typeof e==="string"?e:"حصلت مشكلة: تأكد إن الملف PDF سليم ومش محمي.");});
}
function extractPdfText(file){
  return openPdfJs(file).then(function(pdf){
    var pages=[],chain=Promise.resolve();
    for(var i=1;i<=pdf.numPages;i++)(function(pageNum){
      chain=chain.then(function(){
        return pdf.getPage(pageNum).then(function(page){
          return page.getTextContent().then(function(tc){
            var text=tc.items.map(function(it){return it.str;}).join(" ")
              .replace(/\s+/g," ").trim();
            pages.push({page:pageNum,text:text});
          });
        });
      });
    })(i);
    return chain.then(function(){return pages;});
  });
}
function runPdfText(v){
  if(!v.file)throw "اختار ملف PDF الأول.";
  showResult(big("جاري استخراج النص…"));
  extractPdfText(v.file).then(function(pages){
    var full=pages.map(function(p){return "— صفحة "+p.page+" —\n"+p.text;}).join("\n\n");
    if(!full.replace(/[—\sصفحة0-9]/g,"")){
      showError("الملف ده مفيهوش نص مكتوب (غالباً صور ممسوحة). جرّب أداة استخراج نص من صورة OCR على لقطات الصفحات.");
      return;
    }
    showResult(big("النص المستخرج من "+fmt(pages.length)+" صفحة")
      +'<div class="out-text">'+esc(full)+"</div>"
      +'<button type="button" class="btn" id="dlPdfText" style="margin-top:14px">نزّل النص TXT</button>');
    $("dlPdfText").addEventListener("click",function(){
      downloadBlob(new Blob([full],{type:"text/plain;charset=utf-8"}),"pdf-text-islam-alqaisar.txt");
    });
  }).catch(function(e){showError(typeof e==="string"?e:"حصلت مشكلة: تأكد إن الملف PDF سليم ومش محمي.");});
}
function runPdfCompare(v){
  if(!v.fileA||!v.fileB)throw "اختار النسختين الأول.";
  showResult(big("جاري مقارنة النسختين…"));
  Promise.all([extractPdfText(v.fileA),extractPdfText(v.fileB)]).then(function(res){
    function lines(pages){
      return pages.map(function(p){return p.text;}).join(" ")
        .split(/(?<=[.!؟?])\s+/).map(function(s){return s.trim();}).filter(Boolean);
    }
    var a=lines(res[0]),b=lines(res[1]);
    var setA={},setB={};
    a.forEach(function(l){setA[l]=1;});b.forEach(function(l){setB[l]=1;});
    var added=b.filter(function(l){return !setA[l];});
    var removed=a.filter(function(l){return !setB[l];});
    function block(title,arr,color){
      return "<h3 style='margin:14px 0 6px;color:"+color+"'>"+title+" ("+fmt(arr.length)+")</h3>"
       +(arr.length?'<div class="out-text">'+esc(arr.slice(0,60).join("\n"))+"</div>":note("لا يوجد"));
    }
    showResult(big(fmt(added.length)+" جملة جديدة، "+fmt(removed.length)+" جملة محذوفة")
      +rows([["صفحات الأولى",fmt(res[0].length)],["صفحات الثانية",fmt(res[1].length)]])
      +block("جمل ظهرت في النسخة الثانية",added,"var(--ok)")
      +block("جمل اختفت من النسخة الأولى",removed,"var(--danger)")
      +note("المقارنة على النص المستخرج، واختلاف ترتيب الكلمات في الملفات العربية ممكن يطلّع فروق شكلية. راجع النقاط المهمة بنفسك."));
  }).catch(function(e){showError(typeof e==="string"?e:"حصلت مشكلة: تأكد إن الملفين PDF سليمين ومش محميين.");});
}
function runPdfSearch(v){
  var files=v.files||[];
  if(!files.length)throw "اختار ملف PDF واحد على الأقل.";
  var kw=(v.keyword||"").trim();if(!kw)throw "اكتب الكلمة اللي بتدوّر عليها.";
  showResult(big("جاري البحث في "+fmt(files.length)+" ملف…"));
  var results=[],chain=Promise.resolve();
  files.forEach(function(file){
    chain=chain.then(function(){
      return extractPdfText(file).then(function(pages){
        pages.forEach(function(p){
          var count=p.text.toLowerCase().split(kw.toLowerCase()).length-1;
          if(count>0)results.push([esc(file.name)+" — صفحة "+fmt(p.page),fmt(count)+" مرة"]);
        });
      }).catch(function(){results.push([esc(file.name),"مش قادرين نقرأه"]);});
    });
  });
  chain.then(function(){
    if(!results.length){showResult(big("ما لقيناش «"+esc(kw)+"» في أي ملف")
      +note("اتأكد من الإملاء، أو إن الملفات فيها نص مكتوب مش صور ممسوحة."));return;}
    showResult(big("لقينا «"+esc(kw)+"» في "+fmt(results.length)+" صفحة")+rows(results));
  });
}
function runTextPdf(v){
  needPdfLib();
  var body=(v.body||"").trim();if(!body)throw "اكتب النص الأول.";
  var fontSize=Math.min(60,Math.max(18,num(v.size)||34));
  var W=1240,H=1754,margin=110,lineH=fontSize*1.7;
  var measure=document.createElement("canvas").getContext("2d");
  measure.font=fontSize+"px 'IBM Plex Sans Arabic', Tahoma, sans-serif";
  var lines=[];
  if((v.title||"").trim()){lines.push({t:v.title.trim(),title:true});lines.push({t:""});}
  body.split("\n").forEach(function(par){
    if(!par.trim()){lines.push({t:""});return;}
    var words=par.trim().split(/\s+/),cur="";
    words.forEach(function(word){
      var test=cur?cur+" "+word:word;
      if(measure.measureText(test).width>W-margin*2&&cur){lines.push({t:cur});cur=word;}
      else cur=test;
    });
    if(cur)lines.push({t:cur});
  });
  var perPage=Math.floor((H-margin*2)/lineH);
  var pageCount=Math.ceil(lines.length/perPage);
  showResult(big("جاري إنشاء PDF من "+fmt(pageCount)+" صفحة…"));
  PDFLib.PDFDocument.create().then(function(doc){
    var chain=Promise.resolve();
    for(var p=0;p<pageCount;p++)(function(pageIdx){
      chain=chain.then(function(){
        var canvas=document.createElement("canvas");canvas.width=W;canvas.height=H;
        var ctx=canvas.getContext("2d");
        ctx.fillStyle="#fff";ctx.fillRect(0,0,W,H);
        ctx.fillStyle="#12211d";ctx.textBaseline="top";
        var rtl=/[\u0600-\u06FF]/.test(body);
        ctx.direction=rtl?"rtl":"ltr";
        ctx.textAlign=rtl?"right":"left";
        var x=rtl?W-margin:margin,y=margin;
        lines.slice(pageIdx*perPage,(pageIdx+1)*perPage).forEach(function(line){
          ctx.font=(line.title?"900 "+(fontSize*1.5):fontSize)+"px Cairo, 'IBM Plex Sans Arabic', Tahoma, sans-serif";
          if(line.title)ctx.fillStyle="#0b6e5d";else ctx.fillStyle="#12211d";
          ctx.fillText(line.t,x,y);
          y+=line.title?lineH*1.5:lineH;
        });
        return canvasBlob(canvas,"image/jpeg",0.92).then(function(blob){
          return blob.arrayBuffer().then(function(buf){
            return doc.embedJpg(buf).then(function(img){
              var page=doc.addPage([595,842]);
              page.drawImage(img,{x:0,y:0,width:595,height:842});
            });
          });
        });
      });
    })(p);
    return chain.then(function(){
      return savePdf(doc,"document-islam-alqaisar.pdf","تم إنشاء PDF — النتيجة جاهزة",
        [["عدد الصفحات",fmt(pageCount)]]);
    });
  }).catch(function(){showError("حصلت مشكلة أثناء إنشاء الملف، جرّب نص أقصر.");});
}
function runDocxText(v){
  if(!v.file)throw "اختار ملف Word الأول.";
  if(typeof mammoth==="undefined")throw "مكتبة Word لسه بتحمّل، استنى ثواني وجرّب تاني.";
  showResult(big("جاري استخراج النص…"));
  v.file.arrayBuffer().then(function(buf){
    return mammoth.extractRawText({arrayBuffer:buf});
  }).then(function(res){
    var text=(res.value||"").trim();
    if(!text){showError("ما لقيناش نص في الملف ده.");return;}
    showResult(big("نص المستند ("+fmt(text.split(/\s+/).length)+" كلمة)")
      +'<div class="out-text">'+esc(text)+"</div>"
      +'<button type="button" class="btn" id="dlDocx" style="margin-top:14px">نزّل النص TXT</button>');
    $("dlDocx").addEventListener("click",function(){
      downloadBlobSafe(new Blob([text],{type:"text/plain;charset=utf-8"}),"word-text-islam-alqaisar.txt");
    });
  }).catch(function(){showError("مش قادرين نقرأ الملف، تأكد إنه .docx سليم مش .doc قديم.");});
}
function runZipMake(v){
  var files=v.files||[];
  if(!files.length)throw "اختار ملف واحد على الأقل.";
  if(typeof JSZip==="undefined")throw "مكتبة ZIP لسه بتحمّل، استنى ثواني وجرّب تاني.";
  var zip=new JSZip(),before=0;
  files.forEach(function(f){zip.file(f.name,f);before+=f.size;});
  showResult(big("جاري ضغط "+fmt(files.length)+" ملف…"));
  zip.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:6}})
   .then(function(blob){
     iqShowDownloadResult(big("تم الضغط — النتيجة جاهزة")+rows([
       ["الحجم قبل",fmt(before/1024)+" KB"],["حجم ZIP",fmt(blob.size/1024)+" KB"],
       ["عدد الملفات",fmt(files.length)]]),blob,"archive-islam-alqaisar.zip");
   }).catch(function(){showError("حصلت مشكلة أثناء الضغط، جرّب ملفات أصغر.");});
}
function runZipOpen(v){
  if(!v.file)throw "اختار ملف ZIP الأول.";
  if(typeof JSZip==="undefined")throw "مكتبة ZIP لسه بتحمّل، استنى ثواني وجرّب تاني.";
  showResult(big("جاري فتح الأرشيف…"));
  JSZip.loadAsync(v.file).then(function(zip){
    var entries=Object.keys(zip.files).filter(function(n){return !zip.files[n].dir;});
    if(!entries.length){showError("الأرشيف فاضي.");return;}
    showResult(big(fmt(entries.length)+" ملف جوه الأرشيف")
      +entries.map(function(name,i){
        return '<div style="display:flex;gap:10px;align-items:center;justify-content:space-between;padding:9px 0;border-bottom:1px dashed var(--line)">'
         +'<span dir="ltr" style="word-break:break-all">'+esc(name)+"</span>"
         +'<button type="button" class="btn ghost" data-zip="'+i+'" style="min-height:40px;padding:4px 16px">نزّل</button></div>';
      }).join("")
      +note("الملفات بتتفك على جهازك، ومفيش حاجة بتترفع لأي مكان."));
    $("toolResult").querySelectorAll("[data-zip]").forEach(function(btn){
      btn.addEventListener("click",function(){
        var name=entries[+btn.getAttribute("data-zip")];
        zip.files[name].async("blob").then(function(blob){
          downloadBlobSafe(blob,name.split("/").pop());
        });
      });
    });
  }).catch(function(){showError("مش قادرين نفتح الملف، تأكد إنه ZIP سليم ومش محمي بكلمة سر.");});
}
function shaHex(buffer,algo){
  return crypto.subtle.digest(algo||"SHA-256",buffer).then(function(hash){
    return Array.prototype.map.call(new Uint8Array(hash),function(b){
      return b.toString(16).padStart(2,"0");}).join("");
  });
}
function runFileHash(v){
  if(!v.file)throw "اختار ملف الأول.";
  if(!crypto.subtle)throw "المتصفح ده مش بيدعم حساب البصمة.";
  showResult(big("جاري حساب البصمة…"));
  v.file.arrayBuffer().then(function(buf){return shaHex(buf,"SHA-256");})
   .then(function(hex){
     showResult(big("بصمة SHA-256")
       +'<div class="out-text" dir="ltr" style="text-align:left">'+hex+"</div>"
       +rows([["اسم الملف",esc(v.file.name)],
         ["الحجم",fmt(v.file.size/1024)+" KB"],
         ["النوع",esc(v.file.type||"غير معروف")],
         ["آخر تعديل",new Date(v.file.lastModified).toLocaleString("ar-EG-u-nu-latn")]])
       +note("لو البصمة اتغيرت ولو حرف واحد، يبقى الملف اتعدّل."));
   }).catch(function(){showError("حصلت مشكلة أثناء قراءة الملف.");});
}
function runHashText(v){
  var t=v.text||"";if(!t)throw "دخّل النص الأول.";
  if(!crypto.subtle)throw "المتصفح ده مش بيدعم حساب البصمة.";
  shaHex(new TextEncoder().encode(t),v.algo).then(function(hex){
    showResult(big("بصمة "+v.algo)
      +'<div class="out-text" dir="ltr" style="text-align:left">'+hex+"</div>");
  });
}
function runSignPad(v){
  /* Phase 4 instant-ready: the pad is open the moment the tool opens,
     drawing previews instantly, pen color/width apply live, and the
     PNG is delivered via downloadBlobSafe (Samsung data:/share paths).
     Nothing auto-downloads. */
  showResult(big("ارسم توقيعك هنا")
    +'<canvas id="signCanvas" width="1000" height="400" style="width:100%;background:#fff;border:2px dashed var(--line);border-radius:14px;touch-action:none;cursor:crosshair"></canvas>'
    +'<div id="signPreviewBox" style="display:none;margin-top:12px;text-align:center">'
    +'<div class="note" style="margin-bottom:6px">معاينة التوقيع زي ما هيتنزّل (خلفية شفافة):</div>'
    +'<img id="signPreview" alt="معاينة التوقيع" style="max-width:100%;max-height:160px;border:1px solid var(--line);border-radius:12px;background:repeating-conic-gradient(#eee 0% 25%,#fff 0% 50%) 0 0/18px 18px"></div>'
    +'<div class="actions"><button type="button" class="btn" id="signDl">نزّل التوقيع PNG شفاف</button>'
    +'<button type="button" class="btn ghost" id="signClear">امسح وابدأ من جديد</button></div>'
    +note("ده توقيع مرئي بصورة، مش توقيع إلكتروني معتمد قانونياً."));
  var canvas=$("signCanvas"),ctx=canvas.getContext("2d");
  ctx.strokeStyle=v.color;ctx.lineWidth=parseInt(v.width,10)||5;
  ctx.lineCap="round";ctx.lineJoin="round";
  var drawing=false,last=null,hasInk=false;
  function pos(e){
    var r=canvas.getBoundingClientRect();
    return{x:(e.clientX-r.left)*canvas.width/r.width,
           y:(e.clientY-r.top)*canvas.height/r.height};
  }
  function preview(){
    var box=$("signPreviewBox"),img=$("signPreview");
    if(!box||!img)return;
    if(hasInk){img.src=canvas.toDataURL("image/png");box.style.display="block";}
    else{img.removeAttribute("src");box.style.display="none";}
  }
  canvas.addEventListener("pointerdown",function(e){
    drawing=true;last=pos(e);
    try{canvas.setPointerCapture(e.pointerId);}catch(err){}
    /* a single tap still leaves a dot */
    ctx.beginPath();ctx.arc(last.x,last.y,ctx.lineWidth/2,0,Math.PI*2);
    ctx.fillStyle=ctx.strokeStyle;ctx.fill();hasInk=true;
    e.preventDefault();
  });
  canvas.addEventListener("pointermove",function(e){
    if(!drawing)return;
    var p=pos(e);
    ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();
    last=p;hasInk=true;
  });
  ["pointerup","pointercancel"].forEach(function(ev){
    canvas.addEventListener(ev,function(){drawing=false;preview();});
  });
  /* pen options apply live to the next stroke */
  [["f_color",function(el){ctx.strokeStyle=el.value;}],
   ["f_width",function(el){ctx.lineWidth=parseInt(el.value,10)||5;}]].forEach(function(pair){
    var el=$(pair[0]);if(!el)return;
    el._iqSignSync=pair[1];
    if(!el.dataset.iqSignBound){
      el.dataset.iqSignBound="1";
      el.addEventListener("change",function(){
        if(el._iqSignSync)el._iqSignSync(el);
      });
    }
  });
  $("signClear").addEventListener("click",function(){
    ctx.clearRect(0,0,canvas.width,canvas.height);hasInk=false;preview();
  });
  $("signDl").addEventListener("click",function(){
    if(!hasInk){toast("ارسم توقيعك الأول قبل التنزيل.");return;}
    canvasBlob(canvas,"image/png").then(function(blob){
      if(blob)downloadBlobSafe(blob,"signature-islam-alqaisar.png");
    });
  });
}

function previewDownload(canvas,blob,name,extraRows){
  var url=URL.createObjectURL(blob);
  showResult(big("المعاينة جاهزة")
    +'<div style="text-align:center"><img src="'+url+'" alt="معاينة النتيجة" style="max-width:100%;border-radius:12px;border:1px solid var(--line)"></div>'
    +rows(extraRows||[["الأبعاد",fmt(canvas.width)+" × "+fmt(canvas.height)+" بكسل"],
      ["الحجم",fmt(blob.size/1024)+" KB"]])
    +'<button type="button" class="btn" id="dlPreview" style="margin-top:14px">نزّل النتيجة</button>');
  $("dlPreview").addEventListener("click",function(){downloadBlobSafe(blob,name);});
}
function runImgCrop(v){
  if(!v.file)throw "اختار صورة الأول.";
  var presets={square:[1080,1080],portrait:[1080,1350],story:[1080,1920],
    wide:[1920,1080],passport:[413,531],cover:[1640,924]};
  var target=presets[v.preset]||[1080,1080];
  loadImage(v.file).then(function(o){
    var img=o.img,ratio=target[0]/target[1];
    var sw=img.naturalWidth,sh=img.naturalHeight,sx=0,sy=0;
    if(sw/sh>ratio){var nw=sh*ratio;sx=(sw-nw)/2;sw=nw;}
    else{var nh=sw/ratio;sy=(sh-nh)/2;sh=nh;}
    var canvas=document.createElement("canvas");
    canvas.width=target[0];canvas.height=target[1];
    canvas.getContext("2d").drawImage(img,sx,sy,sw,sh,0,0,target[0],target[1]);
    URL.revokeObjectURL(o.url);
    return canvasBlob(canvas,"image/jpeg",0.92).then(function(blob){
      previewDownload(canvas,blob,"cropped-"+target[0]+"x"+target[1]+"-islam-alqaisar.jpg");
    });
  }).catch(function(){showError("مش قادرين نقرأ الصورة دي.");});
}
function runImgColors(v){
  if(!v.file)throw "اختار صورة الأول.";
  loadImage(v.file).then(function(o){
    var img=o.img,scale=Math.min(1,140/Math.max(img.naturalWidth,img.naturalHeight));
    var canvas=document.createElement("canvas");
    canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));
    canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
    var ctx=canvas.getContext("2d");
    ctx.drawImage(img,0,0,canvas.width,canvas.height);
    URL.revokeObjectURL(o.url);
    var data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
    var counts={},total=0;
    for(var i=0;i<data.length;i+=16){
      if(data[i+3]<128)continue;
      var r=Math.round(data[i]/32)*32,g=Math.round(data[i+1]/32)*32,b=Math.round(data[i+2]/32)*32;
      r=Math.min(255,r);g=Math.min(255,g);b=Math.min(255,b);
      var key=r+","+g+","+b;counts[key]=(counts[key]||0)+1;total++;
    }
    var top=Object.keys(counts).sort(function(a,b){return counts[b]-counts[a];}).slice(0,8);
    function hex(key){return "#"+key.split(",").map(function(x){
      return (+x).toString(16).padStart(2,"0");}).join("");}
    showResult(big("لوحة ألوان الصورة")
      +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">'
      +top.map(function(key){
        return '<div data-hex="'+hex(key)+'" title="اضغط للنسخ" style="flex:1;min-width:78px;text-align:center;cursor:pointer">'
         +'<div style="height:64px;border-radius:12px;background:'+hex(key)+';border:1px solid var(--line)"></div>'
         +'<small dir="ltr">'+hex(key)+"<br>"+fmt(counts[key]/total*100,1)+"%</small></div>";
      }).join("")+"</div>"
      +note("اضغط على أي لون عشان تنسخ كود HEX بتاعه. النسب تقريبية من عينة بكسلات."));
    document.querySelectorAll("[data-hex]").forEach(function(el){
      el.addEventListener("click",function(){
        copyText(el.getAttribute("data-hex"),function(){
          toast("اتنسخ "+el.getAttribute("data-hex")+" ✓");
        });
      });
    });
  }).catch(function(){showError("مش قادرين نقرأ الصورة دي.");});
}
function runImgCollage(v){
  var files=v.files||[];
  if(files.length<2)throw "اختار صورتين على الأقل للكولاج.";
  var cols=Math.min(6,Math.max(1,Math.round(num(v.cols)||3)));
  var rowsCount=Math.ceil(files.length/cols),cell=600,gap=14;
  var canvas=document.createElement("canvas");
  canvas.width=cols*cell+(cols+1)*gap;
  canvas.height=rowsCount*cell+(rowsCount+1)*gap;
  var ctx=canvas.getContext("2d");
  ctx.fillStyle=v.bg;ctx.fillRect(0,0,canvas.width,canvas.height);
  showResult(big("جاري عمل الكولاج…"));
  var chain=Promise.resolve();
  files.forEach(function(file,i){
    chain=chain.then(function(){
      return loadImage(file).then(function(o){
        var img=o.img,side=Math.min(img.naturalWidth,img.naturalHeight);
        var sx=(img.naturalWidth-side)/2,sy=(img.naturalHeight-side)/2;
        var x=gap+(i%cols)*(cell+gap),y=gap+Math.floor(i/cols)*(cell+gap);
        ctx.drawImage(img,sx,sy,side,side,x,y,cell,cell);
        URL.revokeObjectURL(o.url);
      }).catch(function(){});
    });
  });
  chain.then(function(){
    return canvasBlob(canvas,"image/jpeg",0.92).then(function(blob){
      previewDownload(canvas,blob,"collage-islam-alqaisar.jpg");
    });
  });
}
function runImgWm(v){
  if(!v.file)throw "اختار صورة الأول.";
  var text=(v.text||"").trim();if(!text)throw "اكتب نص العلامة المائية.";
  var opacity=Math.min(100,Math.max(10,num(v.opacity)||70))/100;
  loadImage(v.file).then(function(o){
    var img=o.img,canvas=document.createElement("canvas");
    canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
    var ctx=canvas.getContext("2d");
    ctx.drawImage(img,0,0);URL.revokeObjectURL(o.url);
    var size=Math.max(22,Math.round(canvas.width/18));
    ctx.font="900 "+size+"px Cairo, Tahoma, sans-serif";
    ctx.globalAlpha=opacity;
    var tw=ctx.measureText(text).width,pad=size*0.7,x,y;
    if(v.pos==="center"){x=(canvas.width-tw)/2;y=canvas.height/2;}
    else if(v.pos==="bl"){x=pad;y=canvas.height-pad;}
    else if(v.pos==="tr"){x=canvas.width-tw-pad;y=pad+size;}
    else{x=canvas.width-tw-pad;y=canvas.height-pad;}
    ctx.fillStyle="rgba(0,0,0,0.55)";
    ctx.fillText(text,x+2,y+2);
    ctx.fillStyle="#ffffff";
    ctx.fillText(text,x,y);
    ctx.globalAlpha=1;
    return canvasBlob(canvas,"image/jpeg",0.92).then(function(blob){
      previewDownload(canvas,blob,"watermarked-islam-alqaisar.jpg");
    });
  }).catch(function(){showError("مش قادرين نقرأ الصورة دي.");});
}
function runImgBg(v){
  if(!v.file)throw "اختار صورة الأول.";
  loadImage(v.file).then(function(o){
    var img=o.img,canvas=document.createElement("canvas");
    canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
    var ctx=canvas.getContext("2d");
    if(v.mode==="color"){
      ctx.fillStyle=v.bg;ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(img,0,0);URL.revokeObjectURL(o.url);
      return canvasBlob(canvas,"image/jpeg",0.92).then(function(blob){
        previewDownload(canvas,blob,"new-background-islam-alqaisar.jpg");
      });
    }
    ctx.drawImage(img,0,0);URL.revokeObjectURL(o.url);
    var imgData=ctx.getImageData(0,0,canvas.width,canvas.height);
    var d=imgData.data;
    var corners=[0,(canvas.width-1)*4,(canvas.height-1)*canvas.width*4,
      ((canvas.height-1)*canvas.width+canvas.width-1)*4];
    var br=0,bgc=0,bb=0;
    corners.forEach(function(i){br+=d[i];bgc+=d[i+1];bb+=d[i+2];});
    br/=4;bgc/=4;bb/=4;
    var tol=Math.min(120,Math.max(5,num(v.tolerance)||40));
    for(var i=0;i<d.length;i+=4){
      var dist=Math.sqrt(Math.pow(d[i]-br,2)+Math.pow(d[i+1]-bgc,2)+Math.pow(d[i+2]-bb,2));
      if(dist<tol)d[i+3]=0;
      else if(dist<tol*1.6)d[i+3]=Math.round(255*(dist-tol)/(tol*0.6));
    }
    ctx.putImageData(imgData,0,0);
    return canvasBlob(canvas,"image/png").then(function(blob){
      previewDownload(canvas,blob,"transparent-islam-alqaisar.png");
    });
  }).catch(function(){showError("مش قادرين نقرأ الصورة دي.");});
}
function runBarcode(v){
  var code=(v.code||"").trim();if(!code)throw "دخّل كود المنتج.";
  if(typeof JsBarcode==="undefined")throw "مكتبة الباركود لسه بتحمّل، استنى ثانية وجرّب تاني.";
  if(v.format==="EAN13"&&!/^\d{12,13}$/.test(code))
    throw "EAN-13 محتاج 12 أو 13 رقم، أو اختار CODE128 لأي كود.";
  showResult(big("الباركود جاهز")
    +'<div style="text-align:center;background:#fff;border-radius:12px;padding:18px"><svg id="barcodeSvg"></svg></div>'
    +'<div class="actions"><button type="button" class="btn" id="bcPng">نزّل PNG</button>'
    +'<button type="button" class="btn ghost" id="bcSvg">نزّل SVG للطباعة</button></div>');
  try{
    JsBarcode("#barcodeSvg",code,{format:v.format,width:2.4,height:110,
      displayValue:true,fontSize:20,margin:10});
  }catch(e){showError("الكود مش صالح لنوع الباركود ده: "+e.message);return;}
  $("bcSvg").addEventListener("click",function(){
    var svg=new XMLSerializer().serializeToString($("barcodeSvg"));
    downloadBlob(new Blob([svg],{type:"image/svg+xml"}),"barcode-"+code+".svg");
  });
  $("bcPng").addEventListener("click",function(){
    var svg=new XMLSerializer().serializeToString($("barcodeSvg"));
    var img=new Image();
    img.onload=function(){
      var canvas=document.createElement("canvas");
      canvas.width=img.width*3;canvas.height=img.height*3;
      var ctx=canvas.getContext("2d");
      ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(img,0,0,canvas.width,canvas.height);
      canvasBlob(canvas,"image/png").then(function(blob){
        downloadBlob(blob,"barcode-"+code+".png");
      });
    };
    img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
  });
}
function runQrScan(v){
  if(!v.file)throw "اختار صورة فيها QR.";
  if(typeof jsQR==="undefined")throw "مكتبة قراءة QR لسه بتحمّل، استنى ثانية وجرّب تاني.";
  loadImage(v.file).then(function(o){
    var img=o.img,scale=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));
    var canvas=document.createElement("canvas");
    canvas.width=Math.round(img.naturalWidth*scale);
    canvas.height=Math.round(img.naturalHeight*scale);
    var ctx=canvas.getContext("2d");
    ctx.drawImage(img,0,0,canvas.width,canvas.height);
    URL.revokeObjectURL(o.url);
    var data=ctx.getImageData(0,0,canvas.width,canvas.height);
    var result=jsQR(data.data,canvas.width,canvas.height);
    if(!result||!result.data){
      showError("ما لقيناش كود QR واضح في الصورة. قرّب الكود وخليه مستقيم وإضاءته كويسة.");
      return;
    }
    var isUrl=false,parsedUrl=null;
    try{parsedUrl=new URL(result.data);
      isUrl=parsedUrl.protocol==="http:"||parsedUrl.protocol==="https:";}catch(e){}
    showResult(big("محتوى الكود")
      +'<div class="out-text" dir="ltr" style="text-align:left">'+esc(result.data)+"</div>"
      +(isUrl?'<div id="qrLinkSlot"></div>'
        +note("اتأكد من الرابط قبل ما تفتحه أو تدخل أي بيانات فيه."):""));
    if(isUrl){
      var a=document.createElement("a");
      a.className="btn";a.textContent="افتح الرابط";
      a.style.cssText="display:inline-block;margin-top:14px;text-decoration:none";
      a.target="_blank";a.rel="noopener noreferrer";a.href=parsedUrl.href;
      $("qrLinkSlot").appendChild(a);
    }
  }).catch(function(){showError("مش قادرين نقرأ الصورة دي.");});
}
function loadVideoMeta(file){
  return new Promise(function(resolve,reject){
    var url=URL.createObjectURL(file),video=document.createElement("video");
    video.preload="metadata";video.muted=true;video.playsInline=true;
    video.onloadedmetadata=function(){resolve({video:video,url:url});};
    video.onerror=function(){URL.revokeObjectURL(url);reject(new Error("bad video"));};
    video.src=url;
  });
}
function frameMean(canvas){
  try{
    var s=document.createElement("canvas");s.width=32;s.height=18;
    var g=s.getContext("2d",{willReadFrequently:true});
    g.drawImage(canvas,0,0,32,18);
    var d=g.getImageData(0,0,32,18).data,sum=0;
    for(var i=0;i<d.length;i+=4)sum+=d[i]+d[i+1]+d[i+2];
    return sum/(d.length/4*3);
  }catch(e){return 255;}
}
function runVideoFrame(v){
  if(!v.file)throw "اختار فيديو الأول.";
  var at=Math.max(0,num(v.at)||1);
  showResult(big("جاري استخراج اللقطة…"));
  loadVideoMeta(v.file).then(function(o){
    var video=o.video;
    /* بعض متصفحات الموبايل لا تفك ترميز إطار فيديو غير معروض في الصفحة،
       وحدث seeked قد يسبق عرض الإطار فتخرج اللقطة سوداء. نعرضه مخفيًا،
       وننتظر تقديم الإطار فعليًا، ونعيد المحاولة إن خرجت سوداء. */
    video.preload="auto";
    video.style.cssText="position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:0;pointer-events:none";
    document.body.appendChild(video);
    if(at>=video.duration)at=Math.max(0,video.duration-0.25);
    var offsets=[0,0.12,-0.12,0.35],attempt=0,done=false;
    function cleanup(){try{video.pause();video.remove();}catch(e){}URL.revokeObjectURL(o.url);}
    function capture(){
      var canvas=document.createElement("canvas");
      canvas.width=video.videoWidth;canvas.height=video.videoHeight;
      canvas.getContext("2d").drawImage(video,0,0);
      if(frameMean(canvas)<=8&&attempt<offsets.length-1){attempt++;tryAt();return;}
      if(frameMean(canvas)<=8){
        cleanup();
        showError("اللقطة طلعت سوداء في كل المحاولات — ممكن المشهد نفسه أسود عند الثانية دي، أو صيغة الفيديو غير مدعومة في متصفحك. جرّب ثانية تانية أو حوّل الفيديو MP4 الأول.");
        return;
      }
      done=true;cleanup();
      canvasBlob(canvas,"image/jpeg",0.92).then(function(blob){
        previewDownload(canvas,blob,"video-frame-islam-alqaisar.jpg",
          [["أبعاد الفيديو",fmt(video.videoWidth)+" × "+fmt(video.videoHeight)],
           ["مدة الفيديو",fmt(video.duration,1)+" ثانية"],
           ["اللقطة عند الثانية",fmt(at,1)]]);
      });
    }
    function waitFrame(){
      var fired=false;
      function go(){if(!fired){fired=true;capture();}}
      if(video.requestVideoFrameCallback){
        video.requestVideoFrameCallback(function(){requestAnimationFrame(go);});
        setTimeout(go,900);
      }else{
        requestAnimationFrame(function(){requestAnimationFrame(go);});
        setTimeout(go,900);
      }
    }
    function tryAt(){
      var t=Math.min(Math.max(0,at+offsets[attempt]),Math.max(0,video.duration-0.05));
      var seeked=false;
      video.onseeked=function(){
        if(seeked)return;seeked=true;
        /* تشغيل لحظي صامت يجبر المتصفح على تقديم الإطار قبل الرسم */
        var p=video.play();
        if(p&&p.then)p.then(function(){setTimeout(function(){video.pause();waitFrame();},90);})
          .catch(function(){waitFrame();});
        else setTimeout(function(){video.pause();waitFrame();},90);
      };
      if(Math.abs(video.currentTime-t)<0.01&&video.readyState>=2)video.onseeked();
      else video.currentTime=t;
      setTimeout(function(){if(!seeked&&!done){seeked=true;waitFrame();}},2500);
    }
    if(video.readyState>=2)tryAt();
    else video.oncanplay=function(){video.oncanplay=null;tryAt();};
  }).catch(function(){showError("مش قادرين نقرأ الفيديو ده، جرّب MP4 أو WebM.");});
}
function runVideoTrim(v){
  if(!v.file)throw "اختار فيديو الأول.";
  if(typeof MediaRecorder==="undefined")
    throw "المتصفح ده مش بيدعم تسجيل الفيديو. جرّب كروم أو إيدج حديث.";
  var start=Math.max(0,num(v.start)||0),end=num(v.end),speed=parseFloat(v.speed)||1;
  showResult(big("جاري تجهيز الفيديو…")
    +note("القص بيتم بالتسجيل الفعلي، فهياخد وقت قريب من مدة المقطع. خلي الصفحة مفتوحة."));
  loadVideoMeta(v.file).then(function(o){
    var video=o.video;
    var stopAt=end&&end>start?Math.min(end,video.duration):video.duration;
    if(start>=video.duration)throw "ثانية البداية بعد نهاية الفيديو.";
    var stream=video.captureStream?video.captureStream()
      :(video.mozCaptureStream?video.mozCaptureStream():null);
    if(!stream)throw "المتصفح ده مش بيدعم قص الفيديو داخلياً. جرّب كروم حديث.";
    if(v.sound==="mute")stream.getAudioTracks().forEach(function(t){stream.removeTrack(t);});
    var mime=["video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"]
      .filter(function(m){return MediaRecorder.isTypeSupported(m);})[0];
    var recorder=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);
    var chunks=[];
    recorder.ondataavailable=function(e){if(e.data.size)chunks.push(e.data);};
    recorder.onstop=function(){
      URL.revokeObjectURL(o.url);
      var blob=new Blob(chunks,{type:"video/webm"});
      downloadBlob(blob,"trimmed-islam-alqaisar.webm");
      showResult(big("تم القص والتنزيل")+rows([
        ["المقطع",fmt(start,1)+" إلى "+fmt(stopAt,1)+" ثانية"],
        ["السرعة",speed+"x"],["حجم الناتج",fmt(blob.size/1024)+" KB"]])
        +note("الناتج بصيغة WebM وبيشتغل على أغلب المنصات والمتصفحات الحديثة."));
    };
    video.muted=false;video.volume=v.sound==="mute"?0:1;
    video.playbackRate=speed;
    video.onseeked=function(){
      recorder.start(250);
      video.play();
      var watcher=setInterval(function(){
        var el=$("toolResult").querySelector(".big");
        if(el)el.textContent="جاري القص… الثانية "+fmt(video.currentTime,1)+" من "+fmt(stopAt,1);
        if(video.currentTime>=stopAt||video.ended){
          clearInterval(watcher);video.pause();
          if(recorder.state!=="inactive")recorder.stop();
        }
      },200);
    };
    video.currentTime=start;
  }).catch(function(e){showError(typeof e==="string"?e:"مش قادرين نعالج الفيديو ده، جرّب MP4 أو WebM.");});
}
function encodeWav(buffer){
  var channels=Math.min(2,buffer.numberOfChannels),rate=buffer.sampleRate;
  var length=buffer.length*channels*2+44;
  var out=new ArrayBuffer(length),view=new DataView(out);
  function str(off,s){for(var i=0;i<s.length;i++)view.setUint8(off+i,s.charCodeAt(i));}
  str(0,"RIFF");view.setUint32(4,length-8,true);str(8,"WAVEfmt ");
  view.setUint32(16,16,true);view.setUint16(20,1,true);
  view.setUint16(22,channels,true);view.setUint32(24,rate,true);
  view.setUint32(28,rate*channels*2,true);view.setUint16(32,channels*2,true);
  view.setUint16(34,16,true);str(36,"data");view.setUint32(40,length-44,true);
  var offset=44,channelData=[];
  for(var c=0;c<channels;c++)channelData.push(buffer.getChannelData(c));
  for(var i=0;i<buffer.length;i++)for(var ch=0;ch<channels;ch++){
    var sample=Math.max(-1,Math.min(1,channelData[ch][i]));
    view.setInt16(offset,sample<0?sample*0x8000:sample*0x7FFF,true);
    offset+=2;
  }
  return new Blob([out],{type:"audio/wav"});
}
function decodeAudio(file,ctx){
  return file.arrayBuffer().then(function(buf){return ctx.decodeAudioData(buf);});
}
function runAudioTool(v){
  if(!v.file)throw "اختار ملف صوتي الأول.";
  var AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)throw "المتصفح ده مش بيدعم معالجة الصوت.";
  showResult(big("جاري معالجة الصوت…"));
  var ctx=new AC();
  decodeAudio(v.file,ctx).then(function(buffer){
    var rate=buffer.sampleRate;
    var startS=Math.max(0,Math.floor((num(v.start)||0)*rate));
    var endS=v.end&&num(v.end)>0?Math.min(buffer.length,Math.floor(num(v.end)*rate)):buffer.length;
    if(endS<=startS)throw "راجع ثواني البداية والنهاية.";
    var gain=Math.min(300,Math.max(0,num(v.gain)||100))/100;
    var channels=buffer.numberOfChannels;
    var data=[];
    for(var c=0;c<channels;c++)
      data.push(buffer.getChannelData(c).slice(startS,endS));
    if(v.silence==="1"){
      var first=data[0],a=0,b=first.length-1,threshold=0.01;
      while(a<b&&Math.abs(first[a])<threshold)a++;
      while(b>a&&Math.abs(first[b])<threshold)b--;
      data=data.map(function(ch){return ch.slice(a,b+1);});
    }
    var out=ctx.createBuffer(channels,data[0].length,rate);
    for(var ch=0;ch<channels;ch++){
      var target=out.getChannelData(ch);
      for(var i=0;i<data[ch].length;i++)
        target[i]=Math.max(-1,Math.min(1,data[ch][i]*gain));
    }
    var blob=encodeWav(out);
    downloadBlob(blob,"audio-islam-alqaisar.wav");
    showResult(big("تمت المعالجة والتنزيل")+rows([
      ["المدة الأصلية",fmt(buffer.duration,1)+" ثانية"],
      ["مدة الناتج",fmt(out.duration,1)+" ثانية"],
      ["حجم الناتج",fmt(blob.size/1024)+" KB"]]));
    ctx.close();
  }).catch(function(e){showError(typeof e==="string"?e:"مش قادرين نقرأ الصوت ده، جرّب MP3 أو WAV أو M4A.");});
}
function runAudioMerge(v){
  var files=v.files||[];
  if(files.length<2)throw "اختار ملفين صوتيين على الأقل.";
  var AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)throw "المتصفح ده مش بيدعم معالجة الصوت.";
  showResult(big("جاري دمج "+fmt(files.length)+" ملفات…"));
  var ctx=new AC(),buffers=[],chain=Promise.resolve();
  files.forEach(function(file){
    chain=chain.then(function(){
      return decodeAudio(file,ctx).then(function(b){buffers.push(b);});
    });
  });
  chain.then(function(){
    var channels=Math.max.apply(null,buffers.map(function(b){return b.numberOfChannels;}));
    channels=Math.min(2,channels);
    var total=buffers.reduce(function(s,b){return s+b.length;},0);
    var out=ctx.createBuffer(channels,total,ctx.sampleRate),offset=0;
    buffers.forEach(function(b){
      for(var c=0;c<channels;c++){
        var src=b.getChannelData(Math.min(c,b.numberOfChannels-1));
        out.getChannelData(c).set(src,offset);
      }
      offset+=b.length;
    });
    var blob=encodeWav(out);
    downloadBlob(blob,"merged-audio-islam-alqaisar.wav");
    showResult(big("تم الدمج والتنزيل")+rows([
      ["عدد الملفات",fmt(files.length)],
      ["المدة الكلية",fmt(out.duration,1)+" ثانية"],
      ["حجم الناتج",fmt(blob.size/1024)+" KB"]]));
    ctx.close();
  }).catch(function(){showError("في ملف صوتي مش قادرين نقرأه، جرّب MP3 أو WAV.");});
}
function runVoiceRecord(){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||typeof MediaRecorder==="undefined")
    throw "المتصفح ده مش بيدعم التسجيل من المايك.";
  showResult(big("مسجل الصوت جاهز")
    +'<div class="timer-face" id="recTime">00:00</div>'
    +'<div class="actions"><button type="button" class="btn" id="recStart">ابدأ التسجيل</button>'
    +'<button type="button" class="btn ghost" id="recStop" disabled>وقف ونزّل</button></div>'
    +note("المتصفح هيطلب إذن المايك. التسجيل بيتم على جهازك ومش بيترفع لأي مكان."));
  var recorder=null,chunks=[],started=0,timer=null;
  $("recStart").addEventListener("click",function(){
    navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
      chunks=[];recorder=new MediaRecorder(stream);
      recorder.ondataavailable=function(e){if(e.data.size)chunks.push(e.data);};
      recorder.onstop=function(){
        stream.getTracks().forEach(function(t){t.stop();});
        clearInterval(timer);
        var blob=new Blob(chunks,{type:recorder.mimeType||"audio/webm"});
        var ext=(recorder.mimeType||"").indexOf("mp4")>-1?"m4a":"webm";
        downloadBlob(blob,"recording-islam-alqaisar."+ext);
        var el=$("toolResult").querySelector(".big");
        if(el)el.textContent="تم التسجيل والتنزيل ("+fmt(blob.size/1024)+" KB)";
      };
      recorder.start();started=Date.now();
      $("recStart").disabled=true;$("recStop").disabled=false;
      timer=setInterval(function(){
        var s=Math.floor((Date.now()-started)/1000);
        var el=$("recTime");
        if(el)el.textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
      },250);
    }).catch(function(){showError("مش قادرين نوصل للمايك. وافق على إذن المايك من المتصفح وجرّب تاني.");});
  });
  $("recStop").addEventListener("click",function(){
    if(recorder&&recorder.state!=="inactive")recorder.stop();
    $("recStart").disabled=false;$("recStop").disabled=true;
  });
}
function runTts(v){
  var text=(v.text||"").trim();if(!text)throw "اكتب النص الأول.";
  if(!window.speechSynthesis)throw "المتصفح ده مش بيدعم النطق الصوتي.";
  speechSynthesis.cancel();
  var utter=new SpeechSynthesisUtterance(text);
  utter.lang=v.lang;
  utter.rate=Math.min(2,Math.max(0.5,num(v.rate)||1));
  var voices=speechSynthesis.getVoices().filter(function(voice){
    return voice.lang&&voice.lang.indexOf(v.lang.slice(0,2))===0;});
  if(voices.length)utter.voice=voices[0];
  showResult(big("جاري نطق النص…")
    +'<div class="out-text">'+esc(text)+"</div>"
    +'<button type="button" class="btn ghost" id="ttsStop" style="margin-top:14px">وقف النطق</button>'
    +note(voices.length?"بنستخدم صوت "+esc(voices[0].name)+" من جهازك."
      :"مفيش صوت باللغة دي على جهازك، فالنطق ممكن يطلع بصوت افتراضي."));
  $("ttsStop").addEventListener("click",function(){speechSynthesis.cancel();});
  speechSynthesis.speak(utter);
}
function runStt(v){
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR)throw "المتصفح ده مش بيدعم تحويل الكلام لنص. جرّب كروم على الكمبيوتر أو أندرويد.";
  showResult(big("اتكلم دلوقتي…")
    +'<div class="out-text" id="sttOut">في انتظار كلامك…</div>'
    +'<button type="button" class="btn ghost" id="sttStop" style="margin-top:14px">وقف الاستماع</button>'
    +note("المتصفح هيطلب إذن المايك، وبعض المتصفحات بتبعت الصوت لخدمة التعرف الخاصة بيها."));
  var rec=new SR();
  rec.lang=v.lang;rec.continuous=true;rec.interimResults=true;
  var finalText="";
  rec.onresult=function(e){
    var interim="";
    for(var i=e.resultIndex;i<e.results.length;i++){
      if(e.results[i].isFinal)finalText+=e.results[i][0].transcript+" ";
      else interim+=e.results[i][0].transcript;
    }
    var el=$("sttOut");
    if(el)el.textContent=(finalText+interim).trim()||"في انتظار كلامك…";
    lastResultText=(finalText+interim).trim();
  };
  rec.onerror=function(e){
    if(e.error!=="no-speech")showError("حصلت مشكلة في الاستماع: "+e.error);
  };
  $("sttStop").addEventListener("click",function(){
    rec.stop();
    var el=$("toolResult").querySelector(".big");
    if(el)el.textContent="خلصنا، النص جاهز للنسخ";
  });
  rec.start();
}
function readSheetAoa(file){
  if(typeof XLSX==="undefined")throw "مكتبة Excel لسه بتحمّل، استنى ثواني وجرّب تاني.";
  return file.arrayBuffer().then(function(buf){
    var wb=XLSX.read(buf,{type:"array"});
    var sheet=wb.Sheets[wb.SheetNames[0]];
    return XLSX.utils.sheet_to_json(sheet,{header:1,defval:""});
  });
}
function runExcelMerge(v){
  var files=v.files||[];
  if(files.length<2)throw "اختار ملفين على الأقل للدمج.";
  showResult(big("جاري دمج "+fmt(files.length)+" ملفات…"));
  var merged=[],chain=Promise.resolve();
  files.forEach(function(file,idx){
    chain=chain.then(function(){
      return readSheetAoa(file).then(function(rowsData){
        var start=(idx>0&&v.header==="skip")?1:0;
        merged=merged.concat(rowsData.slice(start));
      });
    });
  });
  chain.then(function(){
    merged=merged.filter(function(r){
      return r.some(function(c){return String(c).trim()!=="";});});
    if(!merged.length){showError("الملفات فاضية.");return;}
    var ws=XLSX.utils.aoa_to_sheet(merged);
    var wb=XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb,ws,"Merged");
    var out=XLSX.write(wb,{bookType:"xlsx",type:"array"});
    downloadBlob(new Blob([out],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),
      "merged-data-islam-alqaisar.xlsx");
    showResult(big("تم الدمج والتنزيل")+rows([
      ["عدد الملفات",fmt(files.length)],["إجمالي الصفوف",fmt(merged.length)],
      ["عدد الأعمدة",fmt(merged[0].length)]]));
  }).catch(function(e){showError(typeof e==="string"?e:"في ملف مش قادرين نقرأه، تأكد إن الكل Excel أو CSV سليم.");});
}
function runExcelDash(v){
  if(!v.file)throw "اختار ملف Excel أو CSV الأول.";
  showResult(big("جاري تحليل البيانات…"));
  readSheetAoa(v.file).then(function(rowsData){
    rowsData=rowsData.filter(function(r){
      return r.some(function(c){return String(c).trim()!=="";});});
    if(rowsData.length<2){showError("الملف محتاج صف عناوين وصف بيانات واحد على الأقل.");return;}
    var head=rowsData[0],body=rowsData.slice(1);
    var summary=[["عدد الصفوف",fmt(body.length)],["عدد الأعمدة",fmt(head.length)]];
    var numericInfo=[],catChart="";
    head.forEach(function(h,col){
      var values=body.map(function(r){return r[col];});
      var missing=values.filter(function(x){return String(x).trim()==="";}).length;
      var nums=values.map(function(x){return num(x);}).filter(function(x){return x!==null;});
      summary.push(["نواقص عمود «"+esc(h||("عمود "+(col+1)))+"»",
        fmt(missing)+" ("+fmt(body.length?missing/body.length*100:0,1)+"%)"]);
      if(nums.length>=Math.max(2,body.length*0.6)){
        var sum=nums.reduce(function(s,x){return s+x;},0);
        numericInfo.push([esc(h||("عمود "+(col+1))),
          "المجموع "+fmt(sum)+" | المتوسط "+fmt(sum/nums.length,2)
          +" | الأصغر "+fmt(Math.min.apply(null,nums))
          +" | الأكبر "+fmt(Math.max.apply(null,nums))]);
      }else if(!catChart){
        var freq={};
        values.forEach(function(x){var k=String(x).trim();if(k)freq[k]=(freq[k]||0)+1;});
        var top=Object.keys(freq).sort(function(a,b){return freq[b]-freq[a];}).slice(0,6);
        if(top.length){
          var max=freq[top[0]];
          catChart="<h3 style='margin:16px 0 8px'>أكتر قيم «"+esc(h||"العمود")+"» تكراراً</h3>"
           +top.map(function(k){
             return '<div style="margin-bottom:8px"><div style="display:flex;justify-content:space-between"><span>'
              +esc(k)+"</span><b>"+fmt(freq[k])+'</b></div>'
              +'<div style="height:12px;background:var(--surface);border-radius:99px;overflow:hidden">'
              +'<div style="height:100%;width:'+Math.round(freq[k]/max*100)
              +'%;background:var(--brand);border-radius:99px"></div></div></div>';
           }).join("");
        }
      }
    });
    showResult(big("ملخص البيانات")+rows(summary)
      +(numericInfo.length?"<h3 style='margin:16px 0 4px'>إحصاءات الأعمدة الرقمية</h3>"+rows(numericInfo):"")
      +catChart
      +note("التحليل على أول ورقة في الملف، وبيتم على جهازك."));
  }).catch(function(e){showError(typeof e==="string"?e:"مش قادرين نقرأ الملف، تأكد إنه Excel أو CSV سليم.");});
}

CUSTOM_RUN.pdfops=runPdfOps;
CUSTOM_RUN.pdfwatermark=runPdfWatermark;
CUSTOM_RUN.pdfnumbers=runPdfNumbers;
CUSTOM_RUN.pdfmeta=runPdfMeta;
CUSTOM_RUN.pdfcompress=runPdfCompress;
CUSTOM_RUN.pdf2img=runPdf2Img;
CUSTOM_RUN.pdftext=runPdfText;
CUSTOM_RUN.pdfcompare=runPdfCompare;
CUSTOM_RUN.pdfsearch=runPdfSearch;
CUSTOM_RUN.textpdf=runTextPdf;
CUSTOM_RUN.docxtext=runDocxText;
CUSTOM_RUN.zipmake=runZipMake;
CUSTOM_RUN.zipopen=runZipOpen;
CUSTOM_RUN.filehash=runFileHash;
CUSTOM_RUN.hashtext=runHashText;
CUSTOM_RUN.signpad=runSignPad;
CUSTOM_RUN.imgcrop=runImgCrop;
CUSTOM_RUN.imgcolors=runImgColors;
CUSTOM_RUN.imgcollage=runImgCollage;
CUSTOM_RUN.imgwm=runImgWm;
CUSTOM_RUN.imgbg=runImgBg;
CUSTOM_RUN.barcode=runBarcode;
CUSTOM_RUN.qrscan=runQrScan;
CUSTOM_RUN.videoframe=runVideoFrame;
CUSTOM_RUN.videotrim=runVideoTrim;
CUSTOM_RUN.audiotool=runAudioTool;
CUSTOM_RUN.audiomerge=runAudioMerge;
CUSTOM_RUN.voicerecord=runVoiceRecord;
CUSTOM_RUN.tts=runTts;
CUSTOM_RUN.stt=runStt;
CUSTOM_RUN.excelmerge=runExcelMerge;
CUSTOM_RUN.exceldash=runExcelDash;
