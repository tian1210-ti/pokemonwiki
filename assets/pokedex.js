(function(){
  var SP=window.PKDATA||[], STEP=120;
  var B=document.getElementById('spB'),C=document.getElementById('spC'),Q=document.getElementById('spQ'),M=document.getElementById('spMore');
  if(!B||!SP.length)return;
  var view=[], shown=0;
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function render(list,start){
    var out='',end=Math.min(list.length,start+STEP);
    for(var i=start;i<end;i++){
      var r=list[i];
      out+='<tr><td class="num" style="color:var(--ink3)">#'+r.d+'</td><td><b>'+esc(r.zh)+'</b></td>'
        +'<td style="font-family:var(--mono);font-size:11.5px;color:var(--ink3)">'+esc(r.n)+'</td></tr>';
    }
    B.insertAdjacentHTML('beforeend',out); shown=end;
    M.style.display=end<list.length?'block':'none';
    M.textContent='显示更多（已显示 '+end+' / '+list.length+'）';
    C.textContent=list.length+' 种';
  }
  function reset(list){view=list;B.innerHTML='';shown=0;render(list,0);}
  reset(SP);
  M.addEventListener('click',function(){render(view,shown);});
  Q.addEventListener('input',function(){
    var v=Q.value.trim().toLowerCase();
    reset(v?SP.filter(function(r){return r.n.toLowerCase().indexOf(v)>=0||r.zh.indexOf(v)>=0;}):SP);
  });
})();
