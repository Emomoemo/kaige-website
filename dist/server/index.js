/*
  Deployment backend for the future online version.
  Local editing source remains: index.html, styles.css, config.js, script.js.
*/

const ADMIN_ACCOUNT = {
  id: "admin-emotional",
  username: "Emot1onal",
  usernameKey: "emot1onal",
  salt: "admin-emotional-v1",
  passwordHash: "98dce1d637d216eb2844bb02146484a8ec55e89081d2cad4531287c366abf5e2",
};
const AUTO_DELETE_REPORT_LIMIT = 10;
const USERNAME_MAX_LENGTH = 15;
const THREAD_CATEGORIES = new Set(["acg", "games", "life", "tech", "food", "music", "movies", "general", "admin"]);
const ADMIN_THREAD_CATEGORY = "admin";

function adminAccount(env = {}) {
  return {
    ...ADMIN_ACCOUNT,
    salt: env.ADMIN_PASSWORD_SALT || ADMIN_ACCOUNT.salt,
    passwordHash: env.ADMIN_PASSWORD_HASH || ADMIN_ACCOUNT.passwordHash,
  };
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate",
      Pragma: "no-cache",
      Expires: "0",
      ...headers,
    },
  });
}

async function staticAsset(request, env) {
  if (!env.ASSETS) return null;
  const url = new URL(request.url);
  const assetPath = url.pathname === "/" ? "/index.html" : url.pathname;
  const assetRequest = new Request(new URL(assetPath, url.origin), request);
  const response = await env.ASSETS.fetch(assetRequest);
  return response.status === 404 ? null : response;
}

