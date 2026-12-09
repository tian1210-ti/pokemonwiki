(function(){
  "use strict";
  var KEY='kbm:theme';
  try{
    var t=localStorage.getItem(KEY);
    if(t!=='light'&&t!=='dark'){t=matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
    if(t==='dark')document.documentElement.setAttribute('data-theme','dark');
  }catch(e){}
  var th=document.getElementById('thBtn');
  if(th)th.addEventListener('click',function(){
    var d=document.documentElement.getAttribute('data-theme')==='dark';
    if(d)document.documentElement.removeAttribute('data-theme');else document.documentElement.setAttribute('data-theme','dark');
    try{localStorage.setItem(KEY,d?'light':'dark');}catch(e){}
  });

  var NAV=window.NAV||[], cur=document.body.getAttribute('data-page');
  function grp(n){return n.id.charAt(0)==='a'?'附录':'正文';}
  function build(el,withHref){
    if(!el)return;
    var html='<div class="rh">章节导航</div>',g='';
    NAV.forEach(function(n){
      var gg=grp(n);
      if(gg!==g){html+='<div class="grp">'+gg+'</div>';g=gg;}
      html+='<a href="'+n.file+'"'+(n.id===cur?' class="on"':'')+'><span class="n">'+n.num+'</span><span>'+n.title+'</span></a>';
    });
    el.innerHTML=html;
  }
  build(document.getElementById('rail'));
  var drawer=document.getElementById('drawer'), scrim=document.getElementById('scrim'), scrim2=document.getElementById('scrim2');
  build(drawer);
  function open(){drawer.classList.add('open');scrim.classList.add('on');}
  function close(){drawer.classList.remove('open');scrim.classList.remove('on');}
  var tb=document.getElementById('tocBtn'); if(tb)tb.addEventListener('click',open);
  if(scrim)scrim.addEventListener('click',close);
  var dm=document.getElementById('dockMenu'); if(dm)dm.addEventListener('click',function(e){e.preventDefault();open();});
  drawer.addEventListener('click',function(e){if(e.target.closest('a'))close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){close();var r=document.getElementById('qres');if(r)r.classList.remove('on');}});

  /* 站内搜索（跨页） */
  var q=document.getElementById('q'), res=document.getElementById('qres'), clr=document.getElementById('qclr');
  var IDX=(window.SEARCH||[]).slice();
  var ALIAS=[['闪光','c11.html'],['点石成金','c11.html'],['珍宝','a5.html'],['点数','a5.html'],['工坊','c17.html'],
    ['口粮','c07.html'],['电力','c08.html'],['天梯','c14.html'],['守擂','c14.html'],['势力','c14.html'],
    ['试炼','c15.html'],['海克斯','c15.html'],['存档','c19.html'],['换机','c19.html'],['道馆','c13.html'],
    ['神兽','x2.html'],['光环','x2.html'],['席位','x2.html'],['时间','x1.html'],['回档','x1.html'],['袭击','x1.html'],['图鉴','a1.html'],['版本','a2.html'],['速查','a3.html'],['工具','c21.html'],['计算器','c21.html']];
  ALIAS.forEach(function(a){IDX.push({t:a[0],u:a[1],s:'快捷入口'});});
  function hide(){if(res)res.classList.remove('on');}
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function run(){
    if(!q||!res)return;
    var v=q.value.trim().toLowerCase();
    if(clr)clr.style.display=v?'block':'none';
    if(!v){hide();res.innerHTML='';return;}
    var hit=IDX.filter(function(x){return (x.t+' '+x.s).toLowerCase().indexOf(v)>=0;}).slice(0,12);
    if(!hit.length){res.innerHTML='<div class="empty">没找到「'+esc(q.value.trim())+'」</div>';res.classList.add('on');return;}
    res.innerHTML=hit.map(function(x){
      return '<a href="'+x.u+'"><span class="k">'+esc(x.t)+'</span><span class="s">'+esc(x.s.slice(0,60))+'</span></a>';
    }).join('');
    res.classList.add('on');
  }
  if(q){q.addEventListener('input',run);q.addEventListener('focus',function(){if(q.value.trim())run();});}
  if(clr)clr.addEventListener('click',function(){q.value='';hide();clr.style.display='none';q.focus();});
  document.addEventListener('click',function(e){if(!e.target.closest('#searchWrap'))hide();});

  /* 进度与回顶 */
  var prog=document.getElementById('prog'), top=document.getElementById('top');
  function onScroll(){
    var h=document.documentElement, max=h.scrollHeight-h.clientHeight, y=h.scrollTop||document.body.scrollTop;
    if(prog)prog.style.width=(max>0?(y/max*100):0)+'%';
    if(top)top.classList.toggle('on',y>700);
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();
  if(top)top.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'});});
})();
