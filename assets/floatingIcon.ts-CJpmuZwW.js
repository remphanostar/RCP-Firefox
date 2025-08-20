let l=null,a=null,L="",S=[],v={x:0,y:0},y=null,p=!1,f=!1,k=null;function N(){console.log("Initializing floating icon script"),x(),w();let o=!1;try{o=localStorage.getItem("rcp_highlight_feature_enabled")==="true",console.log("Feature state from localStorage:",o)}catch(t){console.warn("Could not read from localStorage",t)}browser.storage.local.get("textToPromptEnabled",t=>{f=t.textToPromptEnabled===!0,console.log("Text-to-prompt feature from storage:",f);try{localStorage.setItem("rcp_highlight_feature_enabled",f?"true":"false")}catch(s){console.warn("Could not save to localStorage",s)}f===!0?(console.log("Feature explicitly enabled - attaching selection listeners"),M()):(console.log("Feature disabled or undefined - ensuring complete cleanup"),x(),w(),c())}),setTimeout(()=>{f===void 0&&(console.log("Storage query timed out, falling back to localStorage value"),f=o,f||(x(),w()))},1e3),F(),document.addEventListener("mousemove",t=>{v={x:t.clientX,y:t.clientY}}),browser.runtime.sendMessage({action:"getFolders"},t=>{t&&t.folders&&(S=t.folders)});function c(){f===!1&&(console.log("Setting up mutation observer to catch any floating icons"),new MutationObserver(s=>{var d;for(const n of s)if(n.type==="childList"){const e=Array.from(n.addedNodes);for(const i of e)i instanceof HTMLElement&&(i.id==="rcp-floating-icon"||i.classList.contains("rcp-floating-icon")||i.querySelectorAll("#rcp-floating-icon, .rcp-floating-icon").length>0)&&(console.log("Found floating icon after feature disabled - removing"),i.id==="rcp-floating-icon"?(d=i.parentNode)==null||d.removeChild(i):i.querySelectorAll("#rcp-floating-icon, .rcp-floating-icon").forEach(u=>{var m;return(m=u.parentNode)==null?void 0:m.removeChild(u)}))}}).observe(document.body,{childList:!0,subtree:!0}))}browser.runtime.onMessage.addListener((t,s,d)=>{if(t.action==="foldersUpdated")browser.runtime.sendMessage({action:"getFolders"},n=>{n&&n.folders&&(S=n.folders)});else if(t.action==="themeChanged")p=t.isDarkMode,a&&a.style.display==="flex"&&C();else if(t.action==="textToPromptToggled"){const n=t.timestamp||new Date().getTime();console.log(`Received textToPromptToggled message (${n}): ${t.enabled}`),f=t.enabled===!0,console.log("Performing complete cleanup of floating icon feature"),x(),w(),a&&a.style.display==="flex"&&E();try{localStorage.setItem("rcp_highlight_feature_enabled",f?"true":"false"),sessionStorage.setItem("rcp_highlight_feature_disabled_timestamp",String(Date.now())),console.log("Saved feature state to storage:",f)}catch(e){console.warn("Could not save to storage",e)}f||c(),d({success:!0,newState:f,timestamp:n}),f?(console.log("Re-attaching selection listeners for enabled feature"),M(),D()):console.log("Feature disabled, skipping listener attachment")}}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{F(),a&&a.style.display==="flex"&&C()}),browser.runtime.sendMessage({action:"getTheme"},t=>{t&&t.hasOwnProperty("isDarkMode")&&(p=t.isDarkMode)}),A()}function M(){console.log("Attaching selection event listeners"),x(),k=function(){y!==null&&window.clearTimeout(y),y=window.setTimeout(D,200)},document.addEventListener("mouseup",B),document.addEventListener("keyup",B),document.addEventListener("selectionchange",k)}function x(){console.log("Detaching selection event listeners"),document.removeEventListener("mouseup",B),document.removeEventListener("keyup",B),k&&(document.removeEventListener("selectionchange",k),k=null),y!==null&&(window.clearTimeout(y),y=null),L=""}function F(){p=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches}function A(){const o=document.createElement("style");o.textContent=`
@keyframes rcp-fade-in {
from { opacity: 0; }
to { opacity: 1; }
}
@keyframes rcp-fade-out {
from { opacity: 1; }
to { opacity: 0; }
}
@keyframes rcp-spring-in {
0% { transform: scale(0.5) translateY(-20px); opacity: 0; }
60% { transform: scale(1.1); opacity: 1; }
80% { transform: scale(0.95); }
100% { transform: scale(1); }
}
@keyframes rcp-spin {
0% { transform: rotate(0deg) scale(0.5); opacity: 0; }
70% { transform: rotate(555deg) scale(1.1); opacity: 1; }
85% { transform: rotate(540deg) scale(0.95); }
100% { transform: rotate(540deg) scale(1.0); }
}
.rcp-error-field {
border-color: #EF4444 !important;
}
.rcp-error-message {
color: #EF4444;
font-size: 12px;
margin-top: 4px;
display: block;
}
.rcp-btn-primary {
background-color: #EF4444;
color: white;
border: none;
border-radius: 8px;
padding: 8px 16px;
font-size: 14px;
font-weight: 500;
cursor: pointer;
transition: all 0.2s ease;
}
.rcp-btn-primary:hover {
background-color: #DC2626;
}
.rcp-btn-secondary {
background-color: #E5E7EB;
color: #1F2937;
border: 1px solid #D1D5DB;
border-radius: 8px;
padding: 8px 16px;
font-size: 14px;
font-weight: 500;
cursor: pointer;
transition: all 0.2s ease;
}
.rcp-btn-secondary:hover {
background-color: #D1D5DB;
}
.rcp-input {
width: 100%;
padding: 8px 12px;
border: 1px solid #D1D5DB;
border-radius: 8px;
font-size: 14px;
box-sizing: border-box;
transition: border-color 0.2s ease;
background-color: white;
color: #1F2937;
}
.rcp-input:focus {
outline: none;
border-color: #EF4444;
box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}
.rcp-dark-mode .rcp-btn-primary {
background-color: #EF4444;
color: white;
}
.rcp-dark-mode .rcp-btn-primary:hover {
background-color: #DC2626;
}
.rcp-dark-mode .rcp-btn-secondary {
background-color: #333333;
border-color: #4B5563;
color: #D1D5DB;
}
.rcp-dark-mode .rcp-btn-secondary:hover {
background-color: #4B5563;
}
.rcp-dark-mode .rcp-input {
background-color: #202124;
border-color: #333333;
color: #E5E7EB;
}
.rcp-dark-mode .rcp-input::placeholder {
color: #9CA3AF;
}
.rcp-floating-svg {
filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
animation: rcp-spin 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
transform-origin: center;
width: 48px;
height: 48px;
}
`,document.head.appendChild(o)}function B(o){if(!f){b();return}y!==null&&window.clearTimeout(y),y=window.setTimeout(()=>{D()},200)}function D(){if(!f){b(),x();return}const o=window.getSelection();if(!o||o.toString().trim()===""){b();return}const c=o.toString().trim();c.length>0?(L=c,z()):b()}function z(){if(!f){console.log("Feature is disabled, not showing floating icon"),w();return}try{if(localStorage.getItem("rcp_highlight_feature_enabled")==="false"){console.log("Feature disabled according to localStorage, not showing icon"),w();return}}catch{}b(),l||(l=document.createElement("div"),l.id="rcp-floating-icon",l.innerHTML=`
`,l.style.cssText=`
position: fixed;
z-index: 999999999;
display: block;
cursor: pointer;
user-select: none;
pointer-events: auto;
`,l.addEventListener("mouseenter",()=>{if(l){const e=l.querySelector(".rcp-floating-svg");e&&(e.classList.add("rcp-hover"),e.style.transform="scale(1.1)")}}),l.addEventListener("mouseleave",()=>{if(l){const e=l.querySelector(".rcp-floating-svg");e&&(e.classList.remove("rcp-hover"),e.style.transform="scale(1)")}}),l.addEventListener("click",e=>{e.preventDefault(),e.stopPropagation(),H()}),document.body.appendChild(l));const o=48,c=10;let r=v.x+c,t=v.y+c;const s=window.innerWidth,d=window.innerHeight;r+o>s&&(r=v.x-o-c),t+o>d&&(t=v.y-o-c),r+=window.scrollX,t+=window.scrollY,l.style.left=`${r}px`,l.style.top=`${t}px`,l.style.display="block";const n=l.querySelector(".rcp-floating-svg");n&&(n.classList.remove("rcp-floating-svg"),n.offsetWidth,n.classList.add("rcp-floating-svg")),setTimeout(()=>{document.addEventListener("click",P),document.addEventListener("scroll",I),window.addEventListener("resize",I)},100)}function I(){l&&l.style.display!=="none"&&(b(),z())}function P(o){l&&!l.contains(o.target)&&b()}function b(){l&&(l.style.display="none",document.removeEventListener("click",P),document.removeEventListener("scroll",I),window.removeEventListener("resize",I))}function w(){b(),l&&l.parentNode&&(l.parentNode.removeChild(l),l=null,console.log("Floating icon completely removed from DOM")),a&&a.parentNode&&(a.parentNode.removeChild(a),a=null,console.log("Modal completely removed from DOM"))}function O(){let o=!0;const c=document.getElementById("rcp-prompt-title"),r=document.getElementById("rcp-title-error");c.value.trim()?(c.classList.remove("rcp-error-field"),r&&(r.style.display="none")):(c.classList.add("rcp-error-field"),r&&(r.style.display="block"),o=!1);const t=document.getElementById("rcp-prompt-content"),s=document.getElementById("rcp-content-error");t.value.trim()?(t.classList.remove("rcp-error-field"),s&&(s.style.display="none")):(t.classList.add("rcp-error-field"),s&&(s.style.display="block"),o=!1);const d=document.getElementById("rcp-prompt-folder"),n=document.getElementById("rcp-folder-error");d.value?(d.classList.remove("rcp-error-field"),n&&(n.style.display="none")):(d.classList.add("rcp-error-field"),n&&(n.style.display="block"),o=!1);return o}function H(){console.log("Floating icon clicked, showing modal");const o=L.trim();if(!o){console.log("No selected text to prompt");return}let c="";try{c=localStorage.getItem("rcp_last_used_folder")||""}catch{}a||(a=document.createElement("div"),a.id="rcp-modal",a.style.cssText=`
position: fixed;
top: 0;
left: 0;
width: 100%;
height: 100%;
background-color: rgba(0, 0, 0, 0.5);
z-index: 1000000000;
display: flex;
align-items: center;
justify-content: center;
`,a.addEventListener("click",e=>{e.target===a&&E()}),document.body.appendChild(a));let r="";S.length>0&&(r=`
<option value="">Select folder...</option>
${S.map(e=>`<option value="${e.id}" ${e.id===c?"selected":""}>${e.name}</option>`).join("")}
`);const t=p?"rcp-dark-mode":"";a.innerHTML=`
<div class="rcp-modal-content ${t}" style="
  background: ${p?"#202124":"white"};
  border-radius: 12px;
  padding: 24px;
  max-width: 500px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
">
  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
    <h2 style="margin: 0; color: ${p?"#E5E7EB":"#1F2937"};">Save Prompt</h2>
    <button id="rcp-close-modal" style="
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      color: ${p?"#9CA3AF":"#6B7280"};
      padding: 0;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      transition: all 0.2s ease;
    " onmouseover="this.style.backgroundColor='${p?"#374151":"#F3F4F6"}'" onmouseout="this.style.backgroundColor='transparent'">×</button>
  </div>
  
  <div style="margin-bottom: 16px;">
    <label style="display: block; margin-bottom: 6px; font-weight: 500; color: ${p?"#D1D5DB":"#374151"};">Title</label>
    <input type="text" id="rcp-prompt-title" class="rcp-input" placeholder="Enter prompt title..." style="width: 100%;">
    <span id="rcp-title-error" class="rcp-error-message" style="display: none;">Title is required</span>
  </div>
  
  <div style="margin-bottom: 16px;">
    <label style="display: block; margin-bottom: 6px; font-weight: 500; color: ${p?"#D1D5DB":"#374151"};">Content</label>
    <textarea id="rcp-prompt-content" class="rcp-input" placeholder="Enter prompt content..." rows="4" style="width: 100%; resize: vertical;"></textarea>
    <span id="rcp-content-error" class="rcp-error-message" style="display: none;">Content is required</span>
  </div>
  
  <div style="margin-bottom: 20px;">
    <label style="display: block; margin-bottom: 6px; font-weight: 500; color: ${p?"#D1D5DB":"#374151"};">Folder</label>
    <select id="rcp-prompt-folder" class="rcp-input" style="width: 100%;">
      ${r}
    </select>
    <span id="rcp-folder-error" class="rcp-error-message" style="display: none;">Please select a folder</span>
  </div>
  
  <div style="display: flex; gap: 12px; justify-content: flex-end;">
    <button id="rcp-cancel-btn" class="rcp-btn-secondary">Cancel</button>
    <button id="rcp-save-btn" class="rcp-btn-primary">Save</button>
  </div>
</div>
`,a.style.display="flex";const d=document.getElementById("rcp-prompt-content"),n=document.getElementById("rcp-prompt-title");d.value=o,n.value=o.substring(0,50)+(o.length>50?"...":""),document.getElementById("rcp-close-modal").addEventListener("click",E),document.getElementById("rcp-cancel-btn").addEventListener("click",E),document.getElementById("rcp-save-btn").addEventListener("click",e=>{e.preventDefault();const i=document.getElementById("rcp-prompt-title").value.trim(),u=document.getElementById("rcp-prompt-content").value.trim(),m=document.getElementById("rcp-prompt-folder").value;if(O()){console.log("Saving prompt:",{title:i,content:u,folderId:m});const h={id:Date.now().toString(),title:i,content:u,folderId:m,createdAt:Date.now()};browser.runtime.sendMessage({action:"savePrompt",prompt:h},g=>{g&&g.success?(console.log("Prompt saved successfully"),E()):(console.error("Failed to save prompt:",g),alert("Failed to save prompt. Please try again."))})}})}function E(){a&&(a.style.display="none",setTimeout(()=>{a&&a.parentNode&&(a.parentNode.removeChild(a),a=null,console.log("Modal completely removed from DOM"))},300))}N();