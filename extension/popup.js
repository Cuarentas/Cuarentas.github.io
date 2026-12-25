document.addEventListener("DOMContentLoaded", async () => {
  const nameInput = document.getElementById("name");
  const urlInput = document.getElementById("url");
  const workerInput = document.getElementById("workerUrl");
  const keyInput = document.getElementById("syncKey");
  const homeInput = document.getElementById("homeUrl");
  const saveBtn = document.getElementById("saveBtn");
  const openHomeBtn = document.getElementById("openHomeBtn");
  const statusEl = document.getElementById("status");
  const cfgToggle = document.getElementById("cfgToggle");
  const cfgBox = document.getElementById("cfgBox");

  function setStatus(msg, isErr) {
    statusEl.textContent = msg;
    statusEl.style.color = isErr ? "#dc2626" : "#16a34a";
  }

  function normalizeBase(url) {
    const u = String(url || "").trim();
    if (!u) return "";
    return u.endsWith("/") ? u : u + "/";
  }

  cfgToggle.onclick = () => {
    cfgBox.style.display = cfgBox.style.display === "block" ? "none" : "block";
  };

  /* 自动抓取当前标签页标题和网址 */
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab) {
      nameInput.value = tab.title || "";
      urlInput.value = tab.url || "";
    }
  } catch {}

  /* 读取已保存配置 */
  const cfg = await chrome.storage.local.get(["workerUrl", "syncKey", "homeUrl"]);
  if (cfg.workerUrl) workerInput.value = cfg.workerUrl;
  if (cfg.syncKey) keyInput.value = cfg.syncKey;
  if (cfg.homeUrl) homeInput.value = cfg.homeUrl;

  if (!cfg.workerUrl || !cfg.syncKey) {
    cfgBox.style.display = "block";
    setStatus("请先展开下方配置 Worker 地址和同步密码", true);
  }

  /* 打开导航主页 */
  openHomeBtn.addEventListener("click", async () => {
    const homeUrl = String(homeInput.value || "").trim();
    if (!homeUrl) {
      setStatus("请先展开配置填写导航主页地址", true);
      cfgBox.style.display = "block";
      return;
    }
    await chrome.tabs.create({ url: homeUrl });
  });

  /* 收藏并同步 */
  saveBtn.addEventListener("click", async () => {
    const workerUrl = normalizeBase(workerInput.value);
    const syncKey = String(keyInput.value || "").trim();
    const homeUrl = String(homeInput.value || "").trim();
    const name = String(nameInput.value || "").trim().slice(0, 60);
    let url = String(urlInput.value || "").trim();

    if (!workerUrl || !syncKey) {
      cfgBox.style.display = "block";
      return setStatus("请先填写 Worker 地址和同步密码", true);
    }
    if (!name || !url) {
      return setStatus("网页标题和网址不能为空", true);
    }
    if (!/^https?:\/\//i.test(url)) {
      url = "https://" + url;
    }

    await chrome.storage.local.set({ workerUrl, syncKey, homeUrl });

    saveBtn.disabled = true;
    setStatus("正在读取云端 links.json…", false);

    try {
      /* 1. GET 当前 links.json */
      const getRes = await fetch(workerUrl + "?t=" + Date.now(), {
        method: "GET",
      });

      let data = null;
      if (getRes.ok) {
        data = await getRes.json();
      } else if (getRes.status === 404) {
        data = { famous: [], categories: [] };
      } else {
        const text = await getRes.text();
        throw new Error("读取失败 " + getRes.status + " " + text);
      }

      if (!data || typeof data !== "object") {
        data = { famous: [], categories: [] };
      }
      if (!Array.isArray(data.famous)) data.famous = [];
      if (!Array.isArray(data.categories)) data.categories = [];

      /* 2. 找到或创建「我的收藏」 */
      let favCat = data.categories.find((c) => c.name === "我的收藏");
      if (!favCat) {
        favCat = { name: "我的收藏", icon: "⭐", links: [] };
        data.categories.push(favCat);
      }
      if (!Array.isArray(favCat.links)) favCat.links = [];

      const exists = favCat.links.some((l) => l.url === url);
      if (exists) {
        setStatus("该网址已经在「我的收藏」中，无需重复添加", false);
        saveBtn.disabled = false;
        return;
      }

      favCat.links.push({ name, url });

      /* 3. POST 写回 GitHub */
      setStatus("正在同步到 GitHub…", false);
      const postRes = await fetch(workerUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: syncKey,
          path: "links.json",
          data: data,
        }),
      });

      if (!postRes.ok) {
        const txt = await postRes.text();
        throw new Error("写入失败 " + postRes.status + " " + txt);
      }

      setStatus("✓ 已收藏并同步到「我的收藏」", false);
      setTimeout(() => window.close(), 900);
    } catch (e) {
      setStatus("失败：" + e.message, true);
      saveBtn.disabled = false;
    }
  });
});
