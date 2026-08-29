const API_BASE = "/api/comments";
const STORAGE_KEY = "personal-site-comments";

const fallbackSeed = [
  {
    id: "demo-1",
    parentId: null,
    name: "示例访客",
    message: "网站很清爽！这里是真实评论区接好数据库后的展示位置。",
    likes: 2,
    createdAt: new Date().toISOString(),
  },
];

const state = {
  comments: [],
  usingLocalFallback: false,
};

const listEl = document.querySelector("#comment-list");
const formEl = document.querySelector("#comment-form");
const adminKeyEl = document.querySelector("#admin-key");

document.querySelector("#year").textContent = new Date().getFullYear();

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#039;" };
    return map[char];
  });
}

function formatTime(value) {
  return new Intl.DateTimeFormat("zh-CN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function readLocalComments() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return fallbackSeed;
  try {
    return JSON.parse(saved);
  } catch {
    return fallbackSeed;
  }
}

function saveLocalComments(comments) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
}

async function api(path = "", options = {}) {
  if (state.usingLocalFallback) throw new Error("local fallback");
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

async function loadComments() {
  try {
    const data = await api();
    state.comments = data.comments;
  } catch {
    state.usingLocalFallback = true;
    state.comments = readLocalComments();
  }
  renderComments();
}

function persistLocalChange() {
  if (state.usingLocalFallback) saveLocalComments(state.comments);
}

async function createComment({ name, message, parentId = null }) {
  if (state.usingLocalFallback) {
    state.comments.unshift({
      id: `local-${crypto.randomUUID ? crypto.randomUUID() : Date.now()}`,
      parentId,
      name,
      message,
      likes: 0,
      createdAt: new Date().toISOString(),
    });
    persistLocalChange();
    renderComments();
    return;
  }

  await api("", {
    method: "POST",
    body: JSON.stringify({ name, message, parentId }),
  });
  await loadComments();
}

async function likeComment(id) {
  if (state.usingLocalFallback) {
    const comment = state.comments.find((item) => item.id === id);
    if (comment) comment.likes += 1;
    persistLocalChange();
    renderComments();
    return;
  }

  await api(`/${id}/like`, { method: "POST" });
  await loadComments();
}

async function deleteComment(id) {
  const adminKey = adminKeyEl.value.trim();
  if (!adminKey) {
    alert("请输入管理员删除密码。");
    return;
  }

  if (state.usingLocalFallback) {
    state.comments = state.comments.filter((item) => item.id !== id && item.parentId !== id);
    persistLocalChange();
    renderComments();
    return;
  }

  await api(`/${id}`, {
    method: "DELETE",
    headers: { "X-Admin-Key": adminKey },
  });
  await loadComments();
}

function renderComment(comment, replies = []) {
  return `
    <article class="comment ${comment.parentId ? "reply" : ""}">
      <div class="comment-header">
        <div>
          <div class="comment-author">${escapeHtml(comment.name)}</div>
          <div class="comment-time">${formatTime(comment.createdAt)}</div>
        </div>
      </div>
      <p class="comment-body">${escapeHtml(comment.message)}</p>
      <div class="comment-actions">
        <button type="button" data-action="like" data-id="${comment.id}">点赞 ${comment.likes}</button>
        ${comment.parentId ? "" : `<button type="button" data-action="reply" data-id="${comment.id}">回复</button>`}
        <button type="button" data-action="delete" data-id="${comment.id}">删除</button>
      </div>
      <div data-reply-box="${comment.id}"></div>
    </article>
    ${replies.map((reply) => renderComment(reply)).join("")}
  `;
}

function renderComments() {
  const roots = state.comments.filter((item) => !item.parentId);
  if (!roots.length) {
    listEl.innerHTML = '<p class="empty">还没有评论，欢迎写下第一条留言。</p>';
    return;
  }

  listEl.innerHTML = roots
    .map((comment) => {
      const replies = state.comments
        .filter((item) => item.parentId === comment.id)
        .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      return renderComment(comment, replies);
    })
    .join("");
}

formEl.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(formEl);
  await createComment({
    name: formData.get("name").trim(),
    message: formData.get("message").trim(),
  });
  formEl.reset();
});

listEl.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;

  if (action === "like") await likeComment(id);
  if (action === "delete") await deleteComment(id);
  if (action === "reply") {
    const target = listEl.querySelector(`[data-reply-box="${id}"]`);
    target.innerHTML = `
      <form class="reply-form" data-parent-id="${id}">
        <input name="name" maxlength="40" placeholder="你的昵称" required />
        <textarea name="message" maxlength="600" rows="3" placeholder="回复内容..." required></textarea>
        <button class="button primary" type="submit">发布回复</button>
      </form>
    `;
  }
});

listEl.addEventListener("submit", async (event) => {
  const replyForm = event.target.closest(".reply-form");
  if (!replyForm) return;
  event.preventDefault();
  const formData = new FormData(replyForm);
  await createComment({
    parentId: replyForm.dataset.parentId,
    name: formData.get("name").trim(),
    message: formData.get("message").trim(),
  });
});

loadComments();
