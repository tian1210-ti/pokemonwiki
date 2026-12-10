(function(){
  var G=window.GYMS||[];
  var box=document.getElementById('gymBox'), q=document.getElementById('gymQ'), c=document.getElementById('gymC');
  if(!box||!G.length)return;
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function render(){
    var v=(q&&q.value?q.value.trim():'');
    var total=0,html='';
    G.forEach(function(g){
      var st=g.stages.filter(function(s){return !v||(s.name+' '+s.party.map(function(p){return p.zh;}).join(' ')).indexOf(v)>=0;});
      if(!st.length)return;
      total+=st.length;
      html+='<h2>'+esc(g.name)+' · 第 '+g.gen+' 世代 <span class="tag">'+st.length+' 场</span></h2>';
      html+='<div class="tw"><table><thead><tr><th>对手</th><th>类型</th><th>阵容（等级）</th></tr></thead><tbody>';
      st.forEach(function(s){
        var kind=s.kind==='gym'?'馆主':(s.kind==='elite-four'?'四天王':(s.kind==='champion'?'冠军':(s.kind||'')));
        var party=s.party.length? s.party.map(function(p){return esc(p.zh)+(p.lv?' <span style="color:var(--ink3);font-family:var(--mono);font-size:11px">Lv.'+p.lv+'</span>':'');}).join(' · ') : '<span style="color:var(--ink3)">（阵容数据待补）</span>';
        html+='<tr><td><b>'+esc(s.name)+'</b></td><td>'+esc(kind)+'</td><td>'+party+'</td></tr>';
      });
      html+='</tbody></table></div>';
    });
    box.innerHTML=html;
    if(c)c.textContent=total+' 场';
  }
  if(q)q.addEventListener('input',render);
  render();
})();
