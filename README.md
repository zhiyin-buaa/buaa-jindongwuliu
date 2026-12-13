# 京东物流官网首页 · 静态复刻

对 [京东物流官网](https://www.jdl.com/) 首页的**静态视觉复刻**，用于前端学习与交流。纯 HTML / CSS / 原生 JS，零构建、零依赖。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Netlify Ready](https://img.shields.io/badge/Netlify-Ready-00C7B7?logo=netlify&logoColor=white)

> ⚠️ **免责声明**
> 本项目**非京东物流官方项目**，与京东物流无任何关联。页面仅做视觉还原，不提供任何真实业务功能——所有链接为页内跳转，表单不提交数据，不发起任何网络请求。
> 页面内的商标、Logo 与宣传图片版权归京东物流所有，**禁止商用**。

---

## 目录

- [效果预览](#效果预览)
- [技术栈](#技术栈)
- [目录结构](#目录结构)
- [本地预览](#本地预览)
- [已实现的区块](#已实现的区块)
- [部署到 Netlify](#部署到-netlify)
- [部署到 GitHub Pages](#部署到-github-pages)
- [首次推送到 GitHub](#首次推送到-github)
- [兼容性](#兼容性)
- [许可证](#许可证)

---

## 效果预览

页面包含首屏三图轮播、十项服务导航、行业解决方案、物流网络数据、新闻动态、APP 下载等区块。

> 截图占位：可在仓库的 `docs/screenshot.png` 放置一张预览图后启用下面这行。
>
> `![预览](./docs/screenshot.png)`

---

## 技术栈

| 类型 | 说明 |
|---|---|
| 结构 | 原生 HTML5，语义化标签 |
| 样式 | 原生 CSS，CSS 变量 + Flex/Grid 布局，无预处理器 |
| 交互 | 原生 ES5 兼容写法 JavaScript，无框架、无打包 |
| 图标 | 内联 SVG `<symbol>`，无图标字体、无 CDN |
| 图片 | 3 张实拍 banner + 内联 SVG 手绘场景 |
| 依赖 | **无**。不需要 npm install |

---

## 目录结构

```
jdl-buaaaaaa-clone/
├── index.html            主页面
├── 404.html              404 页面
├── styles.css            全部样式
├── app.js                交互脚本
├── favicon.svg           站点图标
├── img/                  图片资源
│   ├── banner-01.jpg     轮播图 1（冷链仓配）
│   ├── banner-02.jpg     轮播图 2（今天寄 明天到）
│   └── banner-03.jpg     轮播图 3（口岸寄行李）
├── .github/
│   └── workflows/
│       └── deploy.yml    GitHub Pages 自动部署
├── netlify.toml          Netlify 配置（无需构建命令）
├── .gitignore
├── .gitattributes
├── LICENSE
└── README.md
```

---

## 本地预览

直接双击 `index.html` 即可，无需启动服务。

若希望更贴近线上环境（验证相对路径、缓存等），可用任意静态服务器：

```bash
# Python 3
python -m http.server 8000

# Node
npx serve .

# PHP
php -S localhost:8000
```

然后访问 <http://localhost:8000>。

---

## 已实现的区块

1. **顶部工具条 + 主导航** — 多级大菜单，「服务与产品」「解决方案」悬停展开
2. **首屏 Banner 轮播** — 3 张实拍图自动左右滚动，悬停暂停，支持箭头与指示条
3. **悬浮搜索条** — 覆盖在首屏下沿，含查件输入框与四个快捷入口
4. **面向丰富场景的物流服务** — 10 个服务，一页 5 个、箭头翻页；悬停切换详情并保持
5. **热门行业解决方案** — 整幅场景图背景，6 个行业栏目浮于图片中下方，悬停切换
6. **物流网络** — 点阵地球（JS 按球面均匀布点生成）与核心数据
7. **新闻动态** — 文档封面卡片列表
8. **下载京东快递 APP** — 二维码、卖点与手机样机
9. **页脚** — 6 列链接、社交图标、备案信息

### 交互特性

- 轮播：自动播放 / 悬停暂停 / 切标签页暂停（`visibilitychange`）
- 服务栏：悬停切换 + 键盘可聚焦 + 响应式翻页数量（5 → 3 → 2）
- 行业栏：悬停切换，背景图淡入淡出
- 全站支持键盘操作与 `:focus-visible` 焦点样式

---

## 部署到 Netlify

仓库已包含 `netlify.toml`，`publish = "."`，**无需构建命令**。

### 方式一：拖拽上传（最快）

将整个项目文件夹拖入 <https://app.netlify.com/drop> 即可。

> 注意：确保 `index.html` 位于拖入内容的**最外层**，`img/` 与它同级。

### 方式二：关联 Git 仓库（推荐）

1. 先将代码推送到 GitHub（见[下方章节](#首次推送到-github)）
2. Netlify → **Add new site** → **Import an existing project**
3. 选择该仓库
4. 配置：
   - **Build command**：留空
   - **Publish directory**：`.`
5. 点击 **Deploy**

### 方式三：Netlify CLI

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=.
```

---

## 部署到 GitHub Pages

本项目内置了 [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml)，推送到 `main` 后自动部署。

首次使用需在仓库中开启：

1. 仓库 → **Settings** → **Pages**
2. **Source** 选择 **GitHub Actions**（不要选 Deploy from a branch）
3. 推送到 `main` 分支，Actions 会自动构建并发布
4. 发布完成后访问 `https://<用户名>.github.io/<仓库名>/`

> 所有资源均使用相对路径，因此部署在仓库子路径下也能正常访问。

---

## 首次推送到 GitHub

本机需先安装 [Git](https://git-scm.com/downloads)。

```bash
cd jdl-buaaaaaa-clone

# 初始化仓库
git init
git add .
git commit -m "feat: 京东物流官网首页静态复刻"

# 关联远程仓库（先在 GitHub 上创建一个空仓库）
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

推送前建议确认 `.gitignore` 已生效、没有把临时文件提交上去：

```bash
git status
```

---

## 兼容性

页面使用了以下现代 CSS 特性：

| 特性 | 用途 | 最低版本 |
|---|---|---|
| `aspect-ratio` | 首屏图片自适应比例 | Chrome 88 / Safari 15 |
| `:has()` | 行业配色随当前项变化 | Chrome 105 / Safari 15.4 |
| `backdrop-filter` | 毛玻璃效果 | Chrome 76 / Safari 9 |
| CSS 变量 | 主题色管理 | 全现代浏览器 |

**推荐浏览器**：Chrome / Edge 105+、Firefox 121+、Safari 15.4+。

旧版浏览器下页面结构不会崩坏，仅为视觉降级（如毛玻璃失效、行业背景色不跟随切换）。

---

## 许可证

代码部分采用 [MIT License](./LICENSE)。

**但请注意**：页面中的「京东物流」商标、Logo，以及 `img/` 目录下的宣传图片，版权归京东物流所有，**不在 MIT 授权范围内**，禁止用于商业用途。详见 [LICENSE](./LICENSE) 文末说明。
