/* ポップ版モーション（制作見本） */
(function(){
  var d=document,root=d.documentElement;root.classList.add('pm');
  var ld=d.querySelector('.pm-loader');setTimeout(function(){if(ld)ld.remove()},1400);
  var bar=d.createElement('div');bar.className='pm-bar';d.body.appendChild(bar);
  addEventListener('scroll',function(){var m=root.scrollHeight-innerHeight;bar.style.scale=(m>0?scrollY/m:0)+' 1'},{passive:true});

  // 1文字ずつ跳ねる見出し（子要素のない短い見出しだけ）
  d.querySelectorAll('h1,h2').forEach(function(h){
    if(h.children.length||h.textContent.trim().length>26)return;
    var t=h.textContent.trim();h.setAttribute('aria-label',t);
    h.innerHTML=Array.from(t).map(function(c,i){return '<span class="pm-ch" aria-hidden="true" style="--i:'+i+'">'+(c===' '?'&nbsp;':c.replace(/&/g,'&amp;').replace(/</g,'&lt;'))+'</span>'}).join('');
  });

  // ヒーローの写真をふわふわ
  var h1=d.querySelector('h1'),hero=h1&&(h1.closest('section')||h1.parentElement);
  if(hero)hero.querySelectorAll('.ph,img').forEach(function(el,i){if(!el.parentElement.closest('.ph'))el.classList.add('pm-float'),el.style.setProperty('--pm-fd',(-i*1.3)+'s')});

  // スクロールで現れる要素
  var sel='h1,h2,section .card,section .ph,section img,section p,section .btn,section li,section dl,section table,section form,footer>*';
  var list=[];
  d.querySelectorAll(sel).forEach(function(el){
    if(el.closest('header,.sample-bar,.pm-loader'))return;
    if(el.parentElement.closest('.pm-r'))return;
    el.classList.add('pm-r');list.push(el);
  });
  var rot=[-2,1.5,-1,2];
  list.forEach(function(el){
    var sib=Array.from(el.parentElement.children).filter(function(x){return x.classList.contains('pm-r')});
    var i=sib.indexOf(el);el.style.setProperty('--pm-d',Math.min(i*0.08,0.48)+'s');
    if(el.classList.contains('card'))el.style.setProperty('--pm-rot',rot[i%4]+'deg');
  });

  // 数字のカウントアップ
  function count(el){
    var raw=el.textContent.trim(),n=+raw.replace(/,/g,''),comma=raw.indexOf(',')>-1,s=performance.now();
    if(!(n>=10)||el.dataset.pmc)return;el.dataset.pmc=1;
    (function f(t){var p=Math.min(1,(t-s)/1400),v=Math.round(n*(1-Math.pow(1-p,3)));el.textContent=comma?v.toLocaleString('en-US'):v;if(p<1)requestAnimationFrame(f)})(s);
  }
  function nums(el){
    var c=[el].concat(Array.from(el.querySelectorAll('*')));
    c.forEach(function(x){if(!x.children.length&&/^\d[\d,]*$/.test(x.textContent.trim())&&!x.closest('time,footer,dd,td'))count(x)});
  }
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('pm-in');nums(e.target);io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px'});
  setTimeout(function(){list.forEach(function(el){io.observe(el)})},ld?650:0);
})();
