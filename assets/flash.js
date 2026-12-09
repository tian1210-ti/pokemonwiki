(function(){
  var T=document.getElementById('fkT'),S=document.getElementById('fkS'),
      Z=document.getElementById('fkZ'),P=document.getElementById('fkP'),O=document.getElementById('fkOut');
  if(!T||!S||!O)return;
  function f(x){return (x<0.0001?x.toFixed(5):(x*100).toFixed(2)+'%');}
  function calc(){
    var n=parseFloat(T.value)||0,k=parseFloat(S.value)||0,z=parseFloat(Z.value)||1.96,want=parseFloat(P.value)||0.9;
    if(n<=0){O.innerHTML='先填累计遭遇次数。';return;}
    if(k>n)k=n,S.value=n;
    var p=k/n;
    if(k===0){
      var up=3/n;
      O.innerHTML='<p style="margin-top:0">目前 <b>0</b> 次闪光。按三次法则，真实概率的 95% 上限约 <b>'+f(up)+'</b>，也就是平均<b>至少每 '+Math.ceil(1/up)+'</b> 次才出 1 只。</p><p style="margin-bottom:0;color:var(--ink3);font-size:12px">样本太少区间会很宽。</p>';
      return;
    }
    var den=1+z*z/n,c=(p+z*z/(2*n))/den,half=(z/den)*Math.sqrt(p*(1-p)/n+z*z/(4*n*n));
    var lo=Math.max(0,c-half),hi=Math.min(1,c+half);
    var need=(p>0&&p<1)?Math.ceil(Math.log(1-want)/Math.log(1-p)):0;
    O.innerHTML='<p style="margin-top:0">实测 <b>'+k+' / '+n+'</b>，点估计 <b>'+f(p)+'</b>（约每 '+Math.round(1/p)+' 次出 1 只）。</p>'
      +'<p>真实概率置信区间约 <b>'+f(lo)+' ~ '+f(hi)+'</b>。</p>'
      +(need?'<p style="margin-bottom:0">按这个手感，刷到至少 1 只、把握 '+Math.round(want*100)+'%，大约需要 <b>'+need+'</b> 次遭遇。</p>':'');
  }
  ['fkT','fkS','fkZ','fkP'].forEach(function(id){var e=document.getElementById(id);if(e)e.addEventListener('input',calc);});
  calc();
})();
