(function(){
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var root=document.documentElement;

  // Theme toggle
  $('#themeToggle').addEventListener('click',function(){
    var t=root.getAttribute('data-theme')==='dark'?'light':'dark';
    root.setAttribute('data-theme',t);
    try{localStorage.setItem('theme',t)}catch(e){}
  });

  // Mobile menu
  var burger=$('#burger'),links=$('#navLinks');
  function closeMenu(){links.classList.remove('open');burger.setAttribute('aria-expanded','false')}
  burger.addEventListener('click',function(){var o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
  $$('a',links).forEach(function(a){a.addEventListener('click',closeMenu)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});

  // Scroll: navbar shadow, progress bar, to-top
  var nav=$('#nav'),prog=$('#progress'),top=$('#toTop');
  function onScroll(){
    var y=window.scrollY,h=document.documentElement.scrollHeight-window.innerHeight;
    nav.classList.toggle('scrolled',y>10);
    prog.style.width=(h>0?y/h*100:0)+'%';
    top.classList.toggle('show',y>600);
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});

  // Active nav link
  var secs=$$('main section[id]');
  if('IntersectionObserver' in window){
    var spy=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){$$('.nav__links a').forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)})}
    })},{rootMargin:'-45% 0px -50% 0px'});
    secs.forEach(function(s){spy.observe(s)});

    // Reveal + skill bars + counters
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting)return;
      var el=e.target;el.classList.add('in');io.unobserve(el);
      $$('.bar__fill',el).forEach(function(b){b.style.width=b.dataset.level+'%'});
      $$('[data-count]',el).forEach(count);
    })},{threshold:.15});
    $$('.reveal').forEach(function(el){io.observe(el)});
  }else{
    $$('.reveal').forEach(function(el){el.classList.add('in')});
    $$('.bar__fill').forEach(function(b){b.style.width=b.dataset.level+'%'});
    $$('[data-count]').forEach(count);
  }
  function count(el){
    var end=parseFloat(el.dataset.count),dec=+el.dataset.dec||0,suf=el.dataset.suffix||'',t0=null;
    function step(t){t0=t0||t;var p=Math.min((t-t0)/1400,1);el.textContent=(end*p).toFixed(dec)+suf;if(p<1)requestAnimationFrame(step)}
    requestAnimationFrame(step);
  }

  // Project filters
  $$('.filter').forEach(function(btn){btn.addEventListener('click',function(){
    $$('.filter').forEach(function(b){b.classList.remove('is-active')});btn.classList.add('is-active');
    var f=btn.dataset.filter;
    $$('#projectGrid .project').forEach(function(p){p.hidden=!(f==='all'||p.dataset.cat===f)});
  })});

  // Live GitHub repos (public API, no key needed)
  var USER='sathana495',gh=$('#ghRepos'),stats=$('#ghStats');
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  fetch('https://api.github.com/users/'+USER+'/repos?per_page=100&sort=updated')
    .then(function(r){if(!r.ok)throw 0;return r.json()})
    .then(function(repos){
      repos=repos.filter(function(r){return !r.fork});
      var stars=repos.reduce(function(a,r){return a+r.stargazers_count},0);
      stats.innerHTML='<span class="pill">'+repos.length+' public repos</span><span class="pill">★ '+stars+' stars</span>';
      repos.sort(function(a,b){return b.stargazers_count-a.stargazers_count||new Date(b.pushed_at)-new Date(a.pushed_at)});
      gh.innerHTML=repos.slice(0,6).map(function(r){
        return '<a class="repo" href="'+esc(r.html_url)+'" target="_blank" rel="noopener"><h4>'+esc(r.name)+'</h4><p>'+esc(r.description||'No description yet.')+'</p><div><span>'+esc(r.language||'—')+'</span><span>★ '+r.stargazers_count+'</span><span>⑂ '+r.forks_count+'</span></div></a>';
      }).join('')||'<p class="muted">No public repositories yet.</p>';
    })
    .catch(function(){gh.innerHTML='<p class="muted">Could not load repositories right now. <a href="https://github.com/'+USER+'?tab=repositories" target="_blank" rel="noopener">View them on GitHub</a>.</p>'});

  // Contact form (Formspree) with mailto fallback
  var form=$('#contactForm'),st=$('#formStatus');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(form);
    if(d.get('_gotcha'))return;
    if(!form.checkValidity()){st.className='form__status err';st.textContent='Please fill in all fields with a valid email.';return}
    var ep=form.dataset.endpoint;
    if(!ep){
      location.href='mailto:sathanasenthilkumar75@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+d.get('name'))+'&body='+encodeURIComponent(d.get('message')+'\n\n'+d.get('name')+' ('+d.get('email')+')');
      return;
    }
    st.className='form__status';st.textContent='Sending…';
    fetch(ep,{method:'POST',body:d,headers:{Accept:'application/json'}})
      .then(function(r){if(!r.ok)throw 0;form.reset();st.className='form__status ok';st.textContent='Thanks! Your message was sent.'})
      .catch(function(){st.className='form__status err';st.textContent='Something went wrong. Please email me directly.'});
  });

  $('#year').textContent=new Date().getFullYear();
})();
