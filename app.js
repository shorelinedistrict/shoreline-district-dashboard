const pageNames={overview:"OVERVIEW",departments:"DEPARTMENTS",applications:"APPLICATIONS",sessions:"ROLEPLAY SESSIONS",members:"COMMUNITY",moderation:"MODERATION",announcements:"ANNOUNCEMENTS",analytics:"ANALYTICS",settings:"SETTINGS"};
const pageCopy={
 departments:["Department management","Manage department rosters, leadership, ranks, and operational status.","⬡"],
 applications:["Application center","Review incoming department applications and track candidate progress.","▤"],
 sessions:["Roleplay sessions","Coordinate upcoming patrols, training sessions, and community events.","◷"],
 members:["Community directory","View member records, department assignments, and community activity.","◎"],
 moderation:["Moderation center","Review reports and maintain a consistent, welcoming community standard.","⬢"],
 announcements:["Announcements","Prepare district-wide updates and keep members informed.","▱"],
 analytics:["District analytics","Understand community growth, participation, and department activity.","⌁"],
 settings:["Dashboard settings","Configure the dashboard appearance and future service connections.","⚙"]
};
const content=document.getElementById("pageContent");
const crumb=document.getElementById("crumbCurrent");
const toast=document.getElementById("toast");
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2600)}
function go(page){
 if(!pageNames[page])return;
 document.querySelectorAll(".nav-item").forEach(btn=>btn.classList.toggle("active",btn.dataset.page===page));
 crumb.textContent=pageNames[page];
 document.getElementById("sidebar").classList.remove("open");
 if(page==="overview"){location.hash="";renderOverview();return}
 location.hash=page;
 const data=pageCopy[page];
 content.innerHTML=`<div class="welcome-row"><div><div class="eyebrow"><span class="eyebrow-line"></span> DISTRICT MANAGEMENT <span class="mono">/ ${String(Object.keys(pageNames).indexOf(page)+1).padStart(2,"0")}</span></div><h1>${data[0]}</h1><p class="subheading">${data[1]}</p></div><div class="date-chip"><span class="date-icon">▦</span><span id="todayDate">${dateLabel()}</span><i class="status-pip"></i></div></div><div class="empty-page"><div class="empty-card"><div class="big-symbol">${data[2]}</div><h2>${data[0]} workspace</h2><p>This section is scaffolded and ready for the Shoreline District bot/API connection. The figures on the overview are sample preview data, not live Discord records.</p><button class="primary-btn" data-go="overview">Return to overview <span>↗</span></button></div></div><footer class="footer"><span>© 2026 SHORELINE DISTRICT ROLEPLAY</span><span>BUILT FOR THE COMMUNITY <b>◆</b> VERSION 1.0.0</span></footer>`;
}
function renderOverview(){location.hash="";content.innerHTML=overviewMarkup}
const overviewMarkup=content.innerHTML;
function dateLabel(){return new Intl.DateTimeFormat("en-US",{weekday:"short",month:"short",day:"2-digit"}).format(new Date()).toUpperCase()}
document.getElementById("todayDate").textContent=dateLabel();
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-page]");if(nav){go(nav.dataset.page);return}
 const jump=e.target.closest("[data-go]");if(jump){go(jump.dataset.go);return}
});
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("notificationBtn").addEventListener("click",()=>notify("You're all caught up. Notifications will appear here when connected."));
document.querySelector(".more-btn").addEventListener("click",()=>notify("Profile settings will be available after authentication is configured."));
if(location.hash&&pageNames[location.hash.slice(1)])go(location.hash.slice(1));