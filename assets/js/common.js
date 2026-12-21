/* OldMoney.ae common: menu, guide search/filter, look filter, Infinitle loader */
(function(){
  function init(){
    var b=document.querySelector('.menu-btn'), n=document.querySelector('.nav');
    if(b&&n) b.addEventListener('click',function(){ n.classList.toggle('open'); b.setAttribute('aria-expanded',n.classList.contains('open')); });
    var list=document.getElementById('glist');
    if(list){
      var q=document.getElementById('gq'), cat='', cards=[].slice.call(list.querySelectorAll('.card')), empty=document.getElementById('gempty');
      var p=new URLSearchParams(location.search); if(p.get('q')) q.value=p.get('q');
      function apply(){ var t=(q.value||'').toLowerCase().trim(), shown=0;
        cards.forEach(function(c){ var ok=(!cat||c.getAttribute('data-cat')===cat) && (!t||t.split(/\s+/).every(function(w){ return c.getAttribute('data-text').indexOf(w)>=0; })); c.hidden=!ok; if(ok) shown++; });
        if(empty) empty.hidden=shown>0; }
      q.addEventListener('input',apply);
      document.querySelectorAll('.chips [data-cat]').forEach(function(ch){ ch.addEventListener('click',function(){ cat=ch.getAttribute('data-cat'); document.querySelectorAll('.chips [data-cat]').forEach(function(x){ x.classList.toggle('on',x===ch); }); apply(); }); });
      apply();
    }
    var looks=document.querySelectorAll('.look');
    if(looks.length) document.querySelectorAll('.chips [data-who]').forEach(function(ch){ ch.addEventListener('click',function(){ var w=ch.getAttribute('data-who');
      document.querySelectorAll('.chips [data-who]').forEach(function(x){ x.classList.toggle('on',x===ch); });
      looks.forEach(function(l){ var lw=l.getAttribute('data-who'); l.hidden=!!w && lw!==w && lw!=='both'; }); }); });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
(function(){var s=document.createElement('script');s.src='/assets/js/infinitle.js';s.defer=true;document.head.appendChild(s);})();
/* inf-legal-nav */
(function(){
  function mount(){
    if (document.querySelector('.inf-legal')) return;
    var net = document.querySelector('nav.inf-net');
    if (!net) return;
    var ar = /^ar\b/i.test(document.documentElement.lang || '');
    var nav = document.createElement('nav');
    nav.className = 'inf-legal';
    nav.setAttribute('aria-label', ar ? 'قانوني' : 'Legal');
    nav.innerHTML = ar
      ? '<a href="privacy.html">الخصوصية</a><span aria-hidden="true"> · </span><a href="contact.html">اتصل بنا</a>'
      : '<a href="privacy.html">Privacy</a><span aria-hidden="true"> · </span><a href="contact.html">Contact</a>';
    net.insertAdjacentElement('afterend', nav);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
