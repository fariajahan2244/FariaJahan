const $=s=>document.querySelector(s),el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
$('#year').textContent=new Date().getFullYear();
$('#skillsMain').append(...SKILLS_MAIN.map(([n,i,e])=>el(`<div class="card fade ${e?'expert':''}"><div class="ic">${i}</div><h4>${n}</h4></div>`)));
$('#skillsDesign').append(...SKILLS_DESIGN.map(n=>el(`<span class="${['Logo Design','Brand Identity'].includes(n)?'expert':''}">${n}</span>`)));
$('#skillsMarketing').append(...SKILLS_MARKETING.map(n=>el(`<span class="${n==='SEO'?'expert':''}">${n}</span>`)));
$('#services-grid').append(...SERVICES.map(([i,n,d])=>el(`<div class="card fade"><div class="ic">${i}</div><h4>${n}</h4><p>${d}</p></div>`)));
$('#steps').append(...STEPS.map(([i,n,d])=>el(`<li class="fade"><h4>${i} ${n}</h4><p>${d}</p></li>`)));
$('#testimonials-grid').append(...TESTIMONIALS.map(([q,w])=>el(`<div class="card fade"><div class="stars">★★★★★</div><p>“${q}”</p><p><b>${w}</b></p></div>`)));
$('#pricing-grid').append(...PRICING.map(([n,s,p,f,pop])=>el(`<div class="card price fade ${pop?'pop':''}"><h4>${n}</h4><p>${s}</p><div class="amt">${p}</div><ul>${f.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn ${pop?'gold':'ghost'}" href="#contact">Choose ${n}</a></div>`)));
$('#blog-grid').append(...BLOG.map(([t,c,d])=>el(`<article class="card fade"><span class="tag">${c}</span><h4>${t}</h4><p>${d}</p></article>`)));
$('#faq-list').append(...FAQ.map(([q,a])=>el(`<details><summary>${q}</summary><p>${a}</p></details>`)));
$('#social').append(...SOCIAL.map(([n,u])=>el(u?`<a href="${u}" target="_blank" rel="noopener">${n}</a>`:`<a class="soon" href="#" aria-disabled="true" title="Add your link in js/data.js">${n}</a>`)));
/* portfolio */
const cats=['All',...new Set(PROJECTS.map(p=>p.cat))];
$('#filters').append(...cats.map((c,i)=>{const b=el(`<button class="${i?'':'on'}">${c}</button>`);b.onclick=()=>{document.querySelectorAll('#filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');draw(c)};return b}));
function draw(c){const g=$('#projects');g.replaceChildren(...PROJECTS.filter(p=>c==='All'||p.cat===c).map(p=>el(`<article class="card proj"><div class="thumb"><img loading="lazy" src="assets/projects/${esc(p.image)}" alt="${esc(p.name)} - ${esc(p.cat)}" onerror="this.style.display='none'"></div><div class="body"><span class="tag">${esc(p.cat)}</span><h4>${esc(p.name)}</h4><p>${esc(p.desc)}</p><div class="row"><a class="btn gold" href="${esc(p.live)}" target="_blank" rel="noopener">Live preview</a><a class="btn ghost" href="${esc(p.case)}">Case study</a></div></div></article>`)))}
draw('All');
/* theme, menu */
$('#themeBtn').onclick=()=>{const d=document.documentElement,n=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}};
const menu=$('#menu'),bg=$('#burger');bg.onclick=()=>bg.setAttribute('aria-expanded',menu.classList.toggle('open'));
menu.onclick=e=>{if(e.target.tagName==='A'){menu.classList.remove('open');bg.setAttribute('aria-expanded',false)}};
/* scroll */
const bar=$('#progress'),top=$('#toTop');
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';top.classList.toggle('show',h.scrollTop>600)},{passive:true});
top.onclick=()=>scrollTo({top:0,behavior:'smooth'});
/* loader, reveal, counters */
addEventListener('load',()=>setTimeout(()=>$('#loader').classList.add('hide'),400));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.fade').forEach(x=>io.observe(x));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=+e.target.dataset.count;let n=0;const s=setInterval(()=>{n+=Math.ceil(t/40);if(n>=t){n=t;clearInterval(s)}e.target.textContent=n},35);cio.unobserve(e.target)}));
document.querySelectorAll('[data-count]').forEach(x=>cio.observe(x));
/* typing */
const words=['logos & brands','packaging & print','websites & SEO','campaigns that convert'];let wi=0,ci=0,del=false;const te=$('#typed');
(function tick(){const w=words[wi];te.textContent=w.slice(0,ci+=del?-1:1);let d=del?40:90;if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;d=300}setTimeout(tick,d)})();
/* cursor */
const cur=$('#cursor');addEventListener('mousemove',e=>{cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px'});
document.addEventListener('mouseover',e=>cur.classList.toggle('big',!!e.target.closest('a,button,summary')));
/* contact form: opens the visitor's email app. For a real backend, replace with Formspree (see README). */
$('#contactForm').addEventListener('submit',e=>{e.preventDefault();const f=e.target,m=$('#formMsg');
if(!f.checkValidity()){m.textContent='Please fill in every field with a valid email.';return}
const d=Object.fromEntries(new FormData(f));
location.href=`mailto:fariajahan2244@gmail.com?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message+'\n\nFrom: '+d.name+' ('+d.email+')')}`;
m.textContent='Opening your email app to send the message.';f.reset()});
