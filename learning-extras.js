/* Oog way's business — accessible narration and optional Supabase progress sync. */
(() => {
"use strict";
const synth = window.speechSynthesis;
let spoken = null, speechGeneration = 0;
const voicePref = "oog-voice-uri";
function savedVoice(){try{return localStorage.getItem(voicePref)||""}catch{return ""}}
function voices(){return synth ? synth.getVoices().filter(v=>/^en(?:-|_)/i.test(v.lang)) : []}
function chooseVoice(){const all=voices();return all.find(v=>v.voiceURI===savedVoice())||all.find(v=>/Daniel|George|Arthur|David|Mark|Thomas/i.test(v.name))||all.find(v=>/^en[-_]IN/i.test(v.lang))||all[0]}
function statusAudio(t){document.querySelectorAll(".audio-status").forEach(e=>e.textContent=t)}
function stopSpeech(){speechGeneration++;if(synth)synth.cancel();spoken=null;statusAudio("")}
function narrate(text){
 if(!synth||!window.SpeechSynthesisUtterance){statusAudio("Read aloud is not supported on this browser.");return}
 stopSpeech();const token=speechGeneration;
 const clean=String(text).replace(/₹\s*([\d,.]+)/g,"$1 rupees").replace(/\bCAC\b/g,"customer acquisition cost").replace(/\bINR\b/g,"Indian rupees").replace(/\bUSD\b/g,"US dollars").replace(/÷/g," divided by ").replace(/×/g," times ").replace(/−/g," minus ").replace(/%/g," percent ");
 const u=new SpeechSynthesisUtterance(clean);const v=chooseVoice();if(v){u.voice=v;u.lang=v.lang}else u.lang="en-IN";u.rate=.87;u.pitch=.83;
 spoken=u;u.onstart=()=>{if(token===speechGeneration)statusAudio("Reading aloud…")};u.onend=()=>{if(token===speechGeneration){spoken=null;statusAudio("Finished reading.")}};u.onerror=e=>{if(token===speechGeneration){spoken=null;statusAudio(e.error==="canceled"||e.error==="interrupted"?"Stopped.":"Audio unavailable. Try another voice or browser.")}};
 try{synth.speak(u)}catch{statusAudio("Unable to start audio.")}
}
function refreshVoices(){document.querySelectorAll(".voice-select").forEach(sel=>{const existing=savedVoice();sel.replaceChildren(new Option("Mentor voice (automatic)",""));voices().forEach(v=>sel.add(new Option(v.name+" · "+v.lang,v.voiceURI)));sel.value=Array.from(sel.options).some(o=>o.value===existing)?existing:""})}
if(synth)synth.addEventListener("voiceschanged",refreshVoices);
function audioControls(target,label,textFn){if(!target||!synth||target.querySelector(".extra-toolbar"))return;const bar=document.createElement("div");bar.className="extra-toolbar";
 const read=document.createElement("button");read.type="button";read.className="secondary";read.textContent="🔊 "+label;read.onclick=()=>narrate(textFn());
 const stop=document.createElement("button");stop.type="button";stop.className="secondary";stop.textContent="■ Stop";stop.onclick=stopSpeech;
 const sel=document.createElement("select");sel.className="voice-select";sel.setAttribute("aria-label","Narration voice");sel.onchange=()=>{try{localStorage.setItem(voicePref,sel.value)}catch{}};
 const status=document.createElement("span");status.className="audio-status";status.setAttribute("role","status");bar.append(read,stop,sel,status);const heading=target.querySelector("h1,h2,h3");if(heading)heading.after(bar);else target.prepend(bar);refreshVoices();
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
const guestPersist=persist, guestReset=resetProgress;
function readGuest(){try{const x=JSON.parse(localStorage.getItem(key));if(x&&x.records&&Array.isArray(x.days))return x}catch{}return fresh()}
function validProgress(x){return x&&x.records&&typeof x.records==="object"&&!Array.isArray(x.records)&&Array.isArray(x.days)&&Number.isFinite(x.caseCount)}
const entry=document.createElement("div");entry.className="account-entry";entry.innerHTML='<span class="sync-label" id="oog-sync" role="status">Guest · local progress</span><button class="secondary" id="oog-account">Sign in</button>';document.querySelector("header").appendChild(entry);
const dialog=document.createElement("dialog");dialog.className="account-panel";dialog.innerHTML='<div class="row"><h2>Your learning account</h2><button type="button" class="secondary" id="oog-close" aria-label="Close account dialog">×</button></div><p class="sub">Sign in by email to keep your learning progress across devices. No password needed.</p><div id="oog-notice" class="notice" role="status" hidden></div><form id="oog-form"><label for="oog-email">Email address</label><input type="email" autocomplete="email" id="oog-email" required placeholder="you@example.com"><button type="submit">Email me a sign-in link</button></form><div id="oog-user" hidden><p id="oog-identity"></p><p class="sub">Your progress includes quiz attempts, mastery, review dates, study days and simulation count. It is personal practice data, not a verified grade.</p><button id="oog-retry" class="secondary" type="button">Retry sync</button> <button id="oog-load" class="secondary" type="button">Load cloud copy</button> <button id="oog-import" class="secondary" type="button">Import guest progress</button> <button id="oog-export" class="secondary" type="button">Export progress</button> <button id="oog-out" type="button">Sign out</button></div><p class="sub">On shared devices, sign out when finished. Guest data is stored separately in this browser.</p>';document.body.append(dialog);
const block=document.createElement("div");block.className="account-blocking";block.hidden=true;block.innerHTML='<div role="status">Loading your personal learning progress…</div>';document.body.append(block);
const $=id=>document.getElementById(id);
function notice(s){accountNotice=s;const n=$("oog-notice");n.hidden=!s;n.textContent=s}
function label(s){$("oog-sync").textContent=s}
function showAccount(){$("oog-form").hidden=!!user||!client;$("oog-user").hidden=!user;$("oog-identity").textContent=user?.email||"Signed in";$("oog-import").hidden=revision!==null||!ready||dirty||!user;$("oog-account").textContent=user?"Account":"Sign in";if(!client)notice("Cloud login is not configured yet. Guest learning is still available.");else if(!accountNotice&&user)notice(ready?"Your account is connected.":"Progress is not loaded yet.");if(!dialog.open)dialog.showModal()}
$("oog-account").onclick=showAccount;$("oog-close").onclick=()=>dialog.close();
$("oog-form").addEventListener("submit",async e=>{e.preventDefault();if(!client||authBusy)return;authBusy=true;const b=e.currentTarget.querySelector("button");b.disabled=true;try{const email=$("oog-email").value.trim();const {error}=await client.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+location.pathname}});if(error)throw error;notice("Check your inbox for a secure sign-in link. Open it to return to the app.")}catch(e){notice("Could not send the link: "+(e.message||"Please retry."))}finally{b.disabled=false;authBusy=false}});
function syncError(s){label("Not synced");notice(s)}
function schedule(){clearTimeout(timer);if(user&&ready&&!conflict)timer=setTimeout(()=>flush(),350)}
persist=function(){if(!user){guestPersist();return}const day=new Date().toLocaleDateString("en-CA");if(!state.days.includes(day))state.days.push(day);dirty=true;label("Saving…");schedule()};
resetProgress=function(){if(!user){guestReset();return}if(!ready){showAccount();return}if(confirm("Reset all progress for this signed-in account, including the cloud copy?")){state=fresh();dirty=true;schedule();go("progress")}};
async function flush(){if(!user||!client||!ready||conflict)return !dirty;if(saving)return false;if(!dirty)return true;
 const id=user.id,epoch=authEpoch,snapshot=JSON.parse(JSON.stringify(state)),prior=revision;saving=true;dirty=false;
 try{let res;if(prior===null){res=await client.from("learning_progress").insert({user_id:id,progress:snapshot,revision:1}).select("revision").single()}else{res=await client.from("learning_progress").update({progress:snapshot,revision:prior+1,updated_at:new Date().toISOString()}).eq("user_id",id).eq("revision",prior).select("revision").maybeSingle()}
 if(epoch!==authEpoch)return false;if(res.error){if(res.error.code==="23505")conflict=true;throw res.error}if(!res.data){conflict=true;throw new Error("Progress changed on another device.")}
 revision=res.data.revision;label(dirty?"Saving…":"Cloud synced");notice("");return !dirty
 }catch(e){if(epoch===authEpoch){dirty=true;syncError(conflict?"Another device changed this account. Export your current work, then use Load cloud copy to continue.":"Progress could not be saved. Retry sync before closing this page.")}return false}
 finally{if(epoch===authEpoch){saving=false;if(dirty&&!conflict&&accountNotice==="")schedule()}}
}
async function loadCloud(){if(!user||!client)return;const id=user.id,epoch=authEpoch;block.hidden=false;label("Loading…");ready=false;failedLoad=false;try{const {data,error}=await client.from("learning_progress").select("progress,revision").eq("user_id",id).maybeSingle();if(epoch!==authEpoch)return;if(error)throw error;if(data&&!validProgress(data.progress))throw new Error("Invalid progress data");state=data?data.progress:fresh();revision=data?data.revision:null;dirty=false;conflict=false;ready=true;label(data?"Cloud synced":"Account ready");notice("");go("learn")}catch(e){if(epoch===authEpoch){failedLoad=true;syncError("Could not load account progress. Retry from Account before studying.");app.innerHTML='<div class="card"><h2>Progress unavailable</h2><p>Open Account to retry or sign out. Guest data remains separate.</p><button onclick="document.getElementById(&quot;oog-account&quot;).click()">Account</button></div>'}}finally{if(epoch===authEpoch){block.hidden=true;if(failedLoad)showAccount()}}}
async function changeUser(next){if(next?.id===user?.id)return;authEpoch++;clearTimeout(timer);user=next||null;revision=null;dirty=false;saving=false;ready=false;conflict=false;notice("");session=null;stopSpeech();$("oog-account").textContent=user?"Account":"Sign in";if(!user){state=readGuest();block.hidden=true;label("Guest · local progress");go("learn");return}state=fresh();dialog.close();await loadCloud()}
$("oog-retry").onclick=async()=>{if(!ready)await loadCloud();else await flush();showAccount()};
$("oog-load").onclick=async()=>{if(saving){notice("A save is in progress. Try again.");return}if(dirty&&!confirm("Discard unsynced changes on this device and load the cloud copy? Export first if you want a backup."))return;await loadCloud();showAccount()};
$("oog-import").onclick=async()=>{if(!user||!ready||revision!==null||dirty||saving)return;const g=readGuest();if(!Object.keys(g.records).length&&!g.days.length&&!g.caseCount){notice("No guest progress to import.");return}if(!confirm("Import the guest progress from this browser into this account? Only continue if it is yours."))return;state=g;dirty=true;await flush();go("learn");showAccount()};
$("oog-export").onclick=()=>exportProgress();
$("oog-out").onclick=async()=>{if(!client)return;if(saving||dirty){if(saving||!(await flush())){notice("Unsynced changes remain. Retry, or export and load the cloud copy before signing out.");return}}const {error}=await client.auth.signOut();if(error)notice("Sign-out failed. Please try again.");else dialog.close()};
window.addEventListener("beforeunload",e=>{if(user&&(dirty||saving)){e.preventDefault();e.returnValue=""}});
window.addEventListener("online",()=>{if(user&&dirty)schedule()});
async function init(){if(!cfg.url||!cfg.publishableKey)return;try{
 const lib=await import("https://esm.sh/@supabase/supabase-js@2.49.4?bundle");client=lib.createClient(cfg.url,cfg.publishableKey);
 client.auth.onAuthStateChange((_event,s)=>{setTimeout(()=>changeUser(s?.user||null),0)});
 }catch(e){client=null;label("Guest · account unavailable");notice("Account service unavailable. Guest learning still works.")}}
init();
})();
