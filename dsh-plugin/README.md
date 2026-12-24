# dsh-guanzhao-mode-ask

观照模式追问器。给 DSH 增加一个技能：

- `guanzhao-mode-ask`：照着三问抓出一段文本的隐含立场、未言明前提与受益方。

用法：对 agent 说「观照一下：<文本>」。

## 安装（本地目录）

在 DSH 的 Plugins 页面用 **Add plugin** 选择本目录（`dsh-plugin/`），或调用 `plugin_manager install_bundle`，target 指向本目录。

## 安装（npm 发布后）

发布到 npm 后，用包名 `dsh-guanzhao-mode-ask` 安装。

## 内容

- `index.js`：注册一个技能（`ctx.skills.register`），无网络、无文件权限、无配置。
- `cordis.patch.yml`：插入一行插件。
- 详见 `docs/DETAIL.md`。
