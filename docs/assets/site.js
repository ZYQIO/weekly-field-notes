async function loadPosts() {
  const latest = document.getElementById("latest-post");
  const list = document.getElementById("post-list");

  try {
    const response = await fetch("./data/posts.json", { cache: "no-store" });
    const posts = await response.json();

    if (!Array.isArray(posts) || posts.length === 0) {
      latest.innerHTML = "<p class=\"muted\">还没有周刊内容，可以先用脚本生成第一期。</p>";
      list.innerHTML = "";
      return;
    }

    const [first, ...rest] = posts;

    latest.innerHTML = `
      <div class="meta-row">
        <span class="chip">${first.week}</span>
        <span class="chip">${first.date}</span>
      </div>
      <h3>${first.title}</h3>
      <p>${first.summary}</p>
      <div class="meta-row">
        ${(first.tags || []).map(tag => `<span class="chip">${tag}</span>`).join("")}
      </div>
      <a class="button primary" href="${first.url}">阅读本期</a>
    `;

    const cards = posts.map((post) => `
      <a class="archive-card" href="${post.url}">
        <div class="meta-row">
          <span class="chip">${post.week}</span>
          <span class="chip">${post.date}</span>
        </div>
        <h3>${post.title}</h3>
        <p>${post.summary}</p>
      </a>
    `).join("");

    list.innerHTML = cards;
  } catch (error) {
    latest.innerHTML = "<p class=\"muted\">周刊索引加载失败，请稍后再试。</p>";
    list.innerHTML = "<p class=\"muted\">暂时无法加载归档列表。</p>";
    console.error(error);
  }
}

loadPosts();
