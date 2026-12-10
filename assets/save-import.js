/* 附K：把玩家手抄的清单（「名字 数字」一行一条）识别成结构化结果 */
(function(){
  var P=window.PKDATA||[], SD=window.SPDATA||{};
  var byZh={}; P.forEach(function(s){ byZh[s.zh]=s; });
  var out=document.getElementById('siOut'), ta=document.getElementById('siPaste'),
      go=document.getElementById('siGo'), clr=document.getElementById('siClear');
  if(!out||!go)return;

  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

  /* 一行可能长这样：
     索财灵的硬币 5 / 索财灵的硬币：5 点 / 特性胶囊 7 点/件 / 吐司面包,2
     妙蛙种子 lv.42 / 烈咬陆鲨 lv.55 闪光 */
  function parseLine(line){
    var t=line.replace(/[，,、;；\t]+/g,' ').trim();
    if(!t) return null;
    var m=t.match(/^(.+?)\s*[:：]?\s*(\d+)\s*(点)?(\s*\/\s*件)?$/);
    if(m && m[1] && !/lv\.?|等级/i.test(m[1])){
      return { kind:'point', name:m[1].replace(/[:：]\s*$/,'').trim(), value:+m[2] };
    }
    var sp=t.match(/^(.+?)\s*(?:lv\.?|等级)\s*(\d{1,3})\s*(闪光|异色)?$/i);
    if(sp){ return { kind:'mon', name:sp[1].trim(), lv:+sp[2], shiny:!!sp[3] }; }
    var day=t.match(/第\s*(\d+)\s*天/);
    if(day){ return { kind:'meta', day:+day[1], star:(t.match(/(\d+)\s*★/)||[])[1], raw:t }; }
    return { kind:'unknown', raw:t };
  }

  go.addEventListener('click', function(){
    var raw=(ta&&ta.value||'').trim();
    out.innerHTML='';
    if(!raw){ out.innerHTML='<p class="bad" style="margin:0">先把清单粘进框里。</p>'; return; }
    var lines=raw.split(/\r?\n/).map(parseLine).filter(Boolean);
    var points=[], mons=[], meta=[], unknown=[];
    lines.forEach(function(x){ (x.kind==='point'?points:x.kind==='mon'?mons:x.kind==='meta'?meta:unknown).push(x); });

    var h='';
    h+='<h3 style="margin-top:0">识别结果</h3>';
    h+='<div class="tw"><table><tbody>';
    h+='<tr><td>材料点数</td><td><b>'+points.length+'</b> 条</td></tr>';
    h+='<tr><td>伙伴</td><td><b>'+mons.length+'</b> 条</td></tr>';
    h+='<tr><td>营地进度</td><td><b>'+meta.length+'</b> 条</td></tr>';
    h+='<tr><td>没认出来</td><td><b>'+unknown.length+'</b> 条</td></tr>';
    h+='</tbody></table></div>';

    if(points.length){
      h+='<h3>材料点数</h3><div class="tw"><table><thead><tr><th>材料</th><th class="num">点数/件</th><th>档位</th></tr></thead><tbody>';
      var tiers={8:'基础',16:'进阶',28:'稀有'};
      points.forEach(function(p){
        var tier = p.value>=28?'稀有档':p.value>=16?'进阶档':p.value>=8?'基础档':'低值';
        h+='<tr><td><b>'+esc(p.name)+'</b></td><td class="num">'+p.value+'</td><td>'+tier+'</td></tr>';
      });
      h+='</tbody></table></div><div class="note">把这些填进 <a href="a5.html">附E 珍宝图鉴</a> 就补上了。想一次投满一档：8 点=基础档一次、16 点=进阶档一次、28 点=稀有档一次。</div>';
    }

    if(mons.length){
      h+='<h3>伙伴</h3><div class="tw"><table><thead><tr><th>伙伴</th><th class="num">等级</th><th>闪光</th><th>本站页</th></tr></thead><tbody>';
      mons.forEach(function(m){
        var s=byZh[m.name];
        h+='<tr><td>'+(s?('<a href="p/p'+s.d+'.html"><b>'+esc(s.zh)+'</b></a>'):('<b>'+esc(m.name)+'</b><span style="color:var(--ink3)">（索引里没这个名字，可能有错字）</span>'))+'</td>'
          +'<td class="num">'+(m.lv||'')+'</td><td>'+(m.shiny?'<span class="tag">闪光</span>':'—')+'</td>'
          +'<td>'+(s?'有':'—')+'</td></tr>';
      });
      h+='</tbody></table></div>';
    }

    if(meta.length){
      h+='<h3>营地进度</h3><ul>';
      meta.forEach(function(m){ h+='<li>第 '+(m.day||'?')+' 天'+(m.star?' · '+m.star+'★':'')+'</li>'; });
      h+='</ul>';
    }

    if(unknown.length){
      h+='<h3>没认出来的行</h3><div class="note">这些行不影响其他结果，随手看看是不是打错了：<br>'+unknown.slice(0,20).map(function(u){return esc(u.raw);}).join('<br>')+'</div>';
    }

    out.innerHTML=h;
  });

  if(clr) clr.addEventListener('click', function(){ if(ta)ta.value=''; out.innerHTML=''; });
})();
