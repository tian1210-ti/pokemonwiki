/* a9 招式图鉴：搜索 / 按属性与分类筛选 / 点开看学习机与习得物种 */
(function(){
  var D=window.MOVEDATA||{}, M=D.moves||{}, P=window.PKDATA||[];
  var box=document.getElementById('mvBox'), q=document.getElementById('mvQ'),
      tf=document.getElementById('mvType'), cf=document.getElementById('mvCls'),
      cnt=document.getElementById('mvC'), more=document.getElementById('mvMore');
  if(!box)return;
  var bySlug={}; P.forEach(function(s){bySlug[s.n]=s;});
  var TYPE_ZH={Normal:'一般',Fire:'火',Water:'水',Electric:'电',Grass:'草',Ice:'冰',Fighting:'格斗',
    Poison:'毒',Ground:'地面',Flying:'飞行',Psychic:'超能力',Bug:'虫',Rock:'岩石',Ghost:'幽灵',
    Dragon:'龙',Dark:'恶',Steel:'钢',Fairy:'妖精'};
  var CLS_ZH={physical:'物理',special:'特殊',status:'变化'};
  var list=Object.keys(M).map(function(k){return M[k];});
  list.sort(function(a,b){return (a.tm||999)-(b.tm||999);});
  var STEP=40, shown=0, view=list;

  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function pill(t){return '<span class="tpill '+String(t||'').toLowerCase()+'">'+esc(TYPE_ZH[t]||t||'?')+'</span>';}

  function learnersHtml(mv){
    var l=mv.learners||[];
    if(!l.length) return '<span style="color:var(--ink3)">（学习器数据里没有绑定物种）</span>';
    var out=l.slice(0,60).map(function(n){
      var s=bySlug[n];
      return s? '<a href="p/p'+s.d+'.html">'+esc(s.zh)+'</a>' : '<span>'+esc(n)+'</span>';
    }).join('、');
    if(l.length>60) out+=' 等 <b>'+l.length+'</b> 种';
    return '<div style="font-size:12.8px;line-height:2;color:var(--ink2)">'+out+'</div>';
  }

  function render(){
    var v=(q&&q.value?q.value.trim().toLowerCase():''), t=tf?tf.value:'', c=cf?cf.value:'';
    view=list.filter(function(m){
      if(t&&m.type!==t)return false;
      if(c&&m.cls!==c)return false;
      if(!v)return true;
      return ((m.zh||'')+' '+(m.slug||'')+' '+(m.desc||'')).toLowerCase().indexOf(v)>=0;
    });
    box.innerHTML='';
    if(cnt)cnt.textContent=view.length+' 招';
    append(0);
  }
  function append(start){
    var end=Math.min(view.length,start+STEP), html='';
    for(var i=start;i<end;i++){
      var m=view[i];
      html+='<div class="spbox" style="margin:0 0 10px">'
        +'<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:baseline">'
        +'<b style="font-size:15.5px">'+esc(m.zh)+'</b>'
        +pill(m.type)
        +'<span class="tpill">'+esc(CLS_ZH[m.cls]||m.cls||'')+'</span>'
        +'<span class="numcol" style="margin-left:auto">'+((m.cls==='status')?'威力 —':'威力 '+m.power)+'</span>'
        +(m.tm?'<a class="tpill" href="a8.html" style="text-decoration:none">学习器 '+(m.tm<100?('0'+m.tm):m.tm)+'</a>':'')
        +'<span class="numcol">#'+esc(m.id)+'</span>'
        +'</div>'
        +'<p style="font-size:13.4px;color:var(--ink2);margin:7px 0 0">'+esc(m.desc)+'</p>'
        +(m.official?'<p style="font-size:12px;color:var(--ink3);margin:4px 0 0;font-family:var(--mono)">'+esc(m.official)+'</p>':'')
        +'<div style="margin-top:8px"><span style="font-size:12px;color:var(--ink3)">可学习机学会（'+m.nLearn+' 种）：</span>'+learnersHtml(m)+'</div>'
        +'</div>';
    }
    box.insertAdjacentHTML('beforeend',html);
    shown=end;
    if(more){
      more.style.display=end<view.length?'block':'none';
      more.textContent='显示更多（已显示 '+end+' / '+view.length+'）';
    }
  }
  if(more)more.addEventListener('click',function(){append(shown);});
  if(q)q.addEventListener('input',render);
  if(tf)tf.addEventListener('change',render);
  if(cf)cf.addEventListener('change',render);
  render();
})();
