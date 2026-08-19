const tournaments=[
 {name:"FFWS Solo Clash",type:"SOLO",date:"28 Aug 2026 • 8:00 PM",entry:"₹20",prize:"₹5,000",slots:"128 Slots"},
 {name:"FFWS Duo War",type:"DUO",date:"30 Aug 2026 • 8:30 PM",entry:"₹40",prize:"₹10,000",slots:"64 Teams"},
 {name:"FFWS Squad Championship",type:"SQUAD",date:"05 Sep 2026 • 9:00 PM",entry:"₹100",prize:"₹25,000",slots:"48 Teams"}
];
const players=[
 ["1","ShadowX","Night Raiders","980","12"],["2","Viper","Elite Force","920","10"],
 ["3","RDX•King","RDX Esports","875","9"],["4","Nova","Nova Squad","820","8"],["5","Ghost","Dark Wolves","790","7"]
];
document.getElementById("tournamentCards").innerHTML=tournaments.map((t,i)=>`
 <article class="card"><span class="type">${t.type}</span><h3>${t.name}</h3><p>Competitive Free Fire tournament with live scoring and verified results.</p>
 <div class="meta"><div><small>Entry</small>${t.entry}</div><div><small>Prize Pool</small>${t.prize}</div><div><small>Date</small>${t.date}</div><div><small>Capacity</small>${t.slots}</div></div>
 <button class="btn primary join" onclick="joinTournament('${t.name}')">Join Tournament</button></article>`).join("");
document.getElementById("leaderboardBody").innerHTML=players.map(p=>`<tr><td>${p[0]}</td><td><b>${p[1]}</b></td><td>${p[2]}</td><td>${p[3]}</td><td>${p[4]}</td></tr>`).join("");
document.getElementById("menuBtn").onclick=()=>{document.getElementById("nav").style.display=document.getElementById("nav").style.display==="flex"?"none":"flex"};
function openModal(id){document.getElementById(id).style.display="flex"}
function closeModal(id){document.getElementById(id).style.display="none"}
function demoLogin(){const e=document.getElementById("email").value;document.getElementById("loginMessage").textContent=e?"Demo login submitted. Connect a real backend for authentication.":"Enter your email first."}
function joinTournament(name){alert(name+" selected. Connect your payment/backend system to enable real tournament registration.")}
window.onclick=e=>{if(e.target.classList.contains("modal"))e.target.style.display="none"}
