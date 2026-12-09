(function(){
  var P=document.getElementById('pbP'),N=document.getElementById('pbN'),O=document.getElementById('pbOut');
  if(!P||!N||!O)return;
  function fmt(x){return (x*100).toFixed(2)+'%';}
  function calc(){
    var p=parseFloat(P.value)/100, n=parseInt(N.value,10);
    if(!(p>0)||!(n>0)){O.textContent='填一下单次概率和次数。';return;}
    if(p>1)p=1;
    var all=Math.pow(p,n), atLeast=1-Math.pow(1-p,n);
    O.innerHTML='<p style="margin-top:0">连续 <b>'+n+'</b> 次全部命中：<b>'+fmt(all)+'</b>（'+(all*100).toFixed(1)+'%）</p>'
      +'<p style="margin-bottom:0">至少命中 1 次：<b>'+fmt(atLeast)+'</b>；期望命中次数约 <b>'+(p*n).toFixed(2)+'</b> 次。</p>';
  }
  P.addEventListener('input',calc); N.addEventListener('input',calc); calc();
})();
