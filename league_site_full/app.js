function loadData(){
 const s=localStorage.getItem("leagueData");
 if(s) return Promise.resolve(JSON.parse(s));
 return fetch("data.json").then(r=>r.json());
}
loadData().then(d=>{renderTeams(d);renderTable(d);renderMatches(d);renderResults(d);});
function renderTeams(d){document.getElementById("teams").innerHTML=d.teams.map(t=>`<div class="card"><b>${t.name}</b><br>${t.points} очков</div>`).join("");}
function renderTable(d){document.getElementById("table").innerHTML=d.teams.sort((a,b)=>b.points-a.points).map((t,i)=>`<tr><td>${i+1}</td><td>${t.name}</td><td>${t.points}</td></tr>`).join("");}
function renderMatches(d){document.getElementById("matches").innerHTML=d.matches.map(m=>`<div class="card">${m.date}<br>${m.home} vs ${m.away}</div>`).join("");}
function renderResults(d){document.getElementById("results").innerHTML=d.results.map(r=>`<div class="card">${r.date}<br>${r.home} ${r.score} ${r.away}</div>`).join("");}
