# 观照模式追问器 · GuanZhao Mode Asker

一个工具，两套观照：**观照三问**照出一段文本的"隐形立场"，**悟V9.0 深照**用认知框架做结构分析。**只做观照，不下真/假结论，不给解决方案。**

## 为什么需要它

读任何一段文字——新闻、广告、政策、别人的观点，甚至 AI 的回答——我们都容易不自觉地接受它预设的立场，把它没说的前提当成理所当然。

观照三问逼着这段文字**亮出它的立场、前提和受益方**；悟V9.0 深照则把它放进「分别 / 无分别不二」的框架里，看它落在哪一层、根在哪里。让你在决定信不信之前，先看清它站在哪、从哪来。

它不判断真假，也不替你选边站——它只负责"照"，判断是你的。

## 两套观照

### 观照三问（/guanzhao）

对下面这段文本，只输出三张卡片，不下「真/假」结论、不给解决方案：

1. **观照模式**：这段话预设了什么价值立场？（如技术乐观 / 增长主义 / 资本视角 / 道德优越…）
2. **未言明的前提**：它把什么当成了不言自明、无需证明的东西？
3. **受益方**：谁从这个前提里受益？（谁被默认、谁被忽略）

规则：只做追问，不裁决对错；确定不了就标「推断」；保持三张卡片，不扩展成长篇分析，除非用户要求。

### 悟V9.0 深照（/shenzhao）

以「**无分别是分别的基音，分别是无分别的显化，二者不二**」为轴心的认知框架，把文本放进七层推演（第0层·体 → 第1层·人 → … → 第7层·践行）。

- 默认**短版**（≤300 字）：【层位】一句话 →【推演】只写真正相关的 2–3 层 →【边界】框架推论 vs 文本事实。
- 说「**完整 / 逐层 / 展开全部 / 看全部八层**」时，才输出**完整七层**。

## 示例

输入：

> 未来的工作会被 AI 重塑。不会用 AI 的人，就像当年不会用电脑的人一样，会被时代淘汰。所以每个人都应该尽快学会 AI 工具，否则就会被甩下。

观照三问输出三张卡片：

1. **观照模式**：技术乐观 + 效率优先的进步主义；隐含"跟不上就是落后"的线性发展观。
2. **未言明的前提**：把"会用工具=跟上时代、不会=淘汰"当成不言自明；默认人人有同等条件、时间和意愿去学；默认"被淘汰"是个人责任而非结构问题。
3. **受益方**：卖 AI 工具/课程的平台与资本受益；被默认、被忽略的是没有学习条件的人（体力劳动者、低收入者、时间被占满的人）。

更多示例见 [`examples/`](examples/)。

## 仓库内容

| 路径 | 说明 |
| --- | --- |
| `dsh-plugin/` | DSH 插件包（bundle，可安装、可上架索引）：2 命令 + 2 技能 + 2 按钮 |
| `skills/guanzhao/SKILL.md` | 「观照三问」通用 Skill 文件（DSH 本地技能 / Claude Code 均可直接放） |
| `bookmarklet/` | 免安装浏览器书签（选中文字 → 复制提示词） |
| `codex/AGENTS.md` | 贴进 Codex 的 `AGENTS.md` 用的指令片段 |
| `claude/commands/guanzhao-mode-ask.md` | Claude Code 的 slash command |
| `examples/` | 输入 → 三问输出的示例 |
| `market/` | DSH 插件索引模板与图标（raw 地址 / GitHub Pages 用） |
| `docs/` | 发布说明与生成的插件索引 `index.json` |
| `tools/` | 生成脚本（见下） |

> 五个形态（`dsh-plugin/index.js`、`skills/guanzhao/SKILL.md`、`bookmarklet/…js`、`codex/AGENTS.md`、`claude/…md`）都由 `tools/sync.mjs` 从同一份源生成。**改措辞只改 `tools/sync.mjs`，然后 `node tools/sync.mjs`**，自动同步，不会漂移。悟V9.0 内容（`WU_V9_FULL`）也在 `tools/sync.mjs` 里，只进入 `dsh-plugin/index.js`。

## 怎么用（DSH）

**方式一：通过「发现」索引远程安装（推荐）**

1. 在 DSH 的 Plugins（插件）页启用实验性组合包「自定义插件索引」（Custom plugin indexes）；启用后「已安装」旁出现「发现」标签。
2. 「发现」→「添加索引源」→ 粘贴索引地址：

   ```
   https://raw.githubusercontent.com/ichuifeng/guanzhao-mode-ask/main/docs/index.json
   ```

3. 在「发现」里搜「观照」或 `guanzhao`，点「安装」并确认。

**方式二：装本地目录（开发者）**

Plugins → Add plugin → 选本地目录 `dsh-plugin/`（或 `plugin_manager install_bundle`，target 指向 `dsh-plugin/`）。

**装好后**，DSH 增加：

- 命令：`/guanzhao <文本>`（三问）、`/shenzhao <文本>`（深照短版）、`/shenzhao 完整 <文本>`（完整七层）；留空则照上一条 AI 回复。
- 按钮（仅网页版）：输入框下方「观照」「深照」。
- 技能：`guanzhao`（观照三问）、`wu-v9`（悟V9.0 深照/完整）。

自然语言触发：「观照一下：……」→ guanzhao 技能；「深照一下 / 用悟V9.0 框架分析：……」→ wu-v9 技能。

**方式三：不放插件，放技能文件**

把 `skills/guanzhao/` 复制到：

- 个人级：`~/.dsh/skills/`（Windows `%USERPROFILE%\.dsh\skills\`）
- 项目级：`<项目>/.dsh/skills/`

不需要安装，DSH 会自动发现 `SKILL.md`。

### 浏览器（免安装）

打开 `bookmarklet/index.html`，把「📌 观照三问」拖到书签栏。在网页上选中文字 → 点书签 → 三问提示词复制到剪贴板 → 粘贴到任意 AI 对话框。

### Codex / Claude Code

- Codex：把 `codex/AGENTS.md` 的内容并入你的 `AGENTS.md`。
- Claude Code：把 `claude/commands/guanzhao-mode-ask.md` 放进 `.claude/commands/`，输入 `/guanzhao-mode-ask 文本`；或把 `skills/guanzhao/` 放进 `.claude/skills/`。

## 边界与限制

- 这是一段**提示词**，不是事实核查器，也不替你选边站；它照"站在哪"，不判"对不对"。
- 输出质量取决于模型；「受益方」「层位」等判断可能是推断，不是唯一答案。
- 全部形态均不联网、不读写文件、不收集数据。
- 不保证对所有模型的输出格式完全一致。

## 分享 / 发布

见 [docs/PUBLISH.md](docs/PUBLISH.md)：推到 GitHub、发布到 npm、生成 DSH 插件索引（用 raw 地址即可，无需开启 Pages）。

## License

MIT
