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
