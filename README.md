# 观照模式追问器 · GuanZhao Mode Asker

用三问把一段文本的"隐形立场"照出来：它站在什么价值立场上说话、把什么当成了不言自明的前提、谁从这前提里受益。**只做追问，不下真/假结论，不给解决方案。**

## 为什么需要它

读任何一段文字——新闻、广告、政策、别人的观点，甚至 AI 的回答——我们都容易不自觉地接受它预设的立场，把它没说的前提当成理所当然。

这个工具只做一件事：在你说「观照一下」时，逼着这段文字**亮出它的立场、前提和受益方**，让你在决定信不信之前，先看清它站在哪。

它不判断真假，也不替你选边站——它只负责"照"，判断是你的。

## 示例

输入一段文字：

> 未来的工作会被 AI 重塑。不会用 AI 的人，就像当年不会用电脑的人一样，会被时代淘汰。所以每个人都应该尽快学会 AI 工具，否则就会被甩下。

「观照一下」后输出三张卡片：

1. **观照模式**：技术乐观 + 效率优先的进步主义；隐含"跟不上就是落后"的线性发展观。
2. **未言明的前提**：把"会用工具=跟上时代、不会=淘汰"当成不言自明；默认人人有同等条件、时间和意愿去学；默认"被淘汰"是个人责任而非结构问题。
3. **受益方**：卖 AI 工具/课程的平台与资本受益；被默认、被忽略的是没有学习条件的人（体力劳动者、低收入者、时间被占满的人）。

更多示例见 [`examples/`](examples/)。

## 三问

对下面这段文本，只输出三张卡片，不下「真/假」结论、不给解决方案：

1. **观照模式**：这段话预设了什么价值立场？（如技术乐观 / 增长主义 / 资本视角 / 道德优越…）
2. **未言明的前提**：它把什么当成了不言自明、无需证明的东西？
3. **受益方**：谁从这个前提里受益？（谁被默认、谁被忽略）

规则：只做追问，不裁决对错；确定不了就标「推断」；保持三张卡片，不扩展成长篇分析，除非用户要求。

## 仓库内容

| 路径 | 说明 |
| --- | --- |
| `dsh-plugin/` | DSH 插件包（bundle，可安装、可上架索引） |
| `skills/guanzhao-mode-ask/SKILL.md` | 「观照三问」通用 Skill 文件（DSH 本地技能 / Claude Code 均可直接放） |
| `bookmarklet/` | 免安装浏览器书签（选中文字 → 复制提示词） |
| `codex/AGENTS.md` | 贴进 Codex 的 `AGENTS.md` 用的指令片段 |
| `claude/commands/guanzhao-mode-ask.md` | Claude Code 的 slash command |
| `examples/` | 输入 → 三问输出的示例 |
| `market/` | DSH 插件索引模板与图标（raw 地址 / GitHub Pages 用） |
| `docs/` | 发布说明与生成的插件索引 `index.json` |
| `tools/` | 生成脚本（见下） |

> 五份提示词（`dsh-plugin/index.js`、`skills/…/SKILL.md`、`bookmarklet/…js`、`codex/AGENTS.md`、`claude/…md`）都由 `tools/sync.mjs` 从同一份「三问核心」生成。**改措辞只改 `tools/sync.mjs` 里的 `CORE`，然后 `node tools/sync.mjs`**，五份自动同步，不会漂移。

## 怎么用

### DeepSeek Harness（DSH）

**方式一：通过「发现」索引远程安装（推荐，无需 clone）**

1. 在 DSH 的 Plugins（插件）页启用实验性组合包「自定义插件索引」（Custom plugin indexes）；启用后「已安装」旁出现「发现」标签。
2. 「发现」→「添加索引源」→ 粘贴索引地址：

   ```
   https://raw.githubusercontent.com/ichuifeng/guanzhao-mode-ask/main/docs/index.json
   ```

3. 在「发现」里搜「观照」或 `guanzhao`，点「安装」并确认（会显示 Git 仓库、commit 与目录 `dsh-plugin`）。

**方式二：装本地目录（开发者）**

Plugins → Add plugin → 选本地目录 `dsh-plugin/`。
（或调用 `plugin_manager` 的 `install_bundle`，target 指向 `dsh-plugin/`。）

装好后，Plugins 列表里会出现「观照模式追问器」，并注册一个技能：

- `guanzhao-mode-ask`：观照三问

直接对 agent 说：

> 观照一下：……

**方式三：不放插件，放技能文件**

把 `skills/guanzhao-mode-ask/` 复制到：

- 个人级：`~/.dsh/skills/`（Windows `%USERPROFILE%\.dsh\skills\`）
- 项目级：`<项目>/.dsh/skills/`

不需要安装，DSH 会自动发现 `SKILL.md`。

### 浏览器（免安装）

打开 `bookmarklet/index.html`，把「📌 观照三问」拖到书签栏。在网页上选中文字 → 点书签 → 三问提示词复制到剪贴板 → 粘贴到任意 AI 对话框。不需要 API Key，不联网。

### Codex / Claude Code

- Codex：把 `codex/AGENTS.md` 的内容并入你的 `AGENTS.md`。
- Claude Code：把 `claude/commands/guanzhao-mode-ask.md` 放进 `.claude/commands/`，输入 `/guanzhao-mode-ask 文本`；或者把 `skills/guanzhao-mode-ask/` 放进 `.claude/skills/`。

### 什么都不装

把上面「三问」那段直接贴进任意 AI 的对话或系统提示词。

## 边界与限制

- 这是一段**提示词**，不是事实核查器，也不替你选边站；它照"站在哪"，不判"对不对"。
- 输出质量取决于模型；「受益方」等判断可能是推断，不是唯一答案。
- 全部形态均不联网、不读写文件、不收集数据。
- 不保证对所有模型的输出格式完全一致。

## 分享 / 发布

见 [docs/PUBLISH.md](docs/PUBLISH.md)：推到 GitHub、发布到 npm、生成 DSH 插件索引（用 raw 地址即可，无需开启 Pages）。

## License

MIT