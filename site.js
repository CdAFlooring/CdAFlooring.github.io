(function(){
  var KEY='cda-lang', lang='th';
  try{ lang=localStorage.getItem(KEY)||((navigator.language||'').indexOf('th')===0?'th':'th'); }catch(e){}
  var nodes=document.querySelectorAll('[data-en]');
  nodes.forEach(function(n){ n.setAttribute('data-th', n.innerHTML); });
  var btn=document.getElementById('lang');
  function apply(l){
    lang=l;
    nodes.forEach(function(n){ n.innerHTML = (l==='en') ? n.getAttribute('data-en') : n.getAttribute('data-th'); });
    document.documentElement.lang=l;
    if(btn){ btn.textContent = (l==='en') ? 'ไทย' : 'EN'; btn.setAttribute('aria-label', l==='en' ? 'เปลี่ยนเป็นภาษาไทย' : 'Switch to English'); }
    try{ localStorage.setItem(KEY,l); }catch(e){}
  }
  if(btn){ btn.addEventListener('click', function(){ apply(lang==='en'?'th':'en'); }); }
  apply(lang);
})();
