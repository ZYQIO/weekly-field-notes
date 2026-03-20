# Weekly Field Notes

一个公开的 GitHub Pages 静态周刊站点，用来记录每周回顾、工具观察、仓库整理和下一步计划。

站点目标：

- 用固定节奏回看最近一周做过的事
- 给未来的自己留下清晰的上下文
- 用公开内容沉淀方法、工具和阶段性结论

## 发布方式

- 仓库类型：Public
- 站点目录：`/docs`
- 预期访问地址：`https://zyqio.github.io/weekly-field-notes/`

## 内容结构

- `docs/index.html`: 首页
- `docs/data/posts.json`: 周刊索引
- `docs/data/repo-focus.json`: 最近关注的公开仓库清单
- `docs/posts/*.html`: 每一期周刊页面
- `scripts/new-weekly-post.ps1`: 生成新一期周刊页面并更新索引

## 使用建议

- 周刊里只放适合公开的内容
- 私有仓库、账号、路径、部署信息不要直接放进站点
- 私有资产继续记录在 `personal-dev-notes` 这类私有仓库里

## 首页建议维护点

- `repo-focus.json` 只放适合公开展示的仓库
- 每次周刊主线变化时，可以同步更新最近关注仓库
- 首页的重点不是展示很多，而是让你下次回来能马上知道先看什么
