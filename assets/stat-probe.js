/* a10 数值自测：用同属性群攻反推对手的攻防指数，并给出速度区间 */
(function(){
  var D=window.MOVEDATA||{}, P=window.PKDATA||[];
  var bySlug={}; P.forEach(function(s){bySlug[s.n]=s;});
  var TYPE_ZH={Normal:'一般',Fire:'火',Water:'水',Electric:'电',Grass:'草',Ice:'冰',Fighting:'格斗',
    Poison:'毒',Ground:'地面',Flying:'飞行',Psychic:'超能力',Bug:'虫',Rock:'岩石',Ghost:'幽灵',
    Dragon:'龙',Dark:'恶',Steel:'钢',Fairy:'妖精'};

  var SPREAD={
    ground:  {zh:'地震',     en:'Earthquake', type:'Ground',  power:100},
    water:   {zh:'冲浪',     en:'Surf',       type:'Water',   power:90},
    electric:{zh:'放电',     en:'Discharge',  type:'Electric',power:80},
    flying:  {zh:'暴风',     en:'Hurricane',  type:'Flying',  power:110},
    fire:    {zh:'热风',     en:'Heat Wave',  type:'Fire',    power:95},
    ice:     {zh:'冰冻之风', en:'Icy Wind',   type:'Ice',     power:55}
  };
  var SIDE={3:{k:1.5,x:'效果绝佳'},2:{k:1,x:'一般'},1:{k:0.5,x:'效果不好'},0:{k:0,x:'没有效果'}};

  var A=document.getElementById('pbA'), B=document.getElementById('pbB'),
      SIDE1=document.getElementById('pbSide'), LV=document.getElementById('pbLv'),
      STAGE=document.getElementById('pbStage'), HP=document.getElementById('pbHp'),
      DF=document.getElementById('pbDef'), SPE=document.getElementById('pbSpe'),
      RUN=document.getElementById('pbRun'), OUT=document.getElementById('pbOut'),
      SPEOUT=document.getElementById('pbSpeOut'), PAIR=document.getElementById('pbPair');
  if(!A||!B||!OUT)return;

  function fill(sel){
    sel.innerHTML=P.map(function(s){return '<option value="'+s.n+'">#'+s.d+' '+s.zh+'</option>';}).join('');
  }
  fill(A); fill(B);
  var qs=(location.search||'').replace(/^\?/,'').split('&').reduce(function(o,kv){
    if(!kv)return o; var a=kv.split('='); o[decodeURIComponent(a[0])]=decodeURIComponent(a[1]||''); return o;},{});
  if(qs.who&&bySlug[qs.who])A.value=qs.who;
  else if(bySlug['garchomp'])A.value='garchomp';
  if(bySlug['cresselia'])B.value='cresselia';
  if(A.value===B.value)B.value=(bySlug['cresselia']&&A.value!=='cresselia')?'cresselia':P[0].n;

  function num(id){var e=document.getElementById(id);var v=parseFloat(e&&e.value);return isNaN(v)?NaN:v;}
  function f(x,d){return isFinite(x)?x.toFixed(d==null?2:d):'—';}
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

  function run(){
    var a=bySlug[A.value], b=bySlug[B.value];
    if(!a||!b)return;
    var side=SIDE[parseInt(SIDE1.value,10)]||SIDE[2];
    var lv=parseFloat(LV.value)||50;
    var mv=SPREAD[STAGE.value||'ground'];
    var hp=num('pbHp'), df=num('pbDef'), spe=num('pbSpe');

    OUT.innerHTML='';
    if(!(hp>0)){OUT.textContent='填一下「被击方这一次受到的伤害」。';return;}

    var k=(2*lv/5+2)*mv.power*side.k;          // 等级修正 × 威力 × 克制
    var html='';
    html+='<p style="margin-top:0">用 <b>'+mv.zh+'</b>（'+TYPE_ZH[mv.type]+' · 威力 '+mv.power+' · 命中 100 · 打全场）'
        +'击中被测伙伴 <b>'+b.zh+'</b>，等级按 <b>'+lv+'</b>，克制系数 <b>'+side.k+'×</b>（'+side.x+'）：</p>';

    if(hp<=2||!(k>0)){
      html+='<p class="bad">这次伤害扣掉固定 +2 后已无剩余，换一招威力更高的群攻再来。</p>';
      OUT.innerHTML=html; return;
    }

    var L=hp-2;
    var ratio=NaN, needDef=NaN;
    if(df>0){ ratio=(hp-2)*df/(k); }             // 攻击方等价攻击力
    needDef=L*df/(hp-2);                          // 占位，避免除零
    var idx=L*100/k*10;                           // 归一指数（方便横向比较，同参数下单调）

    html+='<div class="bar"><span>等价攻击力</span><span class="track2"><span class="fill" style="width:'
        +Math.min(100,(isFinite(ratio)?ratio:0)/400*100)+'%"></span></span><span class="vv">'
        +(isFinite(ratio)?f(ratio,1):'需填防御')+'</span></div>';
    html+='<p style="margin:12px 0 0"><b>读法：</b>这一次的伤害对应「攻击 × 威力 × 克制 ∕ 防御 = '
        +f(L/(k)*100,1)+'%」的比值。只要本场 <b>'+esc(b.zh)+'</b> 不是出手方的克制面，'
        +'换个对手（火 / 水 / 冰 / 草 各一只）重测，得到的比值应该完全一致——不一致就说明这场被克制了或被强化过。</p>';
    html+='<div class="note" style="margin-top:10px"><b>为什么用群攻：</b>地震 / 冲浪 / 放电 / 暴风 / 热风在第九世代数据里是'
        +'<b>固定威力、100 命中、无随机浮动</b>，且同时打全场——一场战斗里能一次测到 2–3 只伙伴的数据，'
        +'省掉「替身 → 换人 → 再测」的回合。</div>';
    OUT.innerHTML=html;

    /* 速度 */
    var sh='';
    if(spe>0){
      sh='<p>我方出手方速度 <b>'+spe+'</b>（顺风 / 讲究围巾已计入）。'+esc(b.zh)+' 这一次'
        +(side.k===0?'没有受到伤害':'')+'在同一回合先动 / 后动的结果，把它的基础速度锁在 '
        +'<b>'+(spe)+' 的前后一个区间</b>。两者都测过（它先手一次、我方先手一次）就能把上限和下限夹住。</p>'
        +'<p style="color:var(--ink3);font-size:13px;margin-bottom:0">速度在第九世代是<b>实数值直接比较</b>，没有随机项；'
        +'所以一个人的速度只要被测出一次区间，就能当标尺去夹别人——这也是四层推导里最省步骤的一层。</p>';
    }else{
      sh='<p style="color:var(--ink3)">填一下我方出手方的速度，这里会给出速度区间的读法。</p>';
    }
    SPEOUT.innerHTML=sh;
  }

  if(RUN)RUN.addEventListener('click',run);
  [STAGE,SIDE1,LV,A,B].forEach(function(el){if(el)el.addEventListener('change',run);});
  ['pbHp','pbDef','pbSpe'].forEach(function(id){var e=document.getElementById(id);if(e)e.addEventListener('input',run);});

  if(PAIR){
    var opts='<option value="">— 选一组预设配对 —</option>'+
      (D.featured||[]).map(function(p){
        var x=bySlug[p[0]], y=bySlug[p[1]];
        return (x&&y)?('<option value="'+p[0]+'|'+p[1]+'">'+x.zh+' × '+y.zh+'</option>'):'';
      }).join('')+'<option value="__rand">随机一对</option>';
    PAIR.innerHTML=opts;
    PAIR.addEventListener('change',function(){
      var v=PAIR.value; if(!v)return;
      if(v==='__rand'){
        A.value=P[Math.floor(Math.random()*P.length)].n;
        B.value=P[Math.floor(Math.random()*P.length)].n;
      }else{var x=v.split('|');A.value=x[0];B.value=x[1];}
      run();
    });
  }
  run();
})();
