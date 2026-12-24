# 发布与分享

## 1. 推到 GitHub

```sh
cd guanzhao-mode-ask
git init
git add .
git commit -m "观照模式追问器：DSH 插件 + 提示词包"
git branch -M main
git remote add origin https://github.com/<OWNER>/guanzhao-mode-ask.git
git push -u origin main
```

把 `<OWNER>` 换成你的 GitHub 用户名。

## 2. 在 DSH 里本地安装（验证）

任一方式：

- **UI**：Plugins → Add plugin → 选本地目录 `dsh-plugin/`。
- **备注**：本包是一个 Host-only bundle，安装后会在 Plugins 列表出现「观照模式追问器」，并注册技能 `guanzhao-mode-ask`（观照三问）。它不联网、不申请权限、无配置项。

> 提示：本地目录安装是 link 到 checkout，改动文件后按 DSH 提示重载即可；若曾通过 npm 装过同名包，替换需要重启。

## 3. 分享给别人的三种方式

### A. 直接给 Git 仓库（最简单）

别人 clone 后在 DSH 里用 **Plugins → Add plugin** 选 `dsh-plugin/` 目录即可。无需发布。

### B. 发布到 npm

`dsh-plugin/package.json` 已写 `dsh.bundle.patch`、非 private，可直接发布：

```sh
cd dsh-plugin
npm publish --access public
```

之后在 DSH 里按包名 `dsh-guanzhao-mode-ask` 安装。

### C. 做一个 DSH 插件索引（GitHub Pages）

1. 复制模板并替换占位符：

```sh
cd guanzhao-mode-ask
OWNER=你的GitHub用户名
COMMIT=$(git rev-parse HEAD)
STAMP=$(git log -1 --format=%ct)
sed -e "s/<OWNER>/$OWNER/g" \
    -e "s/<COMMIT_SHA>/$COMMIT/g" \
    -e "s/\"publishTimestamp\": 0/\"publishTimestamp\": $STAMP/" \
    market/index.template.json > docs/index.json
cp -r market/icons docs/icons
```

2. 打开 GitHub 仓库 Settings → Pages，Source 选 `main` 分支 `/docs` 目录。
3. 索引地址为 `https://<OWNER>.github.io/guanzhao-mode-ask/index.json`。
4. 在 DSH 的插件页「发现」标签添加这个索引源（需先在插件页启用实验性的「自定义插件索引」组合包）。

## 注意

- 索引里的 `commit` 必须是 40 位完整 SHA，且 push 之后才有效。
- 每次发新版本后，记得更新 `version`、`publishTimestamp` 和 `commit`。
- 想让更多人看到，可把 npm 包的仓库地址补进 `dsh-plugin/package.json` 的 `repository` 字段，并按 dsh-m 市场/社区索引的投稿方式提交（非必需）。
