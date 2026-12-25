/* ---------- AI tools runner ---------- */
var AI_ENDPOINT="https://islamalqaisar-ai.es349711.workers.dev";
function formatAiText(text){
  return esc(String(text).trim())
    .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
    .replace(/^#{1,4}\s+(.+)$/gm,"<strong>$1</strong>");
}
function aiFail(status,serverMsg){
  var m=String(serverMsg||"");
  if(status===429&&/[\u0600-\u06FF]/.test(m)) return m;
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
  fetch(AI_ENDPOINT,{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({prompt:prompt}),
    signal:ctrl?ctrl.signal:undefined
  }).then(function(res){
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
