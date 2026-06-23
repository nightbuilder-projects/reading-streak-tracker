(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function r(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(n){if(n.ep)return;n.ep=!0;const o=r(n);fetch(n.href,o)}})();const d=document.querySelector("#app");d.innerHTML="";const E=document.createElement("style");E.textContent=`
  .history-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 5px 0;
    padding: 5px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
  .delete-btn {
    background-color: #f44336;
    color: white;
    border: none;
    padding: 5px 10px;
    border-radius: 3px;
    cursor: pointer;
  }
`;document.head.appendChild(E);const D=document.createElement("h1");D.textContent="今日の読書を記録";d.appendChild(D);const u=document.createElement("input");u.type="number";u.placeholder="読んだページ数";d.appendChild(u);const f=document.createElement("button");f.textContent="記録";d.appendChild(f);const i=document.createElement("div");i.id="stats";i.className="stats";const g=document.createElement("p");g.id="total-days";const h=document.createElement("p");h.id="current-streak";const y=document.createElement("p");y.id="longest-streak";i.appendChild(g);i.appendChild(h);i.appendChild(y);d.appendChild(i);const m=document.createElement("div");m.id="history";const x=document.createElement("h2");x.textContent="過去の記録";m.appendChild(x);const l=document.createElement("ul");l.id="history-list";m.appendChild(l);d.appendChild(m);function b(){const t=new Date,e=t.getFullYear(),r=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0");return`${e}-${r}-${s}`}function w(t){const e=t.getFullYear(),r=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0");return`${e}-${r}-${s}`}function p(){return JSON.parse(localStorage.getItem("readingRecords")||"[]")}function $(t){localStorage.setItem("readingRecords",JSON.stringify(t))}function N(t,e){const r=p();r.push({date:t,pages:e}),$(r)}function L(t){const e=[...new Set(t.map(c=>c.date))];e.sort();const r=e.length;let s=0;const n=b();if(e.includes(n)){let c=new Date(n+"T00:00:00"),a=0;for(;e.includes(w(c));)a++,c.setDate(c.getDate()-1);s=a}let o=0;if(e.length>0){let c=1;for(let a=1;a<e.length;a++){const v=new Date(e[a-1]+"T00:00:00");(new Date(e[a]+"T00:00:00").getTime()-v.getTime())/(1e3*60*60*24)===1?c++:(c>o&&(o=c),c=1)}c>o&&(o=c)}return{totalDays:r,currentStreak:s,longestStreak:o}}function C(){const t=p(),e=L(t);g.textContent=`総読書日数: ${e.totalDays}`,h.textContent=`現在の連続日数: ${e.currentStreak}`,y.textContent=`最長連続日数: ${e.longestStreak}`}function S(){const t=p();if(t.sort((e,r)=>e.date<r.date?1:e.date>r.date?-1:0),l.innerHTML="",t.length===0){l.textContent="記録がありません";return}for(const e of t){const r=document.createElement("li");r.className="history-item";const s=document.createElement("span");s.textContent=`${e.date} - ${e.pages}ページ`;const n=document.createElement("button");n.textContent="削除",n.className="delete-btn",n.addEventListener("click",()=>{const c=p().filter(a=>a!==e);$(c),C(),S()}),r.appendChild(s),r.appendChild(n),l.appendChild(r)}}f.addEventListener("click",()=>{const t=parseInt(u.value,10);if(isNaN(t)||t<=0){alert("1以上のページ数を入力してください");return}const e=b();N(e,t),u.value="",C(),S()});C();S();
