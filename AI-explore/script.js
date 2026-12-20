// ===== 语言初始化：URL 参数 > localStorage > 默认 =====
function getInitialLang() {
    try {
        const params = new URLSearchParams(window.location.search);
        const urlLang = params.get("lang");
        if (urlLang === "zh" || urlLang === "en") return urlLang;
    } catch (e) {}
    try {
        return localStorage.getItem("aiLang") || "en";
    } catch (e) {
        return "en";
    }
}

let lang = getInitialLang();

const langBtn = document.getElementById("language");

// 保存英文原文（页面加载时执行一次）
document.querySelectorAll("[data-zh]").forEach(el => {
    el.setAttribute("data-en", el.textContent.trim().replace(/\s+/g, " "));
});

// 给所有站内 .html 链接追加 ?lang=xxx，让跨页面保持语言
function updateNavLinks() {
    document.querySelectorAll("a[href]").forEach(a => {
        const href = a.getAttribute("href");
        if (!href) return;

        // 跳过锚点、外链、协议链接
        if (
            href.startsWith("#") ||
            href.startsWith("http") ||
            href.startsWith("//") ||
            href.startsWith("javascript:") ||
            href.startsWith("mailto:") ||
            href.startsWith("tel:")
        ) {
            return;
        }

        const hashIdx = href.indexOf("#");
        const hash = hashIdx >= 0 ? href.slice(hashIdx) : "";
        const beforeHash = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
        const qIdx = beforeHash.indexOf("?");
        const filePart = qIdx >= 0 ? beforeHash.slice(0, qIdx) : beforeHash;

        if (!filePart.endsWith(".html")) return;

        a.setAttribute("href", filePart + "?lang=" + lang + hash);
    });
}

// 应用当前语言到整个页面
function applyLang() {
    document.querySelectorAll("[data-zh]").forEach(el => {
        const zh = el.getAttribute("data-zh");
        const en = el.getAttribute("data-en");
        el.textContent = lang === "zh" ? zh : en;
    });

    if (langBtn) {
        langBtn.textContent = lang === "zh" ? "English" : "中文";
    }

    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

    // 关键：让所有站内链接带上 lang 参数
    updateNavLinks();

    // 通知 quiz.js 重绘
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

// 切换语言
if (langBtn) {
    langBtn.addEventListener("click", () => {
        lang = lang === "en" ? "zh" : "en";

        // 1) 写入 localStorage（不可用时静默失败）
        try { localStorage.setItem("aiLang", lang); } catch (e) {}

        // 2) 更新当前 URL，刷新或分享也能保持语言
        try {
            const url = new URL(window.location.href);
            url.searchParams.set("lang", lang);
            history.replaceState(null, "", url.toString());
        } catch (e) {}

        applyLang();
    });
}

// ===== 滚动淡入动画 =====
if ("IntersectionObserver" in window) {
    const sections = document.querySelectorAll("main section");
    sections.forEach(s => s.classList.add("reveal"));

    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(s => io.observe(s));
}

// ===== 回到顶部 =====
const backTop = document.getElementById("backTop");
if (backTop) {
    window.addEventListener("scroll", () => {
        backTop.classList.toggle("show", window.scrollY > 400);
    });
    backTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ===== 初始化 =====
applyLang();