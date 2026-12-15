/**
 * EXODIA HUB — خلفية الجمرات الصفرا + المؤشر المخصص + البرق
 * كل حاجة هنا اختيارية: لو المتصفح ضعيف أو المستخدم طالب تقليل الحركة، بنقفلها.
 */

const EXODIA_FX = (() => {
    const EMBER_COLOR = "250, 204, 21";   // لون الجمرات (أصفر البراند)
    const MAX_EMBERS_HIGH = 34;           // أقصى عدد جمرات على جهاز قوي
    const MAX_EMBERS_MID = 18;            // على جهاز متوسط
    const MAX_FPS = 30;                   // سقف معدل الرسم
    const MAX_DPR = 2;                    // مش بنرسم أعلى من 2x عشان الموبايل

    function reducedMotion() {
        return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    function perfTier() {
        const cores = navigator.hardwareConcurrency || 8;
        const mem = navigator.deviceMemory || 8;
        if (cores <= 2 || mem <= 2) return "low";
        if (cores <= 4) return "mid";
        return "high";
    }

    /* ---------------- المؤشر المخصص: على الماوس بس ---------------- */
    function initCursor() {
        const dot = document.getElementById("cursorDot");
        const outline = document.getElementById("cursorOutline");
        if (!dot || !outline) return;

        if (!window.matchMedia("(pointer: fine)").matches) {
            dot.style.display = "none";
            outline.style.display = "none";
            return;
        }

        let raf = 0;
        let lastX = 0, lastY = 0;
        window.addEventListener("mousemove", (e) => {
            lastX = e.clientX;
            lastY = e.clientY;
            if (raf) return;
            raf = requestAnimationFrame(() => {
                raf = 0;
                dot.style.transform = `translate3d(${lastX}px, ${lastY}px, 0) translate(-50%, -50%)`;
                outline.style.transform = `translate3d(${lastX}px, ${lastY}px, 0) translate(-50%, -50%)`;
            });
        }, { passive: true });

        document.querySelectorAll("a, button, .product-card, .hotspot-pin").forEach((el) => {
            el.addEventListener("mouseenter", () => outline.classList.add("hover"));
            el.addEventListener("mouseleave", () => outline.classList.remove("hover"));
        });
    }

    /* ---------------- الجمرات الهابطة ---------------- */
    function initEmbers() {
        const canvas = document.getElementById("particle-canvas");
        if (!canvas) return;
        if (reducedMotion()) return;                       // احترام إعداد المستخدم
        if (window.innerWidth < 768) return;               // الموبايل: مفيش جمرات
        const tier = perfTier();
        if (tier === "low") return;

        const ctx = canvas.getContext("2d", { alpha: true });
        if (!ctx) return;

        const count = tier === "mid" ? MAX_EMBERS_MID : MAX_EMBERS_HIGH;
        const frameMs = 1000 / MAX_FPS;
        let embers = [];
        let width = 0, height = 0;
        let lastFrame = 0;
        let raf = 0;
        let running = false;

        function spawn(initial) {
            return {
                x: Math.random() * width,
                y: initial ? Math.random() * height : -10,
                r: Math.random() * 1.6 + 0.6,
                speed: Math.random() * 22 + 12,          // بكسل في الثانية
                drift: Math.random() * 14 - 7,           // انحراف أفقي بسيط
                alpha: Math.random() * 0.26 + 0.10,      // خفيف جداً، مش بيغطي النص
                phase: Math.random() * Math.PI * 2
            };
        }

        function resize() {
            const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = width + "px";
            canvas.style.height = height + "px";
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            embers = Array.from({ length: count }, () => spawn(true));
        }

        function frame(now) {
            if (!running) return;
            raf = requestAnimationFrame(frame);
            if (now - lastFrame < frameMs) return;       // سقف الـ 30 إطار
            const dt = Math.min((now - lastFrame) / 1000, 0.1);  // ثواني، مستقلة عن معدل الشاشة
            lastFrame = now;

            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = `rgba(${EMBER_COLOR}, 1)`;
            for (let i = 0; i < embers.length; i++) {
                const p = embers[i];
                p.y += p.speed * dt;
                p.x += Math.sin(p.phase + p.y * 0.01) * p.drift * dt;
                if (p.y > height + 12) { embers[i] = spawn(false); continue; }
                ctx.globalAlpha = p.alpha;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
        }

        function start() {
            if (running) return;
            running = true;
            lastFrame = 0;
            raf = requestAnimationFrame(frame);
        }

        function stop() {
            running = false;
            if (raf) cancelAnimationFrame(raf);
            raf = 0;
            ctx.clearRect(0, 0, width, height);
        }

        let resizeTimer = 0;
        window.addEventListener("resize", () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                resize();
                if (window.innerWidth < 768) stop(); else start();
            }, 200);
        });

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) stop(); else start();
        });

        resize();
        start();
    }

    /* ---------------- البرق الخفيف ---------------- */
    function initLightning() {
        const lightning = document.getElementById("lightning");
        if (!lightning) return;
        if (reducedMotion()) return;
        if (perfTier() === "low") return;

        let timer = 0;
        function strike() {
            if (document.hidden) { timer = setTimeout(strike, 8000); return; }
            lightning.classList.add("flash");
            setTimeout(() => lightning.classList.remove("flash"), 220);
            timer = setTimeout(strike, Math.random() * 12000 + 8000);
        }
        timer = setTimeout(strike, 5000);
    }

    function init() {
        initCursor();
        initEmbers();
        initLightning();
    }

    return { init, perfTier, reducedMotion };
})();

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", EXODIA_FX.init);
} else {
    EXODIA_FX.init();
}
