const HTML = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>我的 Research & Music</title>
  <meta name="description" content="个人学术研究与音乐作品网站，包含简介、research、B站演奏视频、PDF琴谱与评论区。" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <header class="site-header" id="top">
    <a class="brand" href="#top">Research & Music</a>
    <nav aria-label="主导航"><a href="#profile">个人信息</a><a href="#research">Research</a><a href="#music">音乐</a><a href="#comments">评论区</a></nav>
  </header>
  <main>
    <section class="hero">
      <div class="hero-fallback" aria-hidden="true"></div>
      <div class="hero-copy"><p class="eyebrow">Personal Portfolio</p><h1>你好，我是你的名字</h1><p>这里是我的个人网站：一半记录 research，一半收藏音乐创作、演奏视频与琴谱。你可以把这句话替换成更像你的介绍。</p><div class="hero-actions"><a class="button primary" href="#music">看音乐作品</a><a class="button secondary" href="#research">看正在做的研究</a></div></div>
    </section>
    <section class="section two-column" id="profile"><div><p class="section-kicker">About</p><h2>个人简介</h2></div><div class="prose"><p>我是你的名字，目前关注人工智能、医学图像分析、小目标检测，以及音乐表达之间的交叉灵感。这个网站用于展示我的研究进展、个人项目、钢琴/器乐演奏视频和整理过的 PDF 琴谱。</p><div class="info-grid"><span>方向：AI / Medical Imaging / Music</span><span>所在地：可填写城市或学校</span><span>邮箱：your.email@example.com</span><span>B站：你的B站主页链接</span></div></div></section>
    <section class="section" id="research"><div class="section-heading"><p class="section-kicker">Research</p><h2>正在做的 Research</h2><p>把下面三项替换成你真实的项目标题、摘要、方法和进展。</p></div><div class="research-grid"><article class="card"><span class="tag">Ongoing</span><h3>小目标检测中的医学图像预处理</h3><p>研究不同数据集、标注格式和图像切片策略对 YOLO 类模型训练效果的影响。</p></article><article class="card"><span class="tag">Experiment</span><h3>病灶分割到检测框的自动转换</h3><p>将 segmentation mask 转换为检测任务可用的 bounding boxes，并比较后处理方式。</p></article><article class="card"><span class="tag">Writing</span><h3>Research Notes & Paper Figures</h3><p>整理实验可视化、公开方法对比图和论文插图。</p></article></div></section>
    <section class="section" id="music"><div class="section-heading"><p class="section-kicker">Music</p><h2>音乐作品与琴谱</h2><p>这里可以放你的 B站视频链接、演奏说明、PDF 琴谱下载链接或作品备注。</p></div><div class="music-layout"><article class="feature-panel"><h3>最新演奏视频</h3><p>标题：这里填写视频标题。你可以把按钮链接改成你的 B站视频地址。</p><a class="button primary" href="https://www.bilibili.com" target="_blank" rel="noreferrer">前往 B站视频</a></article><div class="score-list"><a class="score-item" href="#"><span><strong>示例琴谱 PDF</strong><small>请把 PDF 放入 scores 文件夹后修改这里的文件名</small></span><span class="download">PDF</span></a><a class="score-item" href="#"><span><strong>作品二：可填写曲名</strong><small>难度、编曲说明、演奏提示</small></span><span class="download">待补充</span></a></div></div></section>
    <section class="section comments-section" id="comments"><div class="section-heading"><p class="section-kicker">Guestbook</p><h2>评论区</h2><p>访客可以留言、回复和点赞；你可以输入管理员删除密码删除评论。</p></div><form class="comment-form" id="comment-form"><label>昵称<input name="name" maxlength="40" placeholder="你的昵称" required /></label><label>留言<textarea name="message" maxlength="600" rows="4" placeholder="写下你的评论..." required></textarea></label><button class="button primary" type="submit">发布评论</button></form><div class="admin-bar"><label>管理员删除密码<input id="admin-key" type="password" placeholder="ADMIN_DELETE_KEY" /></label><span>上线后在环境变量中设置。</span></div><div class="comment-list" id="comment-list"></div></section>
  </main>
  <footer><p>© <span id="year"></span> 你的名字. Research, music, and notes.</p><a href="#top">回到顶部</a></footer>
  <script src="/script.js"></script>
