/* ---------- phase 3 handlers ---------- */
function runPdfSign(v){
  needPdfLib();
  if(!v.file)throw "اختار ملف PDF الأول.";
  if(!v.sign)throw "اختار صورة التوقيع.";
  showResult(big("جاري وضع التوقيع…"));
  Promise.all([loadPdfLib(v.file),v.sign.arrayBuffer()]).then(function(r){
    var doc=r[0],buf=r[1];
    var isPng=(v.sign.type==="image/png")||/\.png$/i.test(v.sign.name||"");
    return (isPng?doc.embedPng(buf):doc.embedJpg(buf)).then(function(img){
      var total=doc.getPageCount(),targets;
      if(v.page==="all")targets=doc.getPageIndices();
      else if(v.page==="first")targets=[0];
      else if(v.page==="custom"){
        var n=Math.round(num(v.pagenum)||1);
        if(n<1||n>total)throw "رقم الصفحة مش موجود، الملف فيه "+total+" صفحة.";
        targets=[n-1];
      }else targets=[total-1];
      var wCm=Math.min(15,Math.max(1,num(v.width)||5));
      var w=wCm*28.3465,h=w*img.height/img.width,margin=36;
      targets.forEach(function(i){
        var page=doc.getPage(i),size=page.getSize();
        var x=v.pos==="bl"||v.pos==="tl"?margin:v.pos==="center"?(size.width-w)/2:size.width-w-margin;
        var y=v.pos==="tr"||v.pos==="tl"?size.height-h-margin:v.pos==="center"?(size.height-h)/2:margin;
        page.drawImage(img,{x:x,y:y,width:w,height:h});
      });
      return savePdf(doc,"signed-islam-alqaisar.pdf","تم التوقيع — النتيجة جاهزة",
        [["صفحات الملف",fmt(total)],["الصفحات الموقّعة",fmt(targets.length)],
         ["ملحوظة","ده توقيع بصري بصورة، مش توقيع رقمي معتمد قانونياً"]]);
    });
  }).catch(function(e){if(typeof e==="string")showError(e);
    else showError("حصلت مشكلة: تأكد إن الـPDF سليم ومش محمي، وصورة التوقيع PNG أو JPG.");});
}
function runImgLogo(v){
  if(!v.file)throw "اختار الصورة الأساسية.";
  if(!v.logo)throw "اختار صورة الشعار.";
  showResult(big("جاري تركيب الشعار…"));
  Promise.all([loadImage(v.file),loadImage(v.logo)]).then(function(r){
    var base=r[0].img,logo=r[1].img;
    var canvas=document.createElement("canvas");
    canvas.width=base.naturalWidth;canvas.height=base.naturalHeight;
    var ctx=canvas.getContext("2d");
    ctx.drawImage(base,0,0);
    var pct=Math.min(80,Math.max(3,num(v.size)||20))/100;
    var lw=Math.round(canvas.width*pct),lh=Math.round(lw*logo.naturalHeight/logo.naturalWidth);
    var m=Math.round(canvas.width*0.02);
    var x=v.pos==="bl"||v.pos==="tl"?m:v.pos==="center"?(canvas.width-lw)/2:canvas.width-lw-m;
    var y=v.pos==="tr"||v.pos==="tl"?m:v.pos==="center"?(canvas.height-lh)/2:canvas.height-lh-m;
    ctx.globalAlpha=Math.min(100,Math.max(5,num(v.opacity)||100))/100;
    ctx.drawImage(logo,x,y,lw,lh);
    ctx.globalAlpha=1;
    URL.revokeObjectURL(r[0].url);URL.revokeObjectURL(r[1].url);
    return canvasBlob(canvas,"image/png").then(function(blob){
      if(!blob)throw "x";
      iqShowDownloadResult(big("تم تركيب الشعار — النتيجة جاهزة")+rows([
        ["أبعاد الناتج",fmt(canvas.width)+"×"+fmt(canvas.height)],
        ["حجم الشعار",fmt(pct*100)+"% من العرض"]])
        +note("المعالجة تمت على جهازك، والصور ما اترفعتش لأي مكان."),
        blob,"with-logo-islam-alqaisar.png");
    });
  }).catch(function(){showError("حصلت مشكلة: تأكد إن الملفين صور سليمة وجرّب تاني.");});
}
function readSheetRows(file){
  return file.arrayBuffer().then(function(buf){
    var wb=XLSX.read(buf,{type:"array"});
    var ws=wb.Sheets[wb.SheetNames[0]];
    return XLSX.utils.sheet_to_json(ws,{header:1,defval:"",raw:false})
      .map(function(r){return r.map(function(c){return String(c==null?"":c).trim();});})
      .filter(function(r){return r.some(function(c){return c!=="";});});
  });
}
var excelCompareSeq=0;
function runExcelCompare(v){
  if(!v.file1||!v.file2)throw "اختار الملفين الأول.";
  if(typeof XLSX==="undefined")throw "مكتبة Excel لسه بتحمّل، استنى ثواني وجرّب تاني.";
  /* auto-process once both files are chosen; only the latest run may
     render, and the report waits behind a download button */
  var seq=++excelCompareSeq,startedId=current.id;
  function stale(){return seq!==excelCompareSeq||!current||current.id!==startedId;}
  showResult(big("جاري مقارنة الملفين…"));
  Promise.all([readSheetRows(v.file1),readSheetRows(v.file2)]).then(function(r){
    if(stale())return;
    function key(row){return JSON.stringify(row);}
    var set1={},set2={};
    r[0].forEach(function(row){set1[key(row)]=row;});
    r[1].forEach(function(row){set2[key(row)]=row;});
    var added=[],removed=[],common=0;
    Object.keys(set2).forEach(function(k){if(set1[k])common++;else added.push(set2[k]);});
    Object.keys(set1).forEach(function(k){if(!set2[k])removed.push(set1[k]);});
    var out=[["الحالة","الصف"]];
    added.forEach(function(row){out.push(["مضاف في الثاني",row.join(" | ")]);});
    removed.forEach(function(row){out.push(["محذوف من الأول",row.join(" | ")]);});
    var csv="\ufeff"+out.map(function(row){
      return row.map(function(c){
        var v=String(c);
        if(/^[=+\-@\t\r]/.test(v.replace(/^\s+/,"")))v="'"+v;
        return '"'+v.replace(/"/g,'""')+'"';
      }).join(",");
    }).join("\n");
    iqShowDownloadResult(big("نتيجة المقارنة")+rows([
      ["صفوف الملف الأول",fmt(r[0].length)],["صفوف الملف الثاني",fmt(r[1].length)],
      ["صفوف مشتركة",fmt(common)],["مضافة في الثاني",fmt(added.length)],
      ["محذوفة من الأول",fmt(removed.length)]])
      +note("المقارنة على أول ورقة في كل ملف، والصفوف المكررة بتتحسب مرة واحدة. المعالجة على جهازك."),
      new Blob([csv],{type:"text/csv;charset=utf-8"}),
      "excel-diff-islam-alqaisar.csv","نزّل تقرير الفروق CSV");
  }).catch(function(){if(!stale())
    showError("حصلت مشكلة: تأكد إن الملفين Excel أو CSV سليمين وجرّب تاني.");});
}
/* videoresize runs on the shared ffmpeg engine (tools-heavy chunk loads
   before phase3); consent-first in core, result = preview + download
   button, never an auto-download */
function runVideoResize(v){runFfmpegTool("resize",v,{noAutoDownload:true});}
function runAudioConvert(v){runFfmpegTool("audioconvert",v);}


/* real OOXML .docx via JSZip (minimal valid package) */
function xmlEsc(t){return String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;")
  .replace(/>/g,"&gt;").replace(/"/g,"&quot;");}

CUSTOM_RUN.pdfsign=runPdfSign;
CUSTOM_RUN.imglogo=runImgLogo;
CUSTOM_RUN.excelcompare=runExcelCompare;
CUSTOM_RUN.videoresize=runVideoResize;
CUSTOM_RUN.audioconvert=runAudioConvert;
