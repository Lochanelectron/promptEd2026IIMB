/* Oog way's business — accessible narration and optional Supabase progress sync. */
(() => {
"use strict";
const synth = window.speechSynthesis;
let spoken = null, speechGeneration = 0;
// Use a fresh preference key so the new narrator is selected by default.
const voicePref = "oog-wise-mentor-voice-v2";
function savedVoice(){try{return localStorage.getItem(voicePref)||""}catch{return ""}}
function voices(){return synth ? synth.getVoices().filter(v=>/^en(?:[-_]|$)/i.test(v.lang)) : []}
const mentorNames=/\b(Thomas|Arthur|Daniel|George|Guy|Ryan|Davis|Andrew|Brian|Eric|Christopher|Steffan|William|Graham|Oliver|Alex|Fred|David|Mark|Aaron|Rishi|Prabhat|Ravi|James|Matthew|Roger|Richard|Peter|Tom)\b/i;
const warmNames=/\b(Thomas|Arthur|Daniel|George|Guy|Ryan|Davis|Andrew|Brian|Graham|Richard|Peter)\b/i;
const highQuality=/\b(natural|neural|premium|enhanced|studio|wavenet)\b/i;
function voiceRank(v){
 const n=v.name||"",male=mentorNames.test(n)||/\bmale\b/i.test(n)&&!/\bfemale\b/i.test(n);
 return (male?60:0)+(warmNames.test(n)?14:0)+(highQuality.test(n)?45:0)+(/\b(online|google)\b/i.test(n)?8:0)+(/^en[-_]GB/i.test(v.lang)?5:0)+(/^en[-_]IN/i.test(v.lang)?3:0)+(v.default?1:0)-(/\b(compact|espeak|novelty|robot|whisper|bells)\b/i.test(n)?35:0)
}
function rankedVoices(){return voices().sort((a,b)=>voiceRank(b)-voiceRank(a))}
function chooseVoice(){const all=rankedVoices();return all.find(v=>v.voiceURI===savedVoice())||all[0]}
function voiceProfile(v){
 // Excessive downward pitch shifting makes conventional synthetic voices sound hollow.
 const natural=v&&highQuality.test(v.name||"");
 const knownMale=v&&mentorNames.test(v.name||"");
 return {rate:natural?.84:.79,pitch:natural?.88:knownMale?.77:.72,volume:.92};
}
function statusAudio(t){document.querySelectorAll(".audio-status").forEach(e=>e.textContent=t)}
function stopSpeech(){speechGeneration++;if(synth)synth.cancel();spoken=null;statusAudio("")}
function narrate(text){
 if(!synth||!window.SpeechSynthesisUtterance){statusAudio("Read aloud is not supported on this browser.");return}
 stopSpeech();const token=speechGeneration;
 const clean=String(text).replace(/₹\s*([\d,.]+)/g,"$1 rupees").replace(/\bCAC\b/g,"customer acquisition cost").replace(/\bINR\b/g,"Indian rupees").replace(/\bUSD\b/g,"US dollars").replace(/÷/g," divided by ").replace(/×/g," times ").replace(/−/g," minus ").replace(/%/g," percent ");
 const u=new SpeechSynthesisUtterance(clean);const v=chooseVoice();if(v){u.voice=v;u.lang=v.lang}else u.lang="en-GB";const profile=voiceProfile(v);u.rate=profile.rate;u.pitch=profile.pitch;u.volume=profile.volume;
 spoken=u;u.onstart=()=>{if(token===speechGeneration)statusAudio("Reading aloud…")};u.onend=()=>{if(token===speechGeneration){spoken=null;statusAudio("Finished reading.")}};u.onerror=e=>{if(token===speechGeneration){spoken=null;statusAudio(e.error==="canceled"||e.error==="interrupted"?"Stopped.":"Audio unavailable. Try another voice or browser.")}};
 try{synth.speak(u)}catch{statusAudio("Unable to start audio.")}
}
function refreshVoices(){document.querySelectorAll(".voice-select").forEach(sel=>{const existing=savedVoice();sel.replaceChildren(new Option("Wise elder · "+(rankedVoices()[0]?.name||"automatic"),""));rankedVoices().forEach(v=>sel.add(new Option(v.name+" · "+v.lang,v.voiceURI)));sel.value=Array.from(sel.options).some(o=>o.value===existing)?existing:""})}
if(synth)synth.addEventListener("voiceschanged",refreshVoices);
function audioControls(target,label,textFn){if(!target||!synth||target.querySelector(".extra-toolbar"))return;const bar=document.createElement("div");bar.className="extra-toolbar";
 const read=document.createElement("button");read.type="button";read.className="secondary";read.textContent="🔊 "+label;read.onclick=()=>narrate(textFn());
 const stop=document.createElement("button");stop.type="button";stop.className="secondary";stop.textContent="■ Stop";stop.onclick=stopSpeech;
 const sel=document.createElement("select");sel.className="voice-select";sel.setAttribute("aria-label","Narration voice");sel.onchange=()=>{try{localStorage.setItem(voicePref,sel.value)}catch{}};
 const status=document.createElement("span");status.className="audio-status";status.setAttribute("role","status");const preview=document.createElement("button");preview.type="button";preview.className="secondary";preview.textContent="Preview voice";preview.onclick=()=>narrate("Patience, young manager. A great decision begins with a little wisdom. Take your time, and think carefully.");bar.append(read,stop,sel,preview,status);const heading=target.querySelector("h1,h2,h3");if(heading)heading.after(bar);else target.prepend(bar);refreshVoices();
}
const originalOpen=openLesson;openLesson=function(id){stopSpeech();originalOpen(id);const l=lessons.find(x=>x.id===id);audioControls(app.querySelector(".card"),"Read lesson",()=>[l.title,"Learning objective. "+l.goal,"Core concept. "+l.concept,"Worked example. "+l.example].join(". "))};
const originalQuestion=renderQuestion;renderQuestion=function(){stopSpeech();originalQuestion();const x=session.items[session.pos];audioControls(app.querySelector(".card"),"Read question",()=>x.q[0]+". "+x.q[1].map((a,i)=>"Option "+String.fromCharCode(65+i)+". "+a).join(". "))};
const originalNum=numericRender;numericRender=function(){stopSpeech();originalNum();const x=numericItems[numIndex];audioControls(app.querySelector(".card"),"Read question",()=>x.q+" "+x.unit)};
const originalGuide=unitGuide;unitGuide=function(id){stopSpeech();originalGuide(id);const c=courses.find(x=>x.id===id);audioControls(app.querySelector(".card"),"Read guidebook",()=>c.name+". "+c.lessons.map(l=>l.title+". "+l.concept+". "+l.example).join(". "))};
const originalFlash=flashcards;flashcards=function(){stopSpeech();originalFlash();const l=lessons[flashIndex];audioControls(app.querySelector(".flash"),"Read flashcard",()=>l.title+". "+(flashRevealed?l.concept+". "+l.example:"Recall the concept before revealing it."))};
const originalAnswer=answer;answer=function(i){stopSpeech();originalAnswer(i);const feedback=app.querySelector("#response .feedback");if(feedback){audioControls(feedback,"Read feedback",()=>feedback.querySelector("strong").textContent+". "+feedback.querySelector("p").textContent)}};
const originalGo=go;go=function(p){stopSpeech();originalGo(p)};
const originalNext=nextQuestion;nextQuestion=function(){stopSpeech();originalNext()};
const originalNumericNext=numericNext;numericNext=function(){stopSpeech();originalNumericNext()};
const originalSubject=subject;subject=function(id){stopSpeech();originalSubject(id)};
const mascotPanel=document.getElementById("mascot-panel");if(mascotPanel&&synth){const b=document.createElement("button");b.className="secondary";b.textContent="🔊 Hear wisdom";b.onclick=()=>narrate(mascotMessage);mascotPanel.querySelector(".mascot-actions").appendChild(b)}
// Account state is kept apart from guest data. Server-side RLS enforces ownership.
const cfg=window.OOG_AUTH_CONFIG||{};
let client=null, user=null, revision=null, dirty=false, saving=false, ready=false, failedLoad=false, authEpoch=0, timer=0, conflict=false, authBusy=false, accountNotice="";
const guestReset=resetProgress;
function validProgress(x){return x&&x.records&&typeof x.records==="object"&&!Array.isArray(x.records)&&Array.isArray(x.days)&&Number.isFinite(x.caseCount)}
const entry=document.createElement("div");entry.className="account-entry";entry.innerHTML='<span class="sync-label" id="oog-sync" role="status">Guest · progress not saved</span><button class="secondary" id="oog-account">Sign in</button>';document.querySelector("header").appendChild(entry);
const dialog=document.createElement("dialog");dialog.className="account-panel";dialog.innerHTML='<div class="row"><h2>Your learning account</h2><button type="button" class="secondary" id="oog-close" aria-label="Close account dialog">×</button></div><p class="sub">Sign in by email to keep your learning progress across devices. No password needed.</p><div id="oog-notice" class="notice" role="status" hidden></div><form id="oog-form"><label for="oog-email">Email address</label><input type="email" autocomplete="email" id="oog-email" required placeholder="you@example.com"><button type="submit">Email me a sign-in link</button></form><div id="oog-user" hidden><p id="oog-identity"></p><p class="sub">Your progress includes quiz attempts, mastery, review dates, study days and simulation count. It is personal practice data, not a verified grade.</p><button id="oog-retry" class="secondary" type="button">Retry sync</button> <button id="oog-load" class="secondary" type="button">Load cloud copy</button> <button id="oog-export" class="secondary" type="button">Export progress</button> <button id="oog-out" type="button">Sign out</button></div><p class="sub">On shared devices, sign out when finished. Guest progress lasts only until this page is closed or refreshed.</p>';document.body.append(dialog);
const block=document.createElement("div");block.className="account-blocking";block.hidden=true;block.innerHTML='<div role="status">Loading your personal learning progress…</div>';document.body.append(block);
const $=id=>document.getElementById(id);
function notice(s){accountNotice=s;const n=$("oog-notice");n.hidden=!s;n.textContent=s}
function label(s){$("oog-sync").textContent=s}
function showAccount(){$("oog-form").hidden=!!user||!client;$("oog-user").hidden=!user;$("oog-identity").textContent=user?.email||"Signed in";$("oog-account").textContent=user?"Account":"Sign in";if(!client)notice("Cloud login is not available right now. Guest learning is still available.");else if(!accountNotice&&user)notice(ready?"Your account is connected.":"Progress is not loaded yet.");if(!dialog.open)dialog.showModal()}
$("oog-account").onclick=showAccount;$("oog-close").onclick=()=>dialog.close();
$("oog-form").addEventListener("submit",async e=>{e.preventDefault();if(!client||authBusy)return;authBusy=true;const b=e.currentTarget.querySelector("button");b.disabled=true;try{const email=$("oog-email").value.trim();const {error}=await client.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+location.pathname}});if(error)throw error;notice("Check your inbox for a secure sign-in link. Open it to return to the app.")}catch(e){notice("Could not send the link: "+(e.message||"Please retry."))}finally{b.disabled=false;authBusy=false}});
function syncError(s){label("Not synced");notice(s)}
function schedule(){clearTimeout(timer);if(user&&ready&&!conflict)timer=setTimeout(()=>flush(),350)}
persist=function(){const day=new Date().toLocaleDateString("en-CA");if(!state.days.includes(day))state.days.push(day);if(!user)return;dirty=true;label("Saving…");schedule()};
resetProgress=function(){if(!user){guestReset();return}if(!ready){showAccount();return}if(confirm("Reset all progress for this signed-in account, including the cloud copy?")){state=fresh();dirty=true;schedule();go("progress")}};
async function flush(){if(!user||!client||!ready||conflict)return !dirty;if(saving)return false;if(!dirty)return true;
 const id=user.id,epoch=authEpoch,snapshot=JSON.parse(JSON.stringify(state)),prior=revision;saving=true;dirty=false;
 try{let res;if(prior===null){res=await client.from("learning_progress").insert({user_id:id,progress:snapshot,revision:1}).select("revision").single()}else{res=await client.from("learning_progress").update({progress:snapshot,revision:prior+1,updated_at:new Date().toISOString()}).eq("user_id",id).eq("revision",prior).select("revision").maybeSingle()}
 if(epoch!==authEpoch)return false;if(res.error){if(res.error.code==="23505")conflict=true;throw res.error}if(!res.data){conflict=true;throw new Error("Progress changed on another device.")}
 revision=res.data.revision;label(dirty?"Saving…":"Cloud synced");notice("");return !dirty
 }catch(e){if(epoch===authEpoch){dirty=true;syncError(conflict?"Another device changed this account. Export your current work, then use Load cloud copy to continue.":"Progress could not be saved. Retry sync before closing this page.")}return false}
 finally{if(epoch===authEpoch){saving=false;if(dirty&&!conflict&&accountNotice==="")schedule()}}
}
async function loadCloud(){if(!user||!client)return;const id=user.id,epoch=authEpoch;block.hidden=false;label("Loading…");ready=false;failedLoad=false;try{const {data,error}=await client.from("learning_progress").select("progress,revision").eq("user_id",id).maybeSingle();if(epoch!==authEpoch)return;if(error)throw error;if(data&&!validProgress(data.progress))throw new Error("Invalid progress data");state=data?data.progress:fresh();revision=data?data.revision:null;dirty=false;conflict=false;ready=true;label(data?"Cloud synced":"Account ready");notice("");enterLearning();if(entered&&cover.hidden)go("learn")}catch(e){if(epoch===authEpoch){failedLoad=true;syncError("Could not load account progress. Retry from Account before studying.");app.innerHTML='<div class="card"><h2>Progress unavailable</h2><p>Open Account to retry or sign out. Guest mode remains available after signing out.</p><button onclick="document.getElementById(&quot;oog-account&quot;).click()">Account</button></div>'}}finally{if(epoch===authEpoch){block.hidden=true;if(failedLoad)showAccount()}}}
async function changeUser(next){welcomeReady();if(next?.id===user?.id)return;const wasSignedIn=!!user;window.dispatchEvent(new Event("oog-account-change"));authEpoch++;clearTimeout(timer);user=next||null;revision=null;dirty=false;saving=false;ready=false;conflict=false;notice("");session=null;stopSpeech();$("oog-account").textContent=user?"Account":"Sign in";if(!user){state=fresh();block.hidden=true;label("Guest · progress not saved");if(wasSignedIn)returnWelcome();return}state=fresh();dialog.close();await loadCloud()}
$("oog-retry").onclick=async()=>{if(!ready)await loadCloud();else await flush();showAccount()};
$("oog-load").onclick=async()=>{if(saving){notice("A save is in progress. Try again.");return}if(dirty&&!confirm("Discard unsynced changes on this device and load the cloud copy? Export first if you want a backup."))return;await loadCloud();showAccount()};

