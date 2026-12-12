(function(){
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('gnav'),header=document.querySelector('.site-header');
  function close(){nav.classList.remove('is-open');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','メニューを開く');}
  btn.addEventListener('click',function(){
    var open=nav.classList.toggle('is-open');
    btn.setAttribute('aria-expanded',open?'true':'false');
    btn.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');
  });
  nav.addEventListener('click',function(e){if(e.target.tagName==='A')close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  function onScroll(){header.classList.toggle('is-scrolled',window.scrollY>8);}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
})();
(function(){
  var form=document.querySelector('.js-form');
  if(form){form.addEventListener('submit',function(e){
    e.preventDefault();
    if(!form.checkValidity()){form.reportValidity();return;}
    var m=document.querySelector('.form-msg');m.classList.add('is-show');m.focus();
  });}
  var btns=document.querySelectorAll('.filter button');
  btns.forEach(function(b){b.addEventListener('click',function(){
    btns.forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');
    var c=b.dataset.cat;document.querySelectorAll('.news-list li').forEach(function(li){li.hidden=!(c==='all'||li.dataset.cat===c)});
  });});
})();
