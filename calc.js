(function(){
  var D=window.CDA_CALC, INST=120, VAT=7;
  var $=function(i){return document.getElementById(i)};
  var range=$('calcRange'), area=$('calcArea'), type=$('calcType'), cw=$('calcColorsWrap'), cg=$('calcColors');
  if(!D||!range) return;
  var state={inst:1,color:null,shown:{}};
  var base='https://liff.line.me/2012991211-RtkJSOfO';
  function lang(){return document.documentElement.lang==='en'?'en':'th'}
  function fmt(n){return Math.round(n).toLocaleString(lang()==='en'?'en-US':'th-TH')}
  function anim(el,to){
    var from=parseFloat(el.getAttribute('data-v')||'0'); el.setAttribute('data-v',to);
    if(window.matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=fmt(to);return}
    var t0=performance.now(),d=450;
    (function f(t){var k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);el.textContent=fmt(from+(to-from)*e);if(k<1)requestAnimationFrame(f)})(t0);
  }
  function A(){var v=parseFloat(area.value);return isFinite(v)&&v>0?v:0}
  function paintRange(){var p=(Math.min(Math.max(range.value,range.min),range.max)-range.min)/(range.max-range.min)*100;range.style.setProperty('--p',p+'%')}
  function colors(){
    var g=D[type.value]; cg.innerHTML=''; state.color=null;
    if(!g){cw.hidden=true;return}
    cw.hidden=false;
    g.items.forEach(function(it,i){
      var b=document.createElement('button'); b.type='button'; b.setAttribute('role','radio'); b.setAttribute('aria-checked',i===0?'true':'false');
      b.innerHTML='<img src="assets/p/'+it.f+'" alt="" loading="lazy"><span>'+it.n+'</span>';
      b.addEventListener('click',function(){[].forEach.call(cg.children,function(c){c.setAttribute('aria-checked','false')});b.setAttribute('aria-checked','true');state.color=it.n;calc()});
      cg.appendChild(b); if(i===0) state.color=it.n;
    });
  }
  var T={
    th:{pick:'เลือกความหนาของพื้นเพื่อดูราคา',sum:function(a,n,c,i){return a+' ตร.ม. · '+n+(c?' · '+c:'')+' · '+(i?'รวมติดตั้ง':'เฉพาะสินค้า')},unit:'บาท/ตร.ม.'},
    en:{pick:'Select a thickness to see the price',sum:function(a,n,c,i){return a+' sq.m. · '+n+(c?' · '+c:'')+' · '+(i?'installed':'product only')},unit:'THB/sq.m.'}
  };
  function calc(){
    var g=D[type.value], a=A(), L=T[lang()];
    if(!g||!a){['rTotal','rProd','rInst','rVat'].forEach(function(i){anim($(i),0)});$('rUnit').textContent='-';$('rSum').textContent=g?'':L.pick;$('rCta').href=base;return}
    var prod=a*g.price, inst=state.inst?a*INST:0, tot=prod+inst, vat=tot*VAT/(100+VAT);
    anim($('rTotal'),tot);anim($('rProd'),prod);anim($('rInst'),inst);anim($('rVat'),vat);
    $('rUnit').textContent=fmt(g.price+(state.inst?INST:0))+' '+L.unit;
    var name=type.options[type.selectedIndex].textContent.split(' · ')[0];
    $('rSum').textContent=L.sum(fmt(a),name,state.color,state.inst);
  }
  range.addEventListener('input',function(){area.value=range.value;paintRange();calc()});
  area.addEventListener('input',function(){if(A()){range.value=Math.min(A(),range.max)}paintRange();calc()});
  type.addEventListener('change',function(){colors();calc()});
  [].forEach.call(document.querySelectorAll('.seg button'),function(b){b.addEventListener('click',function(){
    [].forEach.call(document.querySelectorAll('.seg button'),function(x){x.classList.remove('on');x.setAttribute('aria-checked','false')});
    b.classList.add('on');b.setAttribute('aria-checked','true');state.inst=+b.getAttribute('data-inst');calc()})});
  new MutationObserver(function(){calc()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  paintRange();calc();
})();
