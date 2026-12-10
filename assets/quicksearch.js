/* 首页快捷搜索：输入即匹配全站索引，回车跳第一条 */
(function(){
  var inp = document.getElementById('qsInput');
  var res = document.getElementById('qsRes');
  if (!inp || !res) return;
  var IDX = (window.SEARCH || []);
  function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  var cur = [];
  function run(){
    var v = inp.value.trim().toLowerCase();
    if (!v) { res.classList.remove('on'); res.innerHTML = ''; cur = []; return; }
    cur = IDX.filter(function(x){ return (x.t + ' ' + x.s).toLowerCase().indexOf(v) >= 0; }).slice(0, 10);
    if (!cur.length) {
      res.innerHTML = '<div class="empty">没找到「' + esc(inp.value) + '」</div>';
      res.classList.add('on');
      return;
    }
    res.innerHTML = cur.map(function(x, i){
      return '<a href="' + esc(x.u) + '" data-i="' + i + '"><span class="k">' + esc(x.t) + '</span>'
        + '<span class="s">' + esc((x.s || '').slice(0, 70)) + '</span></a>';
    }).join('');
    res.classList.add('on');
  }
  inp.addEventListener('input', run);
  inp.addEventListener('focus', run);
  document.addEventListener('click', function(e){ if (!e.target.closest('.qs')) res.classList.remove('on'); });
  inp.addEventListener('keydown', function(e){
    if (e.key === 'Enter' && cur.length) { location.href = cur[0].u; }
  });
})();
