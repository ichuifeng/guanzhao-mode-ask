# dsh-guanzhao-mode-ask

观照模式追问器（三合一）。一个插件，两套观照：

- **观照三问**（`/guanzhao` 命令 + 观照按钮 + `guanzhao` 技能）：三问照出一段文本的隐含价值立场、未言明前提与受益方。
- **悟V9.0 深照**（`/shenzhao` 命令 + 深照按钮 + `wu-v9` 技能）：用悟V9.0 认知框架做结构分析，默认短版（≤300 字），说「完整 / 逐层 / 展开全部」输出完整七层。

## 用法

- 命令：`/guanzhao <文本>`（三问）、`/shenzhao <文本>`（深照短版）、`/shenzhao 完整 <文本>`（完整七层）。留空则照上一条 AI 回复。
- 按钮（仅网页版）：输入框下方「观照」「深照」。
- 自然语言：「观照一下：<文本>」「深照一下：<文本>」。

## 安装（本地目录）

在 DSH 的 Plugins 页面用 **Add plugin** 选择本目录（`dsh-plugin/`），或调用 `plugin_manager install_bundle`，target 指向本目录。

## 安装（npm 发布后）

发布到 npm 后，用包名 `dsh-guanzhao-mode-ask` 安装。

## 内容

- `index.js`：注册 2 个技能（`ctx.skills.register`）+ 2 个命令（`ctx.commands.register`），无网络、无文件权限、无配置。
- `client.js`：网页版输入框下方「观照」「深照」两个按钮（composer.dock 插槽）。
- `cordis.patch.yml`：插入一行插件。
- `tools/sync.mjs`：单一事实源，跑 `node tools/sync.mjs` 重新生成 `index.js`。
- 详见 `docs/DETAIL.md`。
