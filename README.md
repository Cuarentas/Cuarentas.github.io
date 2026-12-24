<div align="center">

# 🧭 纯净导航 · Clean Nav

**一个极简、无广告、纯本地的个人网址导航主页**

<a href="https://cuarentas.github.io/">
  <img src="https://img.shields.io/badge/🌐_在线访问-cuarentas.github.io-2563eb?style=for-the-badge" alt="Live Demo" />
</a>
<img src="https://img.shields.io/badge/广告数量-0-22c55e?style=for-the-badge" alt="No Ads" />
<img src="https://img.shields.io/badge/分类-18_个-8b5cf6?style=for-the-badge" alt="Categories" />
<img src="https://img.shields.io/badge/收录网址-260+-f59e0b?style=for-the-badge" alt="Sites" />

<p>
  <a href="https://cuarentas.github.io/">在线体验</a> ·
  <a href="#-核心特性">核心特性</a> ·
  <a href="#-页面结构">页面结构</a> ·
  <a href="#-管理模式">管理模式</a> ·
  <a href="#-部署与迁移">部署与迁移</a>
</p>

</div>

---

## ✨ 项目简介

**纯净导航（Clean Nav）** 是一个单文件静态网址导航主页，没有开屏广告、信息流推送、弹窗和商业推广位，只保留真正有用的内容：

- 顶部聚合搜索栏（带图标搜索核心切换）
- 16 个权威新闻媒体名站
- 18 个分类、260+ 国内外常用网站
- 所有链接按**名称字数由少到多**自动排序
- 多级网站图标容错，加载失败自动显示彩色首字
- 带密码保护的「管理模式」，防止访客误删或乱改
- 数据保存在浏览器本地 `localStorage`，支持 JSON 导入导出备份

> [!TIP]
> 整个网站只有一个 `index.html`，无需构建、无需数据库、无后端依赖，直接托管即可使用。

---

## 🚀 核心特性

| 模块 | 说明 |
| --- | --- |
| 🔍 聚合搜索 | 支持百度、Bing、Google、搜狗、360、知乎、B站、微博、淘宝、GitHub 等搜索核心，带图标下拉菜单 |
| 📰 新闻名站 | 人民网、新华网、央视网、澎湃、财新、新浪、腾讯、网易等 16 家媒体铺满两行 |
| 🗂 分类导航 | 即时通讯、新闻、短视频、长视频、购物、AI、设计、开发、学习、金融、云服务等 18 类 |
| 🔤 字数排序 | 名站与每个分类内部均按字符长度从短到长自动排列，视觉更整齐 |
| 🎨 图标容错 | DuckDuckGo → Yandex → Google S2 → 彩色首字 四级降级，不出现空白断层 |
| 🔐 管理模式 | 默认密码 `123456`，输入密码后才显示添加、删除、导入导出、恢复默认 |
| 💾 本地持久化 | 书签与密码保存在本机浏览器，不上传服务器，不追踪用户 |
| 📦 JSON 备份 | 一键导出/导入全部配置，方便换设备或迁移域名 |

---

## 🧩 页面结构

```mermaid
flowchart TD
    A[🧭 纯净导航主页] --> B[顶部聚合搜索栏]
    A --> C[🔥 权威新闻名站 16 个]
    A --> D[🗂 分类导航 18 类]
    B --> B1[带图标搜索引擎切换]
    B --> B2[关键词直达]
    C --> C1[按字数由少到多排序]
    D --> D1[即时通讯与社交]
    D --> D2[新闻综合与报刊]
    D --> D3[短视频与直播]
    D --> D4[长视频与海外流媒体]
    D --> D5[购物与电商]
    D --> D6[AI 工具]
    D --> D7[设计创意与素材]
    D --> D8[编程开发与开源]
    D --> D9[在线学习与学术]
    D --> D10[生活出行 / 邮箱 / 社区 / 音乐 / 工具 / 游戏 / 金融 / 云服务]


🔐 管理模式
点击页面右上角 ⚙ 管理模式 后需要输入密码：

默认密码：123456

进入后可进行：

删除名站或分类内链接（悬停显示 ✕）

点击右下角 + 添加新网址到指定分类

导出 / 导入 JSON 备份

恢复默认：一键找回被删掉的默认站点

修改密码：自定义新的管理密码

日常浏览时所有删除按钮与 + 按钮都会隐藏，访客无法直接编辑页面

[!NOTE]
GitHub Pages 是纯静态托管，访客在浏览器里做的修改只会保存在他自己电脑的 localStorage 中，不会改动 GitHub 仓库源码，也不会影响你的主页。



🛠 部署与迁移
GitHub Pages（当前方式）
Fork 或新建仓库 你的用户名.github.io

上传 index.html

进入 Settings → Pages

Source 选 Deploy from a branch，Branch 选 main，目录选 / (root)

等待 1–3 分钟访问 https://你的用户名.github.io

国内访问优化建议
如果所在网络打开 *.github.io 较慢，可将同一个 index.html 拖拽部署到：

腾讯云 EdgeOne Pages（支持直接上传单文件）

Cloudflare Pages（获得 *.pages.dev 域名）

或国内静态托管平台


❓ 常见问题
<details> <summary><b>1. 为什么我更新了代码，页面还是旧的？</b></summary>
可能是浏览器或 GitHub Pages 缓存。按 Ctrl + F5 强制刷新；如果本地存有旧版 localStorage，进入管理模式点击「恢复默认」或升级存储键即可。

</details><details> <summary><b>2. 部分网站图标不显示怎么办？</b></summary>
页面会自动按 DuckDuckGo → Yandex → Google S2 依次尝试拉取；全部失败时会显示带配色的首字备用图标，不影响点击跳转。

</details><details> <summary><b>3. 换网址后以前添加的书签会丢吗？</b></summary>
localStorage 按域名隔离，换网址不会自动迁移。请先在旧网址进入管理模式「导出 JSON」，再到新网址「导入 JSON」。

</details><details> <summary><b>4. 忘记管理密码怎么办？</b></summary>
在浏览器地址栏清站点数据，或把代码里的 clean_nav_360_v8 改成新键名重新部署，即可回到默认密码 123456。

</details>



📁 仓库文件说明
text
Cuarentas.github.io/
├── index.html      # 纯净导航主页（全部功能单文件实现）
├── README.md       # 项目说明与使用文档
├── LICENSE         # 开源许可证（MIT）
└── robots.txt      # 搜索引擎抓取配置


🗓 更新记录
2026-12：扩充至 18 个分类、260+ 站点；新增图标多级容错；移除突兀版本号；优化管理模式密码保护与恢复默认。

2026-11：重构为纯新闻名站布局；加入字数自动排序；自定义带图标搜索引擎菜单。


<div align="center">
如果这个项目对你有帮助，欢迎点一个 ⭐ Star 支持一下

Made with ❤️ by <a href="https://github.com/Cuarentas">Cuarentas</a>

</div> ```
