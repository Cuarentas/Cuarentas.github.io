# 🧭 纯净导航 · Clean Nav

![主页预览](./preview.svg)

**一个极简、无广告、纯本地的个人网址导航主页**

🌐 在线访问：https://cuarentas.github.io/

![License](https://img.shields.io/badge/License-MIT-blue.svg)
![Pages](https://img.shields.io/badge/GitHub_Pages-Live-22c55e.svg)
---

一个极简、无广告、纯本地的个人网址导航主页。支持 18 个分类、260+ 国内外站点、按字数自动排序、多级图标兜底、密码保护管理模式、「我的收藏」临时与永久收藏、书签栏一键收录任意网页，并通过 Cloudflare Worker 同步回 GitHub 仓库。

- 在线地址：https://你的域名/
- 源码仓库：https://github.com/Cuarentas/Cuarentas.github.io
- 静态页面：index.html（单文件，无框架、无构建）
- 同步数据：links.json

---

## 一、核心特性

1. 无广告纯导航
   - 无开屏广告、信息流、弹窗、短剧推荐、游戏推广、购物广告位。
   - 顶部聚合搜索 + 16 个权威新闻媒体 + 18 个分类导航 + ⭐ 我的收藏。
   - 所有站点按名称字符数由少到多自动排序。
   - 图标按 DuckDuckGo → Yandex → Google S2 → 彩色首字 四级兜底。
   - 标题保持简洁，不带突兀版本号。

2. 内容规模
   - 顶部 16 个权威新闻媒体：人民网、新华网、央视网、光明网、央广网、财新网、凤凰网、新浪新闻、腾讯新闻、网易新闻、澎湃新闻、今日头条、界面新闻、中国经济网、中国新闻网、观察者网。
   - 18 个分类，约 260+ 站点：
     即时通讯与社交、新闻综合与报刊、短视频与直播、长视频与海外流媒体、购物与电商、AI 工具、设计创意与素材、编程开发与开源、在线学习与学术、生活与出行、邮箱服务、社区与论坛、音乐与音频、云盘与效率工具、游戏平台与资讯、金融与商业、云服务与域名、⭐ 我的收藏。

3. 搜索核心带图标
   - 支持百度、Bing、Google、搜狗、360、知乎、B站、微博、淘宝、GitHub。
   - 下拉菜单带图标和配色，选中后同步更新当前搜索核心。

---

## 二、页面交互逻辑

1. 普通浏览模式（未进管理模式）
   - 页面只读展示，删除按钮、导入导出、恢复默认、修改密码全部隐藏。
   - 「⭐ 我的收藏」卡片标题右侧有红色「＋ 添加收藏」按钮，不再使用右下角悬浮 +。
   - 点击后只能添加到「我的收藏」，保存后显示为黄色虚线「临时」标签。
   - 临时收藏只存在内存中，不写入 localStorage；刷新或关闭页面自动消失，恢复默认/上次正式数据。
   - 「我的收藏」卡片顶部提供红色「📌 拖我到书签栏」按钮，可拖到浏览器书签栏，在任意网页一键抓取标题和网址加入我的收藏。

2. 管理模式（密码保护）
   - 点击右上角「⚙ 管理模式」，默认密码：123456。
   - 验证通过后，临时收藏自动合并并永久保存到「我的收藏」。
   - 显示删除按钮、导入/导出 JSON、同步到 GitHub、从 GitHub 拉取、恢复默认、修改密码、退出管理。
   - 此时点击「＋ 添加收藏」可永久添加到任意分类，默认选中「我的收藏」。
   - 密码至少 4 位，保存在当前浏览器本地。

3. 多设备同步
   - 正式数据保存在浏览器 localStorage。
   - 管理模式点「☁ 同步到 GitHub」，把完整数据写入仓库 links.json。
   - 另一台设备进入管理模式点「⬇ 从 GitHub 拉取」，恢复全部数据。
   - 前端不保存 GitHub Token，由 Cloudflare Worker 安全代理。

---

## 三、仓库文件结构

    Cuarentas.github.io/
    ├── index.html       # 主页全部代码（样式、数据、交互、同步、书签小工具）
    ├── links.json       # 云端收藏数据，Worker 同步写入
    ├── README.md        # 项目说明与部署手册
    ├── LICENSE          # MIT 开源许可证
    ├── robots.txt       # 搜索引擎抓取规则
    └── preview.svg      # 仓库首页预览图（可选）

links.json 初始内容：

    {
      "famous": [],
      "categories": []
    }

---

## 四、整体访问架构

    你的自定义域名（Cloudflare DNS 代理）
            │
            ├── 静态页面 ── CNAME 指向 cuarentas.github.io（GitHub Pages）
            │
            └── 同步接口 ── 自定义子域名指向 Cloudflare Worker
                                  │
                                  └── GitHub API 读写 links.json

说明：
1. 不在 Cloudflare 重新部署静态页，静态页仍由 GitHub Pages 托管。
2. 通过自己的域名 CNAME 到 cuarentas.github.io，不再直接访问被干扰的 github.io。
3. Worker 必须绑定自定义子域名，避免 workers.dev 在国内被阻断导致 Failed to fetch。
4. GitHub Token 只保存在 Worker 环境变量，前端只携带自定义同步密码。

---

## 五、完整部署步骤

### 第 1 步：GitHub 仓库与 Pages
1. 仓库名使用 用户名.github.io（当前 Cuarentas.github.io），设为 Public。
2. 根目录上传 index.html、links.json、README.md、LICENSE、robots.txt。
3. Settings → Pages：
   Source 选 Deploy from a branch
   Branch 选 main
   Folder 选 / (root)
4. 保存并等待 1～3 分钟。

### 第 2 步：自定义域名指向 GitHub Pages
1. 域名先托管到 Cloudflare（NS 指向 Cloudflare 并激活）。
2. Cloudflare DNS → Records 添加：
   类型：CNAME
   名称：nav（代表 nav.你的域名.com）
   目标：cuarentas.github.io
   代理状态：开启橙色云朵
3. GitHub 仓库 Settings → Pages → Custom domain 填入 nav.你的域名.com，保存等待证书。
4. 之后访问 https://nav.你的域名.com/。

### 第 3 步：创建 GitHub Fine-grained Token
1. GitHub Settings → Developer settings → Personal access tokens → Fine-grained tokens。
2. Generate new token：
   Token name：clean-nav-sync
   Expiration：建议 90 天
   Resource owner：你的账号
   Repository access：Only select repositories，仅选 Cuarentas.github.io
   Permissions：Contents 设为 Read and write，其他全部 No access
3. 生成后立即复制 github_pat_... 令牌（只显示一次）。

### 第 4 步：创建 Cloudflare Worker
1. Cloudflare → Workers & Pages → Create Worker，名称例如 gerenzhuye，先部署。
2. 进入「编辑代码」，全选替换为以下代码并部署：

    export default {
      async fetch(request, env) {
        const cors = {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        };

        if (request.method === "OPTIONS") {
          return new Response(null, { status: 204, headers: cors });
        }

        const repo = env.GITHUB_REPO || "Cuarentas.github.io";
        const owner = env.GITHUB_OWNER || "Cuarentas";
        const branch = env.GITHUB_BRANCH || "main";
        const apiBase = "https://api.github.com/repos/" + owner + "/" + repo + "/contents/links.json";

        const ghHeaders = {
          Authorization: "Bearer " + env.GITHUB_TOKEN,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json",
          "User-Agent": "CleanNav-Worker",
        };

        if (request.method === "GET") {
          try {
            const res = await fetch(apiBase + "?ref=" + branch + "&t=" + Date.now(), { headers: ghHeaders });
            if (!res.ok) throw new Error("GitHub API responded with " + res.status);
            const meta = await res.json();
            const binary = atob(meta.content.replace(/\n/g, ""));
            const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
            const text = new TextDecoder().decode(bytes);
            return new Response(text, {
              status: 200,
              headers: { ...cors, "Content-Type": "application/json; charset=utf-8" },
            });
          } catch (e) {
            return new Response("拉取失败: " + e.message, { status: 500, headers: cors });
          }
        }

        if (request.method === "POST") {
          try {
            const body = await request.json();
            if (body.key !== env.AUTH_KEY) {
              return new Response("密码错误 Unauthorized", { status: 401, headers: cors });
            }

            let sha = null;
            const getRes = await fetch(apiBase + "?ref=" + branch, { headers: ghHeaders });
            if (getRes.ok) {
              const meta = await getRes.json();
              sha = meta.sha;
            }

            const content = JSON.stringify(body.data, null, 2);
            const bytes = new TextEncoder().encode(content);
            let binary = "";
            bytes.forEach(b => binary += String.fromCharCode(b));
            const base64 = btoa(binary);

            const putBody = {
              message: "Update links.json via Clean Nav",
              content: base64,
              branch: branch,
            };
            if (sha) putBody.sha = sha;

            const putRes = await fetch(apiBase, {
              method: "PUT",
              headers: ghHeaders,
              body: JSON.stringify(putBody),
            });

            if (!putRes.ok) {
              const err = await putRes.text();
              throw new Error("GitHub API error: " + err);
            }

            return new Response(JSON.stringify({ ok: true }), {
              status: 200,
              headers: { ...cors, "Content-Type": "application/json" },
            });
          } catch (e) {
            return new Response("同步失败: " + e.message, { status: 500, headers: cors });
          }
        }

        return new Response("Method Not Allowed", { status: 405, headers: cors });
      },
    };

### 第 5 步：Worker 环境变量
进入 Worker 设置 → 运行时变量和密钥（生产），添加 5 项：

    GITHUB_TOKEN    = github_pat_...     类型 Secret
    AUTH_KEY        = xiaohuaxan         类型 Secret（自定义同步密码）
    GITHUB_OWNER    = Cuarentas          类型 Text
    GITHUB_REPO     = Cuarentas.github.io 类型 Text
    GITHUB_BRANCH   = main               类型 Text

保存后重新部署 Worker。

### 第 6 步：Worker 绑定自定义域名
1. Worker → 设置 → 域和路由 / 触发器 → 添加自定义域。
2. 填入 api.你的域名.com。
3. 等待 Cloudflare 自动创建 DNS 并签发 HTTPS 证书。
4. 最终地址：https://api.你的域名.com/

### 第 7 步：更新 index.html 同步配置
在 index.html 中搜索「GitHub 同步」，确认：

    const SYNC_WORKER_URL = "https://api.你的域名.com/";
    const SYNC_KEY = "xiaohuaxan";

其中 SYNC_KEY 必须与 Worker 的 AUTH_KEY 完全一致。提交后等待 GitHub Pages 重新部署。

---

## 六、书签栏一键收录

1. 打开导航页，滚动到「⭐ 我的收藏」卡片。
2. 按住红色「📌 拖我到书签栏」按钮，拖到浏览器书签栏松手（Ctrl+Shift+B 可显示书签栏）。
3. 以后打开任意网页，点击书签栏该按钮：
   自动打开导航页并抓取当前标题和网址；
   加入「我的收藏」并以黄色虚线「临时」显示。
4. 回到导航页进入管理模式输入密码，临时收藏自动转正；
   再点「☁ 同步到 GitHub」写入仓库。

---

## 七、日常使用流程

1. 普通浏览：直接打开 https://nav.你的域名.com/
2. 临时收藏：点「我的收藏」红色「＋ 添加收藏」，或用书签栏按钮从其他网页抓取。
3. 确认保存：进入管理模式输入密码，临时收藏自动转正。
4. 云端备份：管理模式点「☁ 同步到 GitHub」。
5. 换设备恢复：管理模式点「⬇ 从 GitHub 拉取」。
6. 修改默认数据：改 GitHub 仓库 index.html → 提交 → 等待 Pages 更新。

---

## 八、常见问题排查

1. 页面 404
   检查仓库为 Public、根目录有 index.html、Pages 分支 main、目录 / (root)。

2. 修改后页面没变
   等待 1～3 分钟；Ctrl + F5 强刷；必要时进管理模式点「恢复默认」。

3. 同步报 Failed to fetch
   通常是 workers.dev 在国内预检超时。给 Worker 绑定自定义域名，并把 SYNC_WORKER_URL 改成自定义域名。

4. 同步 401
   SYNC_KEY 与 Worker 的 AUTH_KEY 不一致。

5. 同步 404 或 422
   检查 GITHUB_OWNER、GITHUB_REPO、GITHUB_BRANCH；确认 links.json 存在；确认 Token 对 Contents 有读写权限。

6. 临时收藏刷新后消失
   这是设计行为，未进管理模式验证前临时收藏只存在内存中。

7. 图标不显示
   会自动尝试 DuckDuckGo、Yandex、Google S2，全部失败显示彩色首字。

8. 换域名后旧数据丢失
   localStorage 按域名隔离。旧域名先导出 JSON 或同步 GitHub，新域名再导入或拉取。

9. 忘记管理密码
   默认 123456。若改过忘记，清除该站点浏览器数据，或修改代码里的存储键重新部署。

---

## 九、License 与 robots.txt 说明

1. LICENSE
   使用 MIT 许可证：允许别人使用、修改、分发甚至商用；必须保留版权声明和许可证文本；作者不承担使用后果。

2. robots.txt
   允许抓取主页，禁止抓取带参数的重复路径：

    User-agent: *
    Allow: /
    Disallow: /*?

---

## 十、最终检查清单

- [ ] 仓库为 Public，根目录有 index.html、links.json
- [ ] GitHub Pages 已启用 main + / (root)
- [ ] 域名 CNAME nav 指向 cuarentas.github.io，代理开启
- [ ] GitHub Pages 已绑定 nav.你的域名.com
- [ ] 已创建 Fine-grained Token，仅授权 Contents Read/Write
- [ ] Worker 已部署并配置 5 个环境变量
- [ ] Worker 已绑定 api.你的域名.com
- [ ] index.html 的 SYNC_WORKER_URL 与 SYNC_KEY 已更新
- [ ] 普通模式红色「＋ 添加收藏」显示临时收藏
- [ ] 管理模式输入密码后临时收藏自动转正
- [ ] 书签栏按钮可抓取外部网页标题和网址
- [ ] 「☁ 同步到 GitHub」后 links.json 已更新