</body>
</html>`;

const CSS = `:root{--ink:#151716;--muted:#5f665f;--paper:#fbf8f0;--surface:#fff;--line:#ded7c8;--teal:#1f6f68;--teal-deep:#134b47;--brass:#b68a45;--rose:#a65345;--shadow:0 18px 45px rgba(42,36,26,.14)}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;color:var(--ink);background:var(--paper);font-family:"Microsoft YaHei","PingFang SC","Noto Sans SC",Arial,sans-serif;line-height:1.65}a{color:inherit}.site-header{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:16px clamp(18px,4vw,56px);background:rgba(251,248,240,.88);border-bottom:1px solid rgba(222,215,200,.8);backdrop-filter:blur(14px)}.brand{font-family:Georgia,serif;font-size:21px;font-weight:700;text-decoration:none}nav{display:flex;flex-wrap:wrap;gap:12px}nav a{color:var(--muted);font-size:14px;text-decoration:none}.hero{position:relative;min-height:calc(100vh - 70px);display:grid;align-items:end;overflow:hidden;background:#17140f}.hero-fallback{position:absolute;inset:0;background:linear-gradient(90deg,rgba(16,15,12,.74),rgba(16,15,12,.25)),radial-gradient(circle at 75% 55%,#d8c18d 0 4%,transparent 25%),repeating-linear-gradient(100deg,#111 0 14px,#f7eed9 15px 23px,#111 24px 31px)}.hero-copy{position:relative;z-index:1;width:min(760px,calc(100% - 36px));margin:0 0 clamp(36px,8vw,86px) clamp(18px,7vw,92px);color:#fffaf0}.eyebrow,.section-kicker{margin:0 0 10px;color:var(--brass);font-size:13px;font-weight:800;text-transform:uppercase}.hero h1,.section h2{margin:0;font-family:Georgia,serif;line-height:1.08}.hero h1{max-width:680px;font-size:clamp(42px,8vw,88px)}.hero p:not(.eyebrow){max-width:620px;margin:20px 0 0;color:rgba(255,250,240,.9);font-size:18px}.hero-actions,.comment-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}.button{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:10px 18px;border:1px solid transparent;border-radius:6px;font-weight:700;text-decoration:none;cursor:pointer}.button.primary{color:white;background:var(--teal)}.button.secondary{color:#fffaf0;border-color:rgba(255,250,240,.58);background:rgba(255,255,255,.08)}.section{padding:clamp(56px,8vw,96px) clamp(18px,5vw,72px)}.two-column{display:grid;grid-template-columns:minmax(180px,.75fr) minmax(0,1.35fr);gap:clamp(28px,6vw,80px)}.section h2{font-size:clamp(30px,5vw,54px)}.section-heading{max-width:780px;margin-bottom:30px}.section-heading p:last-child,.card p,.feature-panel p,.score-item small,.admin-bar span,.comment-time{color:var(--muted)}.info-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:22px}.info-grid span,.tag,.admin-bar{border:1px solid var(--line);border-radius:6px;background:rgba(255,255,255,.56)}.info-grid span{padding:12px 14px}.research-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.card,.feature-panel,.comment-form,.comment{border:1px solid var(--line);border-radius:8px;background:var(--surface);box-shadow:var(--shadow)}.card{padding:24px}.tag{display:inline-flex;padding:4px 9px;color:var(--teal-deep);font-size:12px;font-weight:800}.card h3,.feature-panel h3{margin:18px 0 10px;font-size:21px}.music-layout{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:18px}.feature-panel{padding:28px;background:linear-gradient(135deg,#fff,#eef5f1)}.score-list{display:grid;gap:12px}.score-item{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px;border:1px solid var(--line);border-radius:8px;background:rgba(255,255,255,.72);text-decoration:none}.score-item small,.score-item strong{display:block}.download{color:var(--rose);font-weight:800}.comments-section{background:#f4efe3}.comment-form{display:grid;gap:16px;max-width:780px;padding:22px}label{display:grid;gap:7px;color:#2c332e;font-weight:700}input,textarea{width:100%;border:1px solid var(--line);border-radius:6px;padding:12px 13px;color:var(--ink);background:white;font:inherit}.admin-bar{display:grid;grid-template-columns:minmax(220px,360px) minmax(0,1fr);align-items:end;gap:16px;max-width:920px;margin:18px 0 24px;padding:16px}.comment-list{display:grid;gap:14px;max-width:920px}.comment{padding:18px}.comment.reply{margin-left:34px;box-shadow:none}.comment-header{display:flex;justify-content:space-between;gap:12px}.comment-author{font-weight:800}.comment-body{margin:10px 0 0;white-space:pre-wrap}.comment-actions button{border:1px solid var(--line);border-radius:6px;padding:7px 10px;background:#fff;cursor:pointer}.reply-form{display:grid;gap:10px;margin-top:12px}.empty{color:var(--muted);padding:18px 0}footer{display:flex;justify-content:space-between;gap:20px;padding:28px clamp(18px,5vw,72px);color:#fffaf0;background:#17211f}@media(max-width:820px){.site-header,footer{align-items:flex-start;flex-direction:column}.hero{min-height:720px}.two-column,.research-grid,.music-layout,.admin-bar,.info-grid{grid-template-columns:1fr}.comment.reply{margin-left:16px}}`;

const JS = `const API_BASE="/api/comments";const state={comments:[]};const listEl=document.querySelector("#comment-list");const formEl=document.querySelector("#comment-form");const adminKeyEl=document.querySelector("#admin-key");document.querySelector("#year").textContent=new Date().getFullYear();function escapeHtml(value){return value.replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;","\\"":"&quot;","'":"&#039;"}[char]))}function formatTime(value){return new Intl.DateTimeFormat("zh-CN",{dateStyle:"medium",timeStyle:"short"}).format(new Date(value))}async function api(path="",options={}){const response=await fetch(API_BASE+path,{headers:{"Content-Type":"application/json",...(options.headers||{})},...options});if(!response.ok)throw new Error("Request failed");return response.json()}async function loadComments(){const data=await api();state.comments=data.comments;renderComments()}async function createComment({name,message,parentId=null}){await api("",{method:"POST",body:JSON.stringify({name,message,parentId})});await loadComments()}async function likeComment(id){await api("/"+id+"/like",{method:"POST"});await loadComments()}async function deleteComment(id){const adminKey=adminKeyEl.value.trim();if(!adminKey){alert("请输入管理员删除密码。");return}await api("/"+id,{method:"DELETE",headers:{"X-Admin-Key":adminKey}});await loadComments()}function renderComment(comment,replies=[]){return \`<article class="comment \${comment.parentId?"reply":""}"><div class="comment-header"><div><div class="comment-author">\${escapeHtml(comment.name)}</div><div class="comment-time">\${formatTime(comment.createdAt)}</div></div></div><p class="comment-body">\${escapeHtml(comment.message)}</p><div class="comment-actions"><button type="button" data-action="like" data-id="\${comment.id}">点赞 \${comment.likes}</button>\${comment.parentId?"":\`<button type="button" data-action="reply" data-id="\${comment.id}">回复</button>\`}<button type="button" data-action="delete" data-id="\${comment.id}">删除</button></div><div data-reply-box="\${comment.id}"></div></article>\${replies.map(reply=>renderComment(reply)).join("")}\`}function renderComments(){const roots=state.comments.filter(item=>!item.parentId);if(!roots.length){listEl.innerHTML='<p class="empty">还没有评论，欢迎写下第一条留言。</p>';return}listEl.innerHTML=roots.map(comment=>{const replies=state.comments.filter(item=>item.parentId===comment.id).sort((a,b)=>new Date(a.createdAt)-new Date(b.createdAt));return renderComment(comment,replies)}).join("")}formEl.addEventListener("submit",async event=>{event.preventDefault();const formData=new FormData(formEl);await createComment({name:formData.get("name").trim(),message:formData.get("message").trim()});formEl.reset()});listEl.addEventListener("click",async event=>{const button=event.target.closest("button[data-action]");if(!button)return;const{action,id}=button.dataset;if(action==="like")await likeComment(id);if(action==="delete")await deleteComment(id);if(action==="reply"){const target=listEl.querySelector(\`[data-reply-box="\${id}"]\`);target.innerHTML=\`<form class="reply-form" data-parent-id="\${id}"><input name="name" maxlength="40" placeholder="你的昵称" required /><textarea name="message" maxlength="600" rows="3" placeholder="回复内容..." required></textarea><button class="button primary" type="submit">发布回复</button></form>\`}});listEl.addEventListener("submit",async event=>{const replyForm=event.target.closest(".reply-form");if(!replyForm)return;event.preventDefault();const formData=new FormData(replyForm);await createComment({parentId:replyForm.dataset.parentId,name:formData.get("name").trim(),message:formData.get("message").trim()})});loadComments().catch(()=>{listEl.innerHTML='<p class="empty">评论服务暂时不可用，请稍后再试。</p>'});`;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

function text(body, contentType) {
  return new Response(body, {
    headers: { "Content-Type": contentType },
  });
}

async function ensureSchema(db) {
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS comments (id TEXT PRIMARY KEY, parent_id TEXT, name TEXT NOT NULL, message TEXT NOT NULL, likes INTEGER NOT NULL DEFAULT 0, deleted INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_comments_parent_id ON comments(parent_id)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_comments_created_at ON comments(created_at)"),
  ]);
}

