async function loadData(){const r=await fetch('data/portfolio.json');return r.json();}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function projectCard(p){return `<article class="card" data-cat="${esc(p.category)}">
<div class="video"><span class="tag">${esc(p.category)} · ${esc(p.format)}</span>
<video controls controlsList="nodownload" disablePictureInPicture oncontextmenu="return false" preload="none" poster="${esc(p.poster)}" playsinline><source src="${esc(p.video)}" type="video/mp4"></video></div>
<div class="card-body"><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p></div></article>`;}
document.addEventListener('DOMContentLoaded',async()=>{
 let d;try{d=await loadData();}catch(e){return;}
 const $=id=>document.getElementById(id);
 if($('stats'))$('stats').innerHTML=[[d.profile.experienceYears,'Years experience'],[d.profile.projectsDone,'Projects delivered'],[d.profile.brandsServed,'Brands served'],[d.profile.viewsGenerated,'Views generated']].map(s=>`<div class="stat"><strong>${s[0]}</strong><span>${s[1]}</span></div>`).join('');
 if($('featured'))$('featured').innerHTML=d.projects.slice(0,3).map(projectCard).join('');
 if($('projects')){const cats=['All',...new Set(d.projects.map(p=>p.category))];
  $('filters').innerHTML=cats.map((c,i)=>`<button class="filter${i==0?' active':''}" data-f="${esc(c)}">${esc(c)}</button>`).join('');
  const render=f=>{$('projects').innerHTML=d.projects.filter(p=>f=='All'||p.category==f).map(projectCard).join('');};
  render('All');
  $('filters').addEventListener('click',e=>{if(!e.target.dataset.f)return;document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b==e.target));render(e.target.dataset.f);});}
 if($('services'))$('services').innerHTML=d.services.map(s=>`<article class="card"><div class="card-body"><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p><div class="price">${esc(s.price)}</div></div></article>`).join('');
 if($('skills'))$('skills').innerHTML=d.skills.map(s=>`<span class="skill">${esc(s)}</span>`).join('');
 if($('experience'))$('experience').innerHTML=d.experience.map(x=>`<article><div class="period">${esc(x.period)}</div><h3>${esc(x.role)}</h3><strong>${esc(x.company)}</strong><p class="note">${esc(x.desc)}</p></article>`).join('');
 if($('testimonials'))$('testimonials').innerHTML=d.testimonials.map(t=>`<article class="card"><div class="card-body"><p>“${esc(t.text)}”</p><strong>${esc(t.name)}</strong></div></article>`).join('');
 if($('faqs')){$('faqs').innerHTML=d.faqs.map(f=>`<div class="faq"><button>${esc(f.q)}<span>+</span></button><div class="ans">${esc(f.a)}</div></div>`).join('');
  $('faqs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)b.parentElement.classList.toggle('open');});}
 // Comments (localStorage)
 const list=$('comments');
 if(list){const key='haseeb-portfolio-comments';
  const seed=[{name:'Demo Visitor',text:'Great portfolio — the CGI work looks premium!',date:'2026-12-26'}];
  const get=()=>JSON.parse(localStorage.getItem(key)||'null')||seed;
  const render=()=>{list.innerHTML=get().map(c=>`<div class="comment"><strong>${esc(c.name)}</strong><time>${esc(c.date)}</time><p>${esc(c.text)}</p></div>`).join('');};
  render();
  $('comment-form').addEventListener('submit',e=>{e.preventDefault();
   const name=$('c-name').value.trim(),text=$('c-text').value.trim();if(!name||!text)return;
   const all=get();all.unshift({name,text,date:new Date().toISOString().slice(0,10)});
   localStorage.setItem(key,JSON.stringify(all));e.target.reset();render();});}
 const form=$('contact-form');
 if(form)form.addEventListener('submit',e=>{e.preventDefault();
  const v=id=>$(id).value.trim();
  const subject=encodeURIComponent('Project inquiry — '+v('f-type'));
  const body=encodeURIComponent(`Name: ${v('f-name')}\nEmail: ${v('f-email')}\nProject type: ${v('f-type')}\nBudget: ${v('f-budget')}\nTimeline: ${v('f-timeline')}\n\n${v('f-msg')}`);
  location.href=`mailto:${d.profile.email}?subject=${subject}&body=${body}`;});
});
