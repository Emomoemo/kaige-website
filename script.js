/*
  FUNCTION EDITING GUIDE
  - i18n: generic labels and descriptions for Chinese/English switching.
  - renderEditableContent(): writes personal content from config.js.
  - initThoughtsPage(): runs only on thoughts.html.
  - localStore: browser-only discussion fallback for local testing.
  - apiStore: backend calls used after deployment.
*/

const CONTENT = window.SITE_CONTENT || {};
const API_BASE = "/api";
const LOCAL_KEY = "my-website-local-state-v2";
const LANG_KEY = "my-website-language";
const THEME_KEY = "my-website-theme";
const THREAD_SORT_KEY = "my-website-thread-sort";
const THREAD_CATEGORY_FILTER_KEY = "my-website-thread-category-filter";
const AUTO_DELETE_REPORT_LIMIT = 10;
const THREAD_LIST_PAGE_SIZE = 10;
const COMMENT_PAGE_SIZE = 20;
const COMMENT_COLLAPSE_LIMIT = 5;
const DISCUSSION_REFRESH_INTERVAL_MS = 15000;
const USERNAME_MAX_LENGTH = 15;
const THREAD_CATEGORIES = [
  { id: "acg", zh: "动漫ACG", en: "ACG" },
  { id: "games", zh: "游戏", en: "Games" },
  { id: "life", zh: "生活", en: "Life" },
  { id: "tech", zh: "科技", en: "Tech" },
  { id: "food", zh: "美食", en: "Food" },
  { id: "music", zh: "音乐", en: "Music" },
  { id: "movies", zh: "影视", en: "Film & TV" },
  { id: "general", zh: "综合", en: "General" },
  { id: "admin", zh: "管理员发布", en: "Admin post" },
];
const ADMIN_THREAD_CATEGORY = "admin";
const ADMIN_ACCOUNT = {
  id: "admin-emotional",
  username: "Emot1onal",
  usernameKey: "emot1onal",
  salt: "admin-emotional-v1",
  passwordHash: "98dce1d637d216eb2844bb02146484a8ec55e89081d2cad4531287c366abf5e2",
};

const i18n = {
  zh: {
    navHome: "首页",
    navResearch: "My Research",
    navHobby: "My Hobby",
    navThoughts: "Your Thoughts",
    welcomeEyebrow: "欢迎",
    profileEyebrow: "个人信息",
    researchBlock: "Click to View",
    hobbyBlock: "Piano cover、composition、B站链接和琴谱。",
    thoughtsBlock: "访客可匿名发帖和回复；登录后可点赞和管理自己的内容。",
    backHome: "回到首页",
    researchEyebrow: "My Research",
    researchTitle: "Research",
    researchIntro: "Focusing on ML, Computer Vision, and AI",
    researchPlaceholder: "正在施工中...",
    hobbyEyebrow: "My Hobby",
    hobbyTitle: "Hobby",
    gameTitle: "游戏",
    officialSite: "游戏官网",
    steamLinkMissing: "Steam 链接待补充",
    pianoTitle: "钢琴翻奏",
    compositionTitle: "作曲 / 编曲",
    thoughtsTitle: "Ask, discuss, and reply.",
    thoughtsIntro: "所有访客都可以 post 问题和回复；登录用户可以点赞、取消点赞，以及举报。<strong>只有登录用户才能删除自己的评论。</strong>",
    loginTab: "登录",
    registerTab: "注册",
    usernameLabel: "用户名",
    registerUsernameLabel: "唯一用户名 / 昵称（最多15个字符）",
    usernameTooLong: "用户名不能超过 15 个字符。",
    passwordLabel: "密码",
    loginButton: "登录",
    registerButton: "注册",
    authNote: "本站暂不支持找回密码功能，请牢记您的用户名以及密码。",
    questionTitleLabel: "内容标题",
    questionTitlePlaceholder: "我想说...",
    detailsLabel: "详细内容",
    detailsPlaceholder: "写下你的问题或想法...",
    categoryLabel: "分类",
    categoryPlaceholder: "选择分类",
    categoryRequired: "请选择一个分类。",
    categoryFilterTitle: "按分类浏览",
    categoryFilterAll: "全部",
    categoryFilterClear: "取消筛选",
    categoryFilterStatus: "当前筛选：{category}",
    postQuestionButton: "发布!!",
    searchLabel: "检索关键词",
    searchPlaceholder: "输入关键词...",
    searchButton: "检索",
    adminTitle: "管理员工具",
    openReportLog: "打开举报日志",
    adminReportsTitle: "举报日志",
    adminReportsIntro: "我不清楚你怎么来到这里的，但是只有管理员账号登录后才能查看真实举报记录。同一条消息只显示一次，并显示累计举报次数。",
    adminLoginHint: "请先在 Your Thoughts 页面登录管理员账号，再从管理员入口进入这里查看真实举报记录。",
    reportCount: "举报次数：{count}",
    reportLogCleared: "举报详情已清理，累计次数仍保留。",
    clearReportLog: "清理这条日志详情",
    noBannedUsers: "暂无被封禁用户。",
    bannedUsersEyebrow: "管理",
    bannedUsersTitle: "封禁名单",
    unbanUser: "解封",
    unbanned: "用户已解封。",
    cannotBanSelf: "管理员不能封禁自己。",
    bannedLoginMessage: "您已被封禁，请联系管理员。",
    reportSampleBadge: "Sample",
    sampleReportTitle: "示例被举报消息",
    sampleReportBody: "这里会显示被举报的 post 或评论内容。真实记录只有管理员登录后才能看到。",
    sampleReportReason: "示例原因：内容不合适或需要管理员查看。",
    reportDeletedNotice: "这条内容已因举报次数达到上限而自动隐藏。",
    loadReports: "刷新举报日志",
    noReports: "暂无举报。",
    report: "举报",
    reportReason: "请填写举报原因。",
    reported: "已提交举报。",
    reportedAutoDeleted: "已提交举报；这条内容已达到举报上限并自动隐藏。",
    banUser: "封禁用户",
    adminDelete: "管理员删除",
    expandText: "展开全文",
    collapseText: "收起全文",
    notLoggedIn: "未登录",
    authChecking: "正在确认登录状态...",
    loginHint: "未登录也可以发帖和回复；昵称会显示为匿名用户。登录后可以点赞、编辑和删除自己的内容。",
    logout: "退出登录",
    like: "点赞",
    liked: "已点赞",
    reply: "回复",
    edit: "编辑",
    saveEdit: "保存修改",
    delete: "删除",
    postReply: "发布回复",
    replyPlaceholder: "写下你的回复...",
    editSaved: "修改已保存。",
    noQuestions: "说点什么吧",
    searchNoResult: "没有找到包含这个关键词的内容。",
    collapseReplies: "收起评论",
    expandReplies: "展开 {count} 条评论",
    loadingDiscussion: "正在加载讨论区...",
    anonymousUser: "匿名用户",
    lockedExample: "固定示例，仅用于展示功能",
    loginRequiredForLike: "请先注册或登录后再点赞、删除或举报。",
    registerSuccess: "注册成功，请前往登录。",
    composerEyebrow: "发起讨论",
    composerTitle: "留下你的想法",
    threadListTitle: "最新讨论",
    threadDetailTitle: "Thread detail",
    openThread: "进入讨论",
    backToThreads: "返回讨论列表",
    loadMoreThreads: "加载更多",
    threadStats: "{replyCount} 条评论 · {likeCount} 个点赞",
    noMoreThreads: "已经显示全部讨论。",
    commentsTitle: "评论",
    commentPageStatus: "第 {page} / {total} 页，共 {count} 条评论",
    noComments: "还没有评论。可以发布第一条回复。",
    replyHint: "点击“回复”进行评论。",
    expandComments: "展开全部评论",
    collapseComments: "收起评论",
    previousPage: "上一页",
    nextPage: "下一页",
    threadNotFound: "这条讨论不存在，可能已经被删除。",
    reportModalTitle: "举报内容",
    cancelButton: "取消",
    submitReport: "提交举报",
    themeDark: "暗色",
    themeLight: "亮色",
    pinThread: "置顶",
    unpinThread: "取消置顶",
    pinnedThread: "置顶",
    sortThreadsLabel: "排序",
    sortPopular: "最 Popular",
    sortNewest: "最新",
    deleteConfirmTitle: "确认删除？",
    deleteConfirmMessage: "删除后这条内容以及下面的回复都会被隐藏，确定要继续吗？",
    deleteThreadConfirmMessage: "删除后这条讨论会被隐藏，确定要继续吗？",
    confirmDeleteButton: "确定删除",
  },
  en: {
    navHome: "Home",
    navResearch: "My Research",
    navHobby: "My Hobby",
    navThoughts: "Your Thoughts",
    welcomeEyebrow: "Welcome",
    profileEyebrow: "Profile",
    researchBlock: "Click to View",
    hobbyBlock: "Piano covers, compositions, Bilibili links, and scores.",
    thoughtsBlock: "Visitors can post and reply anonymously; logged-in users can like and manage their own content.",
    backHome: "Back home",
    researchEyebrow: "My Research",
    researchTitle: "Research",
    researchIntro: "Focusing on ML, Computer Vision, and AI",
    researchPlaceholder: "正在施工中...",
    hobbyEyebrow: "My Hobby",
    hobbyTitle: "Hobby",
    gameTitle: "Games",
    officialSite: "Official site",
    steamLinkMissing: "Steam link coming soon",
    pianoTitle: "Piano Covers",
    compositionTitle: "Compositions",
    thoughtsTitle: "Ask, discuss, and reply.",
    thoughtsIntro: "Everyone can post and reply; logged-in users can like, unlike, and report. <strong>Only logged-in users can delete their own comments.</strong>",
    loginTab: "Login",
    registerTab: "Register",
    usernameLabel: "Username",
    registerUsernameLabel: "Unique username / nickname (max 15 characters)",
    usernameTooLong: "Username cannot exceed 15 characters.",
    passwordLabel: "Password",
    loginButton: "Login",
    registerButton: "Register",
    authNote: "Password recovery is not supported yet. Please remember your username and password.",
    questionTitleLabel: "Content title",
    questionTitlePlaceholder: "I want to say...",
    detailsLabel: "Details",
    detailsPlaceholder: "Describe your question or thought...",
    categoryLabel: "Category",
    categoryPlaceholder: "Choose a category",
    categoryRequired: "Please choose a category.",
    categoryFilterTitle: "Browse by category",
    categoryFilterAll: "All",
    categoryFilterClear: "Clear filter",
    categoryFilterStatus: "Current filter: {category}",
    postQuestionButton: "Post!!",
    searchLabel: "Search keyword",
    searchPlaceholder: "Search a keyword...",
    searchButton: "Search",
    adminTitle: "Admin tools",
    openReportLog: "Open report log",
    adminReportsTitle: "Report log",
    adminReportsIntro: "I don't know how u get here, but only the admin account can view real reports. Each reported message appears once with its total report count.",
    adminLoginHint: "Log in with the admin account on Your Thoughts first, then open this page from the admin entry to view real report records.",
    reportCount: "Reports: {count}",
    reportLogCleared: "Report details were cleared; the total count is still preserved.",
    clearReportLog: "Clear this log detail",
    noBannedUsers: "No banned users.",
    bannedUsersEyebrow: "Moderation",
    bannedUsersTitle: "Banned users",
    unbanUser: "Unban",
    unbanned: "User unbanned.",
    cannotBanSelf: "The admin account cannot ban itself.",
    bannedLoginMessage: "You have been banned. Please contact the administrator.",
    reportSampleBadge: "Sample",
    sampleReportTitle: "Sample reported message",
    sampleReportBody: "This is where a reported post or comment will appear. Real records are visible only after admin login.",
    sampleReportReason: "Sample reason: inappropriate content or needs admin review.",
    reportDeletedNotice: "This content was automatically hidden because it reached the report limit.",
    loadReports: "Refresh report log",
    noReports: "No reports.",
    report: "Report",
    reportReason: "Please enter a report reason.",
    reported: "Report submitted.",
    reportedAutoDeleted: "Report submitted; this content reached the report limit and was automatically hidden.",
    banUser: "Ban user",
    adminDelete: "Admin delete",
    expandText: "Read more",
    collapseText: "Show less",
    notLoggedIn: "Not logged in",
    authChecking: "Checking sign-in...",
    loginHint: "You can post and reply without logging in; your name will appear as Anonymous User. Log in to like, edit, and delete your own content.",
    logout: "Logout",
    like: "Like",
    liked: "Liked",
    reply: "Reply",
    edit: "Edit",
    saveEdit: "Save changes",
    delete: "Delete",
    postReply: "Post Reply",
    replyPlaceholder: "Write a reply...",
    editSaved: "Changes saved.",
    noQuestions: "No questions yet. You can post the first one.",
    searchNoResult: "No thread contains that keyword.",
    collapseReplies: "Collapse replies",
    expandReplies: "Show {count} replies",
    loadingDiscussion: "Loading discussion...",
    anonymousUser: "Anonymous User",
    lockedExample: "Fixed example, shown for feature preview only",
    loginRequiredForLike: "Please register or log in before liking, deleting, or reporting.",
    registerSuccess: "Registration successful. Please log in.",
    composerEyebrow: "Start a thread",
    composerTitle: "Share your thoughts",
    threadListTitle: "Latest threads",
    threadDetailTitle: "Thread detail",
    openThread: "Open thread",
    backToThreads: "Back to threads",
    loadMoreThreads: "Load more",
    threadStats: "{replyCount} comments · {likeCount} likes",
    noMoreThreads: "All threads are visible.",
    commentsTitle: "Comments",
    commentPageStatus: "Page {page} / {total}, {count} comments",
    noComments: "No comments yet. You can post the first reply.",
    replyHint: 'Click "Reply" to comment.',
    expandComments: "Show all comments",
    collapseComments: "Collapse comments",
    previousPage: "Previous",
    nextPage: "Next",
    threadNotFound: "This thread does not exist or may have been deleted.",
    reportModalTitle: "Report content",
    cancelButton: "Cancel",
    submitReport: "Submit report",
    themeDark: "Dark",
    themeLight: "Light",
    pinThread: "Pin",
    unpinThread: "Unpin",
    pinnedThread: "Pinned",
    sortThreadsLabel: "Sort",
    sortPopular: "Most popular",
    sortNewest: "Newest",
    deleteConfirmTitle: "Delete this?",
    deleteConfirmMessage: "This content and its replies will be hidden after deletion. Do you want to continue?",
    deleteThreadConfirmMessage: "This thread will be hidden after deletion. Do you want to continue?",
    confirmDeleteButton: "Delete",
  },
};

