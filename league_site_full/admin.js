let data={};
async function load(){
 const s=localStorage.getItem("leagueData");
 data=s?JSON.parse(s):await (await fetch("data.json")).json();
 renderEditors();
}
load();
function renderEditors(){
 document.getElementById("teams-editor").innerHTML=data.teams.map((t,i)=>`
 <div class="editor-block">
 <input value="${t.name}" onchange="updTeamName(${i},this.value)">
 <input type="number" value="${t.points}" onchange="updTeamPoints(${i},this.value)">
 </div>`).join("");
 document.getElementById("matches-editor").innerHTML=data.matches.map((m,i)=>`
 <div class="editor-block">
 <input value="${m.home}" onchange="updMatch(${i},'home',this.value)">
 <input value="${m.away}" onchange="updMatch(${i},'away',this.value)">
 <input value="${m.date}" onchange="updMatch(${i},'date',this.value)">
 </div>`).join("");
}
function updTeamName(i,v){data.teams[i].name=v;}
function updTeamPoints(i,v){data.teams[i].points=Number(v);}
function updMatch(i,f,v){data.matches[i][f]=v;}
document.getElementById("add-team").onclick=()=>{data.teams.push({id:"t"+Date.now(),name:"Новая команда",points:0});renderEditors();};
document.getElementById("add-match").onclick=()=>{data.matches.push({home:"Команда A",away:"Команда B",date:"2025-01-01 12:00"});renderEditors();};
document.getElementById("save").onclick=()=>{localStorage.setItem("leagueData",JSON.stringify(data));alert("Сохранено!");};
