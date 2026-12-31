const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
let t;try{t=localStorage.theme}catch{}
root.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
$('#theme').onclick=()=>{const n=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=n;try{localStorage.theme=n}catch{}};
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$$('nav a').forEach(a=>a.onclick=()=>$('nav').classList.remove('open'));
$('#y').textContent=new Date().getFullYear();
$$('[data-f]').forEach(b=>b.onclick=()=>{$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.p').forEach(p=>p.hidden=b.dataset.f!=='all'&&p.dataset.c!==b.dataset.f)});
const ur={'اردو':'urdu','تحقیق':'research question','منصوبے':'project','تجربہ':'intern'};
function search(q){
  const words=(ur[q.trim()]||q).toLowerCase().split(/\s+/).filter(w=>w.length>1),out=$('#out');
  const hits=$$('[data-s]').map(el=>({el,n:words.filter(w=>el.textContent.toLowerCase().includes(w)).length})).filter(h=>h.n).sort((a,b)=>b.n-a.n).slice(0,3);
  out.textContent=hits.length?'':'Nothing on this page matches. Try Python, Urdu or intern.';
  hits.forEach(({el})=>{const a=document.createElement('a'),s=el.closest('section');a.className='hit';a.href='#'+s.id;
    a.textContent=[...el.children].length?[...el.children].slice(0,3).map(c=>c.textContent).join('. ').slice(0,180):el.textContent;
    a.append(document.createElement('br'),'Source: '+s.querySelector('h2').textContent);
    a.onclick=()=>$$('.p').forEach(p=>p.hidden=false);out.append(a)});
}
$('#f').onsubmit=e=>{e.preventDefault();search($('#q').value)};
$$('.chips button').forEach(b=>b.onclick=()=>{$('#q').value=b.textContent;search(b.textContent)});
fetch('https://api.github.com/users/salikhussain593-code/repos?sort=pushed&per_page=5').then(r=>r.ok?r.json():Promise.reject()).then(list=>{
  if(!list.length)return;const u=$('#repos');u.textContent='';
  list.forEach(r=>{const li=document.createElement('li'),a=document.createElement('a');a.href=r.html_url;a.textContent=r.name;li.append(a,'updated '+new Date(r.pushed_at).toLocaleDateString('en-GB'));u.append(li)});
}).catch(()=>{});
$('#q').oninput=e=>{const v=e.target.value.trim();if(v.length>1)search(v);else $('#out').textContent='Start typing to search this page.'};
addEventListener('scroll',()=>{const h=root.scrollHeight-innerHeight;$('#bar').style.width=(h?scrollY/h*100:0)+'%';
  let id='';$$('section').forEach(s=>{if(s.getBoundingClientRect().top<200)id=s.id});
  $$('nav a').forEach(a=>a.getAttribute('href')==='#'+id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))},{passive:true});