const state = {
  currentUser: null,
  threads: [],
  collapsedRoots: new Set(),
  collapsedTexts: new Set(),
  highlightedId: new URLSearchParams(location.search).get("highlight") || "",
  pendingReportId: "",
  recentThoughtId: "",
  currentThreadId: new URLSearchParams(location.search).get("id") || "",
  threadListVisible: THREAD_LIST_PAGE_SIZE,
  commentPage: Math.max(1, Number(new URLSearchParams(location.search).get("page")) || 1),
  commentsExpanded: false,
  replyDrafts: new Map(),
  shouldCloseReplyOnClick: false,
  editingThoughtId: "",
  popularQuestionOrder: [],
  autoRefreshTimer: null,
  isAutoRefreshing: false,
  thoughtsRefreshRequestId: 0,
  useLocalStore: false,
  lang: localStorage.getItem(LANG_KEY) || "zh",
  theme: localStorage.getItem(THEME_KEY) || "light",
  threadSort: localStorage.getItem(THREAD_SORT_KEY) === "newest" ? "newest" : "popular",
  threadCategoryFilter: THREAD_CATEGORIES.some((item) => item.id === localStorage.getItem(THREAD_CATEGORY_FILTER_KEY))
    ? localStorage.getItem(THREAD_CATEGORY_FILTER_KEY)
    : "",
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const els = {
  year: $("#year"),
  siteName: $("[data-site-name]"),
  footerName: $("[data-footer-name]"),
  homeTitle: $("[data-home-title]"),
  homeIntro: $("[data-home-intro]"),
  profileName: $("[data-profile-name]"),
  profileBio: $("[data-profile-bio]"),
  profileTags: $("#profile-tags"),
  contacts: $("#contact-list"),
  steamProfile: $("#steam-profile"),
  gameList: $("#game-list"),
  pianoList: $("#piano-list"),
  compositionList: $("#composition-list"),
  authPanel: $(".auth-panel"),
  currentUser: $("#current-user"),
  adminReportPage: $("#admin-report-page"),
  adminReportList: $("#admin-report-list"),
  adminReportStatus: $("#admin-report-status"),
  adminLogout: $("#admin-logout"),
  adminManagementPanel: $("#admin-management-panel"),
  bannedUserList: $("#banned-user-list"),
  loginForm: $("#login-form"),
  registerForm: $("#register-form"),
  postForm: $("#post-form"),
  searchForm: $("#thought-search-form"),
  threadList: $("#thread-list"),
  toastRegion: $("#toast-region"),
  reportModal: $("#report-modal"),
  reportForm: $("#report-form"),
  reportCancel: $("#report-cancel"),
};

const emptyLocalState = {
  users: [],
  sessionUserId: null,
  reports: [],
  actionLog: [],
  thoughts: [],
};

function tr(key) {
  return i18n[state.lang]?.[key] || i18n.en[key] || key;
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#039;" };
    return map[char];
  });
}

function sanitizeRichTextHtml(value = "") {
  const template = document.createElement("template");
  template.innerHTML = String(value || "");
  const walk = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      return escapeHtml(node.textContent || "").replace(/\r\n|\r|\n/g, "<br>");
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    const tag = node.tagName.toLowerCase();
    if (tag === "br") return "<br>";
    const content = Array.from(node.childNodes).map(walk).join("");
    if (tag === "strong" || tag === "b") return `<strong>${content}</strong>`;
    if (tag === "em" || tag === "i") return `<em>${content}</em>`;
    if (tag === "u") return `<u>${content}</u>`;
    if (tag === "div" || tag === "p") return `${content}<br>`;
    return content;
  };
  return Array.from(template.content.childNodes)
    .map(walk)
    .join("")
    .replace(/(<br>\s*)+$/g, "");
}

function renderFormattedText(value = "") {
  const text = String(value || "");
  if (/<\/?(strong|b|em|i|u|br|div|p)\b/i.test(text)) return sanitizeRichTextHtml(text);
  return escapeHtml(text)
    .replace(/\*\*([^*\n][\s\S]*?[^*\n])\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[\s>(])\*([^*\n][^*\n]*?[^*\n])\*/g, "$1<em>$2</em>")
    .replace(/__([^_\n][\s\S]*?[^_\n])__/g, "<u>$1</u>");
}

function plainTextFromRichText(value = "") {
  const template = document.createElement("template");
  template.innerHTML = sanitizeRichTextHtml(value);
  return template.content.textContent || "";
}

function thoughtMatchesKeyword(thought, keyword) {
  return [thought.title, plainTextFromRichText(thought.body), displayUsername(thought)].some((value) =>
    String(value || "").toLowerCase().includes(keyword)
  );
}

function isValidThreadCategory(category) {
  return THREAD_CATEGORIES.some((item) => item.id === category);
}

function normalizeThreadCategory(category) {
  const clean = String(category || "").trim();
  return isValidThreadCategory(clean) ? clean : "";
}

function threadCategory(thought) {
  return normalizeThreadCategory(thought.category) || "general";
}

function threadCategoryLabel(category) {
  const item = THREAD_CATEGORIES.find((entry) => entry.id === category);
  return item ? item[state.lang] || item.en : category;
}

function displayCategoryPickerValue(value) {
  return normalizeThreadCategory(value) ? threadCategoryLabel(value) : tr("categoryPlaceholder");
}

function canUseThreadCategory(category) {
  return category !== ADMIN_THREAD_CATEGORY || adminMode();
}

function visibleThreadCategories() {
  return THREAD_CATEGORIES;
}

function syncCategoryControls() {
  const canUseAdminCategory = adminMode();
  $$("[data-admin-category]").forEach((node) => {
    node.hidden = !canUseAdminCategory;
    node.disabled = !canUseAdminCategory;
  });
  $$("[data-category-picker]").forEach((picker) => {
    const input = picker.querySelector("[data-category-value]");
    if (!input) return;
    if (!canUseAdminCategory && input.value === ADMIN_THREAD_CATEGORY) input.value = "";
    picker.querySelector("[data-category-current]").textContent = displayCategoryPickerValue(input.value);
    picker.querySelectorAll("[data-category-choice]").forEach((choice) => {
      const value = normalizeThreadCategory(choice.dataset.categoryChoice);
      if (value === ADMIN_THREAD_CATEGORY) {
        choice.hidden = !canUseAdminCategory;
        choice.disabled = !canUseAdminCategory;
      }
      choice.classList.toggle("active", Boolean(value) && value === input.value);
    });
  });
}

function closeCategoryPickers(except = null) {
  $$("[data-category-picker]").forEach((picker) => {
    if (picker === except) return;
    picker.classList.remove("open");
    picker.querySelector("[data-category-toggle]")?.setAttribute("aria-expanded", "false");
  });
}

function categoryPickerHtml(value = "") {
  const cleanValue = normalizeThreadCategory(value);
  return `
    <div class="category-picker" data-category-picker>
      <input type="hidden" name="category" data-category-value value="${escapeHtml(cleanValue)}" />
      <button class="category-picker-button" type="button" data-category-toggle aria-expanded="false">
        <span data-category-current>${displayCategoryPickerValue(cleanValue)}</span>
        <span class="category-picker-arrow" aria-hidden="true"></span>
      </button>
      <div class="category-picker-menu" data-category-menu>
        <button type="button" data-category-choice="">${tr("categoryPlaceholder")}</button>
        ${THREAD_CATEGORIES.map(
          (category) => `
            <button type="button" data-category-choice="${category.id}" data-category-option="${category.id}" ${category.id === ADMIN_THREAD_CATEGORY ? "data-admin-category hidden disabled" : ""}>
              ${threadCategoryLabel(category.id)}
            </button>
          `
        ).join("")}
      </div>
    </div>
  `;
}

function formatToolbarHtml() {
  return `
    <div class="format-toolbar" aria-label="Text formatting">
      <button type="button" data-format="bold" aria-label="Bold"><strong>B</strong></button>
      <button type="button" data-format="italic" aria-label="Italic"><em>I</em></button>
      <button type="button" data-format="underline" aria-label="Underline"><u>U</u></button>
    </div>
  `;
}

function richEditorHtml(placeholderKey, fallback, value = "") {
  return `
    <input type="hidden" name="body" data-rich-source />
    <div
      class="rich-editor"
      contenteditable="true"
      role="textbox"
      aria-multiline="true"
      data-rich-editor
      data-rich-placeholder="${placeholderKey}"
      data-placeholder="${escapeHtml(fallback)}"
    >${sanitizeRichTextHtml(value)}</div>
  `;
}

function formatTime(value) {
  return new Intl.DateTimeFormat(state.lang === "zh" ? "zh-CN" : "en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function applyLanguage() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  $$("[data-i18n]").forEach((node) => {
    node.textContent = tr(node.dataset.i18n);
  });
  $$("[data-i18n-html]").forEach((node) => {
    node.innerHTML = tr(node.dataset.i18nHtml);
  });
  $$("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = tr(node.dataset.i18nPlaceholder);
  });
  $$("[data-rich-placeholder]").forEach((node) => {
    node.dataset.placeholder = tr(node.dataset.richPlaceholder);
  });
  $$("[data-category-option]").forEach((node) => {
    node.textContent = threadCategoryLabel(node.dataset.categoryOption);
  });
  syncCategoryControls();
  $$("[data-lang]").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === state.lang);
  });
  applyTheme();
  if (els.threadList) renderThreads();
  if (els.adminReportList) {
    renderAdminReportAuth();
    loadAdminReports().catch((error) => console.error(error));
  }
}

function applyTheme() {
  const isDark = state.theme === "dark";
  document.body.dataset.theme = state.theme;
  $$("[data-theme-toggle]").forEach((button) => {
    button.textContent = tr(isDark ? "themeLight" : "themeDark");
    button.setAttribute("aria-pressed", String(isDark));
  });
}

function markCurrentPage() {
  const current = location.pathname.split("/").pop() || "index.html";
  $$("nav a").forEach((link) => {
    const target = link.getAttribute("href");
    if (target === current || (current === "" && target === "index.html") || (current === "thread.html" && target === "thoughts.html")) {
      link.setAttribute("aria-current", "page");
    }
  });
}

function normalizeUsername(username) {
  return String(username || "").trim().replace(/\s+/g, "_");
}

function usernameKey(username) {
  return normalizeUsername(username).toLowerCase();
}

