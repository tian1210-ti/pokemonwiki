(function(){
  var A=window.ITEMS||[];
  var box=document.getElementById('itemBox'), q=document.getElementById('itemQ'),
      sel=document.getElementById('itemCat'), c=document.getElementById('itemC');
  if(!box||!A.length)return;
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  var cats=['全部'].concat([...new Set(A.map(function(o){return o.category_name||'其它';}))]);
  if(sel)sel.innerHTML=cats.map(function(x){return '<option>'+x+'</option>';}).join('');
  var RAR={common:'普通',uncommon:'常见',rare:'稀有',legendary:'传说'};
  function render(){
    var v=(q&&q.value?q.value.trim():'').toLowerCase(), cat=sel?sel.value:'全部';
    var list=A.filter(function(o){
      if(cat!=='全部'&&(o.category_name||'其它')!==cat)return false;
      if(!v)return true;
      return ((o.name||'')+' '+(o.name_en||'')+' '+(o.description||'')).toLowerCase().indexOf(v)>=0;
    });
    var html='<div class="tw"><table><thead><tr><th>名称</th><th>英文</th><th>分类</th><th>稀有</th><th>来源</th><th>说明</th></tr></thead><tbody>';
    list.forEach(function(o){
      html+='<tr><td><b>'+esc(o.name)+'</b></td><td style="font-family:var(--mono);font-size:11.5px;color:var(--ink3)">'+esc(o.name_en)+'</td>'
        +'<td>'+esc(o.category_name)+'</td><td>'+esc(RAR[o.rarity]||o.rarity||'')+'</td>'
        +'<td style="font-size:11.5px;color:var(--ink3)">'+esc((o.sources||[]).join(' / '))+'</td>'
        +'<td style="font-size:12.4px;color:var(--ink2)">'+esc(o.description)+'</td></tr>';
    });
    html+='</tbody></table></div>';
    box.innerHTML=html;
    if(c)c.textContent=list.length+' 件';
  }
  if(q)q.addEventListener('input',render);
  if(sel)sel.addEventListener('change',render);
  render();
})();
