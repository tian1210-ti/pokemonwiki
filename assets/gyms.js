/* a7 道馆全阵容：招式显示中文名 / 属性色，宝可梦名链到物种页 */
(function(){
  var G=window.GYMS||[], SD=window.SPDATA||{};
  var box=document.getElementById('gymBox'), q=document.getElementById('gymQ'), c=document.getElementById('gymC'),
      reg=document.getElementById('gymReg');
  if(!box||!G.length)return;
  var TYPE_ZH={Normal:'一般',Fire:'火',Water:'水',Electric:'电',Grass:'草',Ice:'冰',Fighting:'格斗',
    Poison:'毒',Ground:'地面',Flying:'飞行',Psychic:'超能力',Bug:'虫',Rock:'岩石',Ghost:'幽灵',
    Dragon:'龙',Dark:'恶',Steel:'钢',Fairy:'妖精'};
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  var KIND={gym:'馆主','elite-four':'四天王',champion:'冠军'};

  if(reg){
    reg.innerHTML='<option value="">全部 9 个地区</option>'+G.map(function(g){
      return '<option value="'+g.id+'">'+esc(g.name)+'（'+g.stages.length+' 场）</option>';
    }).join('');
    reg.addEventListener('change',render);
  }

  function mvs(p){
    if(!p.mv||!p.mv.length) return '<span style="color:var(--ink3)">—</span>';
    return p.mv.map(function(m){
      if(m.zh) return '<span class="tpill '+String(m.type||'').toLowerCase()+'">'+esc(m.zh)+'<span style="font-family:var(--mono);font-size:10px;opacity:.7"> '+(m.cls==='status'?'—':m.power)+'</span></span>';
      return '<span class="tpill" title="官方招式编号，名称未随资源包下发">#'+m.id+'</span>';
    }).join(' ');
  }

  function render(){
    var v=(q&&q.value?q.value.trim():''), rid=reg?reg.value:'';
    var total=0, html='', shownMv=0, allMv=0;
    G.forEach(function(g){
      if(rid&&g.id!==rid)return;
      var st=g.stages.filter(function(s){
        if(!v)return true;
        var hay=s.name+' '+(s.party||[]).map(function(p){return p.zh+(p.n?' '+(SD[p.n]?'':'')+'':'');}).join(' ');
        return hay.indexOf(v)>=0;
      });
      if(!st.length)return;
      total+=st.length;
      html+='<h2>'+esc(g.name)+' · 第 '+g.gen+' 世代 <span class="tag">'+st.length+' 场</span>'
        +(g.edition?' <span class="tag g">'+esc(g.edition)+'</span>':'')+'</h2>';
      html+='<div class="tw"><table class="sptable"><thead><tr><th>对手</th><th>类型</th><th>阵容（等级）</th><th>招式</th></tr></thead><tbody>';
      st.forEach(function(s){
        var party=(s.party&&s.party.length)? s.party.map(function(p){
          var nm=p.n? '<a href="p/p'+p.d+'.html">'+esc(p.zh)+'</a>' : esc(p.zh);
          return nm+(p.lv?' <span style="color:var(--ink3);font-family:var(--mono);font-size:11px">Lv.'+p.lv+'</span>':'');
        }).join('<br>') : '<span style="color:var(--ink3)">（阵容数据待补：分支结构关卡）</span>';
        var mv=(s.party&&s.party.length)? s.party.map(function(p){
          (p.mv||[]).forEach(function(m){ allMv++; if(m.zh)shownMv++; });
          return '<div style="margin-bottom:4px">'+mvs(p)+'</div>';
        }).join('') : '<span style="color:var(--ink3)">—</span>';
        html+='<tr><td><b>'+esc(s.name)+'</b>'+(s.league?' <span class="tag r">联盟</span>':'')+'</td>'
          +'<td>'+esc(KIND[s.kind]||s.kind||'')+'</td><td>'+party+'</td><td style="line-height:2">'+mv+'</td></tr>';
      });
      html+='</tbody></table></div>';
    });
    box.innerHTML=html;
    if(c)c.textContent=total+' 场';
    var st2=document.getElementById('gymMvStat');
    if(st2)st2.textContent='共 '+allMv+' 条招式记录，其中 '+shownMv+' 条能对上学习器表的中文名（'+(allMv?Math.round(shownMv/allMv*100):0)+'%），其余只有官方编号。';
  }
  if(q)q.addEventListener('input',render);
  render();
})();