async function hashPassword(password, salt) {
  if (!window.crypto?.subtle) {
    const input = `${salt}:${password}`;
    let hash = 0;
    for (let index = 0; index < input.length; index += 1) {
      hash = (hash << 5) - hash + input.charCodeAt(index);
      hash |= 0;
    }
    return `local-${Math.abs(hash)}`;
  }
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const buffer = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: new TextEncoder().encode(salt),
      iterations: 120000,
      hash: "SHA-256",
    },
    key,
    256
  );
  return Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function normalizeLocalData(data) {
  let changed = false;
  data.users = data.users || [];
  data.reportCounts = data.reportCounts || {};
  data.reportedBy = data.reportedBy || {};
  data.clearedReportLogs = data.clearedReportLogs || {};
  if (!data.reportCountsMigrated) {
    (data.reports || []).forEach((report) => {
      if (!data.reportCounts[report.thoughtId]) data.reportCounts[report.thoughtId] = 0;
      data.reportCounts[report.thoughtId] += 1;
      data.reportedBy[report.thoughtId] = data.reportedBy[report.thoughtId] || [];
      if (!data.reportedBy[report.thoughtId].includes(report.reporterId)) {
        data.reportedBy[report.thoughtId].push(report.reporterId);
      }
    });
    data.reportCountsMigrated = true;
    changed = true;
  }
  const existingAdmin = data.users.find((user) => usernameKey(user.username) === ADMIN_ACCOUNT.usernameKey);
  if (existingAdmin) {
    const previousAdminId = existingAdmin.id;
    if (
      existingAdmin.id !== ADMIN_ACCOUNT.id ||
      existingAdmin.salt !== ADMIN_ACCOUNT.salt ||
      existingAdmin.passwordHash !== ADMIN_ACCOUNT.passwordHash ||
      existingAdmin.banned ||
      !existingAdmin.isAdmin
    ) {
      existingAdmin.id = ADMIN_ACCOUNT.id;
      existingAdmin.username = ADMIN_ACCOUNT.username;
      existingAdmin.salt = ADMIN_ACCOUNT.salt;
      existingAdmin.passwordHash = ADMIN_ACCOUNT.passwordHash;
      existingAdmin.banned = false;
      existingAdmin.isAdmin = true;
      if (data.sessionUserId === previousAdminId) data.sessionUserId = ADMIN_ACCOUNT.id;
      (data.thoughts || []).forEach((thought) => {
        if (thought.authorId === previousAdminId) thought.authorId = ADMIN_ACCOUNT.id;
      });
      (data.reports || []).forEach((report) => {
        if (report.reporterId === previousAdminId) report.reporterId = ADMIN_ACCOUNT.id;
      });
      changed = true;
    }
  } else {
    data.users.push({
      id: ADMIN_ACCOUNT.id,
      username: ADMIN_ACCOUNT.username,
      salt: ADMIN_ACCOUNT.salt,
      passwordHash: ADMIN_ACCOUNT.passwordHash,
      banned: false,
      isAdmin: true,
    });
    changed = true;
  }

  const thoughts = data.thoughts || [];
  const seed = thoughts.find((item) => item.id === "seed-question");
  if (seed) {
    const removedSeedIds = new Set(collectDescendantIds(thoughts, "seed-question"));
    data.thoughts = thoughts.filter((item) => !removedSeedIds.has(item.id));
    removedSeedIds.forEach((id) => {
      delete data.reportCounts[id];
      delete data.reportedBy[id];
      delete data.clearedReportLogs[id];
    });
    data.reports = (data.reports || []).filter((report) => !removedSeedIds.has(report.thoughtId));
    changed = true;
  }
  return { data, changed };
}

function readLocal() {
  const saved = localStorage.getItem(LOCAL_KEY);
  if (!saved) {
    const normalized = normalizeLocalData(clone(emptyLocalState));
    localStorage.setItem(LOCAL_KEY, JSON.stringify(normalized.data));
    return normalized.data;
  }
  try {
    const normalized = normalizeLocalData(JSON.parse(saved));
    if (normalized.changed) writeLocal(normalized.data);
    return normalized.data;
  } catch {
    const normalized = normalizeLocalData(clone(emptyLocalState));
    localStorage.setItem(LOCAL_KEY, JSON.stringify(normalized.data));
    return normalized.data;
  }
}

function writeLocal(nextState) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(nextState));
}

function isAdminUser(user = state.currentUser) {
  return usernameKey(user?.username) === ADMIN_ACCOUNT.usernameKey;
}

function localAdminOk() {
  return isAdminUser();
}

function adminMode() {
  return isAdminUser();
}

function enforceLocalRateLimit(db, action, limit, windowMs, actorOverride = "") {
  const now = Date.now();
  db.actionLog = (db.actionLog || []).filter((item) => now - item.time < windowMs);
  const userKey = actorOverride || db.sessionUserId || db.anonymousReporterId || "anonymous";
  const count = db.actionLog.filter((item) => item.action === action && item.userKey === userKey).length;
  if (count >= limit) throw new Error("操作太频繁了，请稍后再试。");
  db.actionLog.push({ action, userKey, time: now });
}

function anonymousAuthor() {
  return { id: "anonymous-user", username: tr("anonymousUser"), isAnonymous: true };
}

async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    cache: "no-store",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Request failed.");
  return data;
}

const localStore = {
  async me() {
    const db = readLocal();
    const user = db.users.find((item) => item.id === db.sessionUserId) || null;
    return { user: user ? { id: user.id, username: user.username, isAdmin: isAdminUser(user) } : null };
  },
  async register(username, password) {
    const db = readLocal();
    enforceLocalRateLimit(db, "register", 4, 60 * 1000);
    writeLocal(db);
    const clean = normalizeUsername(username);
    if (clean.length < 2) throw new Error("用户名至少需要 2 个字符。");
    if (clean.length > USERNAME_MAX_LENGTH) throw new Error(tr("usernameTooLong"));
    if (password.length < 6) throw new Error("密码至少需要 6 位。");
    if (db.users.some((user) => user.username.toLowerCase() === clean.toLowerCase())) {
      throw new Error("这个用户名已经被注册。");
    }
    const salt = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    const passwordHash = await hashPassword(password, salt);
    const user = { id: crypto.randomUUID ? crypto.randomUUID() : `u-${Date.now()}`, username: clean, salt, passwordHash };
    db.users.push(user);
    db.sessionUserId = null;
    writeLocal(db);
    return { ok: true };
  },
  async login(username, password) {
    const db = readLocal();
    enforceLocalRateLimit(db, "login", 6, 60 * 1000);
    writeLocal(db);
    const clean = normalizeUsername(username);
    const user = db.users.find((item) => item.username.toLowerCase() === clean.toLowerCase());
    if (!user) throw new Error("用户名或密码不正确。");
    if (user.banned) throw new Error(tr("bannedLoginMessage"));
    const passwordHash = await hashPassword(password, user.salt);
    if (passwordHash !== user.passwordHash) throw new Error("用户名或密码不正确。");
    db.sessionUserId = user.id;
    writeLocal(db);
    return { user: { id: user.id, username: user.username, isAdmin: isAdminUser(user) } };
  },
  async logout() {
    const db = readLocal();
    db.sessionUserId = null;
    writeLocal(db);
    return { ok: true };
  },
  async listThoughts() {
    const db = readLocal();
    return { thoughts: db.thoughts.filter((item) => !item.deleted) };
  },
  async createThought(payload) {
    const db = readLocal();
    const user = db.users.find((item) => item.id === db.sessionUserId);
    if (user?.banned) throw new Error(tr("bannedLoginMessage"));
    enforceLocalRateLimit(db, "post", 8, 60 * 1000);
    writeLocal(db);
    const author = user || anonymousAuthor();
    const type = payload.parentId ? "reply" : "question";
    const category = type === "question" ? normalizeThreadCategory(payload.category) : "";
    if (category === ADMIN_THREAD_CATEGORY && !isAdminUser(user)) throw new Error("只有管理员可以发布管理员标签。");
    const thought = {
      id: crypto.randomUUID ? crypto.randomUUID() : `t-${Date.now()}`,
      type,
      parentId: payload.parentId || null,
      title: payload.parentId ? "" : String(payload.title || "").trim().slice(0, 120),
      body: String(payload.body || "").trim().slice(0, 1600),
      category,
      authorId: author.id,
      username: author.username,
      isAnonymous: Boolean(author.isAnonymous),
      likes: [],
      reports: [],
      pinned: false,
      createdAt: new Date().toISOString(),
      deleted: false,
    };
    if (type === "question" && !category) throw new Error(tr("categoryRequired"));
    if (!thought.body || (!thought.parentId && !thought.title)) throw new Error("请填写标题和内容。");
    const parent = thought.parentId ? db.thoughts.find((item) => item.id === thought.parentId && !item.deleted) : null;
    if (parent?.isLockedExample) throw new Error("示例问题不能回复。");
    db.thoughts.unshift(thought);
    writeLocal(db);
    return { thought };
  },
  async toggleLike(id) {
    const db = readLocal();
    const userId = db.sessionUserId;
    if (!userId) throw new Error("请先登录。");
    const thought = db.thoughts.find((item) => item.id === id && !item.deleted);
    if (!thought) throw new Error("内容不存在。");
    thought.likes = thought.likes || [];
    thought.likes = thought.likes.includes(userId)
      ? thought.likes.filter((item) => item !== userId)
      : [...thought.likes, userId];
    writeLocal(db);
    return { ok: true };
  },
  async deleteThought(id) {
    const db = readLocal();
    const userId = db.sessionUserId;
    const thought = db.thoughts.find((item) => item.id === id && !item.deleted);
    if (!thought || (thought.authorId !== userId && !localAdminOk())) throw new Error("只能删除你自己的内容。");
    const idsToDelete = collectDescendantIds(db.thoughts, id);
    db.thoughts.forEach((item) => {
      if (idsToDelete.includes(item.id)) item.deleted = true;
    });
    writeLocal(db);
    return { ok: true };
  },
  async updateThought(id, payload) {
    const db = readLocal();
    const user = db.users.find((item) => item.id === db.sessionUserId);
    if (!user) throw new Error("请先登录。");
    if (user.banned) throw new Error(tr("bannedLoginMessage"));
    const thought = db.thoughts.find((item) => item.id === id && !item.deleted);
    if (!thought || thought.authorId !== user.id) throw new Error("只能编辑你自己的内容。");
    const content = String(payload.body || "").trim().slice(0, 1600);
    if (!content) throw new Error("请填写内容。");
    thought.body = content;
    if (thought.type === "question" && !thought.parentId) {
      const title = String(payload.title || "").trim().slice(0, 120);
      const category = normalizeThreadCategory(payload.category);
      if (!title) throw new Error("请填写标题和内容。");
      if (!category) throw new Error(tr("categoryRequired"));
      if (category === ADMIN_THREAD_CATEGORY && !isAdminUser(user)) throw new Error("只有管理员可以发布管理员标签。");
      thought.title = title;
      thought.category = category;
    }
    writeLocal(db);
    return { ok: true, thought };
  },
  async reportThought(id, reason) {
    const db = readLocal();
    const reporterId = db.sessionUserId;
    if (!reporterId) throw new Error("请先注册或登录后再举报。");
    enforceLocalRateLimit(db, "report", 10, 60 * 1000, reporterId);
    const thought = db.thoughts.find((item) => item.id === id && !item.deleted);
    if (!thought) throw new Error("内容不存在。");
    if (thought.isLockedExample) throw new Error("示例问题不能举报。");
    db.reports = db.reports || [];
    db.reportCounts = db.reportCounts || {};
    db.reportedBy = db.reportedBy || {};
    db.clearedReportLogs = db.clearedReportLogs || {};
    db.reportedBy[id] = db.reportedBy[id] || [];
    if (db.reportedBy[id].includes(reporterId)) {
      throw new Error("你已经举报过这条内容。");
    }
    db.reportedBy[id].push(reporterId);
    db.reportCounts[id] = (db.reportCounts[id] || 0) + 1;
    db.clearedReportLogs[id] = false;
    db.reports.push({
      id: crypto.randomUUID ? crypto.randomUUID() : `r-${Date.now()}`,
      thoughtId: id,
      reporterId,
      reason: String(reason || "").trim().slice(0, 300),
      createdAt: new Date().toISOString(),
      resolved: false,
    });
    compactLocalReportLogs(db);
    const count = db.reportCounts[id] || 0;
    if (count > AUTO_DELETE_REPORT_LIMIT) {
      const idsToDelete = collectDescendantIds(db.thoughts, id);
      db.thoughts.forEach((item) => {
        if (idsToDelete.includes(item.id)) {
          item.deleted = true;
          item.autoDeletedByReports = true;
        }
      });
    }
    writeLocal(db);
    return { ok: true, count, autoDeleted: count > AUTO_DELETE_REPORT_LIMIT };
  },
  async listReports() {
    const db = readLocal();
    if (!localAdminOk()) throw new Error("只有管理员账号可以使用这个功能。");
    const reports = aggregateReports(db);
    writeLocal(db);
    return { reports };
  },
  async clearReportLog(thoughtId) {
    const db = readLocal();
    if (!localAdminOk()) throw new Error("只有管理员账号可以使用这个功能。");
    db.reports = (db.reports || []).filter((item) => item.thoughtId !== thoughtId);
    db.clearedReportLogs = db.clearedReportLogs || {};
    db.clearedReportLogs[thoughtId] = true;
    writeLocal(db);
    return { ok: true };
  },
  async adminDeleteThought(id) {
    const db = readLocal();
    if (!localAdminOk()) throw new Error("只有管理员账号可以使用这个功能。");
    const idsToDelete = collectDescendantIds(db.thoughts, id);
    db.thoughts.forEach((item) => {
      if (idsToDelete.includes(item.id)) item.deleted = true;
    });
    db.reports = (db.reports || []).map((item) => (idsToDelete.includes(item.thoughtId) ? { ...item, resolved: true } : item));
    writeLocal(db);
    return { ok: true };
  },
  async togglePin(id) {
    const db = readLocal();
    if (!localAdminOk()) throw new Error("只有管理员账号可以使用这个功能。");
    const thought = db.thoughts.find((item) => item.id === id && item.type === "question" && !item.parentId && !item.deleted);
    if (!thought) throw new Error("这条讨论不存在，可能已经被删除。");
    thought.pinned = !thought.pinned;
    writeLocal(db);
    return { ok: true, pinned: thought.pinned };
  },
  async banUser(userId) {
    const db = readLocal();
    if (!localAdminOk()) throw new Error("只有管理员账号可以使用这个功能。");
    if (userId === ADMIN_ACCOUNT.id) throw new Error(tr("cannotBanSelf"));
    const user = db.users.find((item) => item.id === userId);
    if (user) user.banned = true;
    db.thoughts.forEach((item) => {
      if (item.authorId === userId) item.deleted = true;
    });
    writeLocal(db);
    return { ok: true };
  },
  async listBannedUsers() {
    const db = readLocal();
    if (!localAdminOk()) throw new Error("只有管理员账号可以使用这个功能。");
    return {
      users: db.users
        .filter((user) => user.banned)
        .map((user) => ({ id: user.id, username: user.username })),
    };
  },
  async unbanUser(userId) {
    const db = readLocal();
    if (!localAdminOk()) throw new Error("只有管理员账号可以使用这个功能。");
    const user = db.users.find((item) => item.id === userId);
    if (user) user.banned = false;
    writeLocal(db);
    return { ok: true };
  },
};