function cookie(request, name) {
  const raw = request.headers.get("Cookie") || "";
  return raw
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`))
    ?.slice(name.length + 1) || "";
}

function normalizeUsername(username) {
  return String(username || "").trim().replace(/\s+/g, "_");
}

function usernameKey(username) {
  return normalizeUsername(username).toLowerCase();
}

function normalizeThreadCategory(category) {
  const clean = String(category || "").trim();
  return THREAD_CATEGORIES.has(clean) ? clean : "";
}

async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const buffer = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: new TextEncoder().encode(salt), iterations: 100000, hash: "SHA-256" },
    key,
    256
  );
  return Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function ensureSchema(db) {
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, username TEXT NOT NULL, username_key TEXT NOT NULL UNIQUE, password_salt TEXT NOT NULL, password_hash TEXT NOT NULL, banned INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL)"),
    db.prepare("CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id TEXT NOT NULL, created_at TEXT NOT NULL, expires_at TEXT NOT NULL)"),
    db.prepare("CREATE TABLE IF NOT EXISTS thoughts (id TEXT PRIMARY KEY, parent_id TEXT, type TEXT NOT NULL, title TEXT NOT NULL DEFAULT '', body TEXT NOT NULL, category TEXT NOT NULL DEFAULT 'general', author_id TEXT NOT NULL, deleted INTEGER NOT NULL DEFAULT 0, pinned INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL)"),
    db.prepare("CREATE TABLE IF NOT EXISTS thought_likes (thought_id TEXT NOT NULL, user_id TEXT NOT NULL, created_at TEXT NOT NULL, PRIMARY KEY (thought_id, user_id))"),
    db.prepare("CREATE TABLE IF NOT EXISTS thought_reports (id TEXT PRIMARY KEY, thought_id TEXT NOT NULL, reporter_id TEXT NOT NULL, reason TEXT NOT NULL, resolved INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL, UNIQUE(thought_id, reporter_id))"),
    db.prepare("CREATE TABLE IF NOT EXISTS thought_report_counts (thought_id TEXT PRIMARY KEY, count INTEGER NOT NULL DEFAULT 0, updated_at TEXT NOT NULL)"),
    db.prepare("CREATE TABLE IF NOT EXISTS thought_reporters (thought_id TEXT NOT NULL, reporter_id TEXT NOT NULL, created_at TEXT NOT NULL, PRIMARY KEY (thought_id, reporter_id))"),
    db.prepare("CREATE TABLE IF NOT EXISTS rate_limits (id TEXT PRIMARY KEY, actor_key TEXT NOT NULL, action TEXT NOT NULL, created_at INTEGER NOT NULL)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_thoughts_parent_id ON thoughts(parent_id)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_thoughts_created_at ON thoughts(created_at)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_thought_reports_resolved ON thought_reports(resolved)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_thought_report_counts_count ON thought_report_counts(count)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_rate_limits_actor_action ON rate_limits(actor_key, action, created_at)"),
  ]);
  await db.prepare("ALTER TABLE users ADD COLUMN banned INTEGER NOT NULL DEFAULT 0").run().catch(() => null);
  await db.prepare("ALTER TABLE thoughts ADD COLUMN pinned INTEGER NOT NULL DEFAULT 0").run().catch(() => null);
  await db.prepare("ALTER TABLE thoughts ADD COLUMN category TEXT NOT NULL DEFAULT 'general'").run().catch(() => null);
  await db.prepare("INSERT OR IGNORE INTO thought_report_counts (thought_id, count, updated_at) SELECT thought_id, COUNT(*), MAX(created_at) FROM thought_reports GROUP BY thought_id").run().catch(() => null);
  await db.prepare("INSERT OR IGNORE INTO thought_reporters (thought_id, reporter_id, created_at) SELECT thought_id, reporter_id, MIN(created_at) FROM thought_reports GROUP BY thought_id, reporter_id").run().catch(() => null);
}

async function currentUser(request, env) {
  await ensureSchema(env.DB);
  await ensureAdminUser(env);
  const account = adminAccount(env);
  const token = cookie(request, "thought_session");
  if (!token) return null;
  const user = await env.DB.prepare(
    "SELECT users.id, users.username, users.banned FROM sessions JOIN users ON users.id = sessions.user_id WHERE sessions.token = ? AND datetime(sessions.expires_at) > datetime('now')"
  ).bind(token).first();
  return user ? { ...user, isAdmin: usernameKey(user.username) === account.usernameKey } : null;
}

function actorKey(request, user) {
  return user?.id || request.headers.get("CF-Connecting-IP") || "anonymous";
}

async function ensureAnonymousUser(env) {
  await ensureSchema(env.DB);
  const id = "anonymous-user";
  const existing = await env.DB.prepare("SELECT id FROM users WHERE id = ?").bind(id).first();
  if (!existing) {
    await env.DB.prepare("INSERT INTO users (id, username, username_key, password_salt, password_hash, banned, created_at) VALUES (?, ?, ?, ?, ?, 0, ?)")
      .bind(id, "Anonymous User", "anonymous-user", "disabled", "disabled", new Date().toISOString())
      .run();
  }
  return { id, username: "Anonymous User", banned: 0, isAnonymous: true };
}

async function enforceRateLimit(request, env, action, limit, windowMs, user = null) {
  await ensureSchema(env.DB);
  const now = Date.now();
  const since = now - windowMs;
  const key = actorKey(request, user);
  await env.DB.prepare("DELETE FROM rate_limits WHERE created_at < ?").bind(since).run();
  const row = await env.DB.prepare("SELECT COUNT(*) AS count FROM rate_limits WHERE actor_key = ? AND action = ? AND created_at >= ?")
    .bind(key, action, since)
    .first();
  if ((row?.count || 0) >= limit) return false;
  await env.DB.prepare("INSERT INTO rate_limits (id, actor_key, action, created_at) VALUES (?, ?, ?, ?)")
    .bind(crypto.randomUUID(), key, action, now)
    .run();
  return true;
}

async function ensureAdminUser(env) {
  await ensureSchema(env.DB);
  const account = adminAccount(env);
  const existing = await env.DB.prepare("SELECT id, username, password_salt AS passwordSalt, password_hash AS passwordHash, banned FROM users WHERE username_key = ?").bind(account.usernameKey).first();
  if (existing) {
    const needsUserUpdate =
      existing.id !== account.id ||
      existing.username !== account.username ||
      existing.passwordSalt !== account.salt ||
      existing.passwordHash !== account.passwordHash ||
      existing.banned;
    if (needsUserUpdate) {
      await env.DB.prepare("UPDATE users SET id = ?, username = ?, password_salt = ?, password_hash = ?, banned = 0 WHERE username_key = ?")
        .bind(account.id, account.username, account.salt, account.passwordHash, account.usernameKey)
        .run();
    }
    if (existing.id !== account.id) {
      await env.DB.prepare("UPDATE thoughts SET author_id = ? WHERE author_id = ?").bind(account.id, existing.id).run();
      await env.DB.prepare("UPDATE thought_reports SET reporter_id = ? WHERE reporter_id = ?").bind(account.id, existing.id).run();
      await env.DB.prepare("UPDATE sessions SET user_id = ? WHERE user_id = ?").bind(account.id, existing.id).run();
    }
    return;
  }
  await env.DB.prepare("INSERT INTO users (id, username, username_key, password_salt, password_hash, banned, created_at) VALUES (?, ?, ?, ?, ?, 0, ?)")
    .bind(account.id, account.username, account.usernameKey, account.salt, account.passwordHash, new Date().toISOString())
    .run();
}

async function isAdmin(request, env) {
  const user = await currentUser(request, env);
  return Boolean(user?.isAdmin && !user.banned);
}

async function createSession(env, user) {
  const token = crypto.randomUUID();
  const now = new Date();
  const expires = new Date(now.getTime() + 1000 * 60 * 60 * 24 * 30);
  await env.DB.prepare("INSERT INTO sessions (token, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)")
    .bind(token, user.id, now.toISOString(), expires.toISOString())
    .run();
  return `thought_session=${token}; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=${60 * 60 * 24 * 30}`;
}

async function register(request, env) {
  await ensureSchema(env.DB);
  await ensureAdminUser(env);
  if (!(await enforceRateLimit(request, env, "register", 4, 60 * 1000))) return json({ error: "操作太频繁了，请稍后再试。" }, 429);
  const body = await request.json().catch(() => ({}));
  const username = normalizeUsername(body.username);
  const password = String(body.password || "");
  if (username.length < 2) return json({ error: "用户名至少需要 2 个字符。" }, 400);
  if (username.length > USERNAME_MAX_LENGTH) return json({ error: "用户名不能超过 15 个字符。" }, 400);
  if (password.length < 6) return json({ error: "密码至少需要 6 位。" }, 400);
  const salt = crypto.randomUUID();
  const user = { id: crypto.randomUUID(), username };
  try {
    await env.DB.prepare("INSERT INTO users (id, username, username_key, password_salt, password_hash, banned, created_at) VALUES (?, ?, ?, ?, ?, 0, ?)")
      .bind(user.id, username, username.toLowerCase(), salt, await hashPassword(password, salt), new Date().toISOString())
      .run();
  } catch {
    return json({ error: "这个用户名已经被注册。" }, 409);
  }
  return json({ ok: true, user }, 201);
}

async function login(request, env) {
  await ensureSchema(env.DB);
  await ensureAdminUser(env);
  const account = adminAccount(env);
  if (!(await enforceRateLimit(request, env, "login", 8, 60 * 1000))) return json({ error: "操作太频繁了，请稍后再试。" }, 429);
  const body = await request.json().catch(() => ({}));
  const loginUsernameKey = normalizeUsername(body.username).toLowerCase();
  const user = await env.DB.prepare("SELECT id, username, password_salt, password_hash, banned FROM users WHERE username_key = ?").bind(loginUsernameKey).first();
  if (!user) return json({ error: "用户名或密码不正确。" }, 401);
  if (user.banned) return json({ error: "您已被封禁，请联系管理员。" }, 403);
  const passwordHash = await hashPassword(String(body.password || ""), user.password_salt);
  if (passwordHash !== user.password_hash) return json({ error: "用户名或密码不正确。" }, 401);
  return json(
    { user: { id: user.id, username: user.username, isAdmin: loginUsernameKey === account.usernameKey } },
    200,
    { "Set-Cookie": await createSession(env, user) }
  );
}

async function listThoughts(request, env) {
  await ensureSchema(env.DB);
  const rows = await env.DB.prepare(
    "SELECT thoughts.id, thoughts.parent_id AS parentId, thoughts.type, thoughts.title, thoughts.body, thoughts.category, thoughts.author_id AS authorId, users.username, thoughts.pinned, thoughts.created_at AS createdAt, GROUP_CONCAT(thought_likes.user_id) AS likeUsers FROM thoughts JOIN users ON users.id = thoughts.author_id LEFT JOIN thought_likes ON thought_likes.thought_id = thoughts.id WHERE thoughts.deleted = 0 GROUP BY thoughts.id ORDER BY datetime(thoughts.created_at) DESC"
  ).all();
  return json({
    thoughts: (rows.results || []).map((row) => ({
      id: row.id,
      parentId: row.parentId,
      type: row.type,
      title: row.title,
      body: row.body,
      category: normalizeThreadCategory(row.category) || "general",
      authorId: row.authorId,
      username: row.username,
      isAnonymous: row.authorId === "anonymous-user",
      pinned: Boolean(row.pinned),
      createdAt: row.createdAt,
      likes: row.likeUsers ? row.likeUsers.split(",") : [],
    })),
  });
}

async function thoughtById(env, id) {
  const row = await env.DB.prepare(
    "SELECT thoughts.id, thoughts.parent_id AS parentId, thoughts.type, thoughts.title, thoughts.body, thoughts.category, thoughts.author_id AS authorId, users.username, thoughts.pinned, thoughts.created_at AS createdAt, GROUP_CONCAT(thought_likes.user_id) AS likeUsers FROM thoughts JOIN users ON users.id = thoughts.author_id LEFT JOIN thought_likes ON thought_likes.thought_id = thoughts.id WHERE thoughts.id = ? AND thoughts.deleted = 0 GROUP BY thoughts.id"
  ).bind(id).first();
  if (!row) return null;
  return {
    id: row.id,
    parentId: row.parentId,
    type: row.type,
    title: row.title,
    body: row.body,
    category: normalizeThreadCategory(row.category) || "general",
    authorId: row.authorId,
    username: row.username,
    isAnonymous: row.authorId === "anonymous-user",
    pinned: Boolean(row.pinned),
    createdAt: row.createdAt,
    likes: row.likeUsers ? row.likeUsers.split(",") : [],
  };
}

async function createThought(request, env) {
  let user = await currentUser(request, env);
  if (!user) user = await ensureAnonymousUser(env);
  if (user.banned) return json({ error: "您已被封禁，请联系管理员。" }, 403);
  if (!(await enforceRateLimit(request, env, "post", 10, 60 * 1000, user.isAnonymous ? null : user))) return json({ error: "操作太频繁了，请稍后再试。" }, 429);
  const body = await request.json().catch(() => ({}));
  const parentId = String(body.parentId || "").trim() || null;
  const type = parentId ? "reply" : "question";
  const title = type === "question" ? String(body.title || "").trim().slice(0, 120) : "";
  const content = String(body.body || "").trim().slice(0, 1600);
  const category = type === "question" ? normalizeThreadCategory(body.category) : "";
  if (type === "question" && !category) return json({ error: "请选择一个分类。" }, 400);
  if (category === ADMIN_THREAD_CATEGORY && !user.isAdmin) return json({ error: "只有管理员可以发布管理员标签。" }, 403);
  if (!content || (type === "question" && !title)) return json({ error: "请填写标题和内容。" }, 400);
  if (parentId) {
    const parent = await env.DB.prepare("SELECT id FROM thoughts WHERE id = ? AND deleted = 0").bind(parentId).first();
    if (!parent) return json({ error: "被回复的内容不存在。" }, 404);
  }
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  await env.DB.prepare("INSERT INTO thoughts (id, parent_id, type, title, body, category, author_id, deleted, pinned, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 0, 0, ?)")
    .bind(id, parentId, type, title, content, category, user.id, createdAt)
    .run();
  return json({
    ok: true,
    thought: {
      id,
      parentId,
      type,
      title,
      body: content,
      category: category || "general",
      authorId: user.id,
      username: user.username,
      isAnonymous: user.isAnonymous,
      pinned: false,
      likes: [],
      createdAt,
    },
  }, 201);
}

async function toggleLike(request, env, id) {
  const user = await currentUser(request, env);
  if (!user) return json({ error: "请先登录。" }, 401);
  if (user.banned) return json({ error: "您已被封禁，请联系管理员。" }, 403);
  const existing = await env.DB.prepare("SELECT thought_id FROM thought_likes WHERE thought_id = ? AND user_id = ?").bind(id, user.id).first();
  if (existing) {
    await env.DB.prepare("DELETE FROM thought_likes WHERE thought_id = ? AND user_id = ?").bind(id, user.id).run();
  } else {
    await env.DB.prepare("INSERT INTO thought_likes (thought_id, user_id, created_at) VALUES (?, ?, ?)").bind(id, user.id, new Date().toISOString()).run();
  }
  return json({ ok: true });
}

async function reportThought(request, env, id) {
  const user = await currentUser(request, env);
  if (!user) return json({ error: "请先注册或登录后再举报。" }, 401);
  if (user.banned) return json({ error: "您已被封禁，请联系管理员。" }, 403);
  if (!(await enforceRateLimit(request, env, "report", 10, 60 * 1000, user))) return json({ error: "操作太频繁了，请稍后再试。" }, 429);
  const body = await request.json().catch(() => ({}));
  const reason = String(body.reason || "").trim().slice(0, 300);
  if (!reason) return json({ error: "请填写举报原因。" }, 400);
  const thought = await env.DB.prepare("SELECT id FROM thoughts WHERE id = ? AND deleted = 0").bind(id).first();
  if (!thought) return json({ error: "内容不存在。" }, 404);
  const reporterId = user.id;
  try {
    await env.DB.prepare("INSERT INTO thought_reporters (thought_id, reporter_id, created_at) VALUES (?, ?, ?)")
      .bind(id, reporterId, new Date().toISOString())
      .run();
    await env.DB.prepare("INSERT INTO thought_reports (id, thought_id, reporter_id, reason, resolved, created_at) VALUES (?, ?, ?, ?, 0, ?)")
      .bind(crypto.randomUUID(), id, reporterId, reason, new Date().toISOString())
      .run();
  } catch {
    return json({ error: "你已经举报过这条内容。" }, 409);
  }
  await env.DB.prepare(
    "INSERT INTO thought_report_counts (thought_id, count, updated_at) VALUES (?, 1, ?) ON CONFLICT(thought_id) DO UPDATE SET count = count + 1, updated_at = excluded.updated_at"
  ).bind(id, new Date().toISOString()).run();
  await compactReportLogs(env);
  const row = await env.DB.prepare("SELECT count FROM thought_report_counts WHERE thought_id = ?").bind(id).first();
  const count = row?.count || 0;
  if (count > AUTO_DELETE_REPORT_LIMIT) {
    await env.DB.prepare(
      "WITH RECURSIVE descendants(id) AS (SELECT id FROM thoughts WHERE id = ? UNION ALL SELECT thoughts.id FROM thoughts JOIN descendants ON thoughts.parent_id = descendants.id) UPDATE thoughts SET deleted = 1 WHERE id IN (SELECT id FROM descendants)"
    ).bind(id).run();
  }
  return json({ ok: true, count, autoDeleted: count > AUTO_DELETE_REPORT_LIMIT }, 201);
}

async function compactReportLogs(env) {
  const row = await env.DB.prepare("SELECT COUNT(*) AS count FROM thought_reports WHERE resolved = 0").first();
  if ((row?.count || 0) <= 200) return;
  await env.DB.prepare(
    "UPDATE thought_reports SET resolved = 1 WHERE id IN (SELECT id FROM thought_reports WHERE resolved = 0 ORDER BY datetime(created_at) ASC LIMIT 50)"
  ).run();
}

async function deleteThought(request, env, id) {
  const user = await currentUser(request, env);
  if (!user) return json({ error: "请先登录。" }, 401);
  const ownThought = user.isAdmin
    ? await env.DB.prepare("SELECT id FROM thoughts WHERE id = ? AND deleted = 0").bind(id).first()
    : await env.DB.prepare("SELECT id FROM thoughts WHERE id = ? AND author_id = ? AND deleted = 0").bind(id, user.id).first();
  if (!ownThought) return json({ error: "只能删除你自己的内容。" }, 403);
  await env.DB.prepare(
    "WITH RECURSIVE descendants(id) AS (SELECT id FROM thoughts WHERE id = ? UNION ALL SELECT thoughts.id FROM thoughts JOIN descendants ON thoughts.parent_id = descendants.id) UPDATE thoughts SET deleted = 1 WHERE id IN (SELECT id FROM descendants)"
  ).bind(id).run();
  return json({ ok: true });
}

async function updateThought(request, env, id) {
  const user = await currentUser(request, env);
  if (!user) return json({ error: "请先登录。" }, 401);
  if (user.banned) return json({ error: "您已被封禁，请联系管理员。" }, 403);
  const existing = await env.DB.prepare("SELECT id, type, parent_id AS parentId, author_id AS authorId FROM thoughts WHERE id = ? AND deleted = 0").bind(id).first();
  if (!existing || existing.authorId !== user.id) return json({ error: "只能编辑你自己的内容。" }, 403);
  const body = await request.json().catch(() => ({}));
  const content = String(body.body || "").trim().slice(0, 1600);
  if (!content) return json({ error: "请填写内容。" }, 400);
  if (existing.type === "question" && !existing.parentId) {
    const title = String(body.title || "").trim().slice(0, 120);
    const category = normalizeThreadCategory(body.category);
    if (!title) return json({ error: "请填写标题和内容。" }, 400);
    if (!category) return json({ error: "请选择一个分类。" }, 400);
    if (category === ADMIN_THREAD_CATEGORY && !user.isAdmin) return json({ error: "只有管理员可以发布管理员标签。" }, 403);
    await env.DB.prepare("UPDATE thoughts SET title = ?, body = ?, category = ? WHERE id = ?").bind(title, content, category, id).run();
    return json({ ok: true, thought: await thoughtById(env, id) });
  }
  await env.DB.prepare("UPDATE thoughts SET body = ? WHERE id = ?").bind(content, id).run();
  return json({ ok: true, thought: await thoughtById(env, id) });
}

async function listReports(request, env) {
  if (!(await isAdmin(request, env))) return json({ error: "只有管理员账号可以使用这个功能。" }, 401);
  await ensureSchema(env.DB);
  const rows = await env.DB.prepare(
    "SELECT active_reports.thought_id AS thoughtId, thought_report_counts.count AS count, active_reports.reasons, active_reports.createdAt, thoughts.title, thoughts.body, thoughts.deleted, thoughts.author_id AS authorId, users.username FROM (SELECT thought_id, GROUP_CONCAT(reason, ' || ') AS reasons, MAX(created_at) AS createdAt FROM thought_reports WHERE resolved = 0 GROUP BY thought_id) active_reports JOIN thought_report_counts ON thought_report_counts.thought_id = active_reports.thought_id LEFT JOIN thoughts ON thoughts.id = active_reports.thought_id LEFT JOIN users ON users.id = thoughts.author_id ORDER BY datetime(active_reports.createdAt) DESC"
  ).all();
  return json({
    reports: (rows.results || []).map((row) => ({
      id: row.thoughtId,
      thoughtId: row.thoughtId,
      count: row.count,
      reasons: row.reasons ? row.reasons.split(" || ") : [],
      createdAt: row.createdAt,
      detailsCleared: false,
      thought: row.body ? { id: row.thoughtId, title: row.title, body: row.body, deleted: Boolean(row.deleted), autoDeletedByReports: row.count > AUTO_DELETE_REPORT_LIMIT && Boolean(row.deleted), authorId: row.authorId, username: row.username, isAnonymous: row.authorId === "anonymous-user" } : null,
    })),
  });
}

async function clearReportLog(request, env, thoughtId) {
  if (!(await isAdmin(request, env))) return json({ error: "只有管理员账号可以使用这个功能。" }, 401);
  await ensureSchema(env.DB);
  await env.DB.prepare("UPDATE thought_reports SET resolved = 1 WHERE thought_id = ?").bind(thoughtId).run();
  return json({ ok: true });
}

async function adminDeleteThought(request, env, id) {
  if (!(await isAdmin(request, env))) return json({ error: "只有管理员账号可以使用这个功能。" }, 401);
  await ensureSchema(env.DB);
  await env.DB.prepare(
    "WITH RECURSIVE descendants(id) AS (SELECT id FROM thoughts WHERE id = ? UNION ALL SELECT thoughts.id FROM thoughts JOIN descendants ON thoughts.parent_id = descendants.id) UPDATE thoughts SET deleted = 1 WHERE id IN (SELECT id FROM descendants)"
  ).bind(id).run();
  await env.DB.prepare("UPDATE thought_reports SET resolved = 1 WHERE thought_id = ?").bind(id).run();
  return json({ ok: true });
}

async function togglePinThought(request, env, id) {
  if (!(await isAdmin(request, env))) return json({ error: "只有管理员账号可以使用这个功能。" }, 401);
  await ensureSchema(env.DB);
  const thought = await env.DB.prepare("SELECT id, pinned FROM thoughts WHERE id = ? AND type = 'question' AND parent_id IS NULL AND deleted = 0").bind(id).first();
  if (!thought) return json({ error: "这条讨论不存在，可能已经被删除。" }, 404);
  const pinned = thought.pinned ? 0 : 1;
  await env.DB.prepare("UPDATE thoughts SET pinned = ? WHERE id = ?").bind(pinned, id).run();
  return json({ ok: true, pinned: Boolean(pinned) });
}

async function banUser(request, env, userId) {
  if (!(await isAdmin(request, env))) return json({ error: "只有管理员账号可以使用这个功能。" }, 401);
  await ensureSchema(env.DB);
  const account = adminAccount(env);
  if (userId === "anonymous-user") return json({ error: "不能封禁匿名用户，请直接删除违规内容。" }, 400);
  if (userId === account.id) return json({ error: "管理员不能封禁自己。" }, 400);
  await env.DB.prepare("UPDATE users SET banned = 1 WHERE id = ?").bind(userId).run();
  await env.DB.prepare("UPDATE thoughts SET deleted = 1 WHERE author_id = ?").bind(userId).run();
  await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(userId).run();
  return json({ ok: true });
}

async function listBannedUsers(request, env) {
  if (!(await isAdmin(request, env))) return json({ error: "只有管理员账号可以使用这个功能。" }, 401);
  await ensureSchema(env.DB);
  const rows = await env.DB.prepare("SELECT id, username FROM users WHERE banned = 1 ORDER BY username").all();
  return json({ users: rows.results || [] });
}

async function unbanUser(request, env, userId) {
  if (!(await isAdmin(request, env))) return json({ error: "只有管理员账号可以使用这个功能。" }, 401);
  await ensureSchema(env.DB);
  await env.DB.prepare("UPDATE users SET banned = 0 WHERE id = ?").bind(userId).run();
  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET" && !url.pathname.startsWith("/api/")) {
      const asset = await staticAsset(request, env);
      if (asset) return asset;
    }
    if (url.pathname === "/api/me") return json({ user: await currentUser(request, env) });
    if (url.pathname === "/api/register" && request.method === "POST") return register(request, env);
    if (url.pathname === "/api/login" && request.method === "POST") return login(request, env);
    if (url.pathname === "/api/logout" && request.method === "POST") {
      return json({ ok: true }, 200, { "Set-Cookie": "thought_session=; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=0" });
    }
    if (url.pathname === "/api/thoughts" && request.method === "GET") return listThoughts(request, env);
    if (url.pathname === "/api/thoughts" && request.method === "POST") return createThought(request, env);
    const likeMatch = url.pathname.match(/^\/api\/thoughts\/([^/]+)\/like$/);
    if (likeMatch && request.method === "POST") return toggleLike(request, env, decodeURIComponent(likeMatch[1]));
    const reportMatch = url.pathname.match(/^\/api\/thoughts\/([^/]+)\/report$/);
    if (reportMatch && request.method === "POST") return reportThought(request, env, decodeURIComponent(reportMatch[1]));
    const deleteMatch = url.pathname.match(/^\/api\/thoughts\/([^/]+)$/);
    if (deleteMatch && request.method === "PATCH") return updateThought(request, env, decodeURIComponent(deleteMatch[1]));
    if (deleteMatch && request.method === "DELETE") return deleteThought(request, env, decodeURIComponent(deleteMatch[1]));
    if (url.pathname === "/api/admin/reports" && request.method === "GET") return listReports(request, env);
    const clearReportMatch = url.pathname.match(/^\/api\/admin\/reports\/([^/]+)$/);
    if (clearReportMatch && request.method === "DELETE") return clearReportLog(request, env, decodeURIComponent(clearReportMatch[1]));
    if (url.pathname === "/api/admin/banned-users" && request.method === "GET") return listBannedUsers(request, env);
    const adminDeleteMatch = url.pathname.match(/^\/api\/admin\/thoughts\/([^/]+)$/);
    if (adminDeleteMatch && request.method === "DELETE") return adminDeleteThought(request, env, decodeURIComponent(adminDeleteMatch[1]));
    const pinMatch = url.pathname.match(/^\/api\/admin\/thoughts\/([^/]+)\/pin$/);
    if (pinMatch && request.method === "POST") return togglePinThought(request, env, decodeURIComponent(pinMatch[1]));
    const banMatch = url.pathname.match(/^\/api\/admin\/users\/([^/]+)\/ban$/);
    if (banMatch && request.method === "POST") return banUser(request, env, decodeURIComponent(banMatch[1]));
    const unbanMatch = url.pathname.match(/^\/api\/admin\/users\/([^/]+)\/unban$/);
    if (unbanMatch && request.method === "POST") return unbanUser(request, env, decodeURIComponent(unbanMatch[1]));
    return new Response("Not found", { status: 404 });
  },
};
