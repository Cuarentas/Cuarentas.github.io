document.addEventListener("DOMContentLoaded", async () => {
  const nameInput = document.getElementById("name");
  const urlInput = document.getElementById("url");
  const folderInput = document.getElementById("folderName");
  const folderList = document.getElementById("folderList");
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

  // 获取当前标签页
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab) {
      nameInput.value = tab.title || "";
      urlInput.value = tab.url || "";
    }
  } catch {}

  // 读取配置
  const cfg = await chrome.storage.local.get(["workerUrl", "syncKey", "homeUrl", "lastFolder"]);
  if (cfg.workerUrl) workerInput.value = cfg.workerUrl;
  if (cfg.syncKey) keyInput.value = cfg.syncKey;
  if (cfg.homeUrl) homeInput.value = cfg.homeUrl;
  if (cfg.lastFolder) folderInput.value = cfg.lastFolder;

  if (!cfg.workerUrl || !cfg.syncKey) {
    cfgBox.style.display = "block";
    setStatus("请先展开下方配置 Worker 地址和同步密码", true);
  } else {
    // 预拉取文件夹列表
    try {
      const wUrl = normalizeBase(cfg.workerUrl);
      const res = await fetch(wUrl + "?t=" + Date.now());
      if (res.ok) {
        const data = await res.json();
        const favCat = (data.categories || []).find(c => c.name === "我的收藏");
        const folders = (favCat && Array.isArray(favCat.folders)) ? favCat.folders : [];
        folderList.innerHTML = folders.map(f => `<option value="${f.name}"></option>`).join("");
        if (!cfg.lastFolder && folders.length) {
          folderInput.value = folders[0].name;
        }
      }
    } catch {}
  }

  openHomeBtn.addEventListener("click", async () => {
    const homeUrl = String(homeInput.value || "").trim();
    if (!homeUrl) {
      setStatus("请先展开配置填写导航主页地址", true);
      cfgBox.style.display = "block";
      return;
    }
    await chrome.tabs.create({ url: homeUrl });
  });

  saveBtn.addEventListener("click", async () => {
    const workerUrl = normalizeBase(workerInput.value);
    const syncKey = String(keyInput.value || "").trim();
    const homeUrl = String(homeInput.value || "").trim();
    const folderName = String(folderInput.value || "").trim() || "默认收藏";
    const name = String(nameInput.value || "").trim().slice(0, 60);
    let url = String(urlInput.value || "").trim();

    if (!workerUrl || !syncKey) {
      cfgBox.style.display = "block";
      return setStatus("请先填写 Worker 地址和同步密码", true);
    }
    if (!name || !url) return setStatus("网页标题和网址不能为空", true);
    if (!/^https?:\/\//i.test(url)) url = "https://" + url;

    await chrome.storage.local.set({ workerUrl, syncKey, homeUrl, lastFolder: folderName });
    saveBtn.disabled = true;
    setStatus("正在读取云端 links.json…", false);

    try {
      const getRes = await fetch(workerUrl + "?t=" + Date.now(), { method: "GET" });
      let data = null;
      if (getRes.ok) data = await getRes.json();
      else if (getRes.status === 404) data = { famous: [], categories: [] };
      else throw new Error("读取失败 " + getRes.status + " " + (await getRes.text()));

      if (!data || typeof data !== "object") data = { famous: [], categories: [] };
      if (!Array.isArray(data.famous)) data.famous = [];
      if (!Array.isArray(data.categories)) data.categories = [];

      let favCat = data.categories.find(c => c.name === "我的收藏");
      if (!favCat) {
        favCat = { name: "我的收藏", icon: "⭐", folders: [], links: [] };
        data.categories.push(favCat);
      }
      if (!Array.isArray(favCat.folders)) favCat.folders = [];
      if (!favCat.folders.length) {
        favCat.folders.push({ name: "默认收藏", icon: "📁", links: [] });
      }
      // 迁移旧平铺链接
      if (Array.isArray(favCat.links) && favCat.links.length) {
        if (!Array.isArray(favCat.folders[0].links)) favCat.folders[0].links = [];
        favCat.links.forEach(item => {
          if (item && item.url && !favCat.folders[0].links.some(l => l.url === item.url)) {
            favCat.folders[0].links.push(item);
          }
        });
        favCat.links = [];
      }
      favCat.folders.forEach(f => { if (!Array.isArray(f.links)) f.links = []; });

      // 检查重复
      const allLinks = favCat.folders.flatMap(f => f.links);
      if (allLinks.some(l => l.url === url)) {
        setStatus("该网址已经在「我的收藏」中，无需重复添加", false);
        saveBtn.disabled = false;
        return;
      }

      let target = favCat.folders.find(f => f.name === folderName);
      if (!target) {
        target = { name: folderName, icon: "📁", links: [] };
        favCat.folders.push(target);
      }
      target.links.push({ name, url });

      setStatus(`正在同步到「我的收藏 / ${folderName}」…`, false);
      const postRes = await fetch(workerUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: syncKey, path: "links.json", data }),
      });

      if (!postRes.ok) throw new Error("写入失败 " + postRes.status + " " + (await postRes.text()));

      setStatus(`✓ 已收藏并同步到「${folderName}」`, false);
      setTimeout(() => window.close(), 900);
    } catch (e) {
      setStatus("失败：" + e.message, true);
      saveBtn.disabled = false;
    }
  });
});
