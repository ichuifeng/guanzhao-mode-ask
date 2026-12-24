(function () {
  var sel = (window.getSelection && window.getSelection().toString().trim()) || '';
  var text = sel;
  if (!text) { try { text = prompt('要观照的文本（请粘贴）：'); } catch (e) { text = ''; } }
  if (!text) return;

  var head = "你是「观照模式追问器」。对下面这段文本，只输出三张卡片，不下「真/假」结论、不给解决方案：\n\n1. 观照模式：这段话预设了什么价值立场？（如技术乐观 / 增长主义 / 资本视角 / 道德优越…）\n2. 未言明的前提：它把什么当成了不言自明、无需证明的东西？\n3. 受益方：谁从这个前提里受益？（谁被默认、谁被忽略）\n\n规则：只做追问，不裁决对错；确定不了就标「推断」；保持三张卡片，不扩展成长篇分析，除非用户要求。\n\n文本：\n";

  var payload = head + text;

  var done = function () {
    var el = document.createElement('div');
    el.textContent = '观照三问已复制，去任意 AI 对话里粘贴';
    el.style.cssText = 'position:fixed;z-index:2147483647;left:50%;top:24px;transform:translateX(-50%);background:#1e1b4b;color:#fff;padding:10px 16px;border-radius:10px;font-size:14px;font-family:system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)';
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 2600);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(payload).then(done, function () {
      alert('复制失败，请手动复制：\n\n' + payload);
    });
  } else {
    alert('此页面不支持自动复制，请手动复制：\n\n' + payload);
  }
})();