async function listComments(env) {
  await ensureSchema(env.DB);
  const result = await env.DB.prepare(
    "SELECT id, parent_id AS parentId, name, message, likes, created_at AS createdAt FROM comments WHERE deleted = 0 ORDER BY datetime(created_at) DESC"
  ).all();
  return json({ comments: result.results || [] });
}

function cleanText(value, maxLength) {
  return String(value || "").trim().slice(0, maxLength);
}

async function createComment(request, env) {
  await ensureSchema(env.DB);
  const body = await request.json().catch(() => ({}));
  const id = crypto.randomUUID();
  const parentId = cleanText(body.parentId, 80) || null;
  const name = cleanText(body.name, 40);
  const message = cleanText(body.message, 600);
  if (!name || !message) return json({ error: "Name and message are required." }, 400);
  await env.DB.prepare(
    "INSERT INTO comments (id, parent_id, name, message, likes, deleted, created_at) VALUES (?, ?, ?, ?, 0, 0, ?)"
  ).bind(id, parentId, name, message, new Date().toISOString()).run();
  return json({ ok: true, id }, 201);
}

async function likeComment(env, id) {
  await ensureSchema(env.DB);
  await env.DB.prepare("UPDATE comments SET likes = likes + 1 WHERE id = ? AND deleted = 0").bind(id).run();
  return json({ ok: true });
}

