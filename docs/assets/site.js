async function loadSiteData() {
  const latest = document.getElementById("latest-post");
  const list = document.getElementById("post-list");
  const stats = document.getElementById("hero-stats");
  const focusList = document.getElementById("repo-focus-list");
  const focusSpotlight = document.getElementById("focus-spotlight");

  try {
    const [postsResponse, focusResponse] = await Promise.all([
      fetch("./data/posts.json", { cache: "no-store" }),
      fetch("./data/repo-focus.json", { cache: "no-store" })
    ]);

    const posts = await postsResponse.json();
    const focusRepos = await focusResponse.json();

    if (!Array.isArray(posts) || posts.length === 0) {
      latest.innerHTML = "<p class=\"muted\">还没有周刊内容，可以先用脚本生成第一期。</p>";
      list.innerHTML = "";
      if (stats) {
        stats.innerHTML = "";
      }
      return;
    }

    const [first] = posts;
    const publicFocus = Array.isArray(focusRepos) ? focusRepos : [];
    const [focusFirst] = publicFocus;

    if (stats) {
      stats.innerHTML = `
        <article class="snapshot-card">
          <p class="snapshot-label">周刊数量</p>
          <strong>${posts.length}</strong>
          <span>当前已公开归档</span>
        </article>
        <article class="snapshot-card">
          <p class="snapshot-label">最近更新</p>
          <strong>${first.date}</strong>
          <span>${first.week}</span>
        </article>
        <article class="snapshot-card">
          <p class="snapshot-label">关注仓库</p>
          <strong>${publicFocus.length}</strong>
          <span>最近值得回看的公开仓库</span>
        </article>
      `;
    }

    latest.innerHTML = `
      <div class="meta-row">
        <span class="chip">${first.week}</span>
        <span class="chip">${first.date}</span>
      </div>
      <h3>${first.title}</h3>
      <p>${first.summary}</p>
      <p class="supporting-text">建议先读这一期，再决定要不要继续翻归档，或者顺手补下一篇周刊。</p>
      <div class="meta-row">
        ${(first.tags || []).map((tag) => `<span class="chip">${tag}</span>`).join("")}
      </div>
      <a class="button primary" href="${first.url}">阅读本期</a>
    `;

    const archiveCards = posts.map((post) => `
      <a class="archive-card" href="${post.url}">
        <div class="meta-row">
          <span class="chip">${post.week}</span>
          <span class="chip">${post.date}</span>
        </div>
        <h3>${post.title}</h3>
        <p>${post.summary}</p>
      </a>
    `).join("");

    list.innerHTML = archiveCards;

    if (!publicFocus.length) {
      focusSpotlight.innerHTML = "<p class=\"muted\">还没有配置重点仓库，可以先补 `repo-focus.json`。</p>";
      focusList.innerHTML = "";
      return;
    }

    focusSpotlight.innerHTML = `
      <div class="meta-row">
        <span class="chip">${focusFirst.type}</span>
        <span class="chip">${focusFirst.status}</span>
      </div>
      <h3>${focusFirst.name}</h3>
      <p>${focusFirst.summary}</p>
      <p class="supporting-text">${focusFirst.revisit}</p>
      <div class="meta-row">
        ${(focusFirst.tags || []).map((tag) => `<span class="chip">${tag}</span>`).join("")}
      </div>
      <a class="button primary" href="${focusFirst.url}" target="_blank" rel="noreferrer">查看仓库</a>
    `;

    const focusCards = publicFocus.map((repo) => `
      <a class="archive-card focus-card" href="${repo.url}" target="_blank" rel="noreferrer">
        <div class="meta-row">
          <span class="chip">${repo.type}</span>
          <span class="chip">${repo.status}</span>
        </div>
        <h3>${repo.name}</h3>
        <p>${repo.summary}</p>
        <p class="supporting-text">${repo.revisit}</p>
      </a>
    `).join("");

    focusList.innerHTML = focusCards;
  } catch (error) {
    latest.innerHTML = "<p class=\"muted\">周刊索引加载失败，请稍后再试。</p>";
    list.innerHTML = "<p class=\"muted\">暂时无法加载归档列表。</p>";
    if (focusSpotlight) {
      focusSpotlight.innerHTML = "<p class=\"muted\">重点仓库加载失败，请稍后再试。</p>";
    }
    if (focusList) {
      focusList.innerHTML = "<p class=\"muted\">暂时无法加载重点仓库列表。</p>";
    }
    console.error(error);
  }
}

loadSiteData();
