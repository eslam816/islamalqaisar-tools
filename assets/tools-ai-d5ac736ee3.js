/* ---------- AI tools runner ---------- */
var AI_ENDPOINT="https://islamalqaisar-ai.es349711.workers.dev";
/* ---------- Cloudflare Turnstile (حماية حصة AI من البوتات) ---------- */
var TURNSTILE_SITE_KEY="0x4AAAAAAHA_COewDy2izvlv";
var tsWidgetId=null,tsScriptPromise=null,tsQueue=Promise.resolve();
function loadTurnstileScript(){
  if(window.turnstile)return Promise.resolve();
  if(!tsScriptPromise){
    tsScriptPromise=new Promise(function(resolve,reject){
      var sc=document.createElement("script");
      sc.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      sc.async=true;
      var tto=setTimeout(function(){tsScriptPromise=null;reject(new Error("turnstile-load"));},20000);
      sc.onload=function(){clearTimeout(tto);resolve();};
      sc.onerror=function(){clearTimeout(tto);tsScriptPromise=null;reject(new Error("turnstile-load"));};
      document.head.appendChild(sc);
    });
  }
  return tsScriptPromise;
}
function getTurnstileToken(){
  var run=function(){
    return loadTurnstileScript().then(function(){
      return new Promise(function(resolve,reject){
        var box=document.getElementById("aiTurnstileBox");
        if(!box){
          box=document.createElement("div");box.id="aiTurnstileBox";
          box.style.cssText="position:fixed;inset-inline:0;bottom:16px;z-index:9999;display:flex;justify-content:center;pointer-events:none";
          document.body.appendChild(box);
        }
        var settled=false;
        var timer=setTimeout(function(){finish(new Error("turnstile-timeout"));},90000);
        function finish(err,token){
          if(settled)return;settled=true;clearTimeout(timer);
          box.style.display="none";
          try{if(tsWidgetId!==null)window.turnstile.reset(tsWidgetId);}catch(e){}
          if(err)reject(err);else resolve(token);
        }
        box.style.display="flex";
        if(tsWidgetId===null){
          tsWidgetId=window.turnstile.render(box,{
            sitekey:TURNSTILE_SITE_KEY,
            appearance:"interaction-only",
            execution:"execute",
            callback:function(token){finish(null,token);},
            "error-callback":function(){finish(new Error("turnstile-error"));},
            "expired-callback":function(){finish(new Error("turnstile-expired"));}
          });
        }else{
          /* إعادة ربط الـcallbacks لهذا الطلب */
          window.turnstile.remove(tsWidgetId);tsWidgetId=null;
          tsWidgetId=window.turnstile.render(box,{
            sitekey:TURNSTILE_SITE_KEY,
            appearance:"interaction-only",
            execution:"execute",
            callback:function(token){finish(null,token);},
            "error-callback":function(){finish(new Error("turnstile-error"));},
            "expired-callback":function(){finish(new Error("turnstile-expired"));}
          });
        }
        window.turnstile.execute(tsWidgetId);
      });
    });
  };
  var result=tsQueue.then(run,run);
  tsQueue=result.then(function(){},function(){});
  return result;
}
function aiPost(prompt,signal){
  /* Same endpoint/body contract as before; signal is optional and only
     lets the caller stop waiting (timeout/cancel) on this device. */
  if(signal&&signal.aborted){
    var aborted=new Error("aborted");aborted.name="AbortError";
    return Promise.reject(aborted);
  }
  return getTurnstileToken().then(function(token){
    var opts={
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({prompt:prompt,turnstileToken:token})
    };
    if(signal)opts.signal=signal;
    return fetch(AI_ENDPOINT,opts);
  });
}
function formatAiText(text){
  return esc(String(text).trim())
    .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
    .replace(/^#{1,4}\s+(.+)$/gm,"<strong>$1</strong>");
}
function aiFail(status,serverMsg){
  var m=String(serverMsg||"");
  if((status===429||status===403)&&/[\u0600-\u06FF]/.test(m)) return m;
  if(status===429||/quota|rate.?limit|exhaust|too many|حصة|الحد اليومي/i.test(m))
    return L("خلصت الحصة اليومية المجانية لخدمة الذكاء الاصطناعي. جرّب تاني بكرة، وباقي أدوات الموقع شغالة عادي.",
             "Today's free AI quota is used up. Please try again tomorrow — all other tools still work.");
  if(status>=500)
    return L("خدمة الذكاء الاصطناعي مش متاحة دلوقتي (خطأ "+status+"). استنى شوية وجرّب تاني.",
             "The AI service is unavailable right now (error "+status+"). Please wait a bit and try again.");
  return L("حصلت مشكلة في خدمة الذكاء الاصطناعي (خطأ "+status+"). جرّب تاني بعد شوية.",
           "Something went wrong with the AI service (error "+status+"). Please try again shortly.");
}
function aiCountWords(text){
  var s=String(text||"").trim();
  return s?s.split(/\s+/).length:0;
}
function aiHideGlobalResultBtns(){
  ["copyBtn","dlResultBtn","shareBtn"].forEach(function(id){
    var el=$(id);if(el)el.style.display="none";
  });
  if(typeof setBusy==="function")setBusy(false);
}
function aiErrorCard(msg,v){
  /* Honest error in the result area, with a real retry using the exact
     same inputs (no need to retype anything). */
  showResult('<div class="note" role="alert"><b>'
    +L("⚠️ ما قدرناش نجيب الرد","⚠️ We could not get a reply")
    +"</b><br>"+esc(msg)+"</div>"
    +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">'
    +'<button type="button" class="btn" id="aiRetryBtn">'
    +L("جرّب تاني بنفس المدخلات","Retry with the same inputs")+"</button></div>");
  aiHideGlobalResultBtns();
  var btn=$("aiRetryBtn");
  if(btn)btn.addEventListener("click",function(){runAi(v);});
}
function aiShowEditableResult(text,v,tool){
  /* Straight-to-result: the reply lands in an editable textarea, already
     applied — copy/download/regenerate read the edited text live. */
  var lineCount=text.split("\n").length;
  var rowsCount=Math.min(18,Math.max(6,lineCount+2));
  showResult(
    '<div class="field wide"><label for="aiResultText">'
    +L("النتيجة جاهزة — عدّلها هنا مباشرة","Your result is ready — edit it right here")
    +'</label><textarea id="aiResultText" dir="auto" rows="'+rowsCount
    +'" style="width:100%">'+esc(text)+"</textarea></div>"
    +'<div class="note" id="aiResultCount" style="margin-top:8px"></div>'
    +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">'
    +'<button type="button" class="btn" id="aiCopyBtn">'+L("انسخ النتيجة","Copy result")+"</button>"
    +'<button type="button" class="btn ghost" id="aiDlBtn">'+L("نزّلها ملف نصي (.txt)","Download as text (.txt)")+"</button>"
    +'<button type="button" class="btn ghost" id="aiRegenBtn">'+L("إعادة توليد","Regenerate")+"</button>"
    +"</div>"
    +note(L("الرد مولّد بالذكاء الاصطناعي وممكن يغلط — راجعه وعدّله قبل ما تعتمد عليه في قرار مهم. إعادة التوليد بتطلب رد جديد بنفس المدخلات وبتستهلك من الحصة اليومية.",
            "AI-generated reply — it can make mistakes, so review and edit it before relying on it. Regenerate requests a new reply with the same inputs and uses daily quota.")));
  aiHideGlobalResultBtns();
  var ta=$("aiResultText");if(!ta)return;
  var countEl=$("aiResultCount");
  function syncCount(){
    if(countEl)countEl.textContent=L("عدد الكلمات: ","Words: ")+fmt(aiCountWords(ta.value))
      +" · "+L("الحروف: ","Characters: ")+fmt(ta.value.length);
    try{lastResultText=ta.value;}catch(e){}
  }
  ta.addEventListener("input",syncCount);
  syncCount();
  var copyBtn=$("aiCopyBtn");
  if(copyBtn)copyBtn.addEventListener("click",function(){
    if(!ta.value.trim()){toast(L("النتيجة فاضية، مفيش حاجة تتنسخ.","The result is empty — nothing to copy."));return;}
    copyText(ta.value,function(){toast(L("اتنسخت النتيجة ✓","Result copied ✓"));});
  });
  var dlBtn=$("aiDlBtn");
  if(dlBtn)dlBtn.addEventListener("click",function(){
    if(!ta.value.trim()){toast(L("النتيجة فاضية، مفيش حاجة تتنزّل.","The result is empty — nothing to download."));return;}
    var blob=new Blob([ta.value],{type:"text/plain;charset=utf-8"});
    var name=((tool&&tool.id)||"ai")+"-islam-alqaisar.txt";
    if(typeof downloadBlobSafe==="function")downloadBlobSafe(blob,name);
    else downloadBlob(blob,name);
  });
  var regenBtn=$("aiRegenBtn");
  if(regenBtn)regenBtn.addEventListener("click",function(){
    if(ta.value!==text&&!window.confirm(L(
      "عدّلت النتيجة، وإعادة التوليد هتستبدلها برد جديد. تكمل؟",
      "You edited the result; regenerating will replace it with a new reply. Continue?")))return;
    runAi(v);
  });
}
function runAi(v){
  var tool=current;
  var snapshot={};
  Object.keys(v||{}).forEach(function(k){snapshot[k]=v[k];});
  var prompt=tool.aiPrompt(snapshot); /* throws Arabic validation errors */
  var startedId=tool.id;
  var startedAt=Date.now();
  showResult('<div style="display:flex;align-items:center;gap:12px;font-weight:700">'
    +'<span class="spinner" aria-hidden="true"></span>'
    +"<span>"+L("جاري توليد الرد بالذكاء الاصطناعي… ممكن ياخد ثواني.","Generating your AI reply… this can take a few seconds.")
    +' <span id="aiElapsed" aria-live="polite"></span></span></div>'
    +note(L("الرد بيظهر مرة واحدة لما يخلص — مفيش كتابة مباشرة أثناء التوليد، فاستنى لحد ما يجهز.",
            "The reply appears all at once when it is ready — there is no live streaming, so please wait for it to finish."))
    +'<div style="margin-top:12px"><button type="button" class="btn ghost" id="aiCancelBtn">'
    +L("إلغاء الانتظار","Cancel waiting")+"</button></div>");
  ["copyBtn","dlResultBtn","shareBtn"].forEach(function(id){
    var el=$(id);if(el)el.style.display="none";
  });
  var ctrl=(typeof AbortController!=="undefined")?new AbortController():null;
  var cancelled=false,timedOut=false;
  var timer=ctrl?setTimeout(function(){timedOut=true;ctrl.abort();},75000):null;
  var tick=setInterval(function(){
    var el=$("aiElapsed");
    if(!el){clearInterval(tick);return;}
    var secs=Math.floor((Date.now()-startedAt)/1000);
    el.textContent="("+L("عدّى ","")+fmt(secs)+L(" ثانية","s elapsed")+")";
  },1000);
  function stillHere(){return current&&current.id===startedId;}
  var cancelBtn=$("aiCancelBtn");
  if(cancelBtn)cancelBtn.addEventListener("click",function(){
    cancelled=true;
    if(ctrl)ctrl.abort();
    aiErrorCard(L("ألغيت الانتظار، فمش هنعرض رد. الطلب ممكن يكون وصل لخدمة الذكاء الاصطناعي قبل الإلغاء. تقدر تجرّب تاني بنفس المدخلات.",
                  "You cancelled waiting, so no reply will be shown. The request may already have reached the AI service. You can retry with the same inputs."),snapshot);
  });
  aiPost(prompt,ctrl?ctrl.signal:null).then(function(res){
    return res.text().then(function(body){
      var data=null;
      try{data=JSON.parse(body);}catch(e){}
      if(cancelled||!stillHere())return;
      if(!res.ok){aiErrorCard(aiFail(res.status,data&&(data.error||data.message)),snapshot);return;}
      var text=data&&typeof data.text==="string"?data.text.trim():"";
      if(!text){
        aiErrorCard(L("خدمة الذكاء الاصطناعي رجّعت رد فاضي. جرّب تاني، ولو استمرت المشكلة استنى شوية.",
                    "The AI service returned an empty reply. Please try again shortly."),snapshot);
        return;
      }
      aiShowEditableResult(text,snapshot,tool);
    });
  }).catch(function(err){
    if(cancelled||!stillHere())return;
    if(timedOut||(err&&err.name==="AbortError"))
      aiErrorCard(L("خدمة الذكاء الاصطناعي أخدت وقت طويل ومردّتش. جرّب تاني، ولو النص طويل قصّره شوية.",
                  "The AI service took too long to reply. Try again, or shorten your text."),snapshot);
    else if(err&&/^turnstile-/.test(String(err.message||"")))
      aiErrorCard(L("التحقق الأمني ما كملش، فالطلب ما اتبعتش. جرّب تاني، ولو ظهر تحقق على الشاشة كمّله.",
                  "The security check did not complete, so the request was not sent. Try again and complete any check shown on screen."),snapshot);
    else
      aiErrorCard(L("مش قادرين نوصل لخدمة الذكاء الاصطناعي دلوقتي. تأكد من اتصالك بالإنترنت وجرّب تاني، ولو المشكلة استمرت ممكن تكون الحصة اليومية خلصت — جرّب بكرة.",
                  "Could not reach the AI service. Check your connection and try again; if it persists, today's quota may be used up."),snapshot);
  }).then(function(){
    if(timer)clearTimeout(timer);
    clearInterval(tick);
  });
}



CUSTOM_RUN.ai=runAi;