async function deleteComment(request, env, id) {
  const adminKey = env.ADMIN_DELETE_KEY;
  if (!adminKey || request.headers.get("X-Admin-Key") !== adminKey) {
    return json({ error: "Unauthorized." }, 401);
  }
  await ensureSchema(env.DB);
  await env.DB.prepare("UPDATE comments SET deleted = 1 WHERE id = ? OR parent_id = ?").bind(id, id).run();
  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/") return text(HTML, "text/html; charset=utf-8");
    if (url.pathname === "/styles.css") return text(CSS, "text/css; charset=utf-8");
    if (url.pathname === "/script.js") return text(JS, "application/javascript; charset=utf-8");
    if (url.pathname === "/api/comments" && request.method === "GET") return listComments(env);
    if (url.pathname === "/api/comments" && request.method === "POST") return createComment(request, env);
    const likeMatch = url.pathname.match(/^\\/api\\/comments\\/([^/]+)\\/like$/);
    if (likeMatch && request.method === "POST") return likeComment(env, likeMatch[1]);
    const deleteMatch = url.pathname.match(/^\\/api\\/comments\\/([^/]+)$/);
    if (deleteMatch && request.method === "DELETE") return deleteComment(request, env, deleteMatch[1]);
    return new Response("Not found", { status: 404 });
  },
};
