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
      sc.async=true;sc.onload=function(){resolve();};
      sc.onerror=function(){tsScriptPromise=null;reject(new Error("turnstile-load"));};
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
function aiPost(prompt){
  return getTurnstileToken().then(function(token){
    return fetch(AI_ENDPOINT,{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({prompt:prompt,turnstileToken:token})
    });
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
function runAi(v){
  var tool=current;
  var prompt=tool.aiPrompt(v); /* throws Arabic validation errors */
  var startedId=tool.id;
  showResult('<div style="display:flex;align-items:center;gap:12px;font-weight:700">'
    +'<span class="spinner" aria-hidden="true"></span>'
    +L("جاري توليد الرد بالذكاء الاصطناعي… ممكن ياخد ثواني.","Generating your AI reply… this can take a few seconds.")
    +"</div>");
  $("copyBtn").style.display="none";$("dlResultBtn").style.display="none";$("shareBtn").style.display="none";
  var ctrl=(typeof AbortController!=="undefined")?new AbortController():null;
  var timer=ctrl?setTimeout(function(){ctrl.abort();},75000):null;
  function stillHere(){return current&&current.id===startedId;}
  aiPost(prompt).then(function(res){
    return res.text().then(function(body){
      var data=null;
      try{data=JSON.parse(body);}catch(e){}
      if(!stillHere())return;
      if(!res.ok){showError(aiFail(res.status,data&&(data.error||data.message)));return;}
      var text=data&&typeof data.text==="string"?data.text.trim():"";
      if(!text){
        showError(L("خدمة الذكاء الاصطناعي رجّعت رد فاضي. جرّب تاني، ولو استمرت المشكلة استنى شوية.",
                    "The AI service returned an empty reply. Please try again shortly."));
        return;
      }
      showResult('<div class="out-text">'+formatAiText(text)+"</div>"
        +note(L("الرد مولّد بالذكاء الاصطناعي وممكن يغلط — راجعه قبل ما تعتمد عليه في قرار مهم.",
                "AI-generated reply — it can make mistakes, so review it before relying on it.")));
    });
  }).catch(function(err){
    if(!stillHere())return;
    if(err&&err.name==="AbortError")
      showError(L("خدمة الذكاء الاصطناعي أخدت وقت طويل ومردّتش. جرّب تاني، ولو النص طويل قصّره شوية.",
                  "The AI service took too long to reply. Try again, or shorten your text."));
    else
      showError(L("مش قادرين نوصل لخدمة الذكاء الاصطناعي دلوقتي. تأكد من اتصالك بالإنترنت وجرّب تاني، ولو المشكلة استمرت ممكن تكون الحصة اليومية خلصت — جرّب بكرة.",
                  "Could not reach the AI service. Check your connection and try again; if it persists, today's quota may be used up."));
  }).then(function(){if(timer)clearTimeout(timer);});
}


CUSTOM_RUN.ai=runAi;
