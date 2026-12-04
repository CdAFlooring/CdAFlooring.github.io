(function(){
  var v=document.getElementById('layersVideo');
  if(!v)return;
  var items=[].slice.call(document.querySelectorAll('#layerList li'));
  var btn=document.getElementById('replay');
  var times=items.map(function(li){return parseFloat(li.getAttribute('data-t'));});
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function show(t){items.forEach(function(li,i){li.classList.toggle('on',t>=times[i]);});}
  if(reduce||!('IntersectionObserver' in window)){
    v.poster='assets/layers-end.jpg';v.controls=true;items.forEach(function(li){li.classList.add('on');});return;
  }
  document.documentElement.classList.add('vid');
  var played=false;
  v.addEventListener('timeupdate',function(){show(v.currentTime);});
  v.addEventListener('ended',function(){show(99);btn.hidden=false;});
  function play(){var p=v.play();if(p&&p.catch)p.catch(function(){v.controls=true;items.forEach(function(li){li.classList.add('on');});});}
  new IntersectionObserver(function(es,io){es.forEach(function(e){if(e.isIntersecting&&!played){played=true;play();io.disconnect();}});},{threshold:.55}).observe(v);
  btn.addEventListener('click',function(){btn.hidden=true;show(0);v.currentTime=0;play();});
})();
