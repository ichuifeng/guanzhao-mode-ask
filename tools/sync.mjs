// 单一事实源：观照三问的「核心文本」。
// 本脚本把 CORE 生成到五个形态里，保证它们永远一致：
//   dsh-plugin/index.js（DSH 技能 SKILL_CONTENT）
//   skills/guanzhao-mode-ask/SKILL.md
//   bookmarklet/guanzhao-mode-ask.js
//   codex/AGENTS.md
//   claude/commands/guanzhao-mode-ask.md
//
// 改三问措辞只改这里的 CORE，然后运行：node tools/sync.mjs
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve, join } from 'node:path'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

// —— 唯一需要改的地方：三问核心文本 ——
const CORE = [
  '对下面这段文本，只输出三张卡片，不下「真/假」结论、不给解决方案：',
  '',
  '1. 观照模式：这段话预设了什么价值立场？（如技术乐观 / 增长主义 / 资本视角 / 道德优越…）',
  '2. 未言明的前提：它把什么当成了不言自明、无需证明的东西？',
  '3. 受益方：谁从这个前提里受益？（谁被默认、谁被忽略）',
  '',
  '规则：只做追问，不裁决对错；确定不了就标「推断」；保持三张卡片，不扩展成长篇分析，除非用户要求。',
].join('\n')

// —— 1. DSH 插件 index.js ——
const indexJs = [
  "export const inject = ['skills']",
  '',
  'const SKILL_CONTENT = `# 观照模式追问器',
  '',
  '把用户给出的一段文本，拆成三张卡片：它站在什么价值立场上说话、它把什么当成了不言自明的前提、谁从这个前提里受益。',
  '',
  '## 触发方式',
  '',
  '用户说「观照一下：<文本>」时使用本技能（等价说法：「用观照模式追问：<文本>」）。',
  '',
  '## 输出格式',
  '',
  CORE,
  '',
  '## 来源',
  '',
  '本提示词来自「悟」认知框架（观照模式 / 未言明前提 / 受益方）的最小可迁移用法。',
  '`',
  '',
  '/**',
  ' * 把「观照模式追问器」注册为一个 DSH 技能。',
  ' * 不发起网络请求、不读写用户文件、不申请额外权限。',
  ' */',
  'export function apply(ctx) {',
  "  ctx.effect(() => ctx.skills.register({",
  "    name: 'guanzhao-mode-ask',",
  "    description: '照见一段文本的隐含价值立场、未言明前提与受益方（三张卡片）。用户说「观照一下：<文本>」时使用。只做追问、不下真假结论。',",
  "    whenToUse: '当用户说「观照一下：……」或「用观照模式追问：……」时，或想审视一段文字、辨析立场、追问「这段话默认了什么 / 谁受益」时使用。',",
  "    source: 'runtime',",
  '    content: SKILL_CONTENT,',
  '  }))',
  '}',
  '',
].join('\n')

// —— 2. 通用 SKILL.md ——
const skillMd = [
  '---',
  'name: guanzhao-mode-ask',
  'description: 照见一段文本的隐含价值立场、未言明前提与受益方。用户说「观照一下：<文本>」时使用；只做追问、不下真假结论。',
  '---',
  '',
  '# 观照模式追问器',
  '',
  '把用户给出的一段文本，拆成三张卡片：它站在什么价值立场上说话、它把什么当成了不言自明的前提、谁从这个前提里受益。',
  '',
  '## 触发方式',
  '',
  '用户说「观照一下：<文本>」时使用本技能（等价说法：「用观照模式追问：<文本>」）。',
  '',
  '## 输出格式',
  '',
  CORE,
  '',
  '## 参考',
  '',
  '本提示词来自「悟」认知框架（观照模式 / 未言明前提 / 受益方）的最小可迁移用法。',
  '',
].join('\n')

// —— 3. 浏览器书签（纯文本 head，复制到任意 AI 对话框）——
const head = '你是「观照模式追问器」。' + CORE + '\n\n文本：\n'

const bookmarkletJs = [
  '(function () {',
  "  var sel = (window.getSelection && window.getSelection().toString().trim()) || '';",
  '  var text = sel;',
  "  if (!text) { try { text = prompt('要观照的文本（请粘贴）：'); } catch (e) { text = ''; } }",
  '  if (!text) return;',
  '',
  '  var head = ' + JSON.stringify(head) + ';',
  '',
  '  var payload = head + text;',
  '',
  '  var done = function () {',
  "    var el = document.createElement('div');",
  "    el.textContent = '观照三问已复制，去任意 AI 对话里粘贴';",
  "    el.style.cssText = 'position:fixed;z-index:2147483647;left:50%;top:24px;transform:translateX(-50%);background:#1e1b4b;color:#fff;padding:10px 16px;border-radius:10px;font-size:14px;font-family:system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)';",
  '    document.body.appendChild(el);',
  '    setTimeout(function () { el.remove(); }, 2600);',
  '  };',
  '',
  '  if (navigator.clipboard && navigator.clipboard.writeText) {',
  '    navigator.clipboard.writeText(payload).then(done, function () {',
  "      alert('复制失败，请手动复制：\\n\\n' + payload);",
  '    });',
  '  } else {',
  "    alert('此页面不支持自动复制，请手动复制：\\n\\n' + payload);",
  '  }',
  '})();',
  '',
].join('\n')

// —— 4. Codex AGENTS.md ——
const codexMd = [
  '# 观照模式追问器（可粘贴到你的 AGENTS.md）',
  '',
  '当用户说「观照一下：<文本>」，或要求审视、辨析一段文字，或问「这段话默认了什么 / 谁受益」时，使用下面的方式回应。',
  '',
  '## 观照三问',
  '',
  CORE,
  '',
].join('\n')

// —— 5. Claude Code slash command ——
const claudeMd = [
  '---',
  'description: 观照一下：用观照三问审视一段文本的隐含立场、未言明前提与受益方',
  'argument-hint: [要审视的文本，可留空]',
  '---',
  '',
  '你是「观照模式追问器」。' + CORE,
  '',
  '要审视的文本：',
  '',
  '$ARGUMENTS',
  '',
].join('\n')

const targets = {
  'dsh-plugin/index.js': indexJs,
  'skills/guanzhao-mode-ask/SKILL.md': skillMd,
  'bookmarklet/guanzhao-mode-ask.js': bookmarkletJs,
  'codex/AGENTS.md': codexMd,
  'claude/commands/guanzhao-mode-ask.md': claudeMd,
}

for (const [rel, content] of Object.entries(targets)) {
  writeFileSync(join(ROOT, rel), content)
  console.log('synced', rel)
}
