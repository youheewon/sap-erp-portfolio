const routes={
  about:{title:"About Me",file:"pages/about.html"},
  certifications:{title:"Certifications",file:"pages/certifications.html"},
  projects:{title:"Projects",file:"pages/projects.html"},
  "projects/nongshim-e2e":{title:"농심 E2E",en:"Nongshim SAP Project",file:"pages/projects/nongshim-e2e.html"},
  "projects/transys-e2e":{title:"현대트랜시스 E2E",en:"Hyundai Transys SAP Project",file:"pages/projects/transys-e2e.html"},
  "projects/rap-sd-o2c":{title:"RAP SD O2C",file:"pages/projects/rap-sd-o2c.html"},
  "projects/abap-rental":{title:"ABAP 렌터카",en:"ABAP Car Rental",file:"pages/projects/abap-rental.html"},
  "projects/kt-safeline":{title:"KT SafeLine",file:"pages/projects/kt-safeline.html"}
};
const content=document.getElementById("content");
const crumb=document.getElementById("current-crumb");
const menu=document.getElementById("navigator");
const toggle=document.getElementById("menu-toggle");
const backdrop=document.getElementById("nav-backdrop");
let requestSerial=0;
const languageKey="portfolio-language";
const languageSwitch=document.querySelector(".language-switch");
let language=/^ko(-|$)/i.test(navigator.language) ? "ko" : "en";
try {
 const saved=localStorage.getItem(languageKey);
 if(saved==="ko" || saved==="en") language=saved;
} catch { /* Still allow switching without storage. */ }
const t=(ko,en)=>language==="ko"?ko:en;
const titleFor=route=>t(route.title,route.en||route.title);
function themeLabel(button,dark){
 button.title=dark?t("라이트 모드 켜기","Switch to light mode"):t("다크 모드 켜기","Switch to dark mode");
 button.setAttribute("aria-label",button.title);
}
function localizeShell(){
 document.documentElement.lang=language;
 languageSwitch.setAttribute("aria-label",t("언어 선택","Language"));
 languageSwitch.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(language===b.dataset.language)));
 menu.setAttribute("aria-label",t("포트폴리오 탐색","Portfolio navigation"));
 toggle.setAttribute("aria-label",t("탐색 메뉴 열기","Open navigation"));
 menu.querySelector(".tree").setAttribute("aria-label",t("사이트 메뉴","Site menu"));
 menu.querySelectorAll("[data-route]").forEach(a=>{
   const route=routes[a.dataset.route];
   if(route?.en) a.textContent=titleFor(route);
 });
 menu.querySelector(".sidebar-profile").setAttribute("aria-label",t("유희원 프로필","Heewon You’s profile"));
 menu.querySelector(".sidebar-profile-info strong").textContent=t("유희원","Heewon You");
 menu.querySelector(".sidebar-avatar").textContent=t("유","H");
 const copy=menu.querySelector("[data-copy-email]");
 copy.title=t("이메일 주소 복사","Copy email address");
 copy.setAttribute("aria-label",t("네이버 이메일 주소 복사","Copy Naver email address"));
 menu.querySelector(".email-copy-feedback").textContent="";
 document.querySelector(".workspace-footer span").textContent=t("© 2026 SAP ERP Developer 유희원 Portfolio","© 2026 Heewon You · SAP ERP Developer Portfolio");
 themeLabel(document.getElementById("theme-toggle"),document.documentElement.dataset.theme==="dark");
}
languageSwitch.addEventListener("click",event=>{
 const button=event.target.closest("button[data-language]");
 if(!button) return;
 const next=button.dataset.language;
 try {localStorage.setItem(languageKey,next);} catch {}
 if(next===language) return;
 language=next;
 localizeShell();
 render();
});
localizeShell();
function currentRoute(){return decodeURIComponent(location.hash.replace(/^#\/?/,""))||"about";}
function closeMenu(){menu.classList.remove("is-open");backdrop.classList.remove("is-open");toggle.setAttribute("aria-expanded","false");backdrop.hidden=true;}
function setMenu(open){menu.classList.toggle("is-open",open);backdrop.classList.toggle("is-open",open);backdrop.hidden=!open;toggle.setAttribute("aria-expanded",String(open));}
async function render(){
 const key=currentRoute(), route=routes[key], serial=++requestSerial;
 if(!route){location.replace("#/about");return;}
 document.title=titleFor(route)+" | SAP ERP Portfolio";
 crumb.textContent=titleFor(route);
 document.querySelectorAll("[data-route]").forEach(a=>{
  const active=a.dataset.route===key;a.classList.toggle("active",active);
  if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
 });
 content.innerHTML='<p class="loading">'+t("페이지를 불러오는 중입니다.","Loading…")+'</p>';
 try{
  const file=t(route.file,route.file.replace("pages/","pages/en/"));
  const response=await fetch(file,{cache:"no-cache"});
  if(!response.ok)throw new Error("HTTP "+response.status);
  const markup=await response.text();if(serial!==requestSerial)return;
  content.innerHTML=markup;
  content.querySelectorAll(".capture-image").forEach(img=>{
    const onError=()=>{img.hidden=true;const fallback=img.parentElement.querySelector(".capture-fallback");if(fallback)fallback.hidden=false;};
    img.addEventListener("error",onError);
    if(img.complete&&img.naturalWidth===0)onError();
  });
 }catch(error){
  if(serial!==requestSerial)return;
  content.innerHTML=t(
    '<h1 class="page-title">페이지를 불러오지 못했습니다.</h1><p>GitHub Pages 배포 여부를 확인해 주세요.</p><a class="action-link" href="#/about">About Me로 이동 →</a>',
    '<h1 class="page-title">Unable to load this page.</h1><p>Please try again later.</p><a class="action-link" href="#/about">Go to About Me →</a>'
  );
 }
 closeMenu();window.scrollTo({top:0,behavior:"instant"});
}
toggle.addEventListener("click",()=>setMenu(!menu.classList.contains("is-open")));
backdrop.addEventListener("click",closeMenu);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
window.addEventListener("hashchange",render);
render();
content.addEventListener("click",event=>{
 const target=event.target.closest("[data-scroll-to]");
 if(!target)return;
 const id=target.dataset.scrollTo;
 const section=document.getElementById(id);
 if(!section)return;
 event.preventDefault();
 section.scrollIntoView({behavior:"smooth",block:"start"});
 content.querySelectorAll(".chapter-link").forEach(button=>button.classList.toggle("is-current",button.dataset.scrollTo===id));
});

/* Copy Toss MiniApp link directly from the KT project detail page. */
content.addEventListener("click", async event=>{
 const button=event.target.closest("button[data-copy-url]");
 if(!button)return;
 const url=button.dataset.copyUrl;
 const feedback=button.closest(".kt-result-panel")?.querySelector(".kt-copy-feedback");
 const originalLabel=t("링크 복사","Copy link");
 button.disabled=true;
 try{
  if(navigator.clipboard?.writeText){
   await navigator.clipboard.writeText(url);
  }else{
   const input=document.createElement("textarea");
   input.value=url;
   input.setAttribute("readonly","");
   input.style.position="fixed";
   input.style.left="-9999px";
   document.body.appendChild(input);
   input.select();
   let copied=false;
   try{copied=document.execCommand("copy");}finally{input.remove();}
   if(!copied)throw new Error("Clipboard copy unavailable");
  }
  button.textContent=t("복사 완료 ✓","Copied ✓");
  if(feedback)feedback.textContent=t("링크를 복사했어요. 모바일에서 붙여넣어 확인해주세요.","Link copied. Open it on your phone.");
 }catch(error){
  button.textContent=originalLabel;
  if(feedback)feedback.textContent=t("복사하지 못했습니다. 보러가기 링크를 직접 복사해주세요.","Could not copy. Please copy the Toss link manually.");
 }finally{button.disabled=false;}
});


/* Sun / moon theme switch. Preference is retained across pages and visits. */
(function initThemeToggle() {
  const toggle = document.getElementById("theme-toggle");
  if (!toggle) return;
  function applyTheme(theme) {
    const dark = theme === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    toggle.setAttribute("aria-checked", String(dark));
    themeLabel(toggle,dark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? "#0d1523" : "#f7f9fc";
  }
  applyTheme(document.documentElement.getAttribute("data-theme") || "light");
  toggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("portfolio-theme", next); } catch (error) { /* No storage available. */ }
  });
})();

/* Copy buttons in the persistent sidebar and dynamically loaded About Me view. */
document.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-copy-email]");
  if (!button) return;
  const email = button.dataset.copyEmail;
  const parent = button.closest(".sidebar-profile, .about-contact-email");
  const feedback = parent?.querySelector(".email-copy-feedback");
  button.disabled = true;
  try {
    let copied = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch (error) { /* Fall back for browsers without clipboard permission. */ }
    }
    if (!copied) {
      const input = document.createElement("textarea");
      input.value = email;
      input.readOnly = true;
      input.style.position = "fixed";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      try { copied = document.execCommand("copy"); }
      finally { input.remove(); }
    }
    if (!copied) throw new Error("Clipboard copy unavailable");
    button.innerHTML = '<span aria-hidden="true">✓</span> Copied';
    if (feedback) feedback.textContent = t("이메일 주소가 복사됐습니다.","Email address copied.");
  } catch (error) {
    if (feedback) feedback.textContent = t("복사에 실패했습니다. 이메일 주소를 직접 선택해 주세요.","Could not copy. Please select the email address manually.");
  } finally {
    button.disabled = false;
    window.setTimeout(() => {
      if (button.isConnected) button.innerHTML = '<span aria-hidden="true">📋</span> Copy';
      if (feedback?.isConnected) feedback.textContent = "";
    }, 2200);
  }
});