const apiStore = {
  me: () => api("/me"),
  register: (username, password) => api("/register", { method: "POST", body: JSON.stringify({ username, password }) }),
  login: (username, password) => api("/login", { method: "POST", body: JSON.stringify({ username, password }) }),
  logout: () => api("/logout", { method: "POST" }),
  listThoughts: () => api("/thoughts"),
  createThought: (payload) => api("/thoughts", { method: "POST", body: JSON.stringify(payload) }),
  toggleLike: (id) => api(`/thoughts/${encodeURIComponent(id)}/like`, { method: "POST" }),
  deleteThought: (id) => api(`/thoughts/${encodeURIComponent(id)}`, { method: "DELETE" }),
  updateThought: (id, payload) => api(`/thoughts/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(payload) }),
  reportThought: (id, reason) => api(`/thoughts/${encodeURIComponent(id)}/report`, { method: "POST", body: JSON.stringify({ reason }) }),
  listReports: () => api("/admin/reports"),
  clearReportLog: (thoughtId) => api(`/admin/reports/${encodeURIComponent(thoughtId)}`, { method: "DELETE" }),
  adminDeleteThought: (id) => api(`/admin/thoughts/${encodeURIComponent(id)}`, { method: "DELETE" }),
  togglePin: (id) => api(`/admin/thoughts/${encodeURIComponent(id)}/pin`, { method: "POST" }),
  banUser: (userId) => api(`/admin/users/${encodeURIComponent(userId)}/ban`, { method: "POST" }),
  listBannedUsers: () => api("/admin/banned-users"),
  unbanUser: (userId) => api(`/admin/users/${encodeURIComponent(userId)}/unban`, { method: "POST" }),
};

function store() {
  return state.useLocalStore ? localStore : apiStore;
}

function renderEditableContent() {
  if (els.year) els.year.textContent = new Date().getFullYear();
  if (els.siteName) els.siteName.textContent = CONTENT.siteName || "My Website";
  if (els.footerName) els.footerName.textContent = CONTENT.footerName || "你的名字";
  if (els.homeTitle) els.homeTitle.textContent = CONTENT.home?.title || "Welcome to my website.";
  if (els.homeIntro) els.homeIntro.textContent = CONTENT.home?.intro || "";
  if (els.profileName) els.profileName.textContent = CONTENT.profile?.name || "你的名字";
  if (els.profileBio) els.profileBio.textContent = CONTENT.profile?.bio || "";
  if (els.profileTags) {
    const tags = CONTENT.profile?.tags || ["UC Berkeley 2028", "Applied Math", "AI Research", "Piano"];
    els.profileTags.innerHTML = tags.map((tag) => `<span class="profile-tag">${escapeHtml(tag)}</span>`).join("");
  }

  if (els.contacts) {
    els.contacts.innerHTML = (CONTENT.profile?.contacts || [])
      .map((item, index) => {
        const value = item.href
          ? `<a href="${escapeHtml(item.href)}" target="${item.href.startsWith("http") ? "_blank" : "_self"}" rel="noreferrer">${escapeHtml(item.value)}</a>`
          : escapeHtml(item.value);
        return `
          <div class="profile-signal-card" style="--signal-level: ${62 + index * 9}%">
            <dt>${escapeHtml(item.label)}</dt>
            <dd>${value}</dd>
            <span class="signal-track" aria-hidden="true"></span>
          </div>
        `;
      })
      .join("");
  }

  if (els.pianoList) renderContentList(els.pianoList, CONTENT.hobby?.pianoCovers || []);
  if (els.compositionList) renderContentList(els.compositionList, CONTENT.hobby?.compositions || []);
  if (els.steamProfile) renderSteamProfile();
  if (els.gameList) renderGameList(CONTENT.hobby?.games || []);
}

function renderSteamProfile() {
  const steam = CONTENT.hobby?.steam || {};
  const link = steam.href
    ? `<a class="button dark" href="${escapeHtml(steam.href)}" target="_blank" rel="noreferrer">${escapeHtml(steam.linkLabel || "Open Steam")}</a>`
    : `<span class="steam-link-placeholder">${tr("steamLinkMissing")}</span>`;
  els.steamProfile.innerHTML = `
    ${steam.logo ? `<img class="steam-logo" src="${escapeHtml(steam.logo)}" alt="Steam" loading="lazy" />` : `<span class="steam-kicker">Steam</span>`}
    ${link}
  `;
}

function renderGameList(items) {
  if (!items.length) {
    els.gameList.innerHTML = '<p class="empty-state">内容待补充。</p>';
    return;
  }
  els.gameList.innerHTML = items
    .map(
      (item) => {
        const tagName = item.href ? "a" : "article";
        const hrefAttrs = item.href ? ` href="${escapeHtml(item.href)}" target="_blank" rel="noreferrer"` : "";
        return `
        <${tagName} class="game-card"${hrefAttrs}>
          ${
            item.image
              ? `<img class="game-art" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />`
              : ""
          }
          <span class="game-info">
            <span class="game-name">${escapeHtml(item.title)}</span>
            ${item.href ? `<span class="game-link-label">${tr("officialSite")}</span>` : ""}
          </span>
        </${tagName}>
      `;
      }
    )
    .join("");
}

function renderContentList(target, items) {
  if (!items.length) {
    target.innerHTML = '<p class="empty-state">内容待补充。</p>';
    return;
  }
  target.innerHTML = items
    .map(
      (item) => `
        <article class="item-card">
          <strong>${escapeHtml(item.title)}</strong>
          <p>${escapeHtml(item.description)}</p>
          ${item.href ? `<a href="${escapeHtml(item.href)}" target="_blank" rel="noreferrer">${escapeHtml(item.linkLabel || "Open")}</a>` : ""}
        </article>
      `
    )
    .join("");
}

function setStatus(message) {
  if (els.threadList) els.threadList.innerHTML = `<p class="status-line">${escapeHtml(message)}</p>`;
}

function renderCurrentUser() {
  if (!els.currentUser) return;
  els.authPanel?.classList.remove("is-auth-pending");
  els.authPanel?.classList.toggle("is-logged-in", Boolean(state.currentUser));
  if (!state.currentUser) {
    els.currentUser.innerHTML = `<strong>${tr("notLoggedIn")}</strong><br><span>${tr("loginHint")}</span>`;
    els.postForm?.classList.remove("is-disabled");
    renderAdminTools();
    return;
  }
  els.currentUser.innerHTML = `
    <strong>@${escapeHtml(state.currentUser.username)}</strong>
    <div class="reply-actions">
      <button type="button" class="button ghost" data-action="logout">${tr("logout")}</button>
    </div>
  `;
  els.postForm?.classList.remove("is-disabled");
  renderAdminTools();
}

function renderAdminTools() {
  const existing = $("#admin-tools");
  if (!isAdminUser()) {
    existing?.remove();
    return;
  }
  if (!els.authPanel) return;
  if (existing) {
    existing.querySelector("h2").textContent = tr("adminTitle");
    existing.querySelector("a").textContent = tr("openReportLog");
    return;
  }
  els.authPanel.insertAdjacentHTML(
    "beforeend",
    `
      <div class="admin-tools" id="admin-tools">
        <h2>${tr("adminTitle")}</h2>
        <a class="button ghost" href="admin-reports.html">${tr("openReportLog")}</a>
      </div>
    `
  );
}

function canEdit(thought) {
  return state.currentUser && thought.authorId === state.currentUser.id;
}

function isLiked(thought) {
  return state.currentUser && (thought.likes || []).includes(state.currentUser.id);
}

function displayUsername(thought) {
  return thought.isAnonymous || thought.authorId === "anonymous-user" ? tr("anonymousUser") : thought.username;
}

function isAnonymousThought(thought) {
  return Boolean(thought.isAnonymous || thought.authorId === "anonymous-user");
}

function renderThoughtMeta(thought) {
  const isThreadAuthor = thought.type === "question" && !thought.parentId;
  const isAdminAuthor = thought.authorId === ADMIN_ACCOUNT.id;
  const isAnonymousAuthor = isAnonymousThought(thought);
  const authorClass = [
    "reply-author",
    isThreadAuthor ? "thread-author-highlight" : "",
    isThreadAuthor && isAnonymousAuthor ? "anonymous-author" : "",
    isThreadAuthor && isAdminAuthor ? "admin-author-highlight" : "",
  ].filter(Boolean).join(" ");
  const author = `<span class="${authorClass}">@${escapeHtml(displayUsername(thought))}</span>`;
  const parent = thought.parentId ? state.threads.find((item) => item.id === thought.parentId) : null;
  const replyTarget = parent
    ? ` <span class="reply-label">回复</span> <span class="reply-target">@${escapeHtml(displayUsername(parent))}</span>`
    : "";
  return `${author}${replyTarget} · ${formatTime(thought.createdAt)}`;
}

function isLockedExample(thought) {
  return Boolean(thought.isLockedExample);
}

function collectDescendantIds(thoughts, rootId) {
  const ids = [rootId];
  for (let index = 0; index < ids.length; index += 1) {
    thoughts
      .filter((item) => item.parentId === ids[index])
      .forEach((child) => ids.push(child.id));
  }
  return ids;
}

function aggregateReports(db) {
  compactLocalReportLogs(db);
  const grouped = new Map(
    Object.entries(db.reportCounts || {})
      .filter(([thoughtId]) => !db.clearedReportLogs?.[thoughtId])
      .map(([thoughtId, count]) => {
        const thought = (db.thoughts || []).find((item) => item.id === thoughtId) || null;
        return [
          thoughtId,
          {
            id: thoughtId,
            thoughtId,
            count,
            reasons: [],
            createdAt: thought?.createdAt || new Date(0).toISOString(),
            thought,
            detailsCleared: false,
          },
        ];
      })
  );
  (db.reports || [])
    .filter((report) => !report.resolved)
    .forEach((report) => {
      const thought = (db.thoughts || []).find((item) => item.id === report.thoughtId) || null;
      const current = grouped.get(report.thoughtId) || {
        id: report.thoughtId,
        thoughtId: report.thoughtId,
        count: db.reportCounts?.[report.thoughtId] || 0,
        reasons: [],
        createdAt: report.createdAt,
        thought,
      };
      current.reasons.push(report.reason);
      if (new Date(report.createdAt) > new Date(current.createdAt)) current.createdAt = report.createdAt;
      current.thought = thought;
      grouped.set(report.thoughtId, current);
    });
  return Array.from(grouped.values()).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function compactLocalReportLogs(db) {
  db.reports = db.reports || [];
  if (db.reports.length <= 200) return;
  const oldest = [...db.reports]
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
    .slice(0, 50);
  const removedIds = new Set(oldest.map((report) => report.id));
  db.reports = db.reports.filter((report) => !removedIds.has(report.id));
  db.clearedReportLogs = db.clearedReportLogs || {};
  oldest.forEach((report) => {
    if (!(db.reports || []).some((item) => item.thoughtId === report.thoughtId)) {
      db.clearedReportLogs[report.thoughtId] = true;
    }
  });
}

function childReplies(parentId) {
  return state.threads
    .filter((item) => item.parentId === parentId)
    .sort(compareComments);
}

function descendantCount(parentId) {
  return childReplies(parentId).reduce((total, child) => total + 1 + descendantCount(child.id), 0);
}

function likeCount(thought) {
  return (thought?.likes || []).length;
}

function compareComments(a, b) {
  const likeDifference = likeCount(b) - likeCount(a);
  if (likeDifference) return likeDifference;
  return new Date(b.createdAt) - new Date(a.createdAt);
}

function rootQuestionId(thoughtId) {
  let current = state.threads.find((item) => item.id === thoughtId);
  while (current?.parentId) {
    current = state.threads.find((item) => item.id === current.parentId);
  }
  return current?.id || thoughtId;
}

function orderedThreadSearchPool(rootId) {
  const root = state.threads.find((item) => item.id === rootId && item.type === "question" && !item.parentId);
  if (!root) return [];
  const results = [root];
  const addReplies = (parentId) => {
    childReplies(parentId).forEach((reply) => {
      results.push(reply);
      addReplies(reply.id);
    });
  };
  addReplies(root.id);
  return results;
}

function threadScore(question) {
  return likeCount(question) + descendantCount(question.id);
}

function pinnedPriority(question) {
  if (!question.pinned) return 2;
  return question.authorId === ADMIN_ACCOUNT.id ? 0 : 1;
}

function compareQuestions(a, b) {
  const pinnedDifference = pinnedPriority(a) - pinnedPriority(b);
  if (pinnedDifference) return pinnedDifference;
  if (state.threadSort === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
  const scoreDifference = threadScore(b) - threadScore(a);
  if (scoreDifference) return scoreDifference;
  return new Date(b.createdAt) - new Date(a.createdAt);
}

function resetPopularQuestionOrder() {
  state.popularQuestionOrder = [];
}

function stablePopularQuestions(questions) {
  const sorted = [...questions].sort(compareQuestions);
  const currentIds = new Set(sorted.map((question) => question.id));
  const keptIds = state.popularQuestionOrder.filter((id) => currentIds.has(id));
  const newIds = sorted.map((question) => question.id).filter((id) => !keptIds.includes(id));
  state.popularQuestionOrder = keptIds.length ? [...keptIds, ...newIds] : sorted.map((question) => question.id);
  const order = new Map(state.popularQuestionOrder.map((id, index) => [id, index]));
  return [...questions].sort((a, b) => (order.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (order.get(b.id) ?? Number.MAX_SAFE_INTEGER));
}

function listPageQuestions() {
  const questions = state.threads
    .filter((item) => item.type === "question" && !item.parentId)
    .filter((question) => {
      const category = threadCategory(question);
      if (!state.threadCategoryFilter) return true;
      return category === state.threadCategoryFilter;
    });
  if (state.threadSort === "popular") return stablePopularQuestions(questions);
  return questions.sort(compareQuestions);
}

function renderThreadSortControls() {
  return `
    <div class="thread-filter" aria-label="${tr("sortThreadsLabel")}">
      <span>${tr("sortThreadsLabel")}</span>
      <button type="button" data-action="sort-threads" data-sort="popular" class="${state.threadSort === "popular" ? "active" : ""}">
        ${tr("sortPopular")}
      </button>
      <button type="button" data-action="sort-threads" data-sort="newest" class="${state.threadSort === "newest" ? "active" : ""}">
        ${tr("sortNewest")}
      </button>
    </div>
  `;
}

function renderCategoryFilterControls() {
  const activeCategory = normalizeThreadCategory(state.threadCategoryFilter);
  const status = activeCategory
    ? `<div class="category-filter-status">
        ${tr("categoryFilterStatus").replace("{category}", threadCategoryLabel(activeCategory))}
        <button type="button" data-action="clear-category-filter">${tr("categoryFilterClear")}</button>
      </div>`
    : "";
  return `
    <section class="category-filter-panel" aria-label="${tr("categoryFilterTitle")}">
      <div class="category-filter-header">
        <strong>${tr("categoryFilterTitle")}</strong>
        ${status}
      </div>
      <div class="category-chip-row">
        <button type="button" class="category-chip ${activeCategory ? "" : "active"}" data-action="filter-category" data-category="">
          ${tr("categoryFilterAll")}
        </button>
        ${visibleThreadCategories().map(
          (category) => `
            <button type="button" class="category-chip ${activeCategory === category.id ? "active" : ""} ${category.id === ADMIN_THREAD_CATEGORY ? "admin-category" : ""}" data-action="filter-category" data-category="${category.id}">
              ${threadCategoryLabel(category.id)}
            </button>
          `
        ).join("")}
      </div>
    </section>
  `;
}

function renderCategoryBadge(thought) {
  const category = threadCategory(thought);
  return `<span class="category-badge ${category === ADMIN_THREAD_CATEGORY ? "admin-category" : ""}">${threadCategoryLabel(category)}</span>`;
}

function renderThreadListTitle(visibleCount, totalCount) {
  return `
    <div class="list-panel-title">
      <h2>${tr("threadListTitle")}</h2>
      <div class="list-title-actions">
        ${renderThreadSortControls()}
        <span>${visibleCount} / ${totalCount}</span>
      </div>
    </div>
  `;
}

function formatThreadStats(question) {
  return tr("threadStats")
    .replace("{replyCount}", descendantCount(question.id))
    .replace("{likeCount}", likeCount(question));
}

function renderEditForm(thought) {
  const isQuestion = thought.type === "question" && !thought.parentId;
  return `
    <form class="edit-form" data-edit-form data-id="${thought.id}">
      ${
        isQuestion
          ? `
            <label>
              <span>${tr("questionTitleLabel")}</span>
              <input name="title" maxlength="120" value="${escapeHtml(thought.title)}" required />
            </label>
            <label class="category-select-label">
              <span>${tr("categoryLabel")}</span>
              ${categoryPickerHtml(threadCategory(thought))}
            </label>
          `
          : ""
      }
      <label>
        <span>${tr("detailsLabel")}</span>
        ${richEditorHtml("detailsPlaceholder", tr("detailsPlaceholder"), thought.body)}
      </label>
      ${formatToolbarHtml()}
      <div class="edit-actions">
        <button class="button dark" type="submit">${tr("saveEdit")}</button>
        <button class="button ghost" type="button" data-action="cancel-edit">${tr("cancelButton")}</button>
      </div>
    </form>
  `;
}

function topLevelCommentId(rootId, thoughtId) {
  let current = state.threads.find((item) => item.id === thoughtId);
  let previous = current;
  while (current?.parentId && current.parentId !== rootId) {
    previous = current;
    current = state.threads.find((item) => item.id === current.parentId);
  }
  return current?.parentId === rootId ? current.id : previous?.id || thoughtId;
}

function setCommentPage(page) {
  state.commentPage = Math.max(1, page);
  const url = new URL(location.href);
  url.searchParams.set("page", String(state.commentPage));
  history.replaceState(null, "", url);
}

function pageForComment(rootId, thoughtId) {
  const topCommentId = topLevelCommentId(rootId, thoughtId);
  const comments = childReplies(rootId);
  const index = comments.findIndex((item) => item.id === topCommentId);
  return index === -1 ? 1 : Math.floor(index / COMMENT_PAGE_SIZE) + 1;
}

function renderThreadSummary(question) {
  const highlighted = state.highlightedId === question.id ? " search-hit" : "";
  const fresh = state.recentThoughtId === question.id ? " is-new" : "";
  const adminCard = question.authorId === ADMIN_ACCOUNT.id ? " admin-thread-card" : "";
  const anonymousCard = isAnonymousThought(question) ? " anonymous-thread-card" : "";
  const body = String(question.body || "");
  const excerpt = body.length > 220 ? `${body.slice(0, 220)}...` : body;
  const ownerDeleteButton = canEdit(question)
    ? `<button class="button ghost delete-button" type="button" data-action="delete" data-id="${question.id}">
        ${tr("delete")}
      </button>`
    : "";
  const ownerEditButton = canEdit(question)
    ? `<button class="button ghost" type="button" data-action="edit" data-id="${question.id}">
        ${tr("edit")}
      </button>`
    : "";
  const liked = isLiked(question);
  const summaryLikeButton = `
    <button class="thread-like-button ${liked ? "active" : ""}" type="button" data-action="like" data-id="${question.id}">
      ${liked ? tr("liked") : tr("like")} · ${(question.likes || []).length}
    </button>
  `;
  const adminDeleteButton = adminMode()
    ? `<button class="button ghost delete-button" type="button" data-action="admin-delete" data-id="${question.id}">
        ${tr("adminDelete")}
      </button>`
    : "";
  const adminPinButton = adminMode()
    ? `<button class="button ghost" type="button" data-action="toggle-pin" data-id="${question.id}">
        ${question.pinned ? tr("unpinThread") : tr("pinThread")}
      </button>`
    : "";
  return `
    <article id="thought-${question.id}" class="thread-card thread-summary${adminCard}${anonymousCard}${highlighted}${fresh}">
      <div class="thread-header">
        <div class="thread-meta">${renderThoughtMeta(question)}</div>
        <div class="thread-badges">
          ${renderCategoryBadge(question)}
          ${question.pinned ? `<span class="pinned-badge">${tr("pinnedThread")}</span>` : ""}
        </div>
      </div>
      <h3 class="thread-title">${escapeHtml(question.title)}</h3>
      ${state.editingThoughtId === question.id ? renderEditForm(question) : `<p class="thread-body">${renderFormattedText(excerpt)}</p>`}
      <div class="thread-summary-footer">
        <span>${formatThreadStats(question)}</span>
        <div class="summary-actions">
          ${summaryLikeButton}
          ${state.editingThoughtId === question.id ? "" : ownerEditButton}
          ${ownerDeleteButton}
          ${adminDeleteButton}
          ${adminPinButton}
          <a class="button ghost thread-open-button" href="thread.html?id=${encodeURIComponent(question.id)}">${tr("openThread")}</a>
        </div>
      </div>
    </article>
  `;
}

function renderThought(thought, depth = 0, options = {}) {
  const visibleBudget = options.visibleBudget;
  if (visibleBudget && thought.type === "reply") {
    if (visibleBudget.remaining <= 0) return "";
    visibleBudget.remaining -= 1;
  }
  const includeReplies = options.includeReplies !== false;
  const showRootCollapse = options.showRootCollapse !== false;
  const liked = isLiked(thought);
  const title = thought.type === "question" ? `<h3 class="thread-title">${escapeHtml(thought.title)}</h3>` : "";
  const replies = childReplies(thought.id);
  const isQuestion = thought.type === "question";
  const replyCount = isQuestion ? descendantCount(thought.id) : 0;
  const collapsed = isQuestion && state.collapsedRoots.has(thought.id);
  const collapseButton =
    showRootCollapse && isQuestion && replyCount && !isLockedExample(thought)
      ? `<button type="button" data-action="toggle-replies" data-id="${thought.id}">
          ${collapsed ? tr("expandReplies").replace("{count}", replyCount) : tr("collapseReplies")}
        </button>`
      : "";
  const highlighted = state.highlightedId === thought.id ? " search-hit" : "";
  const fresh = state.recentThoughtId === thought.id ? " is-new" : "";
  const adminCard = isQuestion && thought.authorId === ADMIN_ACCOUNT.id ? " admin-thread-card" : "";
  const anonymousCard = isQuestion && isAnonymousThought(thought) ? " anonymous-thread-card" : "";
  const actions = isLockedExample(thought)
    ? `<div class="example-badge">${tr("lockedExample")}</div>`
    : `
        <div class="thread-actions">
          <button type="button" class="${liked ? "active" : ""}" data-action="like" data-id="${thought.id}">
            ${liked ? tr("liked") : tr("like")} · ${(thought.likes || []).length}
          </button>
          <button type="button" data-action="reply" data-id="${thought.id}">${tr("reply")}</button>
          <button type="button" data-action="report" data-id="${thought.id}">${tr("report")}</button>
          ${collapseButton}
          ${canEdit(thought) ? `<button type="button" data-action="edit" data-id="${thought.id}">${tr("edit")}</button>` : ""}
          ${canEdit(thought) && !isQuestion ? `<button type="button" class="delete-button" data-action="delete" data-id="${thought.id}">${tr("delete")}</button>` : ""}
          ${adminMode() && isQuestion && !thought.parentId ? `<button type="button" data-action="toggle-pin" data-id="${thought.id}">${thought.pinned ? tr("unpinThread") : tr("pinThread")}</button>` : ""}
          ${adminMode() && !thought.isAnonymous && thought.authorId !== "anonymous-user" && thought.authorId !== ADMIN_ACCOUNT.id ? `<button type="button" class="delete-button" data-action="ban-user" data-user-id="${thought.authorId}">${tr("banUser")}</button>` : ""}
          ${adminMode() && !isQuestion ? `<button type="button" class="delete-button" data-action="admin-delete" data-id="${thought.id}">${tr("adminDelete")}</button>` : ""}
        </div>
        <div data-reply-box="${thought.id}"></div>
      `;
  return `
    <article id="thought-${thought.id}" class="thread-card ${thought.type === "reply" ? "reply" : ""}${adminCard}${anonymousCard}${highlighted}${fresh}" style="--reply-depth: ${Math.min(depth, 8)}">
      <div class="thread-header">
        <div class="thread-meta">${renderThoughtMeta(thought)}</div>
        <div class="thread-badges">
          ${isQuestion ? renderCategoryBadge(thought) : ""}
          ${isQuestion && thought.pinned ? `<span class="pinned-badge">${tr("pinnedThread")}</span>` : ""}
        </div>
      </div>
      ${title}
      ${state.editingThoughtId === thought.id ? renderEditForm(thought) : `${renderBody(thought)}${actions}`}
    </article>
    ${includeReplies && !collapsed ? replies.map((reply) => renderThought(reply, depth + 1, options)).join("") : ""}
  `;
}

function renderThreads() {
  if (!els.threadList) return;
  saveOpenReplyDrafts();
  renderCurrentUser();
  syncCategoryControls();
  if (state.currentThreadId) {
    renderThreadDetail();
    return;
  }
  const questions = listPageQuestions();
  if (!questions.length) {
    els.threadList.innerHTML = `
      ${renderCategoryFilterControls()}
      ${renderThreadListTitle(0, 0)}
      <p class="empty-state">${tr("noQuestions")}</p>
    `;
    return;
  }
  const visibleQuestions = questions.slice(0, state.threadListVisible);
  const hasMore = questions.length > visibleQuestions.length;
  els.threadList.innerHTML = `
    ${renderCategoryFilterControls()}
    ${renderThreadListTitle(visibleQuestions.length, questions.length)}
    ${visibleQuestions.map((question) => renderThreadSummary(question)).join("")}
    <div class="pagination-row">
      ${
        hasMore
          ? `<button class="button ghost" type="button" data-action="load-more-threads">${tr("loadMoreThreads")}</button>`
          : `<span class="empty-state">${tr("noMoreThreads")}</span>`
      }
    </div>
  `;
}

function renderThreadDetail() {
  const question = state.threads.find((item) => item.id === state.currentThreadId && item.type === "question" && !item.parentId);
  if (!question) {
    els.threadList.innerHTML = `
      <div class="thread-detail-topbar">
        <a class="button ghost" href="thoughts.html">${tr("backToThreads")}</a>
      </div>
      <p class="empty-state">${tr("threadNotFound")}</p>
    `;
    return;
  }
  const comments = childReplies(question.id);
  const allCommentCount = descendantCount(question.id);
  const shouldCollapseComments = allCommentCount > COMMENT_COLLAPSE_LIMIT && !state.commentsExpanded;
  const totalPages = shouldCollapseComments ? 1 : Math.max(1, Math.ceil(comments.length / COMMENT_PAGE_SIZE));
  if (state.commentPage > totalPages) setCommentPage(totalPages);
  const start = shouldCollapseComments ? 0 : (state.commentPage - 1) * COMMENT_PAGE_SIZE;
  const pageSize = shouldCollapseComments ? COMMENT_COLLAPSE_LIMIT : COMMENT_PAGE_SIZE;
  const pageComments = shouldCollapseComments ? comments : comments.slice(start, start + pageSize);
  const visibleBudget = shouldCollapseComments ? { remaining: pageSize } : null;
  const pageStatus = tr("commentPageStatus")
    .replace("{page}", state.commentPage)
    .replace("{total}", totalPages)
    .replace("{count}", allCommentCount);
  els.threadList.innerHTML = `
    <p class="reply-hint thread-reply-hint">${tr("replyHint")}</p>
    <div class="thread-detail-topbar">
      <a class="button ghost" href="thoughts.html">${tr("backToThreads")}</a>
      <span>${formatThreadStats(question)}</span>
    </div>
    ${renderThought(question, 0, { includeReplies: false, showRootCollapse: false })}
    <section class="comment-section">
      <div class="list-panel-title">
        <h2>${tr("commentsTitle")}</h2>
        <span>${pageStatus}</span>
      </div>
      ${pageComments.length ? pageComments.map((reply) => renderThought(reply, 1, { visibleBudget })).join("") : `<p class="empty-state">${tr("noComments")}</p>`}
      ${
        allCommentCount > COMMENT_COLLAPSE_LIMIT
          ? `<button class="button ghost comments-toggle" type="button" data-action="toggle-comments">
              ${state.commentsExpanded ? tr("collapseComments") : `${tr("expandComments")} · ${allCommentCount - COMMENT_COLLAPSE_LIMIT}`}
            </button>`
          : ""
      }
      ${renderCommentPagination(totalPages)}
    </section>
  `;
}

function renderCommentPagination(totalPages) {
  if (totalPages <= 1) return "";
  return `
    <div class="pagination-row" data-pagination="comments">
      <button class="button ghost" type="button" data-action="comment-page" data-page="${state.commentPage - 1}" ${state.commentPage <= 1 ? "disabled" : ""}>${tr("previousPage")}</button>
      <span>${state.commentPage} / ${totalPages}</span>
      <button class="button ghost" type="button" data-action="comment-page" data-page="${state.commentPage + 1}" ${state.commentPage >= totalPages ? "disabled" : ""}>${tr("nextPage")}</button>
    </div>
  `;
}

async function refreshThoughts(options = {}) {
  const shouldRender = options.render !== false;
  const requestId = ++state.thoughtsRefreshRequestId;
  const data = await store().listThoughts();
  if (requestId !== state.thoughtsRefreshRequestId) return false;
  state.threads = data.thoughts || [];
  if (state.currentThreadId && state.highlightedId) {
    if (state.highlightedId !== state.currentThreadId) state.commentsExpanded = true;
    setCommentPage(pageForComment(state.currentThreadId, state.highlightedId));
  }
  if (shouldRender) renderThreads();
  return true;
}

function invalidateThoughtRefreshes() {
  state.thoughtsRefreshRequestId += 1;
}

function scrollToHighlightedThought() {
  if (!state.highlightedId) return;
  requestAnimationFrame(() => {
    document.getElementById(`thought-${state.highlightedId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  clearHighlightedThoughtSoon();
}

function expandThreadListToThought(thoughtId) {
  if (!thoughtId || state.currentThreadId) return;
  const questions = listPageQuestions();
  const index = questions.findIndex((question) => question.id === thoughtId);
  if (index >= state.threadListVisible) state.threadListVisible = index + 1;
}

function scrollToThought(thoughtId) {
  if (!thoughtId) return;
  requestAnimationFrame(() => {
    document.getElementById(`thought-${thoughtId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

function animateFeedback(target, className) {
  if (!target) return;
  target.classList.remove(className);
  void target.offsetWidth;
  target.classList.add(className);
  target.addEventListener("animationend", () => target.classList.remove(className), { once: true });
}

function clearRecentThoughtSoon() {
  if (!state.recentThoughtId) return;
  const id = state.recentThoughtId;
  setTimeout(() => {
    if (state.recentThoughtId === id) state.recentThoughtId = "";
  }, 1400);
}

function clearHighlightedThoughtSoon() {
  if (!state.highlightedId) return;
  const id = state.highlightedId;
  setTimeout(() => {
    if (state.highlightedId === id) {
      state.highlightedId = "";
      document.getElementById(`thought-${id}`)?.classList.remove("search-hit");
    }
  }, 1100);
}

async function initializeStore() {
  els.authPanel?.classList.add("is-auth-pending");
  try {
    const data = await apiStore.me();
    localStorage.removeItem(LOCAL_KEY);
    state.currentUser = data.user;
  } catch {
    state.useLocalStore = true;
    const data = await localStore.me();
    state.currentUser = data.user;
  }
  await refreshThoughts();
}

function shouldSkipAutoRefresh() {
  if (document.hidden || hasOpenReplyForms()) return true;
  if (state.editingThoughtId) return true;
  if (els.reportModal?.classList.contains("active")) return true;
  const active = document.activeElement;
  return Boolean(active?.closest?.("#post-form, #thought-search-form, .reply-form, .edit-form, #report-form, [data-rich-editor]"));
}

async function autoRefreshDiscussion() {
  if (state.isAutoRefreshing || shouldSkipAutoRefresh()) return;
  state.isAutoRefreshing = true;
  try {
    await refreshThoughts();
  } catch (error) {
    console.warn("Auto refresh failed", error);
  } finally {
    state.isAutoRefreshing = false;
  }
}

function startDiscussionAutoRefresh() {
  if (state.autoRefreshTimer || !els.threadList) return;
  state.autoRefreshTimer = setInterval(autoRefreshDiscussion, DISCUSSION_REFRESH_INTERVAL_MS);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) autoRefreshDiscussion();
  });
}

function showError(error) {
  showToast(error.message || "操作失败，请再试一次。", "error");
}

function showToast(message, type = "info") {
  if (!els.toastRegion) return;
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  els.toastRegion.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("is-leaving");
    setTimeout(() => toast.remove(), 220);
  }, 3200);
}

function askDeleteConfirmation(options = {}) {
  return new Promise((resolve) => {
    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");

    const card = document.createElement("div");
    card.className = "modal-card";

    const title = document.createElement("h2");
    title.textContent = tr("deleteConfirmTitle");

    const message = document.createElement("p");
    message.textContent = tr(options.thread ? "deleteThreadConfirmMessage" : "deleteConfirmMessage");

    const actions = document.createElement("div");
    actions.className = "modal-actions";

    const cancelButton = document.createElement("button");
    cancelButton.className = "button ghost";
    cancelButton.type = "button";
    cancelButton.textContent = tr("cancelButton");

    const confirmButton = document.createElement("button");
    confirmButton.className = "button ghost delete-button";
    confirmButton.type = "button";
    confirmButton.textContent = tr("confirmDeleteButton");

    actions.append(cancelButton, confirmButton);
    card.append(title, message, actions);
    backdrop.appendChild(card);
    document.body.appendChild(backdrop);

    const close = (confirmed) => {
      document.removeEventListener("keydown", onKeydown);
      backdrop.remove();
      resolve(confirmed);
    };
    const onKeydown = (event) => {
      if (event.key === "Escape") close(false);
    };

    cancelButton.addEventListener("click", () => close(false));
    confirmButton.addEventListener("click", () => close(true));
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) close(false);
    });
    document.addEventListener("keydown", onKeydown);
    confirmButton.focus();
  });
}

function closeReportModal() {
  state.pendingReportId = "";
  els.reportModal?.classList.add("hidden");
  els.reportForm?.reset();
}

function openReportModal(id) {
  state.pendingReportId = id;
  els.reportModal?.classList.remove("hidden");
  els.reportForm?.querySelector("textarea")?.focus();
}

function updateToolbarState(editor) {
  if (!editor) return;
  const toolbar = editor.closest("form")?.querySelector(".format-toolbar");
  if (!toolbar) return;
  const isEmpty = !editor.textContent.trim();
  const allowEmptyFormat = editor.dataset.allowEmptyFormat === "true";
  ["bold", "italic", "underline"].forEach((format) => {
    toolbar.querySelector(`[data-format="${format}"]`)?.classList.toggle("active", (!isEmpty || allowEmptyFormat) && document.queryCommandState(format));
  });
}

function scheduleToolbarStateUpdate(editor = document.activeElement) {
  if (!editor?.matches?.("[data-rich-editor]")) return;
  requestAnimationFrame(() => updateToolbarState(editor));
}

function resetEmptyEditorFormatting(editor) {
  if (!editor || editor.textContent.trim()) return;
  editor.dataset.allowEmptyFormat = "false";
  editor.focus();
  ["bold", "italic", "underline"].forEach((command) => {
    if (document.queryCommandState(command)) document.execCommand(command, false, null);
  });
  scheduleToolbarStateUpdate(editor);
}

function applyTextFormat(editor, format) {
  if (!editor) return;
  const commands = {
    bold: "bold",
    italic: "italic",
    underline: "underline",
  };
  const command = commands[format];
  if (!command) return;
  editor.focus();
  if (!editor.textContent.trim()) editor.dataset.allowEmptyFormat = "true";
  document.execCommand(command, false, null);
  updateToolbarState(editor);
}

function insertEditorLineBreak(editor) {
  const selection = window.getSelection();
  if (!selection?.rangeCount) return;
  const range = selection.getRangeAt(0);
  if (!editor.contains(range.commonAncestorContainer)) return;
  editor.focus();
  range.deleteContents();
  const br = document.createElement("br");
  range.insertNode(br);
  const caretRange = document.createRange();
  caretRange.setStartAfter(br);
  caretRange.collapse(true);
  selection.removeAllRanges();
  selection.addRange(caretRange);
  if (!br.nextSibling) editor.appendChild(document.createElement("br"));
  editor.dispatchEvent(new Event("input", { bubbles: true }));
}

function insertEditorText(editor, text) {
  const selection = window.getSelection();
  if (!selection?.rangeCount) return;
  const range = selection.getRangeAt(0);
  if (!editor.contains(range.commonAncestorContainer)) return;
  editor.focus();
  range.deleteContents();
  const textNode = document.createTextNode(text);
  range.insertNode(textNode);
  const caretRange = document.createRange();
  caretRange.setStartAfter(textNode);
  caretRange.collapse(true);
  selection.removeAllRanges();
  selection.addRange(caretRange);
  editor.dispatchEvent(new Event("input", { bubbles: true }));
}

function syncRichEditors(form) {
  form?.querySelectorAll("[data-rich-editor]").forEach((editor) => {
    const source = editor.closest("label, form")?.querySelector("[data-rich-source]");
    if (!source) return;
    const text = editor.textContent.replace(/\u00a0/g, " ").trim();
    source.value = text ? sanitizeRichTextHtml(editor.innerHTML).slice(0, Number(source.dataset.maxlength || 1600)) : "";
  });
}

function saveReplyDraft(form) {
  if (!form?.dataset.parentId) return;
  syncRichEditors(form);
  const value = form.querySelector('[name="body"]')?.value || "";
  if (value.trim()) {
    state.replyDrafts.set(form.dataset.parentId, value);
  } else {
    state.replyDrafts.delete(form.dataset.parentId);
  }
}

function closeReplyForms() {
  els.threadList?.querySelectorAll(".reply-form").forEach((form) => {
    saveReplyDraft(form);
    form.remove();
  });
}

function saveOpenReplyDrafts() {
  els.threadList?.querySelectorAll(".reply-form").forEach(saveReplyDraft);
}

function hasOpenReplyForms() {
  return Boolean(els.threadList?.querySelector(".reply-form"));
}

function shouldCloseReplyFormsFromTarget(target) {
  if (!hasOpenReplyForms()) return false;
  const closest = target.closest?.bind(target);
  if (!closest) return true;
  if (closest(".reply-form") || closest('button[data-action="reply"]')) return false;
  if (closest(".edit-form") || closest("button, a, input, textarea, select, label, [data-rich-editor], [contenteditable], .modal-card, .toast")) return false;
  return true;
}

async function withButtonLock(button, task) {
  if (!button || button.disabled) return;
  button.disabled = true;
  button.classList.add("is-busy");
  try {
    await task();
  } finally {
    button.disabled = false;
    button.classList.remove("is-busy");
  }
}

function renderBody(thought) {
  const body = String(thought.body || "");
  const isLong = body.length > 360;
  const isCollapsed = isLong && !state.collapsedTexts.has(thought.id);
  const visibleBody = isCollapsed ? `${body.slice(0, 360)}...` : body;
  return `
    <p class="thread-body">${renderFormattedText(visibleBody)}</p>
    ${
      isLong
        ? `<button type="button" class="text-toggle" data-action="toggle-text" data-id="${thought.id}">
            ${isCollapsed ? tr("expandText") : tr("collapseText")}
          </button>`
        : ""
    }
  `;
}

function initLanguageSwitch() {
  $$("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      state.lang = button.dataset.lang;
      localStorage.setItem(LANG_KEY, state.lang);
      applyLanguage();
    });
  });
  applyLanguage();
}

function initThemeSwitch() {
  applyTheme();
  $$("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_KEY, state.theme);
      applyTheme();
    });
  });
}

function initThoughtsPage() {
  if (!els.threadList) return;

  $$("[data-auth-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      $$("[data-auth-tab]").forEach((item) => item.classList.remove("active"));
      $$(".auth-form").forEach((form) => form.classList.remove("active"));
      button.classList.add("active");
      $(`#${button.dataset.authTab}-form`).classList.add("active");
    });
  });

  els.loginForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(els.loginForm);
    await withButtonLock(event.submitter, async () => {
      try {
        const data = await store().login(formData.get("username"), formData.get("password"));
        state.currentUser = data.user;
        els.loginForm.reset();
        await refreshThoughts();
        animateFeedback(els.currentUser, "feedback-success");
      } catch (error) {
        animateFeedback(els.loginForm, "feedback-error");
        showError(error);
      }
    });
  });

  els.registerForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(els.registerForm);
    await withButtonLock(event.submitter, async () => {
      try {
        await store().register(formData.get("username"), formData.get("password"));
        state.currentUser = null;
        els.registerForm.reset();
        showToast(tr("registerSuccess"), "success");
        $$("[data-auth-tab]").forEach((item) => item.classList.remove("active"));
        $$(".auth-form").forEach((form) => form.classList.remove("active"));
        $('[data-auth-tab="login"]').classList.add("active");
        $("#login-form").classList.add("active");
        await refreshThoughts();
        animateFeedback(els.currentUser, "feedback-success");
      } catch (error) {
        animateFeedback(els.registerForm, "feedback-error");
        showError(error);
      }
    });
  });

  els.currentUser?.addEventListener("click", async (event) => {
    if (!event.target.matches('[data-action="logout"]')) return;
    await withButtonLock(event.target, async () => {
      try {
        await store().logout();
        state.currentUser = null;
        await refreshThoughts();
      } catch (error) {
        showError(error);
      }
    });
  });

  els.postForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    syncRichEditors(els.postForm);
    closeCategoryPickers();
    const formData = new FormData(els.postForm);
    const category = normalizeThreadCategory(formData.get("category"));
    await withButtonLock(event.submitter, async () => {
      try {
        if (!category) throw new Error(tr("categoryRequired"));
        if (!canUseThreadCategory(category)) throw new Error("只有管理员可以发布管理员标签。");
        const data = await store().createThought({
          title: formData.get("title"),
          body: formData.get("body"),
          category,
        });
        state.recentThoughtId = data.thought?.id || "";
        state.threadCategoryFilter = "";
        resetPopularQuestionOrder();
        localStorage.removeItem(THREAD_CATEGORY_FILTER_KEY);
        els.postForm.reset();
        els.postForm.querySelector("[data-rich-editor]").innerHTML = "";
        syncCategoryControls();
        await refreshThoughts({ render: false });
        expandThreadListToThought(state.recentThoughtId);
        renderThreads();
        scrollToThought(state.recentThoughtId);
        clearRecentThoughtSoon();
      } catch (error) {
        animateFeedback(els.postForm, "feedback-error");
        showError(error);
      }
    });
  });

  els.postForm?.addEventListener("click", (event) => {
    const toggle = event.target.closest("[data-category-toggle]");
    const choice = event.target.closest("[data-category-choice]");
    if (!toggle && !choice) return;
    const picker = event.target.closest("[data-category-picker]");
    if (!picker) return;

    if (toggle) {
      const willOpen = !picker.classList.contains("open");
      closeCategoryPickers(picker);
      picker.classList.toggle("open", willOpen);
      toggle.setAttribute("aria-expanded", String(willOpen));
      return;
    }

    const value = normalizeThreadCategory(choice.dataset.categoryChoice);
    if (!value || !canUseThreadCategory(value)) {
      picker.querySelector("[data-category-value]").value = "";
    } else {
      picker.querySelector("[data-category-value]").value = value;
    }
    picker.classList.remove("open");
    picker.querySelector("[data-category-toggle]")?.setAttribute("aria-expanded", "false");
    syncCategoryControls();
  });

  document.addEventListener("mousedown", (event) => {
    if (!event.target.closest?.("[data-category-picker]")) closeCategoryPickers();
    const formatButton = event.target.closest("button[data-format]");
    if (!formatButton) return;
    event.preventDefault();
    const form = formatButton.closest("form");
    applyTextFormat(form?.querySelector("[data-rich-editor]"), formatButton.dataset.format);
  });

  document.addEventListener("selectionchange", () => {
    scheduleToolbarStateUpdate();
  });

  document.addEventListener("focusin", (event) => {
    const editor = event.target.closest?.("[data-rich-editor]");
    if (!editor) return;
    resetEmptyEditorFormatting(editor);
  });

  document.addEventListener("input", (event) => {
    const editor = event.target.closest?.("[data-rich-editor]");
    if (!editor) return;
    if (editor.textContent.trim()) {
      editor.dataset.allowEmptyFormat = "false";
    } else {
      resetEmptyEditorFormatting(editor);
    }
    scheduleToolbarStateUpdate(editor);
  });

  document.addEventListener("keydown", (event) => {
    const editor = event.target.closest?.("[data-rich-editor]");
    if (!editor) return;
    if (event.key === "Enter") {
      event.preventDefault();
      insertEditorLineBreak(editor);
      return;
    }
    if (event.key === "Tab" && !event.shiftKey) {
      event.preventDefault();
      insertEditorText(editor, "    ");
    }
  });

  document.addEventListener("paste", (event) => {
    const editor = event.target.closest?.("[data-rich-editor]");
    if (!editor) return;
    event.preventDefault();
    const text = event.clipboardData?.getData("text/plain") || "";
    document.execCommand("insertHTML", false, escapeHtml(text).replace(/\r\n|\r|\n/g, "<br>"));
  });

  els.threadList.addEventListener("click", async (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const { action, id } = button.dataset;
    if (!state.currentUser && ["like", "delete", "report"].includes(action)) {
      showToast(tr("loginRequiredForLike"), "info");
      return;
    }
    if (["delete", "admin-delete"].includes(action) && !(await askDeleteConfirmation({ thread: Boolean(button.closest(".summary-actions")) }))) return;

    await withButtonLock(button, async () => {
      try {
        if (action === "edit") {
          state.editingThoughtId = id;
          closeReplyForms();
          renderThreads();
          requestAnimationFrame(() => {
            const form = Array.from(els.threadList.querySelectorAll("[data-edit-form]")).find((item) => item.dataset.id === id);
            form?.querySelector("input, [data-rich-editor]")?.focus();
            syncCategoryControls();
          });
          return;
        }
        if (action === "cancel-edit") {
          state.editingThoughtId = "";
          renderThreads();
          return;
        }
        if (action === "load-more-threads") {
          state.threadListVisible += THREAD_LIST_PAGE_SIZE;
          renderThreads();
          return;
        }
        if (action === "filter-category") {
          state.threadCategoryFilter = normalizeThreadCategory(button.dataset.category);
          resetPopularQuestionOrder();
          if (state.threadCategoryFilter) {
            localStorage.setItem(THREAD_CATEGORY_FILTER_KEY, state.threadCategoryFilter);
          } else {
            localStorage.removeItem(THREAD_CATEGORY_FILTER_KEY);
          }
          state.threadListVisible = THREAD_LIST_PAGE_SIZE;
          renderThreads();
          return;
        }
        if (action === "clear-category-filter") {
          state.threadCategoryFilter = "";
          resetPopularQuestionOrder();
          localStorage.removeItem(THREAD_CATEGORY_FILTER_KEY);
          state.threadListVisible = THREAD_LIST_PAGE_SIZE;
          renderThreads();
          return;
        }
        if (action === "sort-threads") {
          state.threadSort = button.dataset.sort === "newest" ? "newest" : "popular";
          resetPopularQuestionOrder();
          localStorage.setItem(THREAD_SORT_KEY, state.threadSort);
          state.threadListVisible = THREAD_LIST_PAGE_SIZE;
          renderThreads();
          return;
        }
        if (action === "comment-page") {
          setCommentPage(Number(button.dataset.page) || 1);
          renderThreads();
          requestAnimationFrame(() => {
            document.querySelector(".comment-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
          });
          return;
        }
        if (action === "toggle-comments") {
          state.commentsExpanded = !state.commentsExpanded;
          setCommentPage(1);
          renderThreads();
          requestAnimationFrame(() => {
            document.querySelector(".comment-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
          });
          return;
        }
        if (action === "like") await store().toggleLike(id);
        if (action === "delete") await store().deleteThought(id);
        if (action === "admin-delete") await store().adminDeleteThought(id);
        if (action === "toggle-pin") await store().togglePin(id);
        if (action === "ban-user") await store().banUser(button.dataset.userId);
        if (action === "report") {
          openReportModal(id);
          return;
        }
        if (action === "toggle-text") {
          if (state.collapsedTexts.has(id)) {
            state.collapsedTexts.delete(id);
          } else {
            state.collapsedTexts.add(id);
          }
          renderThreads();
          return;
        }
        if (action === "toggle-replies") {
          if (state.collapsedRoots.has(id)) {
            state.collapsedRoots.delete(id);
          } else {
            state.collapsedRoots.add(id);
          }
          renderThreads();
          return;
        }
        if (action === "reply") {
          const box = els.threadList.querySelector(`[data-reply-box="${id}"]`);
          if (!box) return;
          const existingForm = box.querySelector(".reply-form");
          closeReplyForms();
          if (existingForm) return;
          box.innerHTML = `
            <form class="reply-form" data-parent-id="${id}">
              <label>
                ${tr("reply")}
                ${richEditorHtml("replyPlaceholder", tr("replyPlaceholder"))}
              </label>
              ${formatToolbarHtml()}
              <button class="button dark" type="submit">${tr("postReply")}</button>
            </form>
          `;
          const editor = box.querySelector("[data-rich-editor]");
          editor.innerHTML = sanitizeRichTextHtml(state.replyDrafts.get(id) || "");
          editor.focus();
          resetEmptyEditorFormatting(editor);
          return;
        }
        await refreshThoughts();
      } catch (error) {
        showError(error);
      }
    });
  });

  els.searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const keyword = new FormData(els.searchForm).get("keyword").trim().toLowerCase();
    if (!keyword) return;
    const searchPool = state.currentThreadId
      ? orderedThreadSearchPool(state.currentThreadId)
      : listPageQuestions();
    const found = searchPool.find((thought) => thoughtMatchesKeyword(thought, keyword));
    if (!found) {
      showToast(tr("searchNoResult"), "info");
      return;
    }

    state.highlightedId = found.id;
    const rootId = rootQuestionId(found.id);

    if (!state.currentThreadId) {
      const foundIndex = searchPool.findIndex((thought) => thought.id === found.id);
      if (foundIndex >= state.threadListVisible) state.threadListVisible = foundIndex + 1;
      renderThreads();
      requestAnimationFrame(() => {
        document.getElementById(`thought-${found.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      clearHighlightedThoughtSoon();
      return;
    }

    state.collapsedRoots.delete(rootId);
    if (found.id !== rootId) state.commentsExpanded = true;
    setCommentPage(pageForComment(rootId, found.id));
    renderThreads();
    requestAnimationFrame(() => {
      document.getElementById(`thought-${found.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    clearHighlightedThoughtSoon();
  });

  document.addEventListener("mousedown", (event) => {
    state.shouldCloseReplyOnClick = shouldCloseReplyFormsFromTarget(event.target);
  });

  document.addEventListener("click", () => {
    if (!state.shouldCloseReplyOnClick) return;
    state.shouldCloseReplyOnClick = false;
    closeReplyForms();
  });

  els.threadList.addEventListener("submit", async (event) => {
    const editForm = event.target.closest(".edit-form");
    if (editForm) {
      event.preventDefault();
      syncRichEditors(editForm);
      closeCategoryPickers();
      const formData = new FormData(editForm);
      await withButtonLock(event.submitter, async () => {
        try {
          invalidateThoughtRefreshes();
          const data = await store().updateThought(editForm.dataset.id, {
            title: formData.get("title"),
            body: formData.get("body"),
            category: formData.get("category"),
          });
          if (data.thought) {
            state.threads = state.threads.map((thought) => (thought.id === data.thought.id ? data.thought : thought));
          }
          state.editingThoughtId = "";
          showToast(tr("editSaved"), "success");
          await refreshThoughts({ render: false });
          renderThreads();
        } catch (error) {
          animateFeedback(editForm, "feedback-error");
          showError(error);
        }
      });
      return;
    }
    const replyForm = event.target.closest(".reply-form");
    if (!replyForm) return;
    event.preventDefault();
    syncRichEditors(replyForm);
    const formData = new FormData(replyForm);
    await withButtonLock(event.submitter, async () => {
      try {
        const data = await store().createThought({
          parentId: replyForm.dataset.parentId,
          body: formData.get("body"),
        });
        state.replyDrafts.delete(replyForm.dataset.parentId);
        replyForm.remove();
        state.recentThoughtId = data.thought?.id || "";
        await refreshThoughts({ render: false });
        if (state.currentThreadId && state.recentThoughtId) {
          state.commentsExpanded = true;
          setCommentPage(pageForComment(state.currentThreadId, state.recentThoughtId));
        }
        renderThreads();
        clearRecentThoughtSoon();
      } catch (error) {
        animateFeedback(replyForm, "feedback-error");
        showError(error);
      }
    });
  });

  els.reportCancel?.addEventListener("click", closeReportModal);

  els.reportModal?.addEventListener("click", (event) => {
    if (event.target === els.reportModal) closeReportModal();
  });

  els.reportForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const id = state.pendingReportId;
    if (!id) return;
    const reason = new FormData(els.reportForm).get("reason");
    await withButtonLock(event.submitter, async () => {
      try {
        const data = await store().reportThought(id, reason);
        closeReportModal();
        showToast(data.autoDeleted ? tr("reportedAutoDeleted") : tr("reported"), "success");
        if (data.autoDeleted) await refreshThoughts();
      } catch (error) {
        showError(error);
      }
    });
  });

  setStatus(tr("loadingDiscussion"));
  initializeStore()
    .then(() => {
      scrollToHighlightedThought();
      startDiscussionAutoRefresh();
    })
    .catch((error) => {
      console.error(error);
      setStatus("Discussion is temporarily unavailable.");
    });
}

function renderReports(reports) {
  renderReportCards($("#report-list"), reports, false);
}

function sampleReport() {
  return {
    id: "sample-report",
    thoughtId: "sample-report",
    count: 3,
    reasons: [tr("sampleReportReason")],
    createdAt: new Date().toISOString(),
    isSample: true,
    thought: {
      id: "sample-reported-thought",
      title: tr("sampleReportTitle"),
      body: tr("sampleReportBody"),
      username: "sample_user",
      authorId: "sample-user",
      createdAt: new Date().toISOString(),
      deleted: false,
    },
  };
}

function renderReportCards(target, reports, showSampleWhenEmpty = true) {
  if (!target) return;
  const items = reports.length ? reports : showSampleWhenEmpty ? [sampleReport()] : [];
  if (!items.length) {
    target.innerHTML = `<p class="empty-state">${tr("noReports")}</p>`;
    return;
  }
  target.innerHTML = items
    .map((report) => {
      const thought = report.thought;
      const reasons = report.reasons?.length ? report.reasons : [report.reason].filter(Boolean);
      return `
        <article class="report-card report-log-card ${report.isSample ? "is-sample" : ""}">
          <div class="report-card-header">
            <strong>${report.isSample ? tr("reportSampleBadge") : `@${escapeHtml(thought ? displayUsername(thought) : "unknown")}`}</strong>
            <span class="report-count">${tr("reportCount").replace("{count}", report.count || 1)}</span>
          </div>
          ${thought?.title ? `<h3>${escapeHtml(thought.title)}</h3>` : ""}
          <p>${escapeHtml(thought?.body || "Deleted content").slice(0, 260)}</p>
          ${thought?.autoDeletedByReports || thought?.deleted ? `<small>${tr("reportDeletedNotice")}</small>` : ""}
          <small>${report.detailsCleared ? tr("reportLogCleared") : escapeHtml(reasons[reasons.length - 1] || "")}</small>
          ${
            isAdminUser() && !report.isSample
              ? `<div class="thread-actions">
                  <button type="button" data-action="clear-report-log" data-report-id="${report.thoughtId}">${tr("clearReportLog")}</button>
                  ${thought && !thought.deleted ? `<button type="button" class="delete-button" data-action="admin-delete" data-id="${thought.id}">${tr("adminDelete")}</button>` : ""}
                </div>`
              : ""
          }
        </article>
      `;
    })
    .join("");
}

async function loadAdminReports() {
  if (!els.adminReportList) return;
  if (!isAdminUser()) {
    if (els.adminReportStatus) els.adminReportStatus.textContent = tr("adminLoginHint");
    renderReportCards(els.adminReportList, [], true);
    await loadBannedUsers();
    return;
  }
  if (els.adminReportStatus) els.adminReportStatus.textContent = tr("adminReportsIntro");
  const data = await store().listReports();
  renderReportCards(els.adminReportList, data.reports || [], false);
  await loadBannedUsers();
}

async function loadBannedUsers() {
  if (!els.bannedUserList) return;
  if (!isAdminUser()) {
    els.bannedUserList.innerHTML = "";
    return;
  }
  const data = await store().listBannedUsers();
  if (!data.users?.length) {
    els.bannedUserList.innerHTML = `<p class="empty-state">${tr("noBannedUsers")}</p>`;
    return;
  }
  els.bannedUserList.innerHTML = data.users
    .map(
      (user) => `
        <article class="banned-user-card">
          <strong>@${escapeHtml(user.username)}</strong>
          <button class="button ghost" type="button" data-action="unban-user" data-user-id="${user.id}">${tr("unbanUser")}</button>
        </article>
      `
    )
    .join("");
}

function renderAdminReportAuth() {
  if (!els.adminReportPage) return;
  els.adminLogout?.classList.toggle("hidden", !isAdminUser());
  els.adminManagementPanel?.classList.toggle("hidden", !isAdminUser());
}

function initAdminReportsPage() {
  if (!els.adminReportPage) return;

  els.adminLogout?.addEventListener("click", async (event) => {
    await withButtonLock(event.target, async () => {
      await store().logout();
      state.currentUser = null;
      renderAdminReportAuth();
      await loadAdminReports();
    });
  });

  els.adminReportList?.addEventListener("click", async (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    await withButtonLock(button, async () => {
      try {
        if (button.dataset.action === "clear-report-log") await store().clearReportLog(button.dataset.reportId);
        if (button.dataset.action === "admin-delete") await store().adminDeleteThought(button.dataset.id);
        await loadAdminReports();
      } catch (error) {
        showError(error);
      }
    });
  });

  els.bannedUserList?.addEventListener("click", async (event) => {
    const button = event.target.closest('button[data-action="unban-user"]');
    if (!button) return;
    await withButtonLock(button, async () => {
      try {
        await store().unbanUser(button.dataset.userId);
        showToast(tr("unbanned"), "success");
        await loadBannedUsers();
      } catch (error) {
        showError(error);
      }
    });
  });

  initializeStore()
    .then(async () => {
      renderAdminReportAuth();
      await loadAdminReports();
    })
    .catch((error) => {
      console.error(error);
      renderReportCards(els.adminReportList, [], true);
    });
}

renderEditableContent();
markCurrentPage();
initLanguageSwitch();
initThemeSwitch();
initThoughtsPage();
initAdminReportsPage();
