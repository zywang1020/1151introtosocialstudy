// ==================== 全站共用 Favicon 設定 ====================
(function setFavicon() {
  const svgIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="16" fill="#4f46e5"/>
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle"
            font-family="sans-serif" font-weight="bold" font-size="28" fill="#ffffff">
        AI
      </text>
    </svg>
  `.trim();

  const link = document.createElement("link");
  link.rel = "icon";
  link.type = "image/svg+xml";
  link.href = "data:image/svg+xml," + encodeURIComponent(svgIcon);
  document.head.appendChild(link);
})();

// ==================== 全站共用側邊選單設定檔 (sidebar.js) ====================
// 未來要新增、修改或刪除分頁連結，只需編輯下方的 menuItems 陣列即可，全站會自動同步！

const menuItems = [
  { num: "01", title: "首頁：演講總覽", href: "index.html" },
  { num: "02", title: "UbD 社會領域課程設計", href: "ubd.html" },
  { num: "03", title: "表現任務靈感菜單", href: "tasks.html" },
  { num: "04", title: "遊戲化知識互動型錄", href: "https://poe.com/preview/tqoP7D3olmgSetahpN9v", external: true, fullTitle: "遊戲化知識互動型錄（引用自優履團隊）" },
  { num: "05", title: "UbD 課程設計 AI 機器人", href: "https://notebook.google.com/notebook/ab7ad810-885a-42ac-a267-1ca75486aec1", external: true, fullTitle: "UbD 課程設計 AI 機器人（NotebookLM）" },
  { num: "06", title: "A1 說課海報 Prompt", href: "poster.html" },
  { num: "07", title: "VALUE 檢核模型", href: "value.html" },
  { num: "08", title: "AI 素養四大領域架構", href: "literacy.html" },
  { num: "09", title: "風格大全提示詞", href: "https://poe.com/preview/W7kBTrW2fNQHcuN0cOEQ", external: true, fullTitle: "風格大全提示詞（引用自陳佩英教授與 UNI 優履團隊）" },
  { num: "10", title: "時區互動遊戲 Prompt", href: "timezone-prompt.html", fullTitle: "全球時區與時差特訓：完整版 & Gemini Canvas Prompt" }
];

(function initSharedSidebar() {
  const style = document.createElement("style");
  style.textContent = `
    @media (min-width: 1024px) {
      #sidebar.collapsed { width: 5rem; }
      #sidebar.collapsed .sidebar-text { display: none; }
      #sidebar.collapsed .sidebar-header { justify-content: center; padding-left: 0.75rem; padding-right: 0.75rem; }
      #sidebar.collapsed .sidebar-brand { display: none; }
      #sidebar.collapsed .nav-item { justify-content: center; padding-left: 0; padding-right: 0; }
      #sidebar.collapsed #collapse-icon { transform: rotate(180deg); }
    }
  `;
  document.head.appendChild(style);

  const path = window.location.pathname;
  const currentPage = path.substring(path.lastIndexOf("/") + 1) || "index.html";

  const navLinksHTML = menuItems.map(item => {
    const isActive = !item.external && currentPage === item.href;
    const tooltip = item.fullTitle || item.title;

    if (item.external) {
      return `
        <a href="${item.href}" target="_blank" rel="noopener noreferrer" title="${tooltip}"
           class="nav-item w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition">
          <div class="flex items-center gap-3 overflow-hidden">
            <span class="w-6 h-6 rounded-md bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0">${item.num}</span>
            <span class="sidebar-text truncate">${item.title}</span>
          </div>
          <span class="sidebar-text text-xs text-slate-400 shrink-0 ml-1">↗</span>
        </a>
      `;
    }

    return `
      <a href="${item.href}" title="${tooltip}"
         class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
           isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-100"
         }">
        <span class="w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center shrink-0 ${
          isActive ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-700"
        }">${item.num}</span>
        <span class="sidebar-text whitespace-nowrap">${item.title}</span>
      </a>
    `;
  }).join("");

  const sidebarHTML = `
    <!-- 手機版頂部列 -->
    <header class="lg:hidden bg-white border-b border-slate-200 sticky top-0 z-40 px-4 h-14 flex items-center justify-between shadow-sm">
      <a href="index.html" class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">AI</div>
        <span class="font-bold text-slate-900 text-base tracking-tight">12/18社會領域課程概論</span>
      </a>
      <button onclick="toggleMobileSidebar()" class="p-2 rounded-lg text-slate-600 hover:bg-slate-100" aria-label="開啟選單">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
      </button>
    </header>

    <div id="sidebar-backdrop" onclick="toggleMobileSidebar()" class="fixed inset-0 bg-slate-900/40 z-40 hidden lg:hidden"></div>

    <!-- 左側可收合側邊選單 -->
    <aside id="sidebar" class="fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 flex flex-col transform -translate-x-full lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen transition-all duration-200 ease-in-out shadow-xl lg:shadow-none shrink-0">
      <div class="sidebar-header p-5 border-b border-slate-100 flex items-center justify-between">
        <a href="index.html" class="sidebar-brand flex items-center gap-3 overflow-hidden">
          <div class="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-sm shrink-0">AI</div>
          <div class="sidebar-text whitespace-nowrap">
            <span class="font-bold text-slate-900 text-base tracking-tight block leading-snug">12/18社會領域課程概論</span>
            <span class="text-xs text-slate-500 block">AI 教學資源分享平台</span>
          </div>
        </a>

        <button onclick="toggleDesktopCollapse()" title="收合／展開側邊選單" class="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-100 transition">
          <svg id="collapse-icon" class="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"/>
          </svg>
        </button>

        <button onclick="toggleMobileSidebar()" class="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">✕</button>
      </div>

      <nav class="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <div class="sidebar-text px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap">課程與資源目錄</div>
        ${navLinksHTML}
      </nav>
    </aside>
  `;

  document.body.insertAdjacentHTML("afterbegin", sidebarHTML);
  if (localStorage.getItem("sidebar-collapsed") === "true") {
    document.getElementById("sidebar").classList.add("collapsed");
  }
})();

window.toggleMobileSidebar = function () {
  document.getElementById("sidebar").classList.toggle("-translate-x-full");
  document.getElementById("sidebar-backdrop").classList.toggle("hidden");
};

window.toggleDesktopCollapse = function () {
  const sidebar = document.getElementById("sidebar");
  sidebar.classList.toggle("collapsed");
  localStorage.setItem("sidebar-collapsed", sidebar.classList.contains("collapsed"));
};
