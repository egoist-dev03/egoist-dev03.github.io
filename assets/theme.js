const t=document.getElementById('theme'),r=document.documentElement;
const show=()=>t.textContent=r.dataset.theme==='dark'?'Light':'Dark';show();
t.onclick=()=>{r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';localStorage.theme=r.dataset.theme;show()};
