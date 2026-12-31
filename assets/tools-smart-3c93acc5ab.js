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
  if(v.numerals==="arabic")body=body.replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d];});
  body.split("\n").forEach(function(par){
    if(!par.trim()){lines.push({t:""});return;}
    if(par.indexOf("|")>=0){lines.push({table:par.split("|").map(function(c){return c.trim();})});return;}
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
          if(line.table){
            var cols=line.table.length,cw=(W-margin*2)/cols;
            ctx.strokeStyle="#9db8ae";ctx.lineWidth=2;
            line.table.forEach(function(cell,ci){
              var cx=rtl?W-margin-cw*(ci+1):margin+cw*ci;
              ctx.strokeRect(cx,y,cw,lineH);
              ctx.fillStyle="#12211d";ctx.textAlign="center";
              ctx.fillText(cell,cx+cw/2,y+lineH*0.18,cw-16);
            });
            ctx.textAlign=rtl?"right":"left";y+=lineH;return;
          }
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
/* ---------- Phase 6 (smart batch): auto-process safety ----------
   File tools in this batch process on select and re-process when an
   option changes, so every runner below takes a sequence token: a
   superseded run must never overwrite the newer result, error, or
   preview. Results are shown with iqShowDownloadResult (preview +
   Samsung-safe download button) — nothing auto-downloads. Preview
   object URLs are revoked when a new run starts or replaces them. */
var iqSmartSeq={},iqSmartPreview={},iqSmartActive={};
function iqSmartRevokePreview(id){
  if(iqSmartPreview[id]){
    try{URL.revokeObjectURL(iqSmartPreview[id]);}catch(e){}
    delete iqSmartPreview[id];
  }
}
function iqSmartNext(id){
  iqSmartSeq[id]=(iqSmartSeq[id]||0)+1;
  iqSmartRevokePreview(id);
  return iqSmartSeq[id];
}
function iqSmartAlive(id,seq){
  return iqSmartSeq[id]===seq
    &&(typeof current==="undefined"||!current||current.id===id);
}
function iqSmartPreviewUrl(id,blob){
  iqSmartRevokePreview(id);
  var url=URL.createObjectURL(blob);
  iqSmartPreview[id]=url;
  return url;
}
function iqSmartMediaPreview(id,blob,kind,alt){
  var url=iqSmartPreviewUrl(id,blob);
  if(kind==="video")
    return '<div style="text-align:center;margin:10px 0"><video controls playsinline preload="metadata" src="'
      +url+'" style="max-width:100%;max-height:420px;border-radius:12px;border:1px solid var(--line)"></video></div>';
  if(kind==="audio")
    return '<div style="margin:10px 0"><audio controls preload="metadata" src="'
      +url+'" style="width:100%"></audio></div>';
  return '<div style="text-align:center;margin:10px 0"><img src="'+url+'" alt="'
    +esc(alt||"معاينة النتيجة")
    +'" style="max-width:100%;border-radius:12px;border:1px solid var(--line)"></div>';
}
function iqSmartTablePreview(rowsData,maxRows,maxCols){
  var slice=(rowsData||[]).slice(0,maxRows||5);
  if(!slice.length)return "";
  return '<div style="overflow-x:auto;margin:10px 0"><table>'
    +slice.map(function(r){
      return "<tr>"+(r||[]).slice(0,maxCols||6).map(function(c){
        return "<td>"+esc(c===null||c===undefined?"":String(c))+"</td>";
      }).join("")+"</tr>";
    }).join("")+"</table></div>"
    +note("معاينة أول "+fmt(slice.length)+" صفوف"
      +((rowsData[0]||[]).length>(maxCols||6)?" وأول "+fmt(maxCols||6)+" أعمدة":"")+" بس.");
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
  /* Live-while-typing: the core re-submits on input (debounced), so
     repeated runs must be idempotent — the sequence token drops any
     digest that resolves after a newer keystroke, and empty text is a
     quiet placeholder, never an error. */
  var seq=iqSmartNext("hashtext");
  var t=v.text||"";
  var algo=["SHA-256","SHA-384","SHA-512"].indexOf(v.algo)>-1?v.algo:"SHA-256";
  /* If the user deletes the last character the core does not re-submit
     (it only triggers on non-empty text), so clear the stale hash here. */
  var textEl=$("f_text");
  if(textEl&&!textEl.dataset.iqHashBound){
    textEl.dataset.iqHashBound="1";
    textEl.addEventListener("input",function(){
      if(textEl.value)return;
      if(typeof current!=="undefined"&&current&&current.id!=="hashtext")return;
      iqSmartNext("hashtext");
      showResult(big("بصمة النص")
        +note("اكتب أي نص والبصمة هتتحسب على طول وانت بتكتب."));
    });
  }
  if(!t){
    showResult(big("بصمة النص")
      +note("اكتب أي نص والبصمة هتتحسب على طول وانت بتكتب."));
    return;
  }
  if(!window.crypto||!crypto.subtle){
    showError("المتصفح ده مش بيدعم حساب البصمة (محتاج اتصال آمن HTTPS ومتصفح حديث).");
    return;
  }
  shaHex(new TextEncoder().encode(t),algo).then(function(hex){
    if(!iqSmartAlive("hashtext",seq))return;
    showResult(big("بصمة "+algo)
      +'<div class="out-text" dir="ltr" style="text-align:left;word-break:break-all">'+hex+"</div>"
      +rows([["عدد الحروف",fmt(t.length)],["الخوارزمية",algo]])
      +'<button type="button" class="btn" id="hashCopy" style="margin-top:14px">انسخ البصمة</button>'
      +note("البصمة بتتحدث على طول وانت بتكتب، وبتتحسب على جهازك."));
    var copyBtn=$("hashCopy");
    if(copyBtn)copyBtn.addEventListener("click",function(){
      copyText(hex,function(){toast("اتنسخت البصمة ✓");});
    });
  }).catch(function(){
    if(iqSmartAlive("hashtext",seq))
      showError("حصلت مشكلة أثناء حساب البصمة، جرّب تاني.");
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
    var settled=false;
    var timer=setTimeout(function(){
      if(settled)return;settled=true;
      try{video.removeAttribute("src");video.load();}catch(e){}
      URL.revokeObjectURL(url);reject(new Error("video metadata timeout"));
    },20000);
    video.preload="metadata";video.muted=true;video.playsInline=true;
    video.onloadedmetadata=function(){
      if(settled)return;settled=true;clearTimeout(timer);
      resolve({video:video,url:url});
    };
    video.onerror=function(){
      if(settled)return;settled=true;clearTimeout(timer);
      URL.revokeObjectURL(url);reject(new Error("bad video"));
    };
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
  /* Auto on select + re-run on option change: cancel the previous
     hidden-video extraction so only the newest run can show a result. */
  if(iqSmartActive.videoframe)iqSmartActive.videoframe();
  var seq=iqSmartNext("videoframe");
  var atRaw=num(v.at),at=atRaw===null?1:Math.max(0,atRaw);
  showResult(big("جاري استخراج اللقطة…"));
  loadVideoMeta(v.file).then(function(o){
    var video=o.video;
    if(!iqSmartAlive("videoframe",seq)){
      try{video.pause();video.remove();}catch(e){}
      URL.revokeObjectURL(o.url);return;
    }
    if(!video.videoWidth||!video.videoHeight||!isFinite(video.duration)){
      URL.revokeObjectURL(o.url);
      showError("مش قادرين نقرأ أبعاد أو مدة الفيديو ده — ممكن صيغته غير مدعومة في متصفحك. جرّب MP4 أو WebM.");
      return;
    }
    /* بعض متصفحات الموبايل لا تفك ترميز إطار فيديو غير معروض في الصفحة،
       وحدث seeked قد يسبق عرض الإطار فتخرج اللقطة سوداء. نعرضه مخفيًا،
       وننتظر تقديم الإطار فعليًا، ونعيد المحاولة إن خرجت سوداء. */
    video.preload="auto";
    video.style.cssText="position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:0;pointer-events:none";
    document.body.appendChild(video);
    if(at>=video.duration)at=Math.max(0,video.duration-0.25);
    var offsets=[0,0.12,-0.12,0.35],attempt=0,done=false,cancelled=false,lastT=at;
    var vw=video.videoWidth,vh=video.videoHeight,dur=video.duration;
    function cleanup(){
      if(iqSmartActive.videoframe===cancel)delete iqSmartActive.videoframe;
      try{video.pause();video.remove();}catch(e){}
      URL.revokeObjectURL(o.url);
    }
    function cancel(){cancelled=true;done=true;cleanup();}
    iqSmartActive.videoframe=cancel;
    function capture(){
      if(cancelled||done||!iqSmartAlive("videoframe",seq))return;
      var canvas=document.createElement("canvas");
      canvas.width=vw;canvas.height=vh;
      canvas.getContext("2d").drawImage(video,0,0);
      var mean=frameMean(canvas);
      if(mean<=8&&attempt<offsets.length-1){attempt++;tryAt();return;}
      if(mean<=8){
        done=true;cleanup();
        showError("اللقطة طلعت سوداء في كل المحاولات — ممكن المشهد نفسه أسود عند الثانية دي، أو صيغة الفيديو غير مدعومة في متصفحك. جرّب ثانية تانية أو حوّل الفيديو MP4 الأول.");
        return;
      }
      done=true;cleanup();
      canvasBlob(canvas,"image/jpeg",0.92).then(function(blob){
        if(!iqSmartAlive("videoframe",seq))return;
        if(!blob){showError("حصلت مشكلة أثناء تجهيز الصورة، جرّب تاني.");return;}
        iqShowDownloadResult(big("اللقطة جاهزة")
          +iqSmartMediaPreview("videoframe",blob,"image","لقطة من الفيديو")
          +rows([["أبعاد الفيديو",fmt(vw)+" × "+fmt(vh)],
            ["مدة الفيديو",fmt(dur,1)+" ثانية"],
            ["اللقطة عند الثانية",fmt(lastT,1)],
            ["حجم الصورة",fmt(blob.size/1024)+" KB"]])
          +note("غيّر الثانية في الخيارات واللقطة هتتحدث على طول. المعالجة على جهازك."),
          blob,"video-frame-islam-alqaisar.jpg","نزّل اللقطة JPG");
      });
    }
    function waitFrame(){
      var fired=false;
      function go(){if(!fired&&!cancelled){fired=true;capture();}}
      if(video.requestVideoFrameCallback){
        video.requestVideoFrameCallback(function(){requestAnimationFrame(go);});
        setTimeout(go,900);
      }else{
        requestAnimationFrame(function(){requestAnimationFrame(go);});
        setTimeout(go,900);
      }
    }
    function tryAt(){
      if(cancelled||done)return;
      var t=Math.min(Math.max(0,at+offsets[attempt]),Math.max(0,dur-0.05));
      lastT=t;
      var seeked=false;
      video.onseeked=function(){
        if(seeked||cancelled)return;seeked=true;
        /* تشغيل لحظي صامت يجبر المتصفح على تقديم الإطار قبل الرسم */
        var p=video.play();
        if(p&&p.then)p.then(function(){setTimeout(function(){video.pause();waitFrame();},90);})
          .catch(function(){waitFrame();});
        else setTimeout(function(){video.pause();waitFrame();},90);
      };
      if(Math.abs(video.currentTime-t)<0.01&&video.readyState>=2)video.onseeked();
      else video.currentTime=t;
      setTimeout(function(){if(!seeked&&!done&&!cancelled){seeked=true;waitFrame();}},2500);
    }
    video.onerror=function(){
      if(done||cancelled)return;done=true;cleanup();
      if(iqSmartAlive("videoframe",seq))
        showError("مش قادرين نقرأ الفيديو ده، جرّب MP4 أو WebM.");
    };
    if(video.readyState>=2)tryAt();
    else video.oncanplay=function(){video.oncanplay=null;tryAt();};
  }).catch(function(){
    if(iqSmartAlive("videoframe",seq))
      showError("مش قادرين نقرأ الفيديو ده، جرّب MP4 أو WebM.");
  });
}
function runVideoTrim(v){
  if(!v.file)throw "اختار فيديو الأول.";
  if(typeof MediaRecorder==="undefined")
    throw "المتصفح ده مش بيدعم تسجيل الفيديو. جرّب كروم أو إيدج حديث.";
  var startRaw=num(v.start),start=startRaw===null?0:Math.max(0,startRaw);
  var end=num(v.end),speed=Math.min(4,Math.max(0.25,parseFloat(v.speed)||1));
  if(end!==null&&end<=start)
    throw "ثانية النهاية لازم تكون بعد ثانية البداية، أو سيبها فاضية للقص لآخر الفيديو.";
  /* Consent-first in the core (real-time recording), but a manual
     re-run while a previous trim is still recording must cancel it —
     two recorders must never fight over the result. */
  if(iqSmartActive.videotrim)iqSmartActive.videotrim();
  var seq=iqSmartNext("videotrim");
  showResult(big("جاري تجهيز الفيديو…")
    +note("القص بيتم بالتسجيل الفعلي، فهياخد وقت قريب من مدة المقطع مقسومة على السرعة. خلي الصفحة مفتوحة"
      +(v.sound==="mute"?"، والصوت مكتوم في الناتج.":"، وهتسمع صوت الفيديو أثناء القص."))
    +'<button type="button" class="btn ghost" id="trimCancel" style="margin-top:12px">إلغاء القص</button>');
  var cancelBtn=$("trimCancel");
  if(cancelBtn)cancelBtn.addEventListener("click",function(){
    if(iqSmartActive.videotrim)iqSmartActive.videotrim();
    iqSmartNext("videotrim");
    showResult(big("اتلغى القص")+note("تقدر تعدّل الثواني أو السرعة وتبدأ من جديد."));
  });
  loadVideoMeta(v.file).then(function(o){
    var video=o.video;
    function fail(msg){
      try{video.pause();}catch(e){}
      URL.revokeObjectURL(o.url);
      if(iqSmartAlive("videotrim",seq))showError(msg);
    }
    if(!iqSmartAlive("videotrim",seq)){URL.revokeObjectURL(o.url);return;}
    if(!isFinite(video.duration)||!video.duration){
      fail("مش قادرين نعرف مدة الفيديو ده — ممكن صيغته غير مدعومة في متصفحك. جرّب MP4 أو WebM.");return;
    }
    var stopAt=end!==null?Math.min(end,video.duration):video.duration;
    if(start>=video.duration){
      fail("ثانية البداية ("+fmt(start,1)+") بعد نهاية الفيديو (مدته "+fmt(video.duration,1)+" ثانية).");return;
    }
    var stream=null;
    try{
      stream=video.captureStream?video.captureStream()
        :(video.mozCaptureStream?video.mozCaptureStream():null);
    }catch(e){stream=null;}
    if(!stream||!stream.getVideoTracks().length){
      fail("المتصفح ده مش بيدعم قص الفيديو داخلياً. جرّب كروم أو إيدج حديث.");return;
    }
    if(v.sound==="mute")stream.getAudioTracks().forEach(function(t){stream.removeTrack(t);});
    var mime=["video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm","video/mp4"]
      .filter(function(m){
        try{return MediaRecorder.isTypeSupported(m);}catch(e){return false;}
      })[0];
    var recorder;
    try{recorder=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);}
    catch(e){fail("المتصفح رفض تسجيل الفيديو بالصيغة دي. جرّب كروم حديث أو فيديو MP4.");return;}
    var chunks=[],watcher=null,started=false,cancelled=false,finished=false;
    function cleanup(){
      if(watcher){clearInterval(watcher);watcher=null;}
      if(iqSmartActive.videotrim===cancel)delete iqSmartActive.videotrim;
      try{video.pause();}catch(e){}
      stream.getTracks().forEach(function(t){try{t.stop();}catch(e){}});
      URL.revokeObjectURL(o.url);
    }
    function cancel(){
      if(finished)return;
      cancelled=true;
      if(watcher){clearInterval(watcher);watcher=null;}
      try{if(recorder.state!=="inactive")recorder.stop();}catch(e){}
      cleanup();
    }
    iqSmartActive.videotrim=cancel;
    recorder.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data);};
    recorder.onerror=function(){
      if(cancelled||finished)return;finished=true;cleanup();
      if(iqSmartAlive("videotrim",seq))
        showError("حصلت مشكلة أثناء تسجيل المقطع، جرّب مقطع أقصر أو فيديو MP4.");
    };
    recorder.onstop=function(){
      if(cancelled||finished)return;
      finished=true;
      var type=recorder.mimeType||mime||"video/webm";
      var ext=type.indexOf("mp4")>-1?"mp4":"webm";
      var blob=new Blob(chunks,{type:type});
      cleanup();
      if(!iqSmartAlive("videotrim",seq))return;
      if(!blob.size){
        showError("المقطع طلع فاضي — جرّب ثواني مختلفة أو فيديو MP4.");return;
      }
      iqShowDownloadResult(big("تم القص — المقطع جاهز")
        +iqSmartMediaPreview("videotrim",blob,"video")
        +rows([["المقطع",fmt(start,1)+" إلى "+fmt(stopAt,1)+" ثانية"],
          ["السرعة",speed+"x"],
          ["الصوت",v.sound==="mute"?"من غير صوت":"بالصوت الأصلي"],
          ["حجم الناتج",fmt(blob.size/1024)+" KB"]])
        +note("الناتج بصيغة "+ext.toUpperCase()+" وبيشتغل على أغلب المنصات والمتصفحات الحديثة. شغّل المعاينة الأول، وبعدين نزّله لو عجبك."),
        blob,"trimmed-islam-alqaisar."+ext,"نزّل المقطع "+ext.toUpperCase());
    };
    function begin(){
      if(started||cancelled||finished||!iqSmartAlive("videotrim",seq))return;
      started=true;
      try{recorder.start(250);}
      catch(e){
        finished=true;cleanup();
        showError("المتصفح رفض بدء تسجيل المقطع، جرّب تاني أو استخدم كروم حديث.");return;
      }
      var p=video.play();
      if(p&&p.catch)p.catch(function(){
        if(cancelled||finished)return;finished=true;
        try{if(recorder.state!=="inactive")recorder.stop();}catch(e){}
        cleanup();
        if(iqSmartAlive("videotrim",seq))
          showError("المتصفح منع تشغيل الفيديو للقص. اضغط زر القص بنفسك مرة تانية وسيب الصفحة في المقدمة.");
      });
      watcher=setInterval(function(){
        if(cancelled||finished)return;
        var el=$("toolResult")?$("toolResult").querySelector(".big"):null;
        if(el)el.textContent="جاري القص… الثانية "+fmt(video.currentTime,1)+" من "+fmt(stopAt,1);
        if(video.currentTime>=stopAt||video.ended){
          clearInterval(watcher);watcher=null;video.pause();
          try{if(recorder.state!=="inactive")recorder.stop();}catch(e){}
        }
      },200);
    }
    video.muted=false;video.volume=v.sound==="mute"?0:1;
    video.playbackRate=speed;
    video.onerror=function(){
      if(cancelled||finished)return;finished=true;cleanup();
      if(iqSmartAlive("videotrim",seq))
        showError("مش قادرين نعالج الفيديو ده، جرّب MP4 أو WebM.");
    };
    video.onseeked=function(){begin();};
    video.currentTime=start;
    /* Some browsers skip seeked when start is already 0. */
    setTimeout(function(){
      if(!started&&Math.abs(video.currentTime-start)<0.5)begin();
    },1500);
  }).catch(function(e){
    if(iqSmartAlive("videotrim",seq))
      showError(typeof e==="string"?e:"مش قادرين نعالج الفيديو ده، جرّب MP4 أو WebM.");
  });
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
  var seq=iqSmartNext("audiotool");
  showResult(big("جاري معالجة الصوت…"));
  var ctx=new AC();
  function closeCtx(){try{ctx.close();}catch(e){}}
  decodeAudio(v.file,ctx).then(function(buffer){
    if(!iqSmartAlive("audiotool",seq)){closeCtx();return;}
    var rate=buffer.sampleRate;
    var startRaw=num(v.start),startSec=startRaw===null?0:Math.max(0,startRaw);
    var startS=Math.floor(startSec*rate);
    var endRaw=num(v.end);
    var endS=endRaw!==null&&endRaw>0
      ?Math.min(buffer.length,Math.floor(endRaw*rate)):buffer.length;
    if(startS>=buffer.length)
      throw "ثانية البداية ("+fmt(startSec,1)+") بعد نهاية الصوت (مدته "+fmt(buffer.duration,1)+" ثانية).";
    if(endS<=startS)throw "راجع ثواني البداية والنهاية: النهاية لازم تكون بعد البداية.";
    var gainRaw=num(v.gain);
    var gain=Math.min(300,Math.max(0,gainRaw===null?100:gainRaw))/100;
    var channels=Math.min(2,buffer.numberOfChannels);
    var data=[];
    for(var c=0;c<channels;c++)
      data.push(buffer.getChannelData(c).slice(startS,endS));
    if(v.silence==="1"&&data[0].length>1){
      var first=data[0],a=0,b=first.length-1,threshold=0.01;
      while(a<b&&Math.abs(first[a])<threshold)a++;
      while(b>a&&Math.abs(first[b])<threshold)b--;
      data=data.map(function(ch){return ch.slice(a,b+1);});
    }
    var out=ctx.createBuffer(channels,Math.max(1,data[0].length),rate);
    for(var ch=0;ch<channels;ch++){
      var target=out.getChannelData(ch);
      for(var i=0;i<data[ch].length;i++)
        target[i]=Math.max(-1,Math.min(1,data[ch][i]*gain));
    }
    var blob=encodeWav(out),outDur=out.duration,origDur=buffer.duration;
    closeCtx();
    if(!iqSmartAlive("audiotool",seq))return;
    iqShowDownloadResult(big("الصوت جاهز — اسمعه الأول")
      +iqSmartMediaPreview("audiotool",blob,"audio")
      +rows([["اسم الملف",esc(v.file.name)],
        ["المدة الأصلية",fmt(origDur,1)+" ثانية"],
        ["مدة الناتج",fmt(outDur,1)+" ثانية"],
        ["مستوى الصوت",fmt(gain*100)+"%"],
        ["حجم الناتج",fmt(blob.size/1024)+" KB"]])
      +note("الناتج WAV بجودة كاملة فحجمه أكبر من MP3. غيّر أي خيار والنتيجة هتتحدث على طول."),
      blob,"audio-islam-alqaisar.wav","نزّل الصوت WAV");
  }).catch(function(e){
    closeCtx();
    if(iqSmartAlive("audiotool",seq))
      showError(typeof e==="string"?e
        :"مش قادرين نقرأ «"+v.file.name+"» — ممكن صيغته غير مدعومة في متصفحك. جرّب MP3 أو WAV أو M4A.");
  });
}
function runAudioMerge(v){
  var files=v.files||[];
  if(files.length<2)throw "اختار ملفين صوتيين على الأقل.";
  var AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)throw "المتصفح ده مش بيدعم معالجة الصوت.";
  var seq=iqSmartNext("audiomerge");
  showResult(big("جاري دمج "+fmt(files.length)+" ملفات…"));
  var ctx=new AC(),buffers=[],chain=Promise.resolve();
  function closeCtx(){try{ctx.close();}catch(e){}}
  files.forEach(function(file){
    chain=chain.then(function(){
      if(!iqSmartAlive("audiomerge",seq))return null;
      return decodeAudio(file,ctx).then(function(b){buffers.push(b);})
        .catch(function(){
          throw "مش قادرين نقرأ «"+file.name+"» — ممكن صيغته غير مدعومة في متصفحك. شيله وجرّب MP3 أو WAV أو M4A.";
        });
    });
  });
  chain.then(function(){
    if(!iqSmartAlive("audiomerge",seq)){closeCtx();return;}
    var channels=1;
    buffers.forEach(function(b){channels=Math.max(channels,b.numberOfChannels);});
    channels=Math.min(2,channels);
    var total=buffers.reduce(function(s,b){return s+b.length;},0);
    if(!total)throw "الملفات الصوتية فاضية.";
    var out=ctx.createBuffer(channels,total,ctx.sampleRate),offset=0;
    buffers.forEach(function(b){
      for(var c=0;c<channels;c++){
        var src=b.getChannelData(Math.min(c,b.numberOfChannels-1));
        out.getChannelData(c).set(src,offset);
      }
      offset+=b.length;
    });
    var blob=encodeWav(out),outDur=out.duration;
    closeCtx();
    if(!iqSmartAlive("audiomerge",seq))return;
    iqShowDownloadResult(big("تم الدمج — اسمع الناتج الأول")
      +iqSmartMediaPreview("audiomerge",blob,"audio")
      +rows([["عدد الملفات",fmt(files.length)],
        ["الترتيب",files.map(function(f){return esc(f.name);}).join(" ← ")],
        ["المدة الكلية",fmt(outDur,1)+" ثانية"],
        ["حجم الناتج",fmt(blob.size/1024)+" KB"]])
      +note("الدمج بنفس ترتيب اختيارك، والناتج WAV بجودة كاملة فحجمه أكبر من MP3."),
      blob,"merged-audio-islam-alqaisar.wav","نزّل الصوت المدمج WAV");
  }).catch(function(e){
    closeCtx();
    if(iqSmartAlive("audiomerge",seq))
      showError(typeof e==="string"?e:"في ملف صوتي مش قادرين نقرأه، جرّب MP3 أو WAV أو M4A.");
  });
}
function runVoiceRecord(){
  /* Instant-ready: controls render immediately on open (the core calls
     this with __iqAutoRun); recording starts only from the start
     button, and stopping shows a player + download button — the
     recording never auto-downloads. State lives outside the render so
     a re-run (manual button, tool reopen) cannot orphan a live mic. */
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia
      ||typeof MediaRecorder==="undefined"){
    showError("المتصفح ده مش بيدعم التسجيل من المايك. جرّب كروم أو إيدج أو سفاري حديث، ومن اتصال آمن HTTPS.");
    return;
  }
  var st=iqSmartActive.voicerecord
    ||(iqSmartActive.voicerecord={recorder:null,stream:null,chunks:[],
      started:0,timer:null,recording:false,pending:false,pendingResult:null});
  function awayFromTool(){
    return typeof current!=="undefined"&&current&&current.id!=="voicerecord";
  }
  if((st.recording||st.pending)&&$("recStart"))return;
  function controlsHtml(title){
    return big(title||"مسجل الصوت جاهز")
      +'<div class="timer-face" id="recTime">00:00</div>'
      +'<div class="actions"><button type="button" class="btn" id="recStart">ابدأ التسجيل</button>'
      +'<button type="button" class="btn ghost" id="recStop" disabled>وقف التسجيل</button></div>'
      +'<div class="note" id="recStatus">المتصفح هيطلب إذن المايك أول مرة. التسجيل بيتم على جهازك ومش بيترفع لأي مكان.</div>';
  }
  function setStatus(msg){var el=$("recStatus");if(el)el.textContent=msg;}
  function syncButtons(){
    var a=$("recStart"),b=$("recStop");
    if(a)a.disabled=st.recording||st.pending;
    if(b)b.disabled=!st.recording;
  }
  function tick(){
    /* Leaving the tool stops the mic (the recording is kept and shown
       again on return) instead of recording on in the background. */
    if(st.recording&&awayFromTool()&&st.recorder
        &&st.recorder.state!=="inactive"){
      try{st.recorder.stop();}catch(e){}
      return;
    }
    var s=Math.max(0,Math.floor((Date.now()-st.started)/1000));
    var el=$("recTime");
    if(el)el.textContent=String(Math.floor(s/60)).padStart(2,"0")
      +":"+String(s%60).padStart(2,"0");
  }
  function startTimer(){
    if(st.timer)clearInterval(st.timer);
    tick();st.timer=setInterval(tick,250);
  }
  function stopStream(){
    if(st.stream)st.stream.getTracks().forEach(function(t){
      try{t.stop();}catch(e){}
    });
    st.stream=null;
  }
  function showRecording(){
    var r=st.pendingResult;if(!r)return;
    /* Player + Samsung-safe download button, controls kept so the
       user can record again without reopening the tool. */
    iqShowDownloadResult(controlsHtml("تم التسجيل — اسمعه الأول")
      +iqSmartMediaPreview("voicerecord",r.blob,"audio")
      +rows([["مدة التسجيل",fmt(r.durSec,1)+" ثانية"],
        ["حجم التسجيل",fmt(r.blob.size/1024)+" KB"],
        ["الصيغة",r.ext.toUpperCase()]]),
      r.blob,"recording-islam-alqaisar."+r.ext,"نزّل التسجيل "+r.ext.toUpperCase());
    bindControls();syncButtons();
    setStatus("لو التسجيل عجبك نزّله من الزر، أو ابدأ تسجيل جديد.");
  }
  function bindControls(){
    var startBtn=$("recStart"),stopBtn=$("recStop");
    if(startBtn)startBtn.addEventListener("click",function(){
      if(st.recording||st.pending)return;
      st.pending=true;syncButtons();
      setStatus("جاري طلب إذن المايك… وافق من نافذة المتصفح لو ظهرت.");
      navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
        st.pending=false;st.stream=stream;st.chunks=[];
        var recorder;
        try{recorder=new MediaRecorder(stream);}
        catch(e){
          stopStream();syncButtons();
          setStatus("المتصفح رفض بدء التسجيل. جرّب متصفح حديث تاني.");
          return;
        }
        st.recorder=recorder;
        recorder.ondataavailable=function(e){
          if(e.data&&e.data.size)st.chunks.push(e.data);
        };
        recorder.onerror=function(){
          st.recording=false;stopStream();
          if(st.timer){clearInterval(st.timer);st.timer=null;}
          syncButtons();
          setStatus("حصلت مشكلة أثناء التسجيل، جرّب تاني.");
        };
        recorder.onstop=function(){
          var durSec=Math.max(0,(Date.now()-st.started)/1000);
          st.recording=false;stopStream();
          if(st.timer){clearInterval(st.timer);st.timer=null;}
          var type=recorder.mimeType||"audio/webm";
          var ext=type.indexOf("mp4")>-1?"m4a"
            :(type.indexOf("ogg")>-1?"ogg":"webm");
          var blob=new Blob(st.chunks,{type:type});
          st.chunks=[];st.recorder=null;
          if(!blob.size){
            if(awayFromTool())return;
            showResult(controlsHtml("التسجيل طلع فاضي"));bindControls();
            setStatus("ما وصلش صوت من المايك. اتأكد إن المايك شغال وجرّب تاني.");
            return;
          }
          st.pendingResult={blob:blob,ext:ext,durSec:durSec};
          if(!awayFromTool())showRecording();
        };
        try{recorder.start();}
        catch(e){
          stopStream();syncButtons();
          setStatus("المتصفح رفض بدء التسجيل. جرّب متصفح حديث تاني.");
          return;
        }
        st.recording=true;st.started=Date.now();st.pendingResult=null;
        syncButtons();startTimer();
        setStatus("بيسجّل دلوقتي… اضغط «وقف التسجيل» لما تخلص.");
      }).catch(function(err){
        st.pending=false;syncButtons();
        var name=err&&err.name;
        setStatus(name==="NotAllowedError"||name==="SecurityError"
          ?"إذن المايك مرفوض. فعّل إذن المايك للموقع من إعدادات المتصفح (أيقونة القفل جنب العنوان) وبعدين جرّب تاني."
          :name==="NotFoundError"||name==="OverconstrainedError"
          ?"مش لاقيين مايك على الجهاز ده. وصّل مايك أو جرّب جهاز تاني."
          :name==="NotReadableError"
          ?"المايك مشغول في برنامج أو تبويب تاني. اقفله وجرّب تاني."
          :"مش قادرين نوصل للمايك. اتأكد من الإذن وجرّب تاني.");
      });
    });
    if(stopBtn)stopBtn.addEventListener("click",function(){
      if(st.recorder&&st.recorder.state!=="inactive"){
        stopBtn.disabled=true;setStatus("جاري تجهيز التسجيل…");
        try{st.recorder.stop();}catch(e){}
      }
    });
    syncButtons();
  }
  if(st.pendingResult&&!st.recording){showRecording();return;}
  showResult(controlsHtml(st.recording?"التسجيل شغال":"مسجل الصوت جاهز"));
  bindControls();
  if(st.recording){startTimer();setStatus("بيسجّل دلوقتي… اضغط «وقف التسجيل» لما تخلص.");}
}
function runTts(v){
  /* Instant-ready: rendering controls never speaks by itself. The core
     flags an on-open call with __iqAutoRun — that only shows the ready
     UI; speech starts from the run button or the speak button here. */
  if(!window.speechSynthesis||typeof SpeechSynthesisUtterance==="undefined"){
    showError("المتصفح ده مش بيدعم النطق الصوتي. جرّب كروم أو إيدج أو سفاري حديث.");
    return;
  }
  var seq=iqSmartNext("tts");
  var autoOpen=!!window.__iqAutoRun;
  speechSynthesis.cancel();
  function currentValues(){
    var textEl=$("f_text"),langEl=$("f_lang"),rateEl=$("f_rate");
    return{
      text:String(textEl?textEl.value:(v.text||"")).trim(),
      lang:(langEl?langEl.value:v.lang)||"ar-EG",
      rate:rateEl?rateEl.value:v.rate
    };
  }
  function pickVoice(lang){
    var all=[];
    try{all=speechSynthesis.getVoices()||[];}catch(e){}
    var prefix=String(lang).slice(0,2).toLowerCase();
    return all.filter(function(voice){
        return voice.lang&&voice.lang.toLowerCase()===String(lang).toLowerCase();
      })[0]
      ||all.filter(function(voice){
        return voice.lang&&voice.lang.toLowerCase().indexOf(prefix)===0;
      })[0]||null;
  }
  function render(title,text,voiceName){
    showResult(big(title)
      +(text?'<div class="out-text">'+esc(text)+"</div>"
        :note("اكتب النص في الخانة اللي فوق، وبعدين اضغط «انطق النص»."))
      +'<div class="actions"><button type="button" class="btn" id="ttsSpeak">انطق النص</button>'
      +'<button type="button" class="btn ghost" id="ttsStop">وقف النطق</button></div>'
      +'<div class="note" id="ttsStatus">'
      +(voiceName?"بنستخدم صوت "+esc(voiceName)+" من جهازك."
        :"لو النطق طلع بلغة أو صوت غلط، استنى ثواني لحد ما أصوات الجهاز تحمّل وجرّب تاني، أو بدّل اللغة من الخيارات.")
      +"</div>");
    $("ttsSpeak").addEventListener("click",function(){speak();});
    $("ttsStop").addEventListener("click",function(){
      iqSmartNext("tts");
      speechSynthesis.cancel();
      var el=$("ttsStatus");
      if(el)el.textContent="وقفنا النطق. اضغط «انطق النص» لو عايز تسمعه من الأول.";
      var head=$("toolResult")?$("toolResult").querySelector(".big"):null;
      if(head)head.textContent="النطق واقف";
    });
  }
  function speak(){
    var vals=currentValues();
    if(!vals.text){
      render("اكتب النص الأول","");
      var el=$("ttsStatus");
      if(el)el.textContent="الخانة فاضية — اكتب أو الصق النص وبعدين اضغط «انطق النص».";
      return;
    }
    var mySeq=iqSmartNext("tts");
    speechSynthesis.cancel();
    var voice=pickVoice(vals.lang);
    var rateRaw=num(vals.rate);
    var rate=Math.min(2,Math.max(0.5,rateRaw===null?1:rateRaw));
    render("جاري نطق النص…",vals.text,voice?voice.name:"");
    /* Chunk long text: some browsers cut a single long utterance off. */
    var chunks=[],rest=vals.text;
    while(rest.length>180){
      var cut=Math.max(rest.lastIndexOf(". ",180),rest.lastIndexOf("؟ ",180),
        rest.lastIndexOf("! ",180),rest.lastIndexOf("، ",180),
        rest.lastIndexOf(" ",180));
      if(cut<60)cut=180;
      chunks.push(rest.slice(0,cut+1).trim());
      rest=rest.slice(cut+1).trim();
    }
    if(rest)chunks.push(rest);
    chunks.forEach(function(part,i){
      var utter=new SpeechSynthesisUtterance(part);
      utter.lang=vals.lang;utter.rate=rate;
      if(voice)utter.voice=voice;
      if(i===chunks.length-1){
        utter.onend=function(){
          if(!iqSmartAlive("tts",mySeq))return;
          var head=$("toolResult")?$("toolResult").querySelector(".big"):null;
          if(head)head.textContent="خلص النطق";
          var el=$("ttsStatus");
          if(el)el.textContent="اضغط «انطق النص» لو عايز تسمعه تاني.";
        };
        utter.onerror=function(e){
          if(!iqSmartAlive("tts",mySeq))return;
          if(e&&(e.error==="interrupted"||e.error==="canceled"))return;
          var el=$("ttsStatus");
          if(el)el.textContent="حصلت مشكلة في النطق على جهازك. جرّب لغة تانية من الخيارات أو نص أقصر.";
        };
      }
      speechSynthesis.speak(utter);
    });
  }
  var initial=currentValues();
  if(autoOpen||!initial.text){
    render(initial.text?"النص جاهز للنطق":"حوّل النص لصوت",initial.text,
      (function(){var voice=pickVoice(initial.lang);return voice?voice.name:"";})());
    return;
  }
  speak();
}
function runStt(v){
  /* Instant-ready: controls render immediately on open (the core flags
     that call with __iqAutoRun) without touching the mic; listening
     starts from the start button, or straight away when the user
     pressed the tool's own run button. The transcript is an editable
     textarea: final text lands there live, interim words show in the
     live line, and user edits are kept (new finals append to them). */
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){
    showError("المتصفح ده مش بيدعم تحويل الكلام لنص. جرّب كروم على الكمبيوتر أو أندرويد.");
    return;
  }
  var autoOpen=!!window.__iqAutoRun;
  var prev=iqSmartActive.stt;
  if(prev&&prev.rec){
    prev.shouldListen=false;
    try{prev.rec.abort();}catch(e){try{prev.rec.stop();}catch(e2){}}
  }
  /* Keep any transcript already on screen across a re-run. */
  var existing=$("sttOut");
  var st={rec:null,shouldListen:false,listening:false,fatal:false,
    restarts:0,finalText:existing?existing.value:(prev?prev.finalText:""),
    interim:""};
  iqSmartActive.stt=st;
  var seq=iqSmartNext("stt");
  function alive(){return iqSmartActive.stt===st&&iqSmartAlive("stt",seq);}
  showResult(big(autoOpen?"حوّل كلامك لنص":"اتكلم دلوقتي…")
    +'<textarea id="sttOut" rows="6" placeholder="كلامك هيتكتب هنا لحظة بلحظة، وتقدر تعدّل عليه بنفسك…" '
    +'style="width:100%;box-sizing:border-box;padding:12px;border:1px solid var(--line);border-radius:12px;font:inherit;background:var(--surface);color:inherit"></textarea>'
    +'<div class="note" id="sttLive" aria-live="polite"></div>'
    +'<div class="actions"><button type="button" class="btn" id="sttStart">ابدأ الاستماع</button>'
    +'<button type="button" class="btn ghost" id="sttStop" disabled>وقف الاستماع</button>'
    +'<button type="button" class="btn ghost" id="sttCopy">انسخ النص</button>'
    +'<button type="button" class="btn ghost" id="sttDl">نزّل النص TXT</button>'
    +'<button type="button" class="btn ghost" id="sttClear">امسح النص</button></div>'
    +'<div class="note" id="sttStatus">المتصفح هيطلب إذن المايك أول مرة، وبعض المتصفحات بتبعت الصوت لخدمة التعرف الخاصة بيها عشان تحوله لنص.</div>');
  var out=$("sttOut");
  out.value=st.finalText;
  lastResultText=st.finalText.trim();
  function setStatus(msg){var el=$("sttStatus");if(el)el.textContent=msg;}
  function setHead(msg){
    var el=$("toolResult")?$("toolResult").querySelector(".big"):null;
    if(el)el.textContent=msg;
  }
  function syncButtons(){
    var a=$("sttStart"),b=$("sttStop");
    if(a)a.disabled=st.shouldListen||st.listening;
    if(b)b.disabled=!st.shouldListen&&!st.listening;
  }
  function paint(){
    var el=$("sttOut");
    if(el&&el.value!==st.finalText){
      var focused=document.activeElement===el;
      var selStart=focused?el.selectionStart:null;
      var selEnd=focused?el.selectionEnd:null;
      el.value=st.finalText;
      if(focused&&selStart!==null){
        try{el.setSelectionRange(selStart,selEnd);}catch(e){}
      }
    }
    var live=$("sttLive");
    if(live)live.textContent=st.interim?("بيسمع: "+st.interim):"";
    lastResultText=(st.finalText+" "+st.interim).trim();
  }
  out.addEventListener("input",function(){
    /* User edits become the base that new finals append to. */
    st.finalText=out.value;
    lastResultText=(st.finalText+" "+st.interim).trim();
  });
  function startListening(){
    if(!alive()||st.listening)return;
    var langEl=$("f_lang");
    var rec=new SR();
    st.rec=rec;st.fatal=false;
    rec.lang=(langEl?langEl.value:v.lang)||"ar-EG";
    rec.continuous=true;rec.interimResults=true;
    rec.onstart=function(){
      if(!alive()||st.rec!==rec)return;
      st.listening=true;syncButtons();
      setHead("اتكلم دلوقتي…");
      setStatus("بيسمعك دلوقتي. النص بيظهر هنا على طول وتقدر تعدّل عليه.");
    };
    rec.onresult=function(e){
      if(!alive()||st.rec!==rec)return;
      st.restarts=0;
      var interim="";
      for(var i=e.resultIndex;i<e.results.length;i++){
        if(e.results[i].isFinal){
          var piece=String(e.results[i][0].transcript||"").trim();
          if(piece)st.finalText=(st.finalText.trim()
            ?st.finalText.replace(/\s+$/,"")+" ":"")+piece+" ";
        }else interim+=e.results[i][0].transcript;
      }
      st.interim=interim.trim();
      paint();
    };
    rec.onerror=function(e){
      if(!alive()||st.rec!==rec)return;
      var code=e&&e.error;
      if(code==="no-speech"){
        setStatus("مش سامع كلام لسه… قرّب من المايك واتكلم بصوت واضح.");
        return;
      }
      if(code==="aborted")return;
      st.fatal=true;st.shouldListen=false;
      setHead("الاستماع واقف");
      setStatus(code==="not-allowed"||code==="service-not-allowed"
        ?"إذن المايك مرفوض. فعّل إذن المايك للموقع من إعدادات المتصفح (أيقونة القفل جنب العنوان) وبعدين اضغط «ابدأ الاستماع»."
        :code==="audio-capture"
        ?"مش لاقيين مايك شغال على الجهاز ده. وصّل مايك أو جرّب جهاز تاني."
        :code==="network"
        ?"خدمة التعرف على الكلام محتاجة اتصال بالنت ومش واصلة دلوقتي. اتأكد من الاتصال وجرّب تاني — النص اللي اتكتب محفوظ."
        :code==="language-not-supported"
        ?"اللغة المختارة مش مدعومة في متصفحك. بدّل اللغة من الخيارات وجرّب تاني."
        :"حصلت مشكلة في الاستماع. النص اللي اتكتب محفوظ، واضغط «ابدأ الاستماع» للمحاولة تاني.");
      syncButtons();
    };
    rec.onend=function(){
      if(st.rec===rec){st.listening=false;st.rec=null;}
      if(!alive())return;
      st.interim="";paint();
      if(st.shouldListen&&!st.fatal){
        /* Browsers end continuous sessions after pauses; resume while
           the user still wants listening, with a no-result cap. */
        st.restarts++;
        if(st.restarts<=30){
          setTimeout(function(){
            if(alive()&&st.shouldListen&&!st.listening)startListening();
          },300);
          syncButtons();return;
        }
        st.shouldListen=false;
        setStatus("وقف الاستماع بعد فترة سكوت طويلة. النص محفوظ، واضغط «ابدأ الاستماع» لو عايز تكمل.");
      }
      setHead(st.finalText.trim()?"خلصنا، النص جاهز للنسخ":"الاستماع واقف");
      syncButtons();
    };
    try{rec.start();}
    catch(e){
      st.listening=false;st.rec=null;st.shouldListen=false;
      setStatus("المتصفح رفض بدء الاستماع. استنى ثانية واضغط «ابدأ الاستماع» تاني.");
      syncButtons();
    }
  }
  $("sttStart").addEventListener("click",function(){
    st.shouldListen=true;st.fatal=false;st.restarts=0;
    syncButtons();startListening();
  });
  $("sttStop").addEventListener("click",function(){
    st.shouldListen=false;
    if(st.rec){try{st.rec.stop();}catch(e){}}
    setHead(st.finalText.trim()?"خلصنا، النص جاهز للنسخ":"الاستماع واقف");
    setStatus("وقفنا الاستماع. النص اللي اتكتب يفضل هنا وتقدر تعدّله أو تنسخه.");
    syncButtons();
  });
  $("sttCopy").addEventListener("click",function(){
    var text=($("sttOut")?$("sttOut").value:"").trim();
    if(!text){toast("مفيش نص لسه عشان يتنسخ.");return;}
    copyText(text,function(){toast("اتنسخ النص ✓");});
  });
  $("sttDl").addEventListener("click",function(){
    var text=($("sttOut")?$("sttOut").value:"").trim();
    if(!text){toast("مفيش نص لسه عشان يتنزّل.");return;}
    downloadBlobSafe(new Blob([text],{type:"text/plain;charset=utf-8"}),
      "speech-text-islam-alqaisar.txt");
  });
  $("sttClear").addEventListener("click",function(){
    st.finalText="";st.interim="";paint();
    setStatus("اتمسح النص. اضغط «ابدأ الاستماع» لو عايز تبدأ من جديد.");
  });
  syncButtons();
  if(!autoOpen){
    st.shouldListen=true;syncButtons();startListening();
  }
}
function readSheetAoa(file){
  /* Lazy-load behavior unchanged: XLSX is fetched by the core's lib
     loader, never preloaded from here. */
  if(typeof XLSX==="undefined")throw "مكتبة Excel لسه بتحمّل، استنى ثواني وجرّب تاني.";
  return file.arrayBuffer().then(function(buf){
    var wb=XLSX.read(buf,{type:"array"});
    var sheet=wb.SheetNames&&wb.SheetNames.length?wb.Sheets[wb.SheetNames[0]]:null;
    if(!sheet)throw "الملف «"+file.name+"» مفيهوش ورقة بيانات نقدر نقرأها.";
    return XLSX.utils.sheet_to_json(sheet,{header:1,defval:""});
  });
}
function iqSmartCellText(c){
  return c===null||c===undefined?"":String(c);
}
function runExcelMerge(v){
  var files=v.files||[];
  if(files.length<2)throw "اختار ملفين على الأقل للدمج.";
  var seq=iqSmartNext("excelmerge");
  showResult(big("جاري دمج "+fmt(files.length)+" ملفات…"));
  var merged=[],perFile=[],chain=Promise.resolve();
  files.forEach(function(file,idx){
    chain=chain.then(function(){
      if(!iqSmartAlive("excelmerge",seq))return null;
      return readSheetAoa(file).then(function(rowsData){
        var start=(idx>0&&v.header==="skip")?1:0;
        var kept=rowsData.slice(start);
        perFile.push([esc(file.name),fmt(kept.length)+" صف"]);
        merged=merged.concat(kept);
      }).catch(function(e){
        if(typeof e==="string")throw e;
        throw "مش قادرين نقرأ «"+file.name+"» — تأكد إنه Excel أو CSV سليم ومش محمي بكلمة سر.";
      });
    });
  });
  chain.then(function(){
    if(!iqSmartAlive("excelmerge",seq))return;
    merged=merged.filter(function(r){
      return r.some(function(c){return iqSmartCellText(c).trim()!=="";});});
    if(!merged.length){showError("الملفات فاضية، مفيش صفوف ندمجها.");return;}
    var colCount=0;
    merged.forEach(function(r){colCount=Math.max(colCount,r.length);});
    var ws=XLSX.utils.aoa_to_sheet(merged);
    var wb=XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb,ws,"Merged");
    var out=XLSX.write(wb,{bookType:"xlsx",type:"array"});
    var blob=new Blob([out],
      {type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
    if(!iqSmartAlive("excelmerge",seq))return;
    iqShowDownloadResult(big("تم الدمج — الملف جاهز")
      +rows([["عدد الملفات",fmt(files.length)],
        ["إجمالي الصفوف",fmt(merged.length)],
        ["عدد الأعمدة",fmt(colCount)],
        ["حجم الناتج",fmt(blob.size/1024)+" KB"]].concat(perFile))
      +iqSmartTablePreview(merged,5,6)
      +note(v.header==="skip"
        ?"خدنا صف العناوين من أول ملف بس، وباقي الملفات من غير صف العناوين. الدمج على أول ورقة في كل ملف وبيتم على جهازك."
        :"خدنا كل الصفوف من كل ملف زي ما هي. الدمج على أول ورقة في كل ملف وبيتم على جهازك."),
      blob,"merged-data-islam-alqaisar.xlsx","نزّل ملف Excel المدمج");
  }).catch(function(e){
    if(iqSmartAlive("excelmerge",seq))
      showError(typeof e==="string"?e:"في ملف مش قادرين نقرأه، تأكد إن الكل Excel أو CSV سليم ومش محمي بكلمة سر.");
  });
}
function runExcelDash(v){
  if(!v.file)throw "اختار ملف Excel أو CSV الأول.";
  var seq=iqSmartNext("exceldash");
  showResult(big("جاري تحليل البيانات…"));
  /* readSheetAoa throws synchronously while XLSX is still lazy-loading;
     Promise.resolve().then keeps that on the honest-error path below. */
  Promise.resolve().then(function(){return readSheetAoa(v.file);})
  .then(function(rowsData){
    if(!iqSmartAlive("exceldash",seq))return;
    rowsData=rowsData.filter(function(r){
      return r.some(function(c){return iqSmartCellText(c).trim()!=="";});});
    if(rowsData.length<2){showError("الملف محتاج صف عناوين وصف بيانات واحد على الأقل.");return;}
    var head=rowsData[0],body=rowsData.slice(1);
    var summary=[["اسم الملف",esc(v.file.name)],
      ["حجم الملف",fmt(v.file.size/1024)+" KB"],
      ["عدد صفوف البيانات",fmt(body.length)],["عدد الأعمدة",fmt(head.length)]];
    var numericInfo=[],catChart="";
    head.forEach(function(h,col){
      var values=body.map(function(r){return r[col];});
      var missing=values.filter(function(x){
        return iqSmartCellText(x).trim()==="";}).length;
      var nums=values.map(function(x){
        return iqSmartCellText(x).trim()===""?null:num(x);
      }).filter(function(x){return x!==null;});
      summary.push(["نواقص عمود «"+esc(h||("عمود "+(col+1)))+"»",
        fmt(missing)+" ("+fmt(body.length?missing/body.length*100:0,1)+"%)"]);
      if(nums.length>=Math.max(2,body.length*0.6)){
        var sum=0,min=nums[0],max=nums[0];
        nums.forEach(function(x){
          sum+=x;if(x<min)min=x;if(x>max)max=x;
        });
        numericInfo.push([esc(h||("عمود "+(col+1))),
          "المجموع "+fmt(sum)+" | المتوسط "+fmt(sum/nums.length,2)
          +" | الأصغر "+fmt(min)+" | الأكبر "+fmt(max)]);
      }else if(!catChart){
        var freq={};
        values.forEach(function(x){
          var k=iqSmartCellText(x).trim();if(k)freq[k]=(freq[k]||0)+1;
        });
        var top=Object.keys(freq).sort(function(a,b){return freq[b]-freq[a];}).slice(0,6);
        if(top.length){
          var max=freq[top[0]];
          window.__iqDashChart={title:String(h||"العمود"),items:top.map(function(k){return [k,freq[k]];})};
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
    if(!iqSmartAlive("exceldash",seq))return;
    showResult(big("ملخص البيانات")+rows(summary)
      +(numericInfo.length?"<h3 style='margin:16px 0 4px'>إحصاءات الأعمدة الرقمية</h3>"+rows(numericInfo):"")
      +catChart
      +(catChart?'<button type="button" class="btn" style="margin-top:10px" onclick="iqDashPng()">تنزيل الرسم البياني PNG</button>':"")
      +"<h3 style='margin:16px 0 4px'>معاينة من البيانات</h3>"
      +iqSmartTablePreview(rowsData,5,6)
      +note("التحليل على أول ورقة في الملف، وبيتم على جهازك. اختار ملف تاني والتحليل هيتحدث على طول."));
  }).catch(function(e){
    if(iqSmartAlive("exceldash",seq))
      showError(typeof e==="string"?e
        :"مش قادرين نقرأ «"+v.file.name+"» — تأكد إنه Excel أو CSV سليم ومش محمي بكلمة سر.");
  });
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

/* Fix27: exceldash chart PNG export */
function iqDashPng(){
  var d=window.__iqDashChart;if(!d)return;
  var W=1000,rowH=74,H=130+d.items.length*rowH;
  var c=document.createElement("canvas");c.width=W;c.height=H;
  var x=c.getContext("2d");
  x.fillStyle="#ffffff";x.fillRect(0,0,W,H);
  x.fillStyle="#0b6e5d";x.font="900 34px Cairo, Tahoma, sans-serif";
  x.direction="rtl";x.textAlign="right";
  x.fillText("أكتر قيم «"+d.title+"» تكراراً",W-40,30);
  var max=Math.max.apply(null,d.items.map(function(i){return i[1];}));
  d.items.forEach(function(it,i){
    var y=110+i*rowH;
    x.fillStyle="#12211d";x.font="700 26px Cairo, Tahoma, sans-serif";
    x.fillText(it[0]+" — "+it[1],W-40,y);
    x.fillStyle="#e8f0ec";x.fillRect(40,y+34,W-80,22);
    x.fillStyle="#0b6e5d";
    var w=(W-80)*it[1]/max;x.fillRect(W-40-w,y+34,w,22);
  });
  c.toBlob(function(b){if(b)downloadBlobSafe(b,"excel-chart-islam-alqaisar.png");},"image/png");
}
