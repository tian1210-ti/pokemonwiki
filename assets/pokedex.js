/* a1 伙伴索引：967 种，带学习器 / 道馆 / 进化筛选，每行链到物种详情页 */
(function(){
  var SP=window.PKDATA||[], SD=window.SPDATA||{}, STEP=150;
  var B=document.getElementById('spB'),C=document.getElementById('spC'),Q=document.getElementById('spQ'),
      M=document.getElementById('spMore'),F=document.getElementById('spF');
  if(!B||!SP.length)return;
  var view=[], shown=0;
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function meta(s){
    var d=SD[s.n]||{tm:[],gym:[],evoOut:[],evoIn:[]};
    return d;
  }
  function render(list,start){
    var out='',end=Math.min(list.length,start+STEP);
    for(var i=start;i<end;i++){
      var r=list[i], d=meta(r), badges='';
      if(d.tm.length)badges+='<span class="tag" style="margin-left:6px">学习器 '+d.tm.length+'</span>';
      if(d.gym.length)badges+='<span class="tag p" style="margin-left:4px">道馆 '+d.gym.length+'</span>';
      if(d.evoOut.length||d.evoIn.length)badges+='<span class="tag r" style="margin-left:4px">进化道具</span>';
      out+='<tr><td class="num" style="color:var(--ink3)">#'+r.d+'</td>'
        +'<td><a href="p/p'+r.d+'.html"><b>'+esc(r.zh)+'</b></a>'+badges+'</td>'
        +'<td style="font-family:var(--mono);font-size:11.5px;color:var(--ink3)">'+esc(r.n)+'</td></tr>';
    }
    B.insertAdjacentHTML('beforeend',out); shown=end;
    M.style.display=end<list.length?'block':'none';
    M.textContent='显示更多（已显示 '+end+' / '+list.length+'）';
    C.textContent=list.length+' 种';
  }
  function apply(){
    var v=(Q&&Q.value?Q.value.trim().toLowerCase():''), f=F?F.value:'';
    view=SP.filter(function(r){
      var d=meta(r);
      if(f==='tm'&&!d.tm.length)return false;
      if(f==='gym'&&!d.gym.length)return false;
      if(f==='evo'&&!(d.evoOut.length||d.evoIn.length))return false;
      if(f==='notm'&&d.tm.length)return false;
      if(!v)return true;
      return r.n.toLowerCase().indexOf(v)>=0||r.zh.indexOf(v)>=0||r.d.indexOf(v)>=0;
    });
    B.innerHTML='';shown=0;render(view,0);
  }
  apply();
  M.addEventListener('click',function(){render(view,shown);});
  if(Q)Q.addEventListener('input',apply);
  if(F)F.addEventListener('change',apply);
})();
