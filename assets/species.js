/* 物种详情页：由 p/p####.html 调用，数据来自 assets/species-data.js + moves-data.js + pokedex-data.js */
(function(){
  var S=window.SPDATA||{}, D=window.MOVEDATA||{}, M=D.moves||{}, P=window.PKDATA||[];
  var body=document.body, slug=body.getAttribute('data-sp'), d=body.getAttribute('data-d');
  var sp=null, idx=-1;
  for(var i=0;i<P.length;i++){ if(P[i].n===slug){sp=P[i];idx=i;break;} }
  var host=document.getElementById('spDyn');
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  if(!sp){ if(host)host.innerHTML='<p class="bad">找不到这只伙伴的数据（data-sp='+esc(slug)+'）。</p>'; return; }
  if(!host)return;
  var dat=S[slug]||{tm:[],gym:[],evoOut:[],evoIn:[]};
  var bySlug={}; P.forEach(function(s){bySlug[s.n]=s;});
  var byMoveId={}; for(var mk in M){ byMoveId[M[mk].id]=M[mk]; }
  var TYPE_ZH={Normal:'一般',Fire:'火',Water:'水',Electric:'电',Grass:'草',Ice:'冰',Fighting:'格斗',
    Poison:'毒',Ground:'地面',Flying:'飞行',Psychic:'超能力',Bug:'虫',Rock:'岩石',Ghost:'幽灵',
    Dragon:'龙',Dark:'恶',Steel:'钢',Fairy:'妖精'};
  var CLS_ZH={physical:'物理',special:'特殊',status:'变化'};
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function tpill(t){return '<span class="tpill '+String(t||'').toLowerCase()+'">'+esc(TYPE_ZH[t]||t||'?')+'</span>';}
  function spLink(n,txt){var s=bySlug[n];return s?('<a href="p'+s.d+'.html">'+esc(txt||s.zh)+'</a>'):esc(txt||n);}
  function pad(n,w){n=String(n);while(n.length<w)n='0'+n;return n;}

  /* ---------- 图鉴档案（属性 / 性别比 / 体型 / 特殊分类 / 进化链层级） ---------- */
  var DX=(window.SPDEX||{})[slug];
  if(DX){
    var host0=document.getElementById('dexInfo');
    var genderTxt = DX.genderRate===-1 ? '无性别'
      : DX.genderRate===0 ? '只有 ♂'
      : (DX.genderRate===254 ? '只有 ♀' : '♂ '+Math.round((1-DX.genderRate/254)*100)+'% ／ ♀ '+Math.round(DX.genderRate/254*100)+'%');
    var SHAPE={quadruped:'四足',biped:'双足',winged:'有翼',serpentine:'蛇形',fish:'鱼类',armor:'甲胄',arms:'双臂',blob:'软体',squiggle:'细长',tentacles:'触手',heads:'多头',humanoid:'人形',legs:'多足',insectoid:'虫形',ball:'球形',torso_only:'躯干',sprite:'精灵'};
    var flags=[];
    if(DX.legendary)flags.push('传说');
    if(DX.mythical)flags.push('幻之');
    if(DX.paradox)flags.push('悖谬宝可梦');
    if(DX.ultraBeast)flags.push('究极异兽');
    var fromSp = DX.fromId ? (P[DX.fromId-1]||null) : null;
    var hh='<h2 id="dex">图鉴档案</h2>';
    hh+='<div class="spgrid">';
    hh+='<div class="spbox"><h4>属性</h4><p>'+(DX.types||[]).map(function(t){return tpill(t);}).join(' ')+'</p></div>';
    hh+='<div class="spbox"><h4>性别比例</h4><p>'+genderTxt+'</p></div>';
    hh+='<div class="spbox"><h4>体型</h4><p>'+(SHAPE[DX.bodyShape]||DX.bodyShape||'—')+'</p></div>';
    hh+='<div class="spbox"><h4>分类</h4><p>'+(flags.length?flags.join(' · '):'普通伙伴')+'</p></div>';
    hh+='</div>';
    if(fromSp||DX.stage){
      hh+='<p style="font-size:13.4px;color:var(--ink2);margin:10px 0 0">进化链位置：<b>第 '+(DX.stage||1)+' 阶</b>'
        + (fromSp?('，由 <a href="p'+fromSp.d+'.html">'+esc(fromSp.zh)+'</a> 进化而来'):'，是这条链的起点')
        + '。'+(DX.chainId?('同一进化链编号 '+DX.chainId+'。'):'')+'</p>';
    }
    if(host0)host0.innerHTML=hh;
  }

  var h='';
  /* 学习机池 */
  h+='<h2 id="tm">可学会的招式（学习器）</h2>';
  if(dat.tm&&dat.tm.length){
    h+='<p style="color:var(--ink3);font-size:13px;margin:0 0 8px">共 <b>'+dat.tm.length+'</b> 招，全部是学习器能教的（一张学习器对应一招，学会一次就能反复教给任何符合条件的伙伴）。旧营地里用掉、后来找不到的学习器，也能在背包里重新翻出来。</p>';
    h+='<div class="mvlist">';
    dat.tm.forEach(function(k){
      var m=M[k]; if(!m)return;
      h+='<a href="a9.html">'+tpill(m.type)+'<span>'+esc(m.zh)+'</span>'
        +'<span class="pw">'+(m.cls==='status'?'—':m.power)+'</span>'
        +'<span class="pw">'+(CLS_ZH[m.cls]||'').slice(0,1)+'</span></a>';
    });
    h+='</div>';
  }else{
    h+='<p style="color:var(--ink3)">这一只在学习器表里没有可学招式。游戏里 <b>铁壳蛹 / 甲壳茧 / 盾甲茧</b> 这类中间形态本来就不吃学习机；<b>科斯莫古 / 科斯莫姆</b> 只有变化招；<b>鲤鱼王、百变怪、图图犬、未知图腾</b> 同理。养成路线以进化后形态为准。</p>';
  }

  /* 道馆出场 */
  h+='<h2 id="gym">道馆 / 四天王 / 冠军出场</h2>';
  if(dat.gym&&dat.gym.length){
    var KIND={gym:'馆主','elite-four':'四天王',champion:'冠军'};
    h+='<div class="tw"><table class="sptable"><thead><tr><th>地区</th><th>对手</th><th>类型</th><th class="num">等级</th><th>招式（官方编号）</th></tr></thead><tbody>';
    dat.gym.forEach(function(g){
      var mv=(g.moves||[]).map(function(id){
        var hit=byMoveId[id];
        return hit?('<span class="tpill '+String(hit.type).toLowerCase()+'">'+esc(hit.zh)+'</span>'):('<span class="tpill" title="官方招式编号，名称未随资源包下发">#'+id+'</span>');
      }).join(' ')||'<span style="color:var(--ink3)">（数据里没有招式字段）</span>';
      h+='<tr><td>'+esc(g.gym)+'</td><td><b>'+esc(g.stage)+'</b></td><td>'+esc(KIND[g.kind]||g.kind||'')+'</td>'
        +'<td class="num">'+(g.lv||'')+'</td><td style="line-height:2">'+mv+'</td></tr>';
    });
    h+='</tbody></table></div>';
  }else{
    h+='<p style="color:var(--ink3)">这一只没有出现在九地区道馆 / 联盟里（129 场对手名单里没有它），所以查不到它的出场等级和配招。</p>';
  }

  /* 道具触发进化 */
  if((dat.evoOut&&dat.evoOut.length)||(dat.evoIn&&dat.evoIn.length)){
    h+='<h2 id="evo">道具触发的进化</h2><div class="tw"><table><thead><tr><th>方向</th><th>伙伴</th><th>道具</th></tr></thead><tbody>';
    (dat.evoIn||[]).forEach(function(e){
      h+='<tr><td>← 由</td><td>'+spLink(e.from)+'</td><td>'+esc(e.item)+'</td></tr>';
    });
    (dat.evoOut||[]).forEach(function(e){
      h+='<tr><td>→ 进化为</td><td>'+spLink(e.to,e.toZh)+'</td><td>'+esc(e.item)+'</td></tr>';
    });
    h+='</tbody></table></div>';
  }

  /* 数值自测入口 */
  h+='<h2 id="probe">想知道它的攻击和速度有多高？可以自己测</h2>'
   +'<p>伙伴资料卡上写的是六项实数（已经算进等级、个体值、努力值、性格），<b>种族值官方从来没公布过</b>。能替代的办法是：找一发<b>群体招式</b>（地震｜冲浪｜放电｜暴风｜热风）打在它身上，看扣多少血——这几种招式威力固定、命中 100、伤害不浮动，算出来的数跟个体值和努力值完全无关，换谁来测都一样。</p>'
   +'<p><a class="btn" href="../a10.html?who='+encodeURIComponent(slug)+'">在数值自测里对着 '+esc(sp.zh)+' 算一算 →</a></p>';

  /* 上一只 / 下一只 */
  var prev=idx>0?P[idx-1]:null, next=idx>=0&&idx<P.length-1?P[idx+1]:null;
  h+='<div class="spnav">';
  h+= prev?('<a href="p'+prev.d+'.html">← #'+prev.d+' '+esc(prev.zh)+'</a>'):'<span></span>';
  h+= '<a href="../a1.html">附A 伙伴索引</a>';
  h+= next?('<a href="p'+next.d+'.html">#'+next.d+' '+esc(next.zh)+' →</a>'):'<span></span>';
  h+='</div>';

  /* 键盘导航提示 */
  h+='<p class="spkeys"><kbd>←</kbd> 上一只 &nbsp; <kbd>→</kbd> 下一只 &nbsp; <kbd>↑</kbd> 回伙伴索引</p>';

  host.innerHTML=h;

  /* 键盘导航 */
  var prevUrl = prev ? ('p'+prev.d+'.html') : null;
  var nextUrl = next ? ('p'+next.d+'.html') : null;
  document.addEventListener('keydown', function(e){
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'ArrowLeft' && prevUrl) { location.href = prevUrl; }
    else if (e.key === 'ArrowRight' && nextUrl) { location.href = nextUrl; }
    else if (e.key === 'ArrowUp') { location.href = '../a1.html'; }
  });
})();
