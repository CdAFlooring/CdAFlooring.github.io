(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce)return;
  document.documentElement.classList.add('anim');
  // reveal on enter
  var els=document.querySelectorAll('.tile img,.room,.swrow figure,.steps li,.ptable tr');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(el,i){el.classList.add('rv');io.observe(el);});
  }
  // hero zoom-out on scroll
  var h=document.querySelector('.hero-img');
  if(h){
    var tick=false;
    function upd(){
      var y=Math.min(window.scrollY,700);
      h.style.transform='scale('+(1.12-y/700*0.12).toFixed(4)+')';
      tick=false;
    }
    window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd);}},{passive:true});
    upd();
  }
})();