$("oog-export").onclick=()=>exportProgress();
$("oog-out").onclick=async()=>{if(!client)return;if(saving||dirty){if(saving||!(await flush())){notice("Unsynced changes remain. Retry, or export and load the cloud copy before signing out.");return}}const {error}=await client.auth.signOut();if(error)notice("Sign-out failed. Please try again.");else dialog.close()};
window.addEventListener("beforeunload",e=>{if(user&&(dirty||saving)){e.preventDefault();e.returnValue=""}});
window.addEventListener("online",()=>{if(user&&dirty)schedule()});
async function init(){if(!cfg.url||!cfg.publishableKey){welcomeReady("Account setup is unavailable. Guest mode works.");return}try{
 const lib=await import("https://esm.sh/@supabase/supabase-js@2.49.4?bundle");client=lib.createClient(cfg.url,cfg.publishableKey);
 client.auth.onAuthStateChange((_event,s)=>{setTimeout(()=>changeUser(s?.user||null),0)});setTimeout(()=>{if(!authResolved)welcomeReady("Account check is taking longer than expected.")},8000);
 }catch(e){client=null;label("Guest · account unavailable");notice("Account service unavailable. Guest learning still works.");welcomeReady("Account service unavailable. Guest mode works.")}}

const reduced=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let entered=false, authResolved=false, welcomeAnimation=null, observer=null, guestSelected=false;
const cover=document.createElement("section");cover.className="welcome-screen";cover.id="oog-welcome";cover.setAttribute("aria-labelledby","welcome-title");cover.innerHTML='<div class="welcome-scenery" aria-hidden="true"><svg class="welcome-hills" viewBox="0 0 1200 280" preserveAspectRatio="none"><path fill="#50132b" d="M0 170Q120 30 270 160T530 120T790 155T1200 80V280H0Z"/><path fill="#3c1025" d="M0 220Q180 140 350 205T670 180T980 220T1200 165V280H0Z"/></svg></div><div class="welcome-inner"><div class="welcome-content"><div class="welcome-brand welcome-reveal" style="--reveal-delay:.1s">✦ THE BUSINESS WISDOM ACADEMY</div><h1 class="welcome-title welcome-reveal" id="welcome-title" tabindex="-1" style="--reveal-delay:.2s">Oog way’s<span>business.</span></h1><p class="welcome-copy welcome-reveal" style="--reveal-delay:.35s">A little wisdom. A little practice. Become the manager you were meant to be.</p><div class="welcome-actions welcome-reveal" style="--reveal-delay:.5s"><button type="button" id="welcome-signin" disabled>Sign in to save your progress →</button><button type="button" class="guest" id="welcome-guest">Continue as guest</button><p class="welcome-note">Guest progress will not be saved after you leave or refresh.</p><div class="welcome-status" id="welcome-status" role="status">Checking account availability…</div></div></div><div class="welcome-art"><div class="welcome-moon"></div><div class="welcome-orbit"></div><div class="welcome-character welcome-reveal" style="--reveal-delay:.2s">'+oogwaySVG(true)+'</div><div class="welcome-quote welcome-reveal" style="--reveal-delay:.4s"><p>“A wise manager begins with a question.”</p><small>Master Oogway · Original study dialogue</small></div></div></div>';
document.body.prepend(cover);
const scene=cover.querySelector(".welcome-scenery");for(let i=0;i<13;i++){const petal=document.createElement("i");petal.className="welcome-petal";petal.style.cssText="--left:"+((i*37+9)%100)+"%;--top:"+((i*23+7)%90)+"%;--duration:"+(6+i%5)+"s;--delay:-"+(i%7)+"s";scene.append(petal)}
function appInert(value){[document.querySelector("header"),app,document.querySelector("footer"),document.querySelector(".mascot-dock")].filter(Boolean).forEach(n=>n.inert=value)}
appInert(true);
function welcomePlay(){if(reduced())return;if(window.gsap){const g=window.gsap;if(welcomeAnimation)welcomeAnimation.kill();welcomeAnimation=g.timeline({defaults:{ease:"power3.out"}});welcomeAnimation.fromTo(cover.querySelector(".welcome-moon"),{opacity:0,scale:.88},{opacity:.9,scale:1,duration:1.6,clearProps:"transform,opacity"},0).fromTo(cover.querySelectorAll(".welcome-content .welcome-reveal"),{opacity:0,y:24},{opacity:1,y:0,duration:.9,stagger:.15,clearProps:"transform,opacity"},.12).fromTo(cover.querySelector(".welcome-character"),{opacity:0,y:24,scale:.97},{opacity:1,y:0,scale:1,duration:1.4,clearProps:"transform,opacity"},.25).fromTo(cover.querySelector(".welcome-quote"),{opacity:0,y:10},{opacity:1,y:0,duration:.8,clearProps:"transform,opacity"},.7)}else cover.classList.add("welcome-fallback")}
function welcomeReady(message){authResolved=true;const sign=cover.querySelector("#welcome-signin");sign.disabled=false;cover.querySelector("#welcome-status").textContent=message||""}
function mainMotion(){if(observer){observer.disconnect();observer=null}if(!entered||reduced()||!window.gsap)return;const g=window.gsap;if("IntersectionObserver" in window){observer=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;observer.unobserve(entry.target);g.fromTo(entry.target,{opacity:.45,y:10},{opacity:1,y:0,duration:.58,ease:"power2.out",clearProps:"opacity,transform",overwrite:"auto"})}},{threshold:.13});app.querySelectorAll(".unit-banner,.trail-aside .card").forEach(n=>observer.observe(n))}const card=app.querySelector(".trail-mascot");if(card&&window.matchMedia("(hover:hover) and (pointer:fine)").matches){card.addEventListener("pointermove",ev=>{const b=card.getBoundingClientRect();card.style.setProperty("--mentor-x",((ev.clientX-b.left)/b.width-.5)*8+"px");card.style.setProperty("--mentor-y",((ev.clientY-b.top)/b.height-.5)*6+"px")});card.addEventListener("pointerleave",()=>{card.style.setProperty("--mentor-x","0px");card.style.setProperty("--mentor-y","0px")})}}
const motionGo=go;go=function(page){motionGo(page);mainMotion()};
function enterLearning(){if(entered)return;entered=true;if(welcomeAnimation)welcomeAnimation.kill();const finish=()=>{cover.hidden=true;cover.style.removeProperty("opacity");cover.inert=false;document.body.classList.remove("welcome-pending");appInert(false);go("learn");requestAnimationFrame(()=>{drawTrailConnectors();const title=app.querySelector("h1");if(title){title.tabIndex=-1;title.focus({preventScroll:true})}})};cover.inert=true;if(window.gsap&&!reduced())window.gsap.to(cover,{opacity:0,duration:.48,ease:"power2.inOut",onComplete:finish});else finish()}
function returnWelcome(){entered=false;guestSelected=false;cover.hidden=false;cover.inert=false;cover.style.removeProperty("opacity");document.body.classList.add("welcome-pending");appInert(true);welcomePlay()}
cover.querySelector("#welcome-signin").onclick=()=>showAccount();
cover.querySelector("#welcome-guest").onclick=()=>{if(user){showAccount();return}guestSelected=true;state=fresh();label("Guest · progress not saved");enterLearning()};
welcomePlay();

init();
})();
