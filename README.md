# GZD Lab 静态官网

面向课题组的单页宣传网站，视觉参考 GPSAdb 官网的蓝绿色渐变、浅灰页面底色、白色圆角卡片与紧凑的科研信息层级。

## 在线访问

- 网站：<https://lrenyu.asia/gzdlab/>
- 仓库：<https://github.com/liangrenyu/gzdlab>

网站通过 GitHub Pages 从 `main` 分支根目录发布，并已启用强制 HTTPS。

## 页面内容

- GPSAdb：已发表于 *Nucleic Acids Research*，展示 7,665 个扰动数据集、42,235 个 RNA-seq 样本等官方指标。
- GTBAdb：2.0 预览版与发表准备状态，展示 19,320 个样本、103 个组织与癌种等官方指标。
- 研究方向、工作流程、代表论文、作者团队和合作入口。
- 首页基因搜索直接跳转 GPSAdb 查询页。

## 文件结构

```text
index.html
preview-server.mjs
assets/
  css/styles.css
  js/main.js
  favicon.svg
```

无框架、无构建步骤、无外部字体或图片依赖。直接打开 `index.html` 即可浏览，也可以将整个目录上传到任意静态托管服务。

## 本地预览

在项目目录运行：

```powershell
node preview-server.mjs
```

然后访问 `http://127.0.0.1:4173`。也可以直接双击 `index.html`，或运行 `npx serve .`。

## 内容维护

- 课题组名称、品牌副标题和首页文案在 `index.html` 的页头与 `.hero` 中。
- 数据库统计与版本在 `.database-card`、`.hero-stats` 和页脚中；更新时请同步修改 `data-count` 与可见数字。
- 作者列表位于 `.author-panel`，论文信息位于 `#publications`。
- 合作入口目前指向 GPSAdb 的 About 页面，可在 `.collaboration-banner` 与页脚中替换为课题组邮箱或表单。
- 主题色集中在 `assets/css/styles.css` 顶部的 `:root` 变量中。

## 数据口径

- GPSAdb 数据版本：2026.10.22；引用论文 DOI：`10.1093/nar/gkaf1077`。
- GTBAdb 数据版本：2026.10.23；正式论文发表前，官网建议引用数据库网页、数据版本及原始数据来源。
- 两套数据库均采用 CC BY 4.0 许可；TCGA、GTEx、CCLE 等底层数据仍受各自数据源条款约束。

## 发布前检查

1. 如有对外邮箱、地址或招生信息，补充到合作区。
2. 确认团队名单已经获得成员同意。
3. GTBAdb 论文正式发表后，替换“待发表”状态、引用卡片和页脚说明。
4. 为正式域名补充 `og:url`、分享图与站点地图。
