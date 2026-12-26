# 🧭 纯净导航 · Clean Nav

一个极简、无广告、纯本地的个人网址导航主页。支持多分类导航、自动按字数排序、图标多级兜底、密码保护管理模式、「我的收藏」多子文件夹、书签原地收藏、浏览器插件收藏，以及通过 Cloudflare Worker 同步到 GitHub 仓库。

![License](https://img.shields.io/badge/License-MIT-blue.svg)
![Pages](https://img.shields.io/badge/GitHub_Pages-Live-22c55e.svg)

## 🌐 在线访问：https://cuarentas.github.io/

- 页面地址：`https://你的域名/`
- 源码仓库：`[https://github.com/你的用户名/Cuarentas.github.io]`

## 核心特性

1. 无广告纯导航
   - 无开屏广告、信息流、弹窗、推广位。
   - 顶部聚合搜索 + 16 个权威新闻媒体 + 18 个分类导航 + ⭐ 我的收藏。
   - 同一排左右分类等高，AI 工具与我的收藏对齐，云服务与购物电商对齐。
   - 网站名称按字数由少到多自动排序。
   - 图标按 DuckDuckGo → Yandex → Google S2 → 彩色首字 四级兜底。

2. 我的收藏
   - 内置 6 个子文件夹：默认收藏、工作开发、学习资料、工具效率、影音娱乐、生活购物。
   - 普通模式点红色「＋ 添加收藏」或点书签图标，均为临时收藏；进入管理模式验证密码后自动转正。
   - 管理模式可新建、重命名、删除子文件夹，也可把网址移动到其他子文件夹。

3. 管理模式
   - 默认密码：`123456`
   - 支持导出 JSON、导入 JSON、同步到云端、从云端拉取、恢复默认、修改密码。

4. 同步与隐私
   - 前端不保存 GitHub Token。
   - GitHub Token 只保存在 Cloudflare Worker 环境变量中。
   - 同步接口通过 Worker 代理，前端只携带自定义同步密码。
   - 真实 Worker 地址和同步密码请只保存在本地代码，不要写进公开 README。

## 仓库文件结构

    Cuarentas.github.io/
    ├── index.html       # 导航主页全部代码
    ├── links.json       # 云端收藏数据（初始可为空）
    ├── README.md        # 本说明（不含真实密钥）
    ├── LICENSE          # MIT 许可证
    ├── robots.txt       # 搜索引擎抓取规则
    ├── preview.svg      # 主页预览图（可选）
    └── extension/
        ├── manifest.json
        ├── popup.html
        └── popup.js

## 一、部署静态页面到 GitHub Pages

1. 新建仓库 `你的用户名.github.io`，设为 Public。
2. 上传 `index.html`、`links.json`、`README.md`、`LICENSE`、`robots.txt`。
3. 进入仓库 Settings → Pages：
   - Source：Deploy from a branch
   - Branch：main
   - Folder：/ (root)
4. 保存后等待 1～3 分钟访问 `https://你的用户名.github.io/`。

## 二、用自定义域名访问 GitHub Pages

1. 域名托管到 Cloudflare。
2. Cloudflare DNS 添加 CNAME：
   - 名称：例如 `nav`
   - 目标：`你的用户名.github.io`
   - 代理状态：开启橙色云朵
3. GitHub 仓库 Settings → Pages → Custom domain 填入 `nav.你的域名.com`。
4. 访问 `https://nav.你的域名.com/`。

## 三、创建 GitHub 细粒度 Token

1. GitHub Settings → Developer settings → Personal access tokens → Fine-grained tokens。
2. 新建 Token：
   - Repository access：仅选择当前仓库
   - Permissions：Contents → Read and write
   - 其他权限保持 No access
3. 生成并保存 Token，只保存在 Cloudflare Worker 环境变量中。

## 四、部署 Cloudflare Worker

1. Cloudflare → Workers & Pages → Create Worker。
2. 编辑代码，粘贴下方 Worker 代码并部署：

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

3. 在 Worker 设置 → 运行时变量和密钥（生产）添加：
   - `GITHUB_TOKEN`：你的 GitHub Token（设为 Secret）
   - `AUTH_KEY`：自定义同步密码（设为 Secret，不要写进 README）
   - `GITHUB_OWNER`：你的 GitHub 用户名
   - `GITHUB_REPO`：仓库名
   - `GITHUB_BRANCH`：main

4. 给 Worker 绑定自定义域名，例如 `api.你的域名.com`，避免 `workers.dev` 在国内被阻断。

## 五、填写前端同步配置

打开 `index.html`，找到：

    const SYNC_CONFIG = {
      workerUrl: "https://api.你的域名.com/",
      syncKey: "你的同步密码"
    };

把 `workerUrl` 换成你的 Worker 自定义域名，把 `syncKey` 换成与 Worker 的 `AUTH_KEY` 一致的值。提交后等待 Pages 更新。

> 不要在公开的 `README.md`、截图或聊天记录里暴露真实的 `workerUrl` 和 `syncKey`。如果已经暴露，请立刻去 Cloudflare 修改 `AUTH_KEY`，并同步更新 `index.html` 与浏览器插件配置。

## 六、书签一键收藏

1. 打开导航页，滚动到「⭐ 我的收藏」。
2. 把橙色图标 📌 拖到浏览器书签栏。
3. 浏览器书签栏里只显示图标，如果带文字，右键书签 → 修改 → 清空名称。
4. 以后打开任意网页，点击书签栏图标，会在当前网页右上角弹出收藏卡片，不跳转主页；选择子文件夹后保存即可。

## 七、浏览器插件

插件代码在仓库 `extension/` 目录：

    extension/
    ├── manifest.json
    ├── popup.html
    └── popup.js

安装方法：
1. Chrome 打开 `chrome://extensions/`，Edge 打开 `edge://extensions/`。
2. 开启开发者模式。
3. 点击「加载已解压的扩展程序」，选择 `extension` 文件夹。
4. 打开插件弹窗，填写：
   - Worker 地址（不是 GitHub 地址）
   - 同步密码（与 Worker `AUTH_KEY` 一致）
   - 导航主页地址
5. 以后打开任意网页，点插件图标，选择「我的收藏」子文件夹，点保存即可直接写入云端。

## 八、插件收藏后网页看不到怎么办

插件写入的是 GitHub 仓库的 `links.json`，网页显示的是浏览器本地数据，两者不会自动合并。

1. 打开导航页，进入管理模式。
2. 点击「⬇ 从云端拉取」。
3. 刷新页面，刚收藏的网址会出现在「我的收藏」对应子文件夹。

## 九、如何删除收藏

1. 打开导航页，进入管理模式。
2. 在「我的收藏」对应子文件夹找到要删除的网址。
3. 鼠标悬停卡片，点右上角 `✕`。
4. 点击「☁ 同步到云端」写回云端。
5. 其他设备上进入管理模式，点「⬇ 从云端拉取」即可同步删除。

也可以直接打开 GitHub 仓库的 `links.json` 手动删除对应条目，再在网页上点「从云端拉取」。

## 十、常见问题

1. 同步报 `Failed to fetch`
   - 检查 `SYNC_CONFIG.workerUrl` 是否使用了自定义域名；
   - 不要继续使用 `*.workers.dev`；
   - 确认 Worker 已重新部署。

2. 同步返回 401
   - `syncKey` 与 Worker 的 `AUTH_KEY` 不一致，或旧 Key 泄露后已更换但前端没改。

3. 同步返回 404 / 422
   - 确认仓库根目录存在 `links.json`；
   - 确认 `GITHUB_OWNER`、`GITHUB_REPO`、`GITHUB_BRANCH` 正确；
   - 确认 Token 对 Contents 有 Read and write 权限。

4. 临时收藏刷新后消失
   - 未进入管理模式验证密码前，临时收藏只存在内存中，这是设计行为。

5. 书签点击没反应
   - 部分网站 CSP 会限制书签脚本；
   - 推荐优先使用浏览器插件收藏；
   - 在书签栏右键该图标，确认地址以 `javascript:` 开头且没有被浏览器去掉。

6. 忘记管理密码
   - 默认 `123456`；
   - 清除该站点浏览器数据，或把代码里的存储键改成新值重新部署即可恢复默认。

7. 图标不显示
   - 页面会自动尝试 DuckDuckGo、Yandex、Google S2，全部失败时显示彩色首字。

## 十一、安全检查清单

- [ ] 仓库里的 README 和截图不包含真实 Token、Key、Worker 密码
- [ ] GitHub Token 只保存在 Cloudflare Worker 环境变量中
- [ ] 如果 `AUTH_KEY` 曾暴露，已在 Cloudflare 重新生成并同步更新前端和插件
- [ ] Worker 已绑定自定义域名，不再使用 `workers.dev`
- [ ] `index.html` 里的 `SYNC_CONFIG` 只填 Worker 地址和同步密码，不填 GitHub Token
- [ ] 管理模式密码已从默认 `123456` 改成自己的密码
