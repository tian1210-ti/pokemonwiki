(function(){
  var CL=window.CLDATA||[], STEP=30;
  var W=document.getElementById('clWrap'),C=document.getElementById('clC'),Q=document.getElementById('clQ'),M=document.getElementById('clMore');
  if(!W||!CL.length)return;
  var view=[],shown=0;
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function render(list,start){
    var out='',end=Math.min(list.length,start+STEP);
    for(var i=start;i<end;i++){
      var it=list[i];
      out+='<details class="cl-item"><summary><span class="v">v'+esc(it.v)+'</span>'
        +'<span class="t">'+esc(it.t)+'</span><span class="d">'+esc(it.d)+'</span></summary>'
        +'<p class="sum">'+esc(it.s)+'</p><ul>';
      for(var j=0;j<it.x.length;j++)out+='<li>'+esc(it.x[j])+'</li>';
      out+='</ul></details>';
    }
    W.insertAdjacentHTML('beforeend',out); shown=end;
    M.style.display=end<list.length?'block':'none';
    M.textContent='显示更多（已显示 '+end+' / '+list.length+'）';
    C.textContent=list.length+' 版';
  }
  function reset(list){view=list;W.innerHTML='';shown=0;render(list,0);}
  reset(CL);
  M.addEventListener('click',function(){render(view,shown);});
  Q.addEventListener('input',function(){
    var v=Q.value.trim().toLowerCase();
    reset(v?CL.filter(function(r){return (r.v+' '+r.t+' '+r.s+' '+r.x.join(' ')).toLowerCase().indexOf(v)>=0;}):CL);
  });
})();
