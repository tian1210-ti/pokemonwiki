(function(){
  /* 珍宝性价比 */
  var seed=[['树果串',20,45,12],['矿石',30,55,8],['贝壳',12,22,20],['草药',25,40,10],['索财灵硬币',40,70,6]];
  var box=document.getElementById('gemRows');
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function addRow(n,c,v,g){
    if(!box)return;
    var d=document.createElement('div');d.className='row';
    d.innerHTML='<input class="rn" placeholder="材料名" value="'+(n||'')+'">'
      +'<input class="rc" type="number" min="0" step="1" placeholder="点数" value="'+(c==null?'':c)+'">'
      +'<input class="rv" type="number" min="0" step="1" placeholder="回礼价值" value="'+(v==null?'':v)+'">'
      +'<input class="rg" type="number" min="0" step="1" placeholder="每周组数" value="'+(g==null?'':g)+'">'
      +'<button class="del" aria-label="删除">−</button>';
    d.querySelector('.del').addEventListener('click',function(){d.remove();});
    box.appendChild(d);
  }
  if(box){seed.forEach(function(r){addRow(r[0],r[1],r[2],r[3]);});}
  var add=document.getElementById('gemAdd'); if(add)add.addEventListener('click',function(){addRow('',30,40,5);});
  var calcBtn=document.getElementById('gemCalc');
  function calcGem(){
    var rows=[].slice.call(document.querySelectorAll('#gemRows .row')).map(function(r){
      return {n:r.querySelector('.rn').value.trim()||'未命名',c:parseFloat(r.querySelector('.rc').value)||0,
        v:parseFloat(r.querySelector('.rv').value)||0,g:parseFloat(r.querySelector('.rg').value)||0};
    }).filter(function(x){return x.c>0;});
    var out=document.getElementById('gemOut'); if(!out)return;
    if(!rows.length){out.innerHTML='先填至少一种材料的点数。';return;}
    rows.forEach(function(x){x.ratio=x.v/x.c;x.net=x.g*(x.v-x.c);});
    var byR=rows.slice().sort(function(a,b){return b.ratio-a.ratio;});
    var byN=rows.slice().sort(function(a,b){return b.net-a.net;});
    var max=byR[0].ratio||1, html='<p style="margin-top:0"><b>性价比排名</b>（回礼价值 ÷ 点数，&gt;1 才划算）</p>';
    byR.forEach(function(x){
      var pct=Math.max(6,Math.round(x.ratio/max*100));
      html+='<div class="bench"><span class="lab">'+esc(x.n)+'</span><span class="track"><span class="bar" style="width:'+pct+'%"></span></span>'
        +'<span class="lab" style="text-align:right">'+x.ratio.toFixed(2)+'</span></div>'
        +'<div style="font-size:12px;color:var(--ink3);margin:-4px 0 8px 4px">点数 '+x.c+' · 回礼 '+Math.round(x.v)+' · 每周 '+x.g+' 组 · 周净收益 '+Math.round(x.net)+(x.ratio>=1?' · 划算':' · 亏')+'</div>';
    });
    html+='<p style="margin-bottom:0"><b>本周最该投</b>：'+esc(byR[0].n)+'（性价比 '+byR[0].ratio.toFixed(2)+'）；<b>周净收益最高</b>：'+esc(byN[0].n)+'（'+Math.round(byN[0].net)+'）。</p>';
    out.innerHTML=html;
  }
  if(calcBtn)calcBtn.addEventListener('click',calcGem);

  /* 单件命中概率 */
  function calcProb(){
    var pool=parseFloat((document.getElementById('pPool')||{}).value)||0;
    var want=parseFloat((document.getElementById('pWant')||{}).value)||0;
    var cost=parseFloat((document.getElementById('gCost')||{}).value)||0;
    var out=document.getElementById('probOut'); if(!out)return;
    if(pool<=0||want<=0){out.innerHTML='填一下奖池件数与目标份数。';return;}
    var p=Math.min(1,want/pool),exp=pool/want,pts=exp*cost;
    out.innerHTML='<p style="margin-top:0">每组命中概率约 <b>'+(p*100).toFixed(2)+'%</b>，期望约 <b>'+Math.ceil(exp)+' 组</b>才出 1 件，折合约 <b>'+Math.round(pts)+' 点数</b>。</p><p style="margin-bottom:0;color:var(--ink3);font-size:12.6px">池子越大越别硬赌。</p>';
  }
  ['pPool','pWant','gCost'].forEach(function(id){var e=document.getElementById(id);if(e)e.addEventListener('input',calcProb);});
  calcProb();

  /* 口粮 */
  function calcFood(){
    var N=parseFloat((document.getElementById('fN')||{}).value)||0,
        R=parseFloat((document.getElementById('fR')||{}).value)||0,
        S2=parseFloat((document.getElementById('fS')||{}).value)||0,
        L=parseFloat((document.getElementById('fL')||{}).value)||0;
    var out=document.getElementById('foodOut'); if(!out)return;
    if(N<=0||R<=0){out.innerHTML='人数和每人每天消耗都要大于 0。';return;}
    var per=N*R,days=per>0?S2/per:0,need=per*L,gap=need-S2;
    var tone=days>=L*2?'tag':(days>=L?'tag g':'tag r');
    var state=days>=L*2?'很宽裕':(days>=L?'刚好够':'该补粮了');
    out.innerHTML='<p style="margin-top:0">每天消耗 <b>'+per.toFixed(1)+'</b> 份，当前库存可撑 <b>'+days.toFixed(1)+' 天</b> <span class="'+tone+'">'+state+'</span>。</p>'
      +(gap>0?'<p style="margin-bottom:0">离 '+L+' 天安全线还差 <b>'+Math.ceil(gap)+' 份</b>。</p>'
            :'<p style="margin-bottom:0">比 '+L+' 天安全线多出 <b>'+Math.floor(-gap)+' 份</b>。</p>');
  }
  ['fN','fR','fS','fL'].forEach(function(id){var e=document.getElementById(id);if(e)e.addEventListener('input',calcFood);});
  calcFood();
})();
