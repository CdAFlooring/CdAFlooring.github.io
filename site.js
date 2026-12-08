(function(){
  var KEY='cda-lang', lang='th';
  try{ lang=localStorage.getItem(KEY)||((navigator.language||'').indexOf('th')===0?'th':'th'); }catch(e){}
  var nodes=document.querySelectorAll('[data-en]');
  nodes.forEach(function(n){ n.setAttribute('data-th', n.innerHTML); });
  var btns=document.querySelectorAll('#langs button');
  function apply(l){
    lang=l;
    nodes.forEach(function(n){ n.innerHTML = (l==='en') ? n.getAttribute('data-en') : n.getAttribute('data-th'); });
    document.documentElement.lang=l;
    btns.forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-l')===l ? 'true':'false'); });
    try{ localStorage.setItem(KEY,l); }catch(e){}
  }
  btns.forEach(function(b){ b.addEventListener('click', function(){ apply(b.getAttribute('data-l')); }); });
  apply(lang);
})();
