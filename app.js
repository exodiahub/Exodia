/* ============================================================
   الثوابت اللي بتعدّلها إنت — كل حاجة متغيّرة في مكان واحد
   ============================================================ */
const BRAND_WHATSAPP = "201102240020";           // رقم واتساب البراند (دولي، بدون +)
const FREE_SHIPPING_THRESHOLD = 1500;            // حد الشحن المجاني بالجنيه
const DROP_DATE = "2027-01-15T20:00:00+02:00";   // <== تاريخ نزول الـ DROP. عدّل السطر ده وبس

/* ============================================================
   القطع القادمة — عدّل التواريخ من هنا وبس، مش محتاج تلمس الـ HTML
   الشكل: "سنة-شهر-يوم T الساعة:الدقيقة" وبعدها +02:00 (توقيت مصر)
   أي قطعة تاريخها يعدّي، الكارت بيتحول لوحده لـ «متاح الآن»
   ============================================================ */
const UPCOMING_DROPS = [
    {
        name: "هودي أوفرسايز — دفعة تانية",
        drop: "DROP 002",
        date: "2026-12-25T20:00:00+02:00",
        note: "نفس الهودي الشتوي اللي نزل، بخامة تقيل ونفس القصة الواسعة."
    },
    {
        name: "جاكيت تكتيكال — إصدار ليلي",
        drop: "DROP 002",
        date: "2027-01-15T20:00:00+02:00",
        note: "الجاكيت التكتيكال بخامة سودا مطفية ورباط أصفر بدل الأسود."
    },
    {
        name: "كارجو بجيوب جانبية",
        drop: "DROP 003",
        date: "2027-02-05T20:00:00+02:00",
        note: "قصة واسعة وجيوب عملية، تلبس كل يوم وتستحمل."
    },
    {
        name: "تيشيرت قطن ثقيل — أصفر",
        drop: "DROP 003",
        date: "2027-03-01T20:00:00+02:00",
        note: "أصفر البراند على قطن تقيل، قطعة واحدة وسط طقم محايد."
    }
];

const LOW_CORE_LIMIT = 4;                        // أقل من كده = جهاز ضعيف، التأثيرات بتقل أو تقف

const SHIPPING_RATES = {
    "القاهرة": 50,
    "الجيزة": 50,
    "الإسكندرية": 65,
    "محافظات الوجه البحري": 70,
    "محافظات الصعيد": 80
};

const ProductsDB = [
    {
        id: 1,
        title: "جاكيت بلوزون سويدي - أسود",
        season: "winter",
        seasonLabel: "شتوي",
        price: 1150,
        lowStockText: "متبقي 3 قطع فقط",
        desc: "جاكيت بلوزون أسود بخامة سويدي ناعمة وقصة قصيرة، فوق تيرتلنك بني وبنطلون أسود.",
        /* صورتك إنت: الصور دي في نفس فولدر الموقع. لو رفعت صورة جديدة بدّل الاسم هنا */
        img: "./img/p1-model.jpg",
        gallery: ["./img/p1-full.jpg", "./img/p1-model.jpg", "./img/p1-flat.jpg"],
        /* المانيكان: لو ضفت صورة من الجنب أو من ورا للقطعة، اكتب مسارها هنا بالظبط،
           والمانيكان هيستخدمها لوحده في «جنب» و«ورا». لو مش موجودة بيعرض المانيكان
           وجسمه والمقاس بس — من غير ما يخترع صورة. */
        side: "",
        back: "",
        /* قسم المنتج في المتجر — بيحدد مكانه في الصفحة لوحده */
        cat: "jackets",
        /* صورة القطعة على مانيكان حقيقي — مولّدة بالـ AI من صورة المنتج */
        shot: "./img/p1-model.jpg",
        shotBack: "./img/p1-flat.jpg",
    },
    {
        id: 2,
        title: "فليس نص سحاب - أسود",
        season: "winter",
        seasonLabel: "شتوي",
        price: 750,
        lowStockText: "متبقي 4 قطع فقط",
        desc: "فليس أسود بنص سحاب وياقة كريمي، دافي وخفيف، يلبس فوق أي حاجة.",
        img: "./img/p2-model.jpg",
        gallery: ["./img/p2-full.jpg", "./img/p2-model.jpg", "./img/p2-flat.jpg"],
        /* قسم المنتج في المتجر — بيحدد مكانه في الصفحة لوحده */
        cat: "hoodies",
        /* صورة القطعة على مانيكان حقيقي — مولّدة بالـ AI من صورة المنتج */
        shot: "./img/p2-model.jpg",
        shotBack: "./img/p2-flat.jpg",
    },
    {
        id: 3,
        title: "بنطلون قماش بليسيه - أسود",
        season: "winter",
        seasonLabel: "شتوي",
        price: 680,
        desc: "بنطلون قماش أسود بكسرات واسعة وقصة مستقيمة، مع كوت وتيرتلنك أسود في نفس اللوك.",
        img: "./img/p3-model.jpg",
        gallery: ["./img/p3-full.jpg", "./img/p3-model.jpg", "./img/p3-flat.jpg"],
        /* قسم المنتج في المتجر — بيحدد مكانه في الصفحة لوحده */
        cat: "pants",
        /* صورة القطعة على مانيكان حقيقي — مولّدة بالـ AI من صورة المنتج */
        shot: "./img/p3-model.jpg",
        shotBack: "./img/p3-flat.jpg",
    },
    {
        id: 4,
        title: "جاكيت جلد - أسود",
        season: "summer",
        seasonLabel: "صيفي",
        price: 380,
        lowStockText: "متبقي قطعتان فقط",
        desc: "جاكيت جلد أسود بقصة كلاسيك وأزرار، فوق تيشيرت أبيض وبنطلون رمادي غامق.",
        img: "./img/p4-model.jpg",
        gallery: ["./img/p4-full.jpg", "./img/p4-model.jpg", "./img/p4-flat.jpg"],
        /* قسم المنتج في المتجر — بيحدد مكانه في الصفحة لوحده */
        cat: "jackets",
        /* صورة القطعة على مانيكان حقيقي — مولّدة بالـ AI من صورة المنتج */
        shot: "./img/p4-model.jpg",
        shotBack: "./img/p4-flat.jpg",
    },
    {
        id: 5,
        title: "جاكيت سويدي - توب",
        season: "summer",
        seasonLabel: "صيفي",
        price: 420,
        desc: "جاكيت سويدي بلون التوب بقصة أوفرسايز، فوق تيشيرت وبنطلون أسود.",
        img: "./img/p5-model.jpg",
        gallery: ["./img/p5-full.jpg", "./img/p5-model.jpg", "./img/p5-flat.jpg"],
        /* قسم المنتج في المتجر — بيحدد مكانه في الصفحة لوحده */
        cat: "jackets",
        /* صورة القطعة على مانيكان حقيقي — مولّدة بالـ AI من صورة المنتج */
        shot: "./img/p5-model.jpg",
        shotBack: "./img/p5-flat.jpg",
    }
];

/* قراءة آمنة من التخزين: لو البيانات اتخربت الموقع يفتح عادي بدل ما يقع */
function safeParse(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        const val = JSON.parse(raw);
        if (val === null || val === undefined) return fallback;
        return val;
    } catch (e) {
        return fallback;
    }
}

/* تهريب أي نص جاي من بيانات المنتجات قبل ما يتحط في HTML */
function esc(value) {
    return String(value === undefined || value === null ? "" : value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

/* رابط صورة: بنسمح بالروابط والمسارات المحلية، وبنمنع javascript: وأخواتها */
function safeUrl(value) {
    const url = String(value || "").trim();
    if (!url) return "";
    if (/^[a-z][a-z0-9+.-]*:/i.test(url)) {
        return /^(https?:|data:image\/)/i.test(url) ? url : "";
    }
    return url;
}

function perfTier() {
    const cores = navigator.hardwareConcurrency || 8;
    const mem = navigator.deviceMemory || 8;
    if (cores <= 2 || mem <= 2) return "low";
    if (cores <= LOW_CORE_LIMIT) return "mid";
    return "high";
}

const State = {
    cart: safeParse("exodia_cart", []),
    wishlist: safeParse("exodia_wishlist", []),
    user: safeParse("exodia_user", null),
    orders: safeParse("exodia_orders", []),
    selectedSizes: {},
    currentFilter: "all",
    currentSort: "default",
    searchQuery: "",
    promoRate: 0,
    promoCode: ""
};

if (!Array.isArray(State.cart)) State.cart = [];
if (!Array.isArray(State.wishlist)) State.wishlist = [];
if (!Array.isArray(State.orders)) State.orders = [];

const Analytics = {
    data: safeParse("exodia_analytics", { visits: 0, productViews: {}, addToCarts: {}, whatsappCheckouts: 0 }),
    save() { localStorage.setItem("exodia_analytics", JSON.stringify(this.data)); },
    trackVisit() { this.data.visits += 1; this.save(); },
    trackView(id) {
        if (!this.data.productViews) this.data.productViews = {};
        this.data.productViews[id] = (this.data.productViews[id] || 0) + 1;
        this.save();
    },
    trackAdd(id) {
        if (!this.data.addToCarts) this.data.addToCarts = {};
        this.data.addToCarts[id] = (this.data.addToCarts[id] || 0) + 1;
        this.save();
    },
    trackCheckout() { this.data.whatsappCheckouts += 1; this.save(); }
};

function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
}

function pulseSubtleHighlight(el) {
    if (!el) return;
    el.classList.add("subtle-update");
    clearTimeout(el._pulseTimer);
    el._pulseTimer = setTimeout(() => el.classList.remove("subtle-update"), 550);
}

const MotionSystem = {
    observer: null,
    init() {
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            document.querySelectorAll(".motion-reveal").forEach((el) => el.classList.add("is-visible"));
            return;
        }
        this.observer = new IntersectionObserver(
            (entries) => {
                // اللي داخل الشاشة في نفس اللحظة بيدخل بتتابع صغير من فوق لتحت
                const incoming = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                incoming.forEach((entry, i) => {
                    entry.target.style.transitionDelay = `${Math.min(i * 70, 280)}ms`;
                    entry.target.classList.add("is-visible");
                    this.observer.unobserve(entry.target);
                });
            },
            { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
        );
        this.observeTargets();
    },
    observeTargets() {
        const targets = document.querySelectorAll(
            ".sect-head, .sect-type, .sect-note, .statement-type, .product-card, .bundle-card, .track-box, .vault-box, .fit-grid, .hanger-item, .lookbook-card, .look-stage, .look-detail-card, .drop-card"
        );
        targets.forEach((el) => {
            if (!el.classList.contains("motion-reveal")) {
                el.classList.add("motion-reveal");
                el.style.transitionDelay = "0ms";
            }
            if (el.classList.contains("is-visible")) return;
            if (this.observer) {
                this.observer.observe(el);
            } else {
                el.classList.add("is-visible");
            }
        });
    }
};

const Router = {
    navigate: (pageId) => {
        document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
        const target = document.getElementById(`page-${pageId}`);
        if (target) target.classList.add("active");
        window.scrollTo(0, 0);
        UI.closeMenu();
        if (pageId === "dashboard") UI.updateDashboard();
    }
};

const UI = {
    setMenuIcon: (open) => {
        const use = document.getElementById("menuIconUse");
        if (use) use.setAttribute("href", open ? "#i-xmark" : "#i-bars");
        const btn = document.getElementById("menuIcon");
        if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
    },
    toggleMenu: () => {
        const nav = document.getElementById("navLinks");
        if (!nav) return;
        const open = nav.classList.toggle("active");
        UI.setMenuIcon(open);
    },
    closeMenu: () => {
        const nav = document.getElementById("navLinks");
        if (nav) nav.classList.remove("active");
        UI.setMenuIcon(false);
    },
    openModal: (id) => {
        const el = document.getElementById(id);
        if (el) el.classList.add("open");
    },
    closeModal: (id) => {
        const el = document.getElementById(id);
        if (el) el.classList.remove("open");
    },
    /* كل الرسائل القصيرة بقت من نظام Toast واحد (آخر الملف) */
    showToast: (msg, opts) => {
        if (window.Toast && typeof window.Toast.show === "function") return window.Toast.show(msg, opts);
        console.log(msg);
    },
    toggleWishlist: (id) => {
        const idx = State.wishlist.indexOf(id);
        if (idx > -1) {
            State.wishlist.splice(idx, 1);
            UI.showToast("تمت الإزالة من المفضلة");
        } else {
            State.wishlist.push(id);
            UI.showToast("تمت الإضافة للمفضلة");
        }
        localStorage.setItem("exodia_wishlist", JSON.stringify(State.wishlist));
        UI.updateWishBadge();
        Store.render();
    },
    updateWishBadge: () => {
        const el = document.getElementById("wishCount");
        if (el) el.innerText = State.wishlist.length;
    },
    openWishlistModal: () => {
        const items = ProductsDB.filter((p) => State.wishlist.includes(p.id));
        let existing = document.getElementById("wishModal");
        if (existing) existing.remove();
        const modal = document.createElement("div");
        modal.id = "wishModal";
        modal.className = "modal open";
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-body">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
                        <h3>قائمة المفضلة</h3>
                        <button type="button" class="icon-btn" onclick="document.getElementById('wishModal').remove()" aria-label="إغلاق"><svg class="ic" aria-hidden="true"><use href="#i-xmark"/></svg></button>
                    </div>
                    ${items.length ? items.map((p) => `
                        <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #242429;">
                            <div><strong>${esc(p.title)}</strong><div class="text-primary">${esc(p.price)} ج.م</div></div>
                            <button type="button" class="btn-primary" style="padding:6px 12px;" onclick="Cart.add(${p.id});document.getElementById('wishModal').remove();Cart.toggle(true);">أضف</button>
                        </div>
                    `).join("") : '<p class="text-muted">المفضلة فارغة حالياً.</p>'}
                </div>
            </div>`;
        document.body.appendChild(modal);
    },
    switchGalleryImage: (src) => {
        const mainImg = document.getElementById("galleryMainImg");
        if (!mainImg) return;
        mainImg.style.opacity = "0.25";
        setTimeout(() => {
            mainImg.src = src;
            mainImg.style.opacity = "1";
        }, 160);
    },
    openGalleryModal: (productId) => {
        const product = ProductsDB.find((item) => item.id === productId);
        if (!product) return;
        Analytics.trackView(productId);
        const images = product.gallery && product.gallery.length ? product.gallery : [product.img];
        const chosenSize = State.selectedSizes[product.id] || "L";
        let existing = document.getElementById("productGalleryModal");
        if (existing) existing.remove();
        const modal = document.createElement("div");
        modal.id = "productGalleryModal";
        modal.className = "modal open";
        modal.innerHTML = `
            <div class="modal-content" style="max-width:600px;">
                <div class="modal-body">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                        <h3>${esc(product.title)}</h3>
                        <button type="button" class="icon-btn" onclick="document.getElementById('productGalleryModal').remove()" aria-label="إغلاق"><svg class="ic" aria-hidden="true"><use href="#i-xmark"/></svg></button>
                    </div>
                    <img id="galleryMainImg" src="${esc(safeUrl(images[0]))}" alt="${esc(product.title)}" style="width:100%;max-height:340px;object-fit:contain;background:#050505;border-radius:8px;border:1px solid #242429;margin-bottom:10px;transition:opacity 0.35s ease;">
                    ${images.length > 1 ? `<div style="display:flex;gap:8px;margin-bottom:10px;">${images.map((src, i) => `<button type="button" data-gallery-src="${esc(safeUrl(src))}" style="padding:5px 12px;border:1px solid #facc15;border-radius:5px;color:#fff;font-size:0.8rem;">زاوية ${i + 1}</button>`).join("")}</div>` : ""}
                    <div class="active-size-label">المقاس المختار: <strong>${esc(chosenSize)}</strong></div>
                    <p class="text-muted" style="font-size:0.88rem;margin-bottom:12px;">${esc(product.desc)}</p>
                    <button type="button" class="btn-checkout" onclick="Cart.add(${Number(product.id)});document.getElementById('productGalleryModal').remove();Cart.toggle(true);">أضف للسلة — ${esc(product.price)} ج.م</button>
                </div>
            </div>`;
        document.body.appendChild(modal);
        modal.querySelectorAll("[data-gallery-src]").forEach((btn) => {
            btn.addEventListener("click", () => UI.switchGalleryImage(btn.getAttribute("data-gallery-src")));
        });
    },
    openImageZoom: (src) => {
        const clean = safeUrl(src);
        if (!clean) return;
        const box = document.getElementById("imgZoom");
        const img = document.getElementById("imgZoomImg");
        if (!box || !img) return;
        img.src = clean;
        box.classList.add("open");
        box.setAttribute("aria-hidden", "false");
    },
    closeImageZoom: () => {
        const box = document.getElementById("imgZoom");
        const img = document.getElementById("imgZoomImg");
        if (box) { box.classList.remove("open"); box.setAttribute("aria-hidden", "true"); }
        if (img) img.removeAttribute("src");
    },
    updateDashboard: () => {
        const nameDisplay = document.getElementById("userDisplayName");
        const infoBox = document.getElementById("userInfoBox");
        if (!nameDisplay || !infoBox) return;
        if (State.user) {
            nameDisplay.innerText = `مرحباً، ${State.user.name}`;
            infoBox.style.display = "block";
            const ph = document.getElementById("dashPhone"), gv = document.getElementById("dashGov");
            if (ph) ph.innerText = State.user.phone;
            if (gv) gv.innerText = State.user.gov;
        } else {
            nameDisplay.innerText = "مرحباً، ضيف";
            infoBox.style.display = "none";
        }
        const ordersBox = document.getElementById("myOrdersList");
        if (ordersBox) {
            ordersBox.innerHTML = window.V5Orders ? V5Orders.render() : "لم تقم بإرسال طلبات بعد.";
        }
        if (window.Insights) Insights.render();
    },
    prefillCustomerInputs: () => {
        if (!State.user) return;
        const n = document.getElementById("orderName"), p = document.getElementById("orderPhone"), g = document.getElementById("orderGov");
        if (n && !n.value) n.value = State.user.name || "";
        if (p && !p.value) p.value = State.user.phone || "";
        if (g && State.user.gov) g.value = State.user.gov;
    }
};

/* شماعة القطع التفاعلية */
const RackSystem = {
    init() {
        const box = document.getElementById("rackItems");
        if (!box) return;
        box.innerHTML = ProductsDB.slice(0, 4).map((p, idx) => `
            <div class="hanger-item" onmouseenter="RackSystem.focus(${idx})" onmouseleave="RackSystem.clear()" onclick="Cart.add(${p.id});Cart.toggle(true);">
                <div class="hanger-hook"></div>
                <div class="hanger-wings"></div>
                <div class="tee-card">
                    <img src="${esc(safeUrl(p.img))}" alt="${esc(p.title)}" loading="lazy" width="300" height="400" onerror="this.onerror=null;this.src=this.src.replace(/\.png\.png$/,'.png');">
                    <div>
                        <div>${esc(p.title)}</div>
                        <div class="text-primary" style="font-weight:900;font-size:0.8rem;">${esc(p.price)} ج.م</div>
                    </div>
                </div>
            </div>
        `).join("");
        if (typeof MotionSystem !== "undefined") MotionSystem.observeTargets();
    },
    focus(idx) {
        const box = document.getElementById("rackItems");
        if (!box) return;
        box.classList.add("has-focus");
        box.querySelectorAll(".hanger-item").forEach((el, i) => el.classList.toggle("is-featured", i === idx));
    },
    clear() {
        const box = document.getElementById("rackItems");
        if (!box) return;
        box.classList.remove("has-focus");
        box.querySelectorAll(".hanger-item").forEach((el) => el.classList.remove("is-featured"));
    }
};

const LooksSystem = {
    /* بنقرا المنتجات من ProductsDB كل مرة، عشان لوحة الإدارة لما تغيّرها تظهر هنا فوراً */
    get items() {
        return [0, 2].map((i) => ProductsDB[i]).filter(Boolean);
    },
    activeIndex: 0,
    init() { this.renderList(); this.select(0); },
    select(idx) {
        const item = this.items[idx];
        if (!item) return;
        this.activeIndex = idx;
        const t = document.getElementById("lookActiveTitle"),
              d = document.getElementById("lookActiveDesc"),
              pr = document.getElementById("lookActivePrice");
        if (t) t.innerText = item.title;
        if (d) d.innerText = item.desc;
        if (pr) pr.innerText = `${item.price} ج.م`;
        document.querySelectorAll(".hotspot-pin").forEach((pin, i) => pin.classList.toggle("active", i === idx));
        document.querySelectorAll(".look-item-pill").forEach((pill, i) => pill.classList.toggle("active", i === idx));
    },
    renderList() {
        const box = document.getElementById("looksList");
        if (!box) return;
        box.innerHTML = this.items.map((item, idx) => `
            <button type="button" class="look-item-pill ${idx === 0 ? "active" : ""}" style="width:100%;" onclick="LooksSystem.select(${idx})">
                <span style="font-weight:800;font-size:0.88rem;">0${idx + 1}. ${esc(item.title)}</span>
                <span class="text-primary" style="font-weight:900;">${esc(item.price)} ج.م</span>
            </button>`).join("");
    },
    addCurrentToCart() {
        const item = this.items[this.activeIndex];
        if (!item) return UI.showToast("القطعة دي مش متاحة حالياً.");
        Cart.add(item.id);
        Cart.toggle(true);
    }
};

const BundleSystem = {
    addBundle(ids) {
        ids.forEach((id) => Cart.add(id, true));
        State.promoRate = Math.max(State.promoRate, 0.1);
        State.promoCode = "BUNDLE10";
        Cart.updateUI();
        Cart.toggle(true);
        UI.showToast("تمت إضافة الباقة وتفعيل خصم 10%!");
    }
};

const TrackingSystem = {
    statusLabels: { 1: "تم تأكيد الطلب وجاري التجهيز", 2: "تم تسليم الشحنة لشركة الشحن", 3: "خرج للتوصيل مع المندوب", 4: "تم التسليم بنجاح" },
    check() {
        const raw = (document.getElementById("trackCodeInput")?.value || "").trim().toUpperCase();
        if (!raw) return UI.showToast("اكتب رقم الشحنة أولاً.");
        const foundOrder = State.orders.find((o) => o && typeof o.id === "string" && o.id.toUpperCase() === raw);
        if (!foundOrder) {
            return UI.showToast("مفيش طلب بالرقم ده على الجهاز ده. كلّمنا على واتساب ونتابعلك.");
        }
        const stepLevel = Math.min(4, Math.max(1, Number(foundOrder.step) || 1));
        document.getElementById("trackDisplayId").innerText = foundOrder.id;
        document.getElementById("trackDisplayStatus").innerText = this.statusLabels[stepLevel] || this.statusLabels[1];
        for (let i = 1; i <= 4; i++) {
            const el = document.getElementById(`step-${i}`);
            if (el) el.classList.toggle("done", i <= stepLevel);
        }
    }
};

const LiveProof = {
    /* بلاش أسماء وعملاء متخيّلين: نفس الشريط، لكن بمعلومات حقيقية عن المتجر */
    messages: [
        "شحن مجاني على أي طلب فوق 1500 ج.م",
        "الدفع عند الاستلام متاح لكل المحافظات",
        "مش لاقي مقاسك؟ كلّمنا على واتساب ونظبطه",
        "استبدال المقاس خلال 14 يوم من الاستلام"
    ],
    idx: 0,
    start() {
        const toast = document.getElementById("liveProofToast"), text = document.getElementById("liveProofText");
        if (!toast || !text) return;
        setInterval(() => {
            text.innerText = this.messages[this.idx % this.messages.length];
            this.idx += 1;
            toast.classList.add("show");
            setTimeout(() => toast.classList.remove("show"), 4000);
        }, 16000);
    }
};

const VaultSystem = {
    breached: false,
    breach() {
        if (this.breached) return;
        this.breached = true;
        const counter = document.getElementById("vaultCounter"), status = document.getElementById("vaultStatus"),
              reward = document.getElementById("vaultReward"), btn = document.getElementById("vaultBtn");
        btn.disabled = true;
        status.innerText = "BYPASSING...";
        let progress = 0;
        const timer = setInterval(() => {
            progress += Math.floor(Math.random() * 16) + 8;
            if (progress >= 100) {
                clearInterval(timer);
                counter.innerText = "100%";
                status.innerText = "ACCESS GRANTED";
                reward.classList.add("unlocked");
                btn.innerText = "تم فتح الخزنة";
            } else counter.innerText = String(progress).padStart(3, "0") + "%";
        }, 85);
    }
};

const FitCalc = {
    style: "oversized",
    setStyle(s, btn) {
        this.style = s;
        document.querySelectorAll(".fit-style-btn").forEach((b) => b.classList.remove("active"));
        if (btn) btn.classList.add("active");
        this.update();
    },
    update() {
        const hEl = document.getElementById("heightRange"), wEl = document.getElementById("weightRange");
        if (!hEl || !wEl) return;
        const h = Number(hEl.value), w = Number(wEl.value);
        const hv = document.getElementById("heightVal"), wv = document.getElementById("weightVal");
        if (hv) hv.innerText = `${h} سم`;
        if (wv) wv.innerText = `${w} كجم`;
        let score = (h >= 182 || w >= 88) ? 3 : (h >= 174 || w >= 74) ? 2 : (h >= 165 || w >= 60) ? 1 : 0;
        if (this.style === "baggy") score = Math.min(3, score + 1);
        if (this.style === "relaxed") score = Math.max(0, score - 1);
        const sizeEl = document.getElementById("fitResultSize");
        if (sizeEl) sizeEl.innerText = ["S", "M", "L", "XL"][score];
        const svg = document.getElementById("fitTeeSvg");
        if (svg) svg.style.transform = `scale(${({ relaxed: 0.94, oversized: 1.05, baggy: 1.15 })[this.style] || 1})`;
    }
};

const Store = {
    filter: (season, btn) => {
        State.currentFilter = season;
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        if (btn) btn.classList.add("active");
        Store.render();
    },
    setSort: (sortMode) => {
        State.currentSort = sortMode || "default";
        Store.render();
    },
    setSearch: (q) => {
        State.searchQuery = (q || "").trim().toLowerCase();
        Store.render();
    },
    selectSize: (id, size) => {
        State.selectedSizes[id] = size;
        Store.render();
    },
    /* دالة الرسم اتكتبت من جديد في قسم V5 آخر الملف — نفس الاسم Store.render */
};
const Auth = {
    openModal: () => {
        if (State.user) {
            const n = document.getElementById("regName"), p = document.getElementById("regPhone"), g = document.getElementById("regGov");
            if (n) n.value = State.user.name || "";
            if (p) p.value = State.user.phone || "";
            if (g) g.value = State.user.gov || "القاهرة";
        }
        UI.openModal("authModal");
    },
    closeModal: () => UI.closeModal("authModal"),
    handleRegister: (e) => {
        e.preventDefault();
        const name = (document.getElementById("regName")?.value || "").trim();
        const phone = (document.getElementById("regPhone")?.value || "").trim();
        const gov = document.getElementById("regGov")?.value || "القاهرة";
        if (name.length < 3 || !/^(010|011|012|015)\d{8}$/.test(phone)) return UI.showToast("تأكد من الاسم ورقم الموبايل الصحيح.");
        const userObj = { name, phone, gov };
        State.user = userObj;
        localStorage.setItem("exodia_user", JSON.stringify(userObj));
        const usersDb = JSON.parse(localStorage.getItem("exodia_users_db")) || [];
        const idx = usersDb.findIndex((u) => u.phone === phone);
        if (idx > -1) usersDb[idx] = userObj; else usersDb.push(userObj);
        localStorage.setItem("exodia_users_db", JSON.stringify(usersDb));
        Auth.closeModal();
        UI.updateDashboard();
        UI.prefillCustomerInputs();
        UI.showToast("تم حفظ بياناتك بنجاح.");
    }
};

const Cart = {
    toggle: (forceOpen = null) => {
        const sidebar = document.getElementById("cartSidebar");
        if (!sidebar) return;
        const shouldOpen = forceOpen !== null ? forceOpen : !sidebar.classList.contains("open");
        sidebar.classList.toggle("open", shouldOpen);
        sidebar.setAttribute("aria-hidden", shouldOpen ? "false" : "true");
        if (shouldOpen) UI.prefillCustomerInputs();
    },
    add: (id, silent = false) => {
        const product = ProductsDB.find((item) => item.id === id);
        if (!product) return;
        const size = State.selectedSizes[id] || "L";
        const existing = State.cart.find((item) => item.id === id && item.size === size);
        if (existing) existing.qty += 1; else State.cart.push({ ...product, size, qty: 1 });
        Analytics.trackAdd(id);
        Cart.save();
        Cart.updateUI();
        if (!silent) UI.showToast(`تمت إضافة (${product.title} - ${size}) للسلة.`);
    },
    changeQty: (index, delta) => {
        if (!State.cart[index]) return;
        State.cart[index].qty += delta;
        if (State.cart[index].qty <= 0) State.cart.splice(index, 1);
        Cart.save();
        Cart.updateUI();
    },
    /* حذف مع «تراجع» لمدة ٥ ثواني */
    remove: (index) => {
        const removed = State.cart[index];
        if (!removed) return;
        State.cart.splice(index, 1);
        Cart.save();
        Cart.updateUI();
        UI.showToast(`شلنا (${removed.title}) من السلة`, {
            actionLabel: "تراجع",
            duration: 5000,
            onAction: () => {
                State.cart.splice(Math.min(index, State.cart.length), 0, removed);
                Cart.save();
                Cart.updateUI();
                UI.showToast("رجّعنا القطعة للسلة");
            }
        });
    },
    save: () => localStorage.setItem("exodia_cart", JSON.stringify(State.cart)),
    applyPromo: () => {
        const code = (document.getElementById("promoInput").value || "").trim().toUpperCase();
        if (code === "EXODIA15") { State.promoRate = 0.15; State.promoCode = code; UI.showToast("تم تطبيق خصم 15%!"); }
        else if (code === "EXODIA10" || code === "BUNDLE10") { State.promoRate = 0.1; State.promoCode = code; UI.showToast("تم تطبيق خصم 10%!"); }
        else { State.promoRate = 0; State.promoCode = ""; UI.showToast("كود الخصم غير صحيح."); }
        Cart.updateUI();
    },
    updateUI: () => {
        const container = document.getElementById("cartItems"), countEl = document.getElementById("cartCount"),
              totalEl = document.getElementById("cartTotal"), subEl = document.getElementById("cartSubtotal"),
              disEl = document.getElementById("cartDiscount"), shipEl = document.getElementById("cartShipping"),
              shipText = document.getElementById("freeShipText"), shipFill = document.getElementById("freeShipFill");

        const totalQty = State.cart.reduce((sum, i) => sum + i.qty, 0);
        const subtotal = State.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
        const discount = subtotal > 0 ? Math.round(subtotal * State.promoRate) : 0;
        const gov = document.getElementById("orderGov")?.value || "القاهرة";
        const isFreeShip = subtotal >= FREE_SHIPPING_THRESHOLD;
        const shipping = subtotal > 0 ? (isFreeShip ? 0 : (SHIPPING_RATES[gov] ?? 60)) : 0;
        const finalTotal = Math.max(0, subtotal - discount + shipping);

        if (shipText && shipFill) {
            shipFill.style.width = `${Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100))}%`;
            shipText.innerHTML = isFreeShip ? `<span class="text-primary">مبروك! حصلت على شحن مجاني.</span>` : `متبقي ${FREE_SHIPPING_THRESHOLD - subtotal} ج.م للشحن المجاني!`;
        }

        if (countEl) {
            countEl.innerText = totalQty;
            if (totalQty > (Number(countEl.dataset.last) || 0)) {
                countEl.classList.remove("bump");
                void countEl.offsetWidth;
                countEl.classList.add("bump");
            }
            countEl.dataset.last = String(totalQty);
        }
        if (subEl) { subEl.innerText = `${subtotal} ج.م`; pulseSubtleHighlight(subEl); }
        if (disEl) { disEl.innerText = `${discount} ج.م`; pulseSubtleHighlight(disEl); }
        if (shipEl) { shipEl.innerText = isFreeShip && subtotal > 0 ? "مجاني" : `${shipping} ج.م`; pulseSubtleHighlight(shipEl); }
        if (totalEl) { totalEl.innerText = `${finalTotal} ج.م`; pulseSubtleHighlight(totalEl); }
        if (!container) return;

        if (State.cart.length === 0) {
            container.innerHTML = '<p class="text-muted" style="text-align:center; margin-top:2rem;">السلة فارغة حالياً.</p>';
            return;
        }

        container.innerHTML = State.cart.map((item, idx) => `
            <div class="cart-item">
                <img src="${esc(safeUrl(item.img))}" alt="${esc(item.title)}" width="58" height="58" loading="lazy" onerror="this.onerror=null;this.src=this.src.replace(/\.png\.png$/,'.png');">
                <div style="flex:1;">
                    <div style="font-weight:800;font-size:0.9rem;">${esc(item.title)}</div>
                    <div class="text-muted" style="font-size:0.8rem;">المقاس: ${esc(item.size)} | ${esc(item.price)} ج.م</div>
                    <div class="qty-row">
                        <button type="button" class="qty-btn" onclick="Cart.changeQty(${idx}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button type="button" class="qty-btn" onclick="Cart.changeQty(${idx}, 1)">+</button>
                        <button type="button" onclick="Cart.remove(${idx})" style="color:#facc15; font-size:0.78rem; margin-right:auto;">حذف</button>
                    </div>
                </div>
                <div class="text-primary" style="font-weight:900;">${esc(Number(item.price) * Number(item.qty))} ج.م</div>
            </div>`).join("") + (window.CrossSell ? CrossSell.markup() : "");
    },
    checkoutWhatsApp: () => {
        if (State.cart.length === 0) return UI.showToast("السلة فارغة! أضف منتجاً أولاً.");
        const name = document.getElementById("orderName").value.trim(),
              phone = document.getElementById("orderPhone").value.trim(),
              gov = document.getElementById("orderGov").value,
              address = document.getElementById("orderAddress").value.trim();
        if (!name || !phone || !address) return UI.showToast("يرجى إدخال الاسم ورقم الموبايل والعنوان.");
        /* راجع الرقم قبل ما الطلب يتبعت: رقم غلط = طلب تايه */
        const phoneClean = phone.replace(/[\s-]/g, "");
        if (!/^01\d{9}$/.test(phoneClean)) return UI.showToast("راجع رقم الموبايل — لازم يبدأ بـ 01 ويكون 11 رقم.");

        const subtotal = State.cart.reduce((s, i) => s + i.price * i.qty, 0);
        const discount = Math.round(subtotal * State.promoRate);
        const isFreeShip = subtotal >= FREE_SHIPPING_THRESHOLD;
        const shipping = isFreeShip ? 0 : (SHIPPING_RATES[gov] ?? 60);
        const total = Math.max(0, subtotal - discount + shipping);
        let orderId = "";
        for (let tries = 0; tries < 20; tries++) {
            const candidate = `EXO-${Math.floor(100000 + Math.random() * 900000)}`;
            if (!State.orders.some((o) => o && o.id === candidate)) { orderId = candidate; break; }
        }
        if (!orderId) orderId = `EXO-${Date.now().toString().slice(-6)}`;

        const orderNote = window.V5OrderNote ? V5OrderNote.value() : "";
        State.orders.unshift({
            id: orderId,
            name: name,
            phone: phoneClean,
            gov: gov,
            total: total,
            step: 1,
            statusText: "تم تأكيد الطلب وجاري التجهيز",
            date: new Date().toLocaleDateString("ar-EG", { day: "2-digit", month: "short", year: "numeric" }),
            note: orderNote,
            /* بنحفظ القطع عشان «اطلب تاني» يشتغل بعدين */
            items: State.cart.map((item) => ({ id: item.id, title: item.title, size: item.size, qty: item.qty, price: item.price }))
        });
        localStorage.setItem("exodia_orders", JSON.stringify(State.orders.slice(0, 20)));
        Analytics.trackCheckout();
        UI.updateDashboard();

        let message = `*طلب جديد - EXODIA HUB*\nرقم التتبع: *${orderId}*\n\nالاسم: ${name}\nالموبايل: ${phone}\nالمحافظة: ${gov}\nالعنوان: ${address}\n\nالمنتجات:\n`;
        State.cart.forEach((item, index) => { message += `${index + 1}. ${item.title} (${item.size}) × ${item.qty} = ${item.price * item.qty} ج.م\n`; });
        message += `\nالمنتجات: ${subtotal} ج.م`;
        if (discount > 0) message += `\nالخصم (${State.promoCode}): -${discount} ج.م`;
        message += `\nالشحن: ${isFreeShip ? "مجاني" : shipping + " ج.م"}`;
        message += `\nطريقة الدفع: ${(window.ExoPay ? ExoPay.summary() : "الدفع عند الاستلام (كاش)")}`;
        if (orderNote) message += `\nملاحظات: ${orderNote}`;
        message += `\n*الإجمالي النهائي: ${total} ج.م*`;

        const waUrl = `https://wa.me/${BRAND_WHATSAPP}?text=${encodeURIComponent(message)}`;
        const win = window.open(waUrl, "_blank", "noopener");
        if (!win) window.location.href = waUrl;
    }
};

/* ============================================================
   عدّاد نزول الـ DROP — التاريخ في الثابت DROP_DATE فوق
   ============================================================ */
const Countdown = {
    start() {
        const box = document.getElementById("dropCountdown");
        if (!box) return;
        const target = new Date(DROP_DATE).getTime();
        const label = document.getElementById("dropCountdownLabel");
        const cells = box.querySelectorAll("[data-cd]");
        const tick = () => {
            const left = target - Date.now();
            if (!isFinite(target) || left <= 0) {
                cells.forEach((el) => { el.textContent = "00"; });
                if (label) label.textContent = "الـ DROP نزل — اطلب دلوقتي";
                clearInterval(timer);
                return;
            }
            const total = Math.floor(left / 1000);
            const parts = {
                d: Math.floor(total / 86400),
                h: Math.floor((total % 86400) / 3600),
                m: Math.floor((total % 3600) / 60),
                s: total % 60
            };
            cells.forEach((el) => {
                const v = parts[el.getAttribute("data-cd")];
                el.textContent = String(v === undefined ? 0 : v).padStart(2, "0");
            });
        };
        tick();
        const timer = setInterval(tick, 1000);
    }
};

/* ============================================================
   شريط «تسوق الآن» الثابت تحت على الموبايل — بيختفي لما تطلع لفوق
   ============================================================ */
const StickyCTA = {
    init() {
        const bar = document.getElementById("mobileCta");
        if (!bar) return;
        let lastY = window.scrollY || 0;
        let raf = 0;
        const update = () => {
            raf = 0;
            const y = window.scrollY || 0;
            const goingUp = y < lastY - 2;
            bar.classList.toggle("is-hidden", goingUp && y > 180);
            lastY = y;
        };
        window.addEventListener("scroll", () => {
            if (!raf) raf = requestAnimationFrame(update);
        }, { passive: true });
    }
};

/* ============================================================
   بارالاكس خفيف على صورة الهيرو — transform بس، ومقفول على الموبايل
   والأجهزة الضعيفة ولو المستخدم طالب تقليل الحركة
   ============================================================ */
const HeroParallax = {
    init() {
        const bg = document.querySelector(".hero-bg");
        if (!bg) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (window.innerWidth < 768 || perfTier() === "low") return;
        let raf = 0;
        const apply = () => {
            raf = 0;
            const y = Math.min(window.scrollY || 0, 700) * 0.12;
            bg.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        };
        window.addEventListener("scroll", () => {
            if (!raf) raf = requestAnimationFrame(apply);
        }, { passive: true });
    }
};

/* ============================================================
   شريط تقدم السكرول — خط أصفر رفيع فوق
   ============================================================ */
const ScrollProgress = {
    init() {
        const bar = document.getElementById("scrollProgress");
        if (!bar) return;
        let raf = 0;
        const apply = () => {
            raf = 0;
            const doc = document.documentElement;
            const max = doc.scrollHeight - window.innerHeight;
            const y = window.scrollY || doc.scrollTop || 0;
            const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
            bar.style.transform = `scaleX(${p.toFixed(4)})`;
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(apply);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        apply();
    }
};

/* ============================================================
   ووترمارك اللوجو الكبير — بيتحرك ببطء مع السكرول (بارالاكس خفيف)
   ============================================================ */
const LogoWatermark = {
    init() {
        const layers = Array.prototype.slice.call(document.querySelectorAll(".sect-watermark"));
        if (!layers.length) return;
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let raf = 0;
        const apply = () => {
            raf = 0;
            const vh = window.innerHeight;
            layers.forEach((layer) => {
                const img = layer.firstElementChild;
                if (!img) return;
                const rect = layer.getBoundingClientRect();
                if (rect.bottom < -160 || rect.top > vh + 160) return;   // برّه الشاشة: مفيش شغل
                const factor = parseFloat(layer.getAttribute("data-parallax")) || 0.07;
                const mid = rect.top + rect.height / 2 - vh / 2;
                img.style.transform = `translate3d(0, ${(-mid * factor).toFixed(1)}px, 0)`;
            });
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(apply);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        apply();
    }
};

/* ============================================================
   فيديو الهيرو — بيتحمّل بس لو HERO_VIDEO_SRC مليانة في أول index.html
   وفاضية = صورة الجاكيت + حركة Ken Burns، من غير أي تحميل زيادة
   ============================================================ */
const HeroVideo = {
    init() {
        const video = document.getElementById("heroVideo");
        const hero = document.getElementById("top");
        if (!video || !hero) return;

        const src = typeof HERO_VIDEO_SRC === "string" ? HERO_VIDEO_SRC.trim() : "";
        if (!src) return;                                                                    // مفيش فيديو: الصورة شغالة
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // تقليل الحركة = صورة ثابتة

        const attach = () => {
            video.muted = true;                 // مفيش صوت أوتوماتيك، أبدًا
            video.setAttribute("muted", "");
            video.playsInline = true;
            video.loop = true;
            if (typeof HERO_POSTER_SRC === "string" && HERO_POSTER_SRC.trim()) {
                video.poster = HERO_POSTER_SRC.trim();
            }

            const reveal = () => {
                hero.classList.add("has-video");
                video.classList.add("is-on");
            };
            video.addEventListener("loadeddata", reveal, { once: true });
            video.addEventListener("playing", reveal, { once: true });
            video.addEventListener("error", () => {           // الفيديو مشتغلش: نرجع للصورة
                hero.classList.remove("has-video");
                video.classList.remove("is-on");
                video.removeAttribute("src");
            }, { once: true });

            video.src = src;
            const playing = video.play();
            if (playing && typeof playing.catch === "function") {
                playing.catch(() => {});                        // المتصفح رفض التشغيل التلقائي: الصورة تفضل ظاهرة
            }
        };

        /* مش بنحمّل الفيديو قبل ما الصفحة تخلص رسم، عشان ما يزاحمش أول شكل */
        if (document.readyState === "complete") {
            setTimeout(attach, 350);
        } else {
            window.addEventListener("load", () => setTimeout(attach, 350), { once: true });
        }
    }
};

/* ============================================================
   القطع القادمة — العدّاد وزرار «ذكّرني» (واتساب)
   البيانات كلها من UPCOMING_DROPS فوق، والـ HTML بيتولد لوحده
   ============================================================ */
const Drops = {
    AR_MONTHS: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
    timer: null,

    formatDate(value) {
        const d = new Date(value);
        if (!value || isNaN(d.getTime())) return "التاريخ بيتحدد";
        const hours = d.getHours();
        const h12 = hours % 12 === 0 ? 12 : hours % 12;
        const mm = String(d.getMinutes()).padStart(2, "0");
        return `${d.getDate()} ${this.AR_MONTHS[d.getMonth()]} ${d.getFullYear()} · ${h12}:${mm} ${hours < 12 ? "ص" : "م"}`;
    },

    reminderUrl(item) {
        const text = `عايز أفكرني بنزول: ${item.name}\nالتاريخ: ${this.formatDate(item.date)}\nمن موقع EXODIA HUB`;
        return `https://wa.me/${BRAND_WHATSAPP}?text=${encodeURIComponent(text)}`;
    },

    cardMarkup(item, index) {
        const num = String(index + 1).padStart(2, "0");
        return `
      <article class="drop-card" data-drop="${index}">
        <div class="drop-card-top">
          <span class="label label-y">${item.drop || "قريبًا"}</span>
          <span class="drop-card-num display" aria-hidden="true">${num}</span>
        </div>
        <h3 class="drop-card-title">${item.name}</h3>
        <p class="drop-card-note">${item.note || ""}</p>
        <p class="drop-card-date">${this.formatDate(item.date)}</p>
        <div class="drop-cells" data-cells>
          <div class="drop-cell"><strong data-cd="d">00</strong><span>يوم</span></div>
          <div class="drop-cell"><strong data-cd="h">00</strong><span>ساعة</span></div>
          <div class="drop-cell"><strong data-cd="m">00</strong><span>دقيقة</span></div>
          <div class="drop-cell"><strong data-cd="s">00</strong><span>ثانية</span></div>
        </div>
        <span class="drop-live-badge" hidden>متاح الآن</span>
        <a class="drop-remind" data-remind href="${this.reminderUrl(item)}" target="_blank" rel="noopener">
          <svg class="ic" aria-hidden="true"><use href="#i-whatsapp"/></svg>
          <span>ذكّرني</span>
        </a>
      </article>`;
    },

    render() {
        const grid = document.getElementById("dropsGrid");
        if (!grid) return;
        if (!Array.isArray(UPCOMING_DROPS)) return;
        grid.innerHTML = UPCOMING_DROPS.map((item, i) => this.cardMarkup(item, i)).join("");
    },

    /* التاريخ عدّى: الكارت بيتحول لـ «متاح الآن» وبيوّدي على المتجر */
    markLive(card) {
        if (card.dataset.live === "1") return;
        card.dataset.live = "1";
        card.classList.add("is-live");
        const cells = card.querySelector("[data-cells]");
        if (cells) cells.remove();
        const badge = card.querySelector(".drop-live-badge");
        if (badge) badge.hidden = false;
        const btn = card.querySelector("[data-remind]");
        if (btn) {
            btn.setAttribute("href", "#shop");
            btn.removeAttribute("target");
            btn.removeAttribute("rel");
            btn.innerHTML = `<svg class="ic" aria-hidden="true"><use href="#i-bag"/></svg><span>شوف القطعة</span>`;
            btn.onclick = (e) => {
                e.preventDefault();
                Router.navigate("home");
                scrollToSection("shop");
            };
        }
    },

    tick() {
        const cards = document.querySelectorAll("#dropsGrid .drop-card");
        if (!cards.length) return;
        let allDone = true;
        cards.forEach((card) => {
            const item = UPCOMING_DROPS[Number(card.dataset.drop)];
            if (!item) return;
            const target = new Date(item.date).getTime();
            const left = target - Date.now();
            if (!isFinite(target) || left <= 0) {
                this.markLive(card);
                return;
            }
            allDone = false;
            const total = Math.floor(left / 1000);
            const parts = {
                d: Math.floor(total / 86400),
                h: Math.floor((total % 86400) / 3600),
                m: Math.floor((total % 3600) / 60),
                s: total % 60
            };
            card.querySelectorAll("[data-cd]").forEach((el) => {
                const v = parts[el.getAttribute("data-cd")];
                el.textContent = String(v === undefined ? 0 : v).padStart(2, "0");
            });
        });
        if (allDone && this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    },

    start() {
        if (!document.getElementById("dropsGrid")) return;
        this.render();
        this.tick();
        this.timer = setInterval(() => {
            if (document.hidden) return;
            this.tick();
        }, 1000);
    }
};

/* ============================================================
   تكبير صورة المنتج باللمس + قفل النوافذ بزر Escape
   ============================================================ */
function bindImageZoom() {
    document.addEventListener("click", (e) => {
        const img = e.target.closest && e.target.closest("#productGrid .product-image img");
        if (img) UI.openImageZoom(img.getAttribute("data-zoom") || img.currentSrc || img.src);
    });
    const overlay = document.getElementById("imgZoom");
    if (overlay) overlay.addEventListener("click", () => UI.closeImageZoom());
}

function bindEscape() {
    document.addEventListener("keydown", (e) => {
        if (e.key !== "Escape") return;
        UI.closeImageZoom();
        UI.closeModal("authModal");
        UI.closeModal("sizeGuideModal");
        UI.closeModal("dropModal");
        Cart.toggle(false);
        const wish = document.getElementById("wishModal");
        if (wish) wish.remove();
        const gallery = document.getElementById("productGalleryModal");
        if (gallery) gallery.remove();
    });
}

/* كل خطوة بتتنفذ لوحدها: لو واحدة وقعت مش بتوقّع الموقع كله */
function boot(name, fn) {
    try {
        fn();
    } catch (e) {
        console.error("[EXODIA HUB] " + name, e);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    boot("analytics", () => Analytics.trackVisit());
    boot("wishBadge", () => UI.updateWishBadge());
    boot("store", () => Store.render());
    boot("fit", () => FitCalc.update());
    boot("cart", () => Cart.updateUI());
    boot("dashboard", () => UI.updateDashboard());
    boot("prefill", () => UI.prefillCustomerInputs());
    boot("liveproof", () => LiveProof.start());
    boot("drops", () => Drops.start());
    boot("motion", () => MotionSystem.init());
    boot("countdown", () => Countdown.start());
    boot("herovideo", () => HeroVideo.init());
    boot("sticky", () => StickyCTA.init());
    boot("parallax", () => HeroParallax.init());
    boot("progress", () => ScrollProgress.init());
    boot("watermark", () => LogoWatermark.init());
    boot("zoom", () => bindImageZoom());
    boot("escape", () => bindEscape());

    const regForm = document.getElementById("registerForm");
    if (regForm) regForm.addEventListener("submit", Auth.handleRegister);
});

/* شاشة الدخول: بتقفل بنفسها بالـCSS، وهنا بس بنشيلها من الـDOM */
function hidePreloader() {
    const preloader = document.getElementById("preloader");
    if (!preloader) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || document.documentElement.classList.contains("intro-skip")) {
        if (preloader.parentNode) preloader.remove();
        return;
    }
    // الانترو طوله ~١.٣ ثانية؛ ده مجرد تنظيف بعد ما يخلص
    setTimeout(() => {
        if (preloader.parentNode) preloader.remove();
    }, 1300);
}
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(hidePreloader, 220));
} else {
    setTimeout(hidePreloader, 220);
}
window.addEventListener("load", () => setTimeout(hidePreloader, 100));


/* ============================================================
   V5 — طبقة الإمكانيات الجديدة (كلها فوق نفس الملفات، مفيش مكتبات)
   ١) Toast موحّد              ٢) فلترة وسورت في المتجر
   ٣) كارت القطعة السريع        ٤) لوحة الأوامر Ctrl/⌘ + K
   ٥) شوفتها قبل كده           ٦) أرقامك على الجهاز
   ٧) اطلب تاني من الحساب       ٨) كمّل اللوك في السلة
   ٩) لفوق / تثبيت الموقع / أوفلاين
   ============================================================ */
(function () {
    "use strict";

    if (window.__EXODIA_V5__) return;
    window.__EXODIA_V5__ = true;

    var SIZES = ["S", "M", "L", "XL"];
    var LS_RECENT = "exodia_recent_views";
    var LS_NOTE = "exodia_order_note";

    function reduceMotion() {
        return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }

    function money(n) {
        return String(Number(n) || 0) + " ج.م";
    }

    function copyText(text) {
        var value = String(text || "");
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(value).then(function () { return true; }).catch(function () { return false; });
        }
        try {
            var ta = document.createElement("textarea");
            ta.value = value;
            ta.setAttribute("readonly", "");
            ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
            document.body.appendChild(ta);
            ta.select();
            var ok = document.execCommand("copy");
            ta.remove();
            return Promise.resolve(ok);
        } catch (e) {
            return Promise.resolve(false);
        }
    }

    /* ============================================================
       ١) التوست — كل الرسائل القصيرة بقت من هنا (شكل واحد)
       ============================================================ */
    var Toast = {
        stack: null,
        getStack: function () {
            if (!this.stack || !document.body.contains(this.stack)) {
                this.stack = document.getElementById("toastStack");
            }
            return this.stack;
        },
        show: function (msg, opts) {
            opts = opts || {};
            var stack = this.getStack();
            if (!stack) return null;
            var el = document.createElement("div");
            el.className = "toast";
            el.setAttribute("role", "status");
            var text = document.createElement("span");
            text.className = "toast__msg";
            text.textContent = String(msg === undefined || msg === null ? "" : msg);
            el.appendChild(text);
            var timer = 0;
            function close() {
                if (!el.parentNode) return;
                clearTimeout(timer);
                el.classList.add("out");
                setTimeout(function () { if (el.parentNode) el.remove(); }, 240);
            }
            if (opts.actionLabel && typeof opts.onAction === "function") {
                var btn = document.createElement("button");
                btn.type = "button";
                btn.className = "toast__action";
                btn.textContent = opts.actionLabel;
                btn.addEventListener("click", function () {
                    try { opts.onAction(); } finally { close(); }
                });
                el.appendChild(btn);
            }
            stack.appendChild(el);
            while (stack.children.length > 3) stack.removeChild(stack.firstElementChild);
            timer = setTimeout(close, opts.duration || 3200);
            return el;
        }
    };
    window.Toast = Toast;

    /* ============================================================
       ٢) فلترة المتجر: سعر + مقاس + ترتيب + عدد النتائج
       ============================================================ */
    var ShopUI = {
        priceCap: 0,
        max: null,
        size: "",
        sort: "default",
        ready: false,

        init: function () {
            this.priceCap = ProductsDB.reduce(function (top, p) {
                var v = Number(p.price) || 0;
                return v > top ? v : top;
            }, 0);
            if (!this.priceCap) this.priceCap = 1500;

            var slider = document.getElementById("advPrice");
            if (slider) {
                slider.max = String(this.priceCap);
                slider.value = String(this.priceCap);
                slider.step = "50";
            }
            var chips = document.getElementById("advSizes");
            if (chips) {
                chips.innerHTML = SIZES.map(function (s) {
                    return '<button type="button" class="size-chip" data-size="' + s + '" onclick="ShopUI.setSize(\'' + s + '\')">' + s + "</button>";
                }).join("");
            }
            var sort = document.getElementById("shopSort");
            if (sort) sort.value = this.sort;
            this.ready = true;
            this.paint();
        },

        paint: function () {
            var val = document.getElementById("advPriceVal");
            if (val) val.textContent = this.max === null ? "كل الأسعار" : "لحد " + this.max + " ج.م";
            var slider = document.getElementById("advPrice");
            if (slider && this.max !== null) slider.value = String(this.max);
            document.querySelectorAll("#advSizes .size-chip").forEach(function (chip) {
                chip.classList.toggle("active", chip.getAttribute("data-size") === ShopUI.size);
                chip.setAttribute("aria-pressed", chip.getAttribute("data-size") === ShopUI.size ? "true" : "false");
            });
        },

        toggle: function () {
            var panel = document.getElementById("advPanel");
            var btn = document.getElementById("advToggle");
            if (!panel || !btn) return;
            var open = panel.hasAttribute("hidden");
            if (open) panel.removeAttribute("hidden"); else panel.setAttribute("hidden", "");
            btn.setAttribute("aria-expanded", open ? "true" : "false");
        },

        setMax: function (value) {
            var v = Number(value);
            this.max = !v || v >= this.priceCap ? null : v;
            this.paint();
            Store.render();
        },

        setSize: function (size) {
            this.size = this.size === size ? "" : size;
            this.paint();
            Store.render();
        },

        setSort: function (value) {
            this.sort = value || "default";
            Store.render();
        },

        reset: function () {
            this.max = null;
            this.size = "";
            this.sort = "default";
            State.currentFilter = "all";
            State.searchQuery = "";
            var search = document.getElementById("searchInput");
            if (search) search.value = "";
            var sort = document.getElementById("shopSort");
            if (sort) sort.value = "default";
            document.querySelectorAll(".filter-btn").forEach(function (b, i) {
                b.classList.toggle("active", i === 0);
            });
            this.paint();
            Store.render();
            Toast.show("اتمسحت الفلاتر");
        },

        matches: function (p) {
            if (State.currentFilter !== "all" && p.season !== State.currentFilter) return false;
            if (State.searchQuery && String(p.title || "").toLowerCase().indexOf(State.searchQuery) === -1) return false;
            if (this.max !== null && (Number(p.price) || 0) > this.max) return false;
            if (this.size && Array.isArray(p.soldOut) && p.soldOut.indexOf(this.size) > -1) return false;
            return true;
        },

        sortItems: function (items) {
            var copy = items.slice();
            if (this.sort === "price-asc") return copy.sort(function (a, b) { return (Number(a.price) || 0) - (Number(b.price) || 0); });
            if (this.sort === "price-desc") return copy.sort(function (a, b) { return (Number(b.price) || 0) - (Number(a.price) || 0); });
            if (this.sort === "name") return copy.sort(function (a, b) { return String(a.title).localeCompare(String(b.title), "ar"); });
            return copy;
        }
    };
    window.ShopUI = ShopUI;

    /* ---------- كارت المنتج (نسخة V5: عنوان بيفتح المعاينة + مقاسات مخلّصة) ---------- */
    function cardMarkup(p) {
        var pid = Number(p.id);
        var chosenSize = State.selectedSizes[p.id] || "L";
        var isWished = State.wishlist.indexOf(p.id) > -1;
        var imgUrl = esc(safeUrl(p.img));
        var soldOut = Array.isArray(p.soldOut) ? p.soldOut : [];
        return '' +
            '<div class="product-card" data-pid="' + pid + '">' +
                '<div class="product-image">' +
                    '<img src="' + imgUrl + '" alt="' + esc(p.title) + '" loading="lazy" data-zoom="' + imgUrl + '" width="600" height="800" onerror="this.onerror=null;this.src=this.src.replace(/\\.png\\.png$/,\'.png\');">' +
                    '<span class="season-badge">' + esc(p.seasonLabel || "") + '</span>' +
                    (p.lowStockText ? '<span class="low-stock-badge">' + esc(p.lowStockText) + "</span>" : "") +
                    '<button type="button" class="wish-floating-btn ' + (isWished ? "active" : "") + '" onclick="UI.toggleWishlist(' + pid + ')" aria-label="المفضلة">' +
                        '<svg class="ic" aria-hidden="true"><use href="#i-heart' + (isWished ? "-solid" : "") + '"/></svg>' +
                    "</button>" +
                "</div>" +
                '<div class="product-info">' +
                    "<div>" +
                        '<div class="product-code">EXO-00' + pid + "</div>" +
                        '<h3 class="product-title product-title--link" onclick="QuickView.open(' + pid + ')">' + esc(p.title) + "</h3>" +
                        '<div class="product-price">' + esc(p.price) + " ج.م</div>" +
                        '<div class="active-size-label">المقاس: <strong>' + esc(chosenSize) + "</strong></div>" +
                        '<div class="sizes">' +
                            SIZES.map(function (s) {
                                var off = soldOut.indexOf(s) > -1;
                                return '<button type="button" class="size-btn ' + (chosenSize === s ? "selected" : "") + (off ? " is-off" : "") + '"' +
                                    (off ? " disabled title=\"المقاس ده خلص\"" : "") +
                                    ' onclick="Store.selectSize(' + pid + ', \'' + s + '\')" aria-pressed="' + (chosenSize === s) + '">' + s + "</button>";
                            }).join("") +
                        "</div>" +
                    "</div>" +
                    '<div class="card-btns">' +
                        '<button type="button" class="btn-add-cart" onclick="Cart.add(' + pid + ')">أضف للسلة</button>' +
                        '<button type="button" class="btn-eye" onclick="QuickView.open(' + pid + ')" title="معاينة سريعة" aria-label="معاينة سريعة"><svg class="ic" aria-hidden="true"><use href="#i-eye"/></svg></button>' +
                    "</div>" +
                "</div>" +
            "</div>";
    }


    /* أقسام المتجر: كل منتج بيتحط في قسمه لوحده من غير أي تعديل تاني */
    var CATS = [
        { key: "jackets", label: "جواكت" },
        { key: "hoodies", label: "هودي" },
        { key: "tees", label: "تيشيرتات" },
        { key: "pants", label: "بناطيل" },
        { key: "other", label: "قطع تانية" }
    ];
    function guessCat(title) {
        var t = String(title || "");
        if (/جاكيت|جاكت|معطف|jacket|coat/i.test(t)) return "jackets";
        if (/هودي|هودى|سويت|hoodie|sweat/i.test(t)) return "hoodies";
        if (/تيشيرت|تيشرت|قميص|تي\s*شيرت|tee|t-shirt|shirt/i.test(t)) return "tees";
        if (/بنطلون|بانتالون|كارجو|شورت|pants|trouser|cargo|short/i.test(t)) return "pants";
        return "other";
    }
    function catOf(p) {
        var k = p && p.cat ? String(p.cat) : "";
        for (var i = 0; i < CATS.length; i++) if (CATS[i].key === k) return k;
        return guessCat(p && p.title);
    }
    window.guessCat = guessCat;
    window.catOf = catOf;
    Store.render = function () {
        var grid = document.getElementById("productGrid");
        if (!grid) return;
        var items = ProductsDB.filter(function (p) { return ShopUI.matches(p); });
        items = ShopUI.sortItems(items);

        if (items.length) {
            var groups = {};
            items.forEach(function (p) {
                var k = catOf(p);
                (groups[k] = groups[k] || []).push(p);
            });
            grid.innerHTML = CATS.filter(function (c) { return groups[c.key] && groups[c.key].length; }).map(function (c) {
                var list = groups[c.key];
                return '<div class="shop-group-head" style="grid-column:1/-1">' +
                        '<span class="label label-y">' + esc(c.label) + '</span>' +
                        '<span class="shop-group-count">' + list.length + ' قطعة</span>' +
                    '</div>' +
                    list.map(cardMarkup).join("");
            }).join("");
        } else {
            grid.innerHTML = '<div class="shop-empty"><strong>مفيش قطعة بالفلتر ده</strong>جرّب تشيل الفلتر أو تكتب اسم تاني.</div>';
        }

        var count = document.getElementById("shopCount");
        if (count) {
            count.innerHTML = "ظهر <b>" + items.length + "</b> من " + ProductsDB.length;
        }
        if (typeof MotionSystem !== "undefined" && MotionSystem.observeTargets) MotionSystem.observeTargets();
    };

    /* ============================================================
       ٣) كارت القطعة السريع (Quick View)
       ============================================================ */
    var QuickView = {
        el: null,
        product: null,
        imgIndex: 0,
        lastFocus: null,

        box: function () {
            if (!this.el || !document.body.contains(this.el)) this.el = document.getElementById("quickView");
            return this.el;
        },

        open: function (id) {
            var p = ProductsDB.find(function (x) { return Number(x.id) === Number(id); });
            var box = this.box();
            if (!p || !box) return;
            this.product = p;
            this.imgIndex = 0;
            this.lastFocus = document.activeElement;
            try { Analytics.trackView(p.id); } catch (e) {}
            RecentlyViewed.push(p.id);
            this.render();
            box.classList.add("open");
            box.setAttribute("aria-hidden", "false");
            document.body.classList.add("overlay-open");
            var closeBtn = box.querySelector(".qv__close");
            if (closeBtn) {
                try { closeBtn.focus({ preventScroll: true }); } catch (e) { closeBtn.focus(); }
            }
        },

        close: function () {
            var box = this.box();
            if (!box || !box.classList.contains("open")) return;
            box.classList.remove("open");
            box.setAttribute("aria-hidden", "true");
            document.body.classList.remove("overlay-open");
            this.product = null;
            if (this.lastFocus && this.lastFocus.focus) {
                try { this.lastFocus.focus({ preventScroll: true }); } catch (e) {}
            }
        },

        images: function () {
            var p = this.product;
            if (!p) return [];
            var list = Array.isArray(p.gallery) && p.gallery.length ? p.gallery.slice() : [p.img];
            return list.filter(Boolean);
        },

        render: function () {
            var box = this.box();
            var p = this.product;
            if (!box || !p) return;
            var images = this.images();
            var chosen = State.selectedSizes[p.id] || "L";
            var soldOut = Array.isArray(p.soldOut) ? p.soldOut : [];
            var isWished = State.wishlist.indexOf(p.id) > -1;
            var mainSrc = esc(safeUrl(images[this.imgIndex] || p.img));

            var panel = box.querySelector(".qv__panel");
            if (!panel) return;

            panel.innerHTML = '' +
                '<button type="button" class="qv__close" data-qv-close aria-label="إغلاق"><svg class="ic" aria-hidden="true"><use href="#i-xmark"/></svg></button>' +
                '<div class="qv__grid">' +
                    '<div class="qv__media">' +
                        '<img class="qv__img" id="qvImg" src="' + mainSrc + '" alt="' + esc(p.title) + '" data-zoom="' + mainSrc + '" onerror="this.onerror=null;this.src=this.src.replace(/\\.png\\.png$/,\'.png\');">' +
                        (images.length > 1
                            ? '<div class="qv__thumbs">' + images.map(function (src, i) {
                                return '<button type="button" class="qv__thumb ' + (i === QuickView.imgIndex ? "active" : "") + '" data-qv-img="' + i + '" aria-label="صورة ' + (i + 1) + '"><img src="' + esc(safeUrl(src)) + '" alt="" loading="lazy"></button>';
                            }).join("") + "</div>"
                            : "") +
                    "</div>" +
                    '<div class="qv__info">' +
                        '<span class="label label-y qv__code">EXO-00' + Number(p.id) + " · " + esc(p.seasonLabel || "") + "</span>" +
                        '<h3 class="qv__title" id="qvTitle">' + esc(p.title) + "</h3>" +
                        '<div class="qv__price">' + money(p.price) + "</div>" +
                        '<p class="qv__desc">' + esc(p.desc || "") + "</p>" +
                        (p.lowStockText ? '<span class="qv__stock"><svg class="ic" aria-hidden="true"><use href="#i-bolt"/></svg>' + esc(p.lowStockText) + "</span>" : "") +
                        '<div class="qv__label"><span class="label label-dim">المقاس</span>' +
                            '<button type="button" class="qv__link qv__link--inline" onclick="UI.openModal(\'sizeGuideModal\')">جدول المقاسات</button>' +
                        "</div>" +
                        '<div class="qv__sizes">' +
                            SIZES.map(function (s) {
                                var off = soldOut.indexOf(s) > -1;
                                return '<button type="button" class="size-btn ' + (chosen === s ? "selected" : "") + (off ? " is-off" : "") + '"' +
                                    (off ? " disabled" : "") +
                                    ' onclick="QuickView.pickSize(\'' + s + '\')" aria-pressed="' + (chosen === s) + '">' + s + "</button>";
                            }).join("") +
                        "</div>" +
                        '<div class="qv__actions">' +
                            '<button type="button" class="btn-primary" onclick="QuickView.add()">أضف للسلة — ' + esc(p.price) + " ج.م</button>" +
                            '<button type="button" class="qv__icon ' + (isWished ? "active" : "") + '" onclick="QuickView.wish()" aria-label="المفضلة"><svg class="ic" aria-hidden="true"><use href="#i-heart' + (isWished ? "-solid" : "") + '"/></svg></button>' +
                            '<button type="button" class="qv__icon" onclick="QuickView.share()" aria-label="شارك القطعة"><svg class="ic" aria-hidden="true"><use href="#i-share"/></svg></button>' +
                            '<button type="button" class="qv__icon qv__tryon" onclick="QuickView.tryOn()" aria-label="قيسها على المانيكان" title="قيسها على المانيكان"><svg class="ic" aria-hidden="true"><use href="#i-user"/></svg></button>' +
                        "</div>" +
                    "</div>" +
                "</div>";

            var closeTargets = panel.querySelectorAll("[data-qv-close]");
            Array.prototype.forEach.call(closeTargets, function (node) {
                node.addEventListener("click", function () { QuickView.close(); });
            });
            var thumbs = panel.querySelectorAll("[data-qv-img]");
            Array.prototype.forEach.call(thumbs, function (node) {
                node.addEventListener("click", function () {
                    QuickView.imgIndex = Number(node.getAttribute("data-qv-img")) || 0;
                    QuickView.render();
                });
            });
            var img = panel.querySelector("#qvImg");
            if (img) {
                img.addEventListener("click", function () {
                    UI.openImageZoom(img.getAttribute("data-zoom") || img.src);
                });
            }
        },

        pickSize: function (size) {
            if (!this.product) return;
            State.selectedSizes[this.product.id] = size;
            this.render();
            Store.render();
        },

        add: function () {
            if (!this.product) return;
            var id = this.product.id;
            Cart.add(id);
            this.close();
            Cart.toggle(true);
        },

        tryOn: function () {
            if (!this.product) return;
            var id = this.product.id;
            this.close();
            if (window.TryOn) TryOn.open(id);
        },

        wish: function () {
            if (!this.product) return;
            UI.toggleWishlist(this.product.id);
            this.render();
        },

        share: function () {
            var p = this.product;
            if (!p) return;
            var data = {
                title: p.title,
                text: p.title + " — " + money(p.price) + " · EXODIA HUB",
                url: window.location.href
            };
            if (navigator.share) {
                navigator.share(data).catch(function () {});
                return;
            }
            copyText(data.url).then(function (ok) {
                Toast.show(ok ? "اتنسخ لينك الموقع — ابعته لأي حد" : "مش قادر أنسخ اللينك على المتصفح ده");
            });
        }
    };
    window.QuickView = QuickView;

    /* ============================================================
       ٤) لوحة الأوامر — Ctrl/⌘ + K
       ============================================================ */
    var Palette = {
        el: null,
        items: [],
        all: null,
        idx: 0,
        lastFocus: null,

        box: function () {
            if (!this.el || !document.body.contains(this.el)) this.el = document.getElementById("palette");
            return this.el;
        },

        build: function () {
            var actions = [
                { label: "افتح السلة", hint: "إجراء", icon: "#i-bag", run: function () { Router.navigate("home"); Cart.toggle(true); } },
                { label: "المفضلة", hint: "إجراء", icon: "#i-heart", run: function () { UI.openWishlistModal(); } },
                { label: "اعرف مقاسك", hint: "قسم", icon: "#i-ruler", run: function () { Router.navigate("home"); scrollToSection("fit"); } },
                { label: "تتبع شحنتك", hint: "قسم", icon: "#i-truck", run: function () { Router.navigate("home"); scrollToSection("track"); } },
                { label: "القطع القادمة", hint: "قسم", icon: "#i-bolt", run: function () { Router.navigate("home"); scrollToSection("drops"); } },
                { label: "المتجر", hint: "قسم", icon: "#i-box", run: function () { Router.navigate("home"); scrollToSection("shop"); } },
                { label: "الأسئلة الشائعة", hint: "قسم", icon: "#i-check", run: function () { Router.navigate("home"); scrollToSection("faq"); } },
                { label: "حسابي", hint: "قسم", icon: "#i-user", run: function () { Router.navigate("dashboard"); } },
                { label: "اتكلم معانا على واتساب", hint: "واتساب", icon: "#i-whatsapp", run: function () { window.open("https://wa.me/" + BRAND_WHATSAPP, "_blank", "noopener"); } }
            ];
            var products = ProductsDB.map(function (p) {
                return {
                    label: p.title,
                    hint: p.price + " ج.م",
                    icon: "#i-box",
                    run: function () { QuickView.open(p.id); }
                };
            });
            this.all = actions.concat(products);
        },

        open: function () {
            if (!this.all) this.build();
            var box = this.box();
            if (!box) return;
            this.lastFocus = document.activeElement;
            box.classList.add("open");
            box.setAttribute("aria-hidden", "false");
            document.body.classList.add("overlay-open");
            var input = document.getElementById("paletteInput");
            if (input) {
                input.value = "";
                try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
            }
            this.render("");
        },

        close: function () {
            var box = this.box();
            if (!box || !box.classList.contains("open")) return;
            box.classList.remove("open");
            box.setAttribute("aria-hidden", "true");
            document.body.classList.remove("overlay-open");
            if (this.lastFocus && this.lastFocus.focus) {
                try { this.lastFocus.focus({ preventScroll: true }); } catch (e) {}
            }
        },

        render: function (query) {
            var list = document.getElementById("paletteList");
            if (!list) return;
            var q = String(query || "").trim().toLowerCase();
            this.items = (this.all || []).filter(function (item) {
                return !q || String(item.label).toLowerCase().indexOf(q) > -1;
            }).slice(0, 12);
            this.idx = 0;
            if (!this.items.length) {
                list.innerHTML = '<div class="palette__empty">مفيش حاجة بالاسم ده. جرّب «هودي» أو «مقاس».</div>';
                return;
            }
            list.innerHTML = this.items.map(function (item, i) {
                return '<button type="button" class="palette__item" role="option" data-pal-index="' + i + '" aria-selected="' + (i === 0) + '">' +
                    '<svg class="ic" aria-hidden="true"><use href="' + item.icon + '"/></svg>' +
                    "<span>" + esc(item.label) + "</span>" +
                    "<small>" + esc(item.hint) + "</small>" +
                    "</button>";
            }).join("");
            var nodes = list.querySelectorAll("[data-pal-index]");
            Array.prototype.forEach.call(nodes, function (node) {
                node.addEventListener("click", function () {
                    Palette.choose(Number(node.getAttribute("data-pal-index")));
                });
                node.addEventListener("mousemove", function () {
                    Palette.highlight(Number(node.getAttribute("data-pal-index")));
                });
            });
        },

        highlight: function (i) {
            this.idx = i;
            var nodes = document.querySelectorAll("#paletteList .palette__item");
            Array.prototype.forEach.call(nodes, function (node, k) {
                node.setAttribute("aria-selected", k === i ? "true" : "false");
            });
            if (nodes[i] && nodes[i].scrollIntoView) {
                try { nodes[i].scrollIntoView({ block: "nearest" }); } catch (e) {}
            }
        },

        move: function (delta) {
            if (!this.items.length) return;
            var next = (this.idx + delta + this.items.length) % this.items.length;
            this.highlight(next);
        },

        choose: function (i) {
            var item = this.items[i];
            if (!item) return;
            this.close();
            try { item.run(); } catch (e) { console.error("[EXODIA HUB] palette", e); }
        }
    };
    window.Palette = Palette;

    /* ============================================================
       ٥) شوفتها قبل كده
       ============================================================ */
    var RecentlyViewed = {
        ids: (function () {
            var raw = safeParse(LS_RECENT, []);
            return Array.isArray(raw) ? raw.map(Number).filter(function (n) { return !isNaN(n); }) : [];
        })(),

        push: function (id) {
            var n = Number(id);
            if (!n) return;
            this.ids = [n].concat(this.ids.filter(function (x) { return x !== n; })).slice(0, 8);
            try { localStorage.setItem(LS_RECENT, JSON.stringify(this.ids)); } catch (e) {}
            this.render();
        },

        render: function () {
            var block = document.getElementById("recentBlock");
            var rail = document.getElementById("recentRail");
            if (!block || !rail) return;
            var items = this.ids.map(function (id) {
                return ProductsDB.find(function (p) { return Number(p.id) === id; });
            }).filter(Boolean);
            if (!items.length) {
                block.hidden = true;
                rail.innerHTML = "";
                return;
            }
            block.hidden = false;
            rail.innerHTML = items.map(function (p) {
                return '<button type="button" class="recent-card" onclick="QuickView.open(' + Number(p.id) + ')">' +
                    '<img src="' + esc(safeUrl(p.img)) + '" alt="' + esc(p.title) + '" loading="lazy" onerror="this.onerror=null;this.src=this.src.replace(/\\.png\\.png$/,\'.png\');">' +
                    "<span>" + esc(p.title) + "</span>" +
                    "<b>" + money(p.price) + "</b>" +
                    "</button>";
            }).join("");
        }
    };
    window.RecentlyViewed = RecentlyViewed;

    /* ============================================================
       ٦) أرقامك على الجهاز (من نفس Analytics المحلي)
       ============================================================ */
    var Insights = {
        render: function () {
            var box = document.getElementById("insightsGrid");
            if (!box) return;
            var data = (Analytics && Analytics.data) || {};
            var views = data.productViews || {};
            var adds = data.addToCarts || {};
            var topId = Object.keys(views).sort(function (a, b) { return views[b] - views[a]; })[0];
            var topProduct = ProductsDB.find(function (p) { return String(p.id) === String(topId); });
            var addTotal = Object.keys(adds).reduce(function (sum, k) { return sum + (Number(adds[k]) || 0); }, 0);
            var tiles = [
                { label: "زيارات", value: Number(data.visits) || 0, note: "مرات فتح الموقع" },
                { label: "أكتر قطعة اتفرجت", value: topProduct ? topProduct.title : "—", note: topProduct ? (Number(views[topId]) || 0) + " مرة" : "لسه مفيش", small: true },
                { label: "إضافات للسلة", value: addTotal, note: "على الجهاز ده" },
                { label: "طلبات واتساب", value: Number(data.whatsappCheckouts) || 0, note: "اتفتح فيها واتساب" }
            ];
            box.innerHTML = tiles.map(function (t) {
                return '<div class="insight"><span>' + esc(t.label) + "</span>" +
                    '<strong style="' + (t.small ? "font-family:var(--font-b);font-size:0.82rem;line-height:1.4;font-weight:900" : "") + '">' + esc(t.value) + "</strong>" +
                    "<em>" + esc(t.note) + "</em></div>";
            }).join("");
        },

        reset: function () {
            Analytics.data = { visits: 0, productViews: {}, addToCarts: {}, whatsappCheckouts: 0 };
            Analytics.save();
            this.render();
            Toast.show("اتمسحت أرقام الجهاز");
        }
    };
    window.Insights = Insights;

    /* ============================================================
       ٧) طلباتي: اطلب تاني / كوبي / اسأل
       ============================================================ */
    var OrdersView = {
        render: function () {
            if (!Array.isArray(State.orders) || !State.orders.length) {
                return '<p class="text-muted">لم تقم بإرسال طلبات بعد.</p>';
            }
            return State.orders.map(function (o, i) {
                if (!o || typeof o !== "object") return "";
                var items = Array.isArray(o.items) ? o.items : [];
                var ask = "https://wa.me/" + BRAND_WHATSAPP + "?text=" + encodeURIComponent("استفسار عن طلبي رقم " + (o.id || ""));
                return '<div class="order-row">' +
                    '<div class="order-row__top"><span>طلب: <span class="order-row__id">' + esc(o.id) + "</span></span><span>" + esc(o.total) + " ج.م</span></div>" +
                    '<div class="order-row__meta">' + esc(o.statusText || "") + " — " + esc(o.gov || "") + (o.date ? " · " + esc(o.date) : "") + "</div>" +
                    '<div class="order-row__actions">' +
                        (items.length ? '<button type="button" onclick="V5Orders.reorder(' + i + ')"><svg class="ic" aria-hidden="true"><use href="#i-bag"/></svg> اطلب تاني</button>' : "") +
                        '<button type="button" onclick="V5Orders.copy(' + i + ')">كوبي رقم الطلب</button>' +
                        '<a href="' + ask + '" target="_blank" rel="noopener"><svg class="ic" aria-hidden="true"><use href="#i-whatsapp"/></svg> اسأل عنه</a>' +
                    "</div>" +
                "</div>";
            }).join("");
        },

        reorder: function (index) {
            var order = State.orders[index];
            if (!order || !Array.isArray(order.items) || !order.items.length) {
                Toast.show("الطلب ده مش محفوظ بالتفاصيل على الجهاز");
                return;
            }
            var added = 0;
            order.items.forEach(function (it) {
                var product = ProductsDB.find(function (p) { return Number(p.id) === Number(it.id); });
                if (!product) return;
                if (it.size) State.selectedSizes[product.id] = it.size;
                for (var k = 0; k < (Number(it.qty) || 1); k++) {
                    Cart.add(product.id, true);
                    added += 1;
                }
            });
            if (!added) {
                Toast.show("القطع دي مش موجودة في المتجر دلوقتي");
                return;
            }
            Store.render();
            Router.navigate("home");
            Cart.toggle(true);
            Toast.show("رجّعنا " + added + " قطعة للسلة");
        },

        copy: function (index) {
            var order = State.orders[index];
            if (!order) return;
            copyText(order.id).then(function (ok) {
                Toast.show(ok ? "اتنسخ رقم الطلب: " + order.id : "مش قادر أنسخ — اكتبه بإيدك: " + order.id);
            });
        }
    };
    window.V5Orders = OrdersView;

    /* ============================================================
       ٨) كمّل اللوك — اقتراحات جوه السلة
       ============================================================ */
    var CrossSell = {
        markup: function () {
            var inCart = {};
            State.cart.forEach(function (item) { inCart[Number(item.id)] = true; });
            var picks = ProductsDB.filter(function (p) { return !inCart[Number(p.id)]; }).slice(0, 2);
            if (!picks.length) return "";
            return '<div class="cross-sell">' +
                '<div class="cross-sell__head">كمّل اللوك</div>' +
                '<div class="cross-sell__row">' +
                picks.map(function (p) {
                    return '<button type="button" class="cross-sell__card" onclick="Cart.add(' + Number(p.id) + ', true); Cart.updateUI();">' +
                        '<img src="' + esc(safeUrl(p.img)) + '" alt="" loading="lazy" onerror="this.onerror=null;this.src=this.src.replace(/\\.png\\.png$/,\'.png\');">' +
                        "<span>" + esc(p.title) + "<b>" + money(p.price) + "</b></span>" +
                        '<svg class="ic cross-sell__add" aria-hidden="true"><use href="#i-bolt"/></svg>' +
                        "</button>";
                }).join("") +
                "</div></div>";
        }
    };
    window.CrossSell = CrossSell;

    /* ============================================================
       ٩) تفاصيل صغيرة: لفوق / تثبيت الموقع / أوفلاين / اختصارات
       ============================================================ */
    var ScrollTop = {
        init: function () {
            var btn = document.getElementById("toTop");
            if (!btn) return;
            var raf = 0;
            var apply = function () {
                raf = 0;
                btn.classList.toggle("show", (window.scrollY || 0) > 620);
            };
            window.addEventListener("scroll", function () {
                if (!raf) raf = requestAnimationFrame(apply);
            }, { passive: true });
            apply();
        }
    };

    var Install = {
        deferred: null,
        init: function () {
            var btn = document.getElementById("installBtn");
            if (!btn) return;
            window.addEventListener("beforeinstallprompt", function (e) {
                e.preventDefault();
                Install.deferred = e;
                btn.classList.add("show");
            });
            btn.addEventListener("click", function () {
                if (!Install.deferred) return;
                Install.deferred.prompt();
                Install.deferred.userChoice.then(function () {
                    Install.deferred = null;
                    btn.classList.remove("show");
                }).catch(function () {});
            });
            window.addEventListener("appinstalled", function () { btn.classList.remove("show"); });
        }
    };

    var Offline = {
        init: function () {
            var bar = document.getElementById("offlineBar");
            if (!bar) return;
            var apply = function () {
                bar.classList.toggle("show", navigator.onLine === false);
            };
            window.addEventListener("online", apply);
            window.addEventListener("offline", apply);
            apply();
        }
    };

    var ServiceWorkerInit = {
        init: function () {
            if (!("serviceWorker" in navigator)) return;
            if (window.location.protocol !== "https:") return;      // بيتفعّل على GitHub Pages بس
            window.addEventListener("load", function () {
                fetch("./sw.js", { method: "HEAD" }).then(function (res) {
                    if (!res || !res.ok) return;
                    return navigator.serviceWorker.register("./sw.js");
                }).catch(function () {});
            });
        }
    };

    var Shortcuts = {
        init: function () {
            document.addEventListener("keydown", function (e) {
                var key = String(e.key || "").toLowerCase();
                var tag = (e.target && e.target.tagName) || "";
                var typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable);

                if ((e.ctrlKey || e.metaKey) && key === "k") {
                    e.preventDefault();
                    Palette.open();
                    return;
                }
                if (key === "escape") {
                    QuickView.close();
                    Palette.close();
                    return;
                }
                if (typing) return;
                if (key === "/") {
                    e.preventDefault();
                    Palette.open();
                    return;
                }
                var pal = document.getElementById("palette");
                if (!pal || !pal.classList.contains("open")) return;
                if (key === "arrowdown") { e.preventDefault(); Palette.move(1); }
                else if (key === "arrowup") { e.preventDefault(); Palette.move(-1); }
                else if (key === "enter") { e.preventDefault(); Palette.choose(Palette.idx); }
            });

            var input = document.getElementById("paletteInput");
            if (input) {
                input.addEventListener("input", function () { Palette.render(input.value); });
            }
            var pal = document.getElementById("palette");
            if (pal) {
                pal.addEventListener("click", function (e) {
                    if (e.target && e.target.hasAttribute && e.target.hasAttribute("data-pal-close")) Palette.close();
                });
            }
            var searchBtn = document.getElementById("navSearchBtn");
            if (searchBtn) {
                searchBtn.addEventListener("click", function () { Palette.open(); });
            }
        }
    };

    /* ---------- ملاحظة الطلب: بتتحفظ على الجهاز ---------- */
    var OrderNote = {
        init: function () {
            var box = document.getElementById("orderNote");
            if (!box) return;
            var saved = "";
            try { saved = localStorage.getItem(LS_NOTE) || ""; } catch (e) {}
            if (saved) box.value = saved;
            box.addEventListener("input", function () {
                try { localStorage.setItem(LS_NOTE, box.value.slice(0, 200)); } catch (e) {}
            });
        },
        value: function () {
            var box = document.getElementById("orderNote");
            return box ? String(box.value || "").trim().slice(0, 200) : "";
        }
    };
    window.V5OrderNote = OrderNote;

    /* ============================================================
       التشغيل
       ============================================================ */
    function start() {
        try { ShopUI.init(); } catch (e) { console.error("[EXODIA HUB] filters", e); }
        try { Store.render(); } catch (e) { console.error("[EXODIA HUB] grid", e); }
        try { RecentlyViewed.render(); } catch (e) { console.error("[EXODIA HUB] recent", e); }
        try { Insights.render(); } catch (e) { console.error("[EXODIA HUB] insights", e); }
        try { OrderNote.init(); } catch (e) { console.error("[EXODIA HUB] note", e); }
        try { ScrollTop.init(); } catch (e) { console.error("[EXODIA HUB] totop", e); }
        try { Install.init(); } catch (e) { console.error("[EXODIA HUB] install", e); }
        try { Offline.init(); } catch (e) { console.error("[EXODIA HUB] offline", e); }
        try { Shortcuts.init(); } catch (e) { console.error("[EXODIA HUB] keys", e); }
        try { ServiceWorkerInit.init(); } catch (e) { console.error("[EXODIA HUB] sw", e); }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start);
    } else {
        start();
    }
})();


/* ============================================================
   V6 — الحركة + المانيكان (TRY IT ON) + إصلاحات
   كل حاجة هنا فوق نفس الملفات: مفيش مكتبات، مفيش build، مفيش CDN.
   ============================================================ */
(function () {
    "use strict";

    if (window.__EXODIA_V6__) return;
    window.__EXODIA_V6__ = true;

    var doc = document;
    function $(sel, root) { return (root || doc).querySelector(sel); }
    function $$(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }
    function reduced() {
        return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
    function lowPerf() { try { return perfTier() === "low"; } catch (e) { return false; } }
    /* ملاحظة: ProductsDB و State و Cart و Store معرّفين بـ const في app.js،
       يعني مش على window — بنوصلهم بالاسم جوه try/catch. */
    function PDB() { try { return ProductsDB; } catch (e) { return null; } }
    function ST() { try { return State; } catch (e) { return null; } }
    function CART() { try { return Cart; } catch (e) { return null; } }
    function STORE() { try { return Store; } catch (e) { return null; } }
    function ROUTER() { try { return Router; } catch (e) { return null; } }
    function UIF() { try { return UI; } catch (e) { return null; } }
    function toast(msg) { var u = UIF(); if (u && u.showToast) u.showToast(msg); }

    /* ============================================================
       ١) المانيكان — قيسها على الموديل
       ============================================================ */
    var VIEWS = ["front", "back"];
    var VIEW_TAG = { front: "MODEL / 01", back: "FLAT / 02" };
    var VIEW_AR = { front: "من قدام", side: "من الجنب", back: "من ورا" };
    /* المقاس بيغيّر وسع القطعة وطولها على الجسم */
    var SIZE_SCALE = { S: [0.90, 0.968], M: [1, 1], L: [1.10, 1.035], XL: [1.21, 1.07] };

    var TryOn = {
        id: null,
        view: "front",
        size: "L",
        turning: false,
        _slot: 0,
        _wd: null,
        init: function () {
            this.root = $("#tryon");
            if (!this.root) return;
            this.stage = $("#tryonStage");
            this.rail = $("#tryonRail");
            this.caption = $("#tryonCaption");
            this.tag = $("#tryonViewTag");
            this.addBtn = $("#tryonAdd");
            this.buildRail();
            this.bind();
            var list = PDB();
            var first = (list && list.length) ? list[0].id : null;
            if (first !== null) this.select(first, true);
            this.setView("front", true);
            this.setSize(this.size, true);
        },
        product: function () {
            var list = PDB();
            if (!list) return null;
            for (var i = 0; i < list.length; i++) if (list[i].id === this.id) return list[i];
            return null;
        },
        buildRail: function () {
            var list = PDB();
            if (!this.rail || !list) return;
            this.rail.innerHTML = list.map(function (p) {
                return '<button type="button" class="tryon-thumb" role="listitem" data-try="' + Number(p.id) + '" aria-label="' + esc(p.title) + '">' +
                    '<img src="' + esc(safeUrl(p.img)) + '" alt="" loading="lazy" decoding="async">' +
                    '<span>EXO-00' + Number(p.id) + "</span>" +
                    "</button>";
            }).join("");
        },
        bind: function () {
            var self = this;
            ["#tryonShotA", "#tryonShotB"].forEach(function (sel) {
                var el = $(sel);
                if (!el) return;
                el.addEventListener("load", function () { self._reveal(el); });
                el.addEventListener("error", function () {
                    /* الصورة مش موجودة: بنرجع لصورة القطعة نفسها بدل ما القسم يفضل فاضي */
                    var p = self.product();
                    if (!p) return;
                    var bad = el.getAttribute("src");
                    var pImg = safeUrl(p.img);
                    if (bad && bad !== pImg) {
                        p.__badShot = p.__badShot || {};
                        p.__badShot[bad] = true;
                    } else {
                        p.__imgBad = true;
                    }
                    self.paint(true);
                });
            });
            if (this.rail) {
                this.rail.addEventListener("click", function (e) {
                    var btn = e.target.closest("[data-try]");
                    if (btn) self.select(Number(btn.getAttribute("data-try")));
                });
            }
            if (!this.stage) return;

            /* سحب باللمس أو بالماوس = تدوير */
            var startX = null, startY = null, moved = false;
            this.stage.addEventListener("pointerdown", function (e) {
                if (e.pointerType === "mouse" && e.button !== 0) return;
                startX = e.clientX; startY = e.clientY; moved = false;
            });
            this.stage.addEventListener("pointermove", function (e) {
                if (startX === null) return;
                if (Math.abs(e.clientX - startX) > 8) moved = true;
            });
            var end = function (e) {
                if (startX === null) return;
                var dx = e.clientX - startX;
                var dy = e.clientY - startY;
                startX = null;
                if (!moved || Math.abs(dx) < 34 || Math.abs(dx) < Math.abs(dy)) return;
                /* في RTL السحب لليمين بيرجّع لورا */
                self.step(dx < 0 ? 1 : -1);
            };
            this.stage.addEventListener("pointerup", end);
            this.stage.addEventListener("pointercancel", function () { startX = null; });

            this.stage.addEventListener("keydown", function (e) {
                if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                    e.preventDefault();
                    self.step(e.key === "ArrowLeft" ? 1 : -1);
                }
            });
        },
        step: function (dir) {
            var i = VIEWS.indexOf(this.view);
            var next = VIEWS[(i + dir + VIEWS.length) % VIEWS.length];
            this.setView(next);
        },
        select: function (id, silent) {
            var prev = this.id;
            this.id = Number(id);
            $$(".tryon-thumb").forEach(function (b) {
                b.classList.toggle("is-active", Number(b.getAttribute("data-try")) === Number(id));
            });
            var st = ST();
            if (st && st.selectedSizes && st.selectedSizes[this.id]) {
                this.size = st.selectedSizes[this.id];
                this.applySizeScale();
            }
            var flying = false;
            if (!silent && prev !== null && prev !== this.id) flying = this.fly(this.id);
            this.paint(!flying);
            if (!silent && this.root && !reduced()) {
                this.root.classList.add("is-pulsing");
                var self = this;
                setTimeout(function () { self.root.classList.remove("is-pulsing"); }, 620);
            }
        },
        setView: function (view, instant) {
            if (VIEWS.indexOf(view) < 0) return;
            var self = this;
            var apply = function () {
                self.view = view;
                VIEWS.forEach(function (k) {
                    var g = $("#mnView-" + k);
                    if (g) g.classList.toggle("is-on", k === view);
                });
                $$(".tryon-view-btn").forEach(function (b) {
                    var on = b.getAttribute("data-view") === view;
                    b.classList.toggle("is-active", on);
                    b.setAttribute("aria-selected", on ? "true" : "false");
                });
                if (self.tag) self.tag.textContent = VIEW_TAG[view];
                self.paint();
            };
            if (instant || reduced() || !this.stage) { apply(); return; }
            if (this.turning) { apply(); return; }
            this.turning = true;
            this.stage.classList.add("is-turning");
            setTimeout(apply, 160);
            setTimeout(function () {
                self.stage.classList.remove("is-turning");
                self.turning = false;
            }, 430);
        },
        setSize: function (size, instant) {
            if (!SIZE_SCALE[size]) return;
            this.size = size;
            var st = ST();
            if (st && st.selectedSizes && this.id !== null) st.selectedSizes[this.id] = size;
            this.applySizeScale(instant);
            $$(".tryon-size").forEach(function (b) {
                b.classList.toggle("is-active", b.getAttribute("data-size") === size);
            });
            this.paint();
        },
        applySizeScale: function () {
            var s = SIZE_SCALE[this.size] || SIZE_SCALE.L;
            $$(".mn-drape").forEach(function (g) {
                g.style.transform = "scale(" + s[0] + ", " + s[1] + ")";
            });
            var cut = $("#mnCutGroup");
            if (cut) cut.style.transform = "scale(" + s[0] + ")";
        },
        shotFor: function (p, view) {
            if (!p) return "";
            return safeUrl(view === "back" ? (p.shotBack || "") : (p.shot || ""));
        },
        shots: function () { return [$("#tryonShotA"), $("#tryonShotB")]; },
        _reveal: function (el) {
            var imgs = this.shots();
            var i = imgs.indexOf(el);
            if (i < 0) return;
            clearTimeout(this._wd);
            el.classList.add("is-ready");
            var other = imgs[1 - i];
            if (other) other.classList.remove("is-ready");
            this._slot = i;
        },
        /* لو الصورة اتأخرت أو فشلت: منسيبش الإطار فاضي أبدًا */
        _watch: function (p, src) {
            var self = this;
            clearTimeout(this._wd);
            this._wd = setTimeout(function () {
                var imgs = self.shots();
                var shown = imgs[self._slot];
                if (shown && shown.classList.contains("is-ready") && shown.getAttribute("src") === src) return;
                var pImg = safeUrl(p.img);
                if (src !== pImg) {
                    p.__badShot = p.__badShot || {};
                    p.__badShot[src] = true;
                    self.paint(true);
                }
            }, 2200);
        },
        /* الصورة المولّدة بالـ AI: القطعة على مانيكان حقيقي */
        paint: function (instant) {
            var p = this.product();
            if (!p) return;
            var imgs = this.shots();
            if (!imgs[0] || !imgs[1]) return;
            var view = this.view;
            var shot = this.shotFor(p, view);
            var bad = p.__badShot || {};
            var useShot = !!(shot && !bad[shot]);
            var src = useShot ? shot : safeUrl(p.img);
            if (src) {
                var cur = imgs[this._slot] || imgs[0];
                var nxt = imgs[1 - (this._slot || 0)];
                if (cur.getAttribute("src") !== src && nxt.getAttribute("src") !== src) {
                    nxt.classList.remove("is-ready");
                    nxt.setAttribute("src", src);
                }
                nxt.setAttribute("alt", (useShot ? "القطعة على المانيكان — " : "صورة القطعة — ") + (p.title || ""));
                if (instant && nxt.complete && nxt.naturalWidth) this._reveal(nxt);
                this._watch(p, src);
            }
            var note = $("#tryonNote");
            if (note) {
                note.hidden = useShot;
                if (!useShot) note.textContent = "صورة القطعة دي على المانيكان لسه بتتجهز. اللي شايفه دلوقتي هو صورة القطعة نفسها، وهنبدلها بالصورة الكاملة أول ما تجهز.";
            }
            if (this.tag) this.tag.textContent = VIEW_TAG[view] || "MODEL / 01";
            if (this.addBtn) this.addBtn.textContent = "أضف للسلة — " + p.price + " ج.م";
            if (this.caption) {
                this.caption.innerHTML = "<strong>" + esc(p.title) + "</strong> — المقاس: <strong>" + esc(this.size) + "</strong>";
            }
        },
        /* القطعة بتطير من الكارت على المانيكان */
        fly: function (id) {
            var btn = document.querySelector('.tryon-thumb[data-try="' + Number(id) + '"]');
            var stage = this.stage;
            if (!btn || !stage || reduced()) return false;
            var thumb = btn.querySelector("img");
            if (!thumb || !thumb.getAttribute("src")) return false;
            var from = thumb.getBoundingClientRect();
            var to = stage.getBoundingClientRect();
            if (!from.width || !to.width) return false;
            var el = document.createElement("div");
            el.className = "tryon-fly";
            el.style.backgroundImage = 'url("' + (thumb.currentSrc || thumb.src) + '")';
            el.style.left = from.left + "px";
            el.style.top = from.top + "px";
            el.style.width = from.width + "px";
            el.style.height = from.height + "px";
            document.body.appendChild(el);
            stage.classList.add("is-landing");
            var dx = (to.left + to.width / 2) - (from.left + from.width / 2);
            var dy = (to.top + to.height * 0.42) - (from.top + from.height / 2);
            var sc = Math.min(to.width / from.width, to.height / from.height) * 0.9;
            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    el.style.transform = "translate(" + dx + "px," + dy + "px) scale(" + sc + ")";
                    el.style.opacity = "0";
                });
            });
            setTimeout(function () {
                if (el.parentNode) el.parentNode.removeChild(el);
                stage.classList.remove("is-landing");
            }, 640);
            return true;
        },
        addToCart: function () {
            if (this.id === null) return;
            var st = ST(), cart = CART();
            if (st && st.selectedSizes) st.selectedSizes[this.id] = this.size;
            if (!cart) return;
            cart.add(this.id);
            cart.toggle(true);
        },
        open: function (id) {
            if (id !== undefined && id !== null) this.select(id);
            this.setView("front", true);
            var el = $("#tryon");
            if (el && el.scrollIntoView) el.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
            if (el && !reduced()) {
                setTimeout(function () {
                    el.classList.add("is-pulsing");
                    setTimeout(function () { el.classList.remove("is-pulsing"); }, 700);
                }, 420);
            }
        }
    };
    window.TryOn = TryOn;

    /* ============================================================
       ٢) الهيدر: بيختفي وأنت نازل، بيرجع وأنت طالع
       ============================================================ */
    var NavMotion = {
        init: function () {
            var nav = $("#navbar");
            if (!nav) return;
            var lastY = window.scrollY || 0;
            var ticking = false;
            var run = function () {
                ticking = false;
                var y = window.scrollY || 0;
                nav.classList.toggle("is-scrolled", y > 10);
                var menuOpen = nav.classList.contains("is-open");
                if (menuOpen) { nav.classList.remove("is-hidden"); lastY = y; return; }
                if (y > 460 && y > lastY + 6) nav.classList.add("is-hidden");
                else if (y < lastY - 6 || y < 200) nav.classList.remove("is-hidden");
                lastY = y;
            };
            window.addEventListener("scroll", function () {
                if (!ticking) { ticking = true; requestAnimationFrame(run); }
            }, { passive: true });
            run();

            /* القائمة المفتوحة على الموبايل: الهيدر يفضل ظاهر */
            var ui = UIF();
            if (ui && ui.toggleMenu) {
                var origToggle = ui.toggleMenu;
                ui.toggleMenu = function () {
                    var r = origToggle.apply(this, arguments);
                    var open = $("#navLinks") && $("#navLinks").classList.contains("active");
                    nav.classList.toggle("is-open", !!open);
                    if (open) nav.classList.remove("is-hidden");
                    return r;
                };
            }
        }
    };

    /* ============================================================
       ٣) اللينك النشط في الهيدر حسب القسم اللي انت فيه
       ============================================================ */
    var ActiveNav = {
        init: function () {
            var links = $$(".nav-links a[href^='#']");
            if (!links.length || !window.IntersectionObserver) return;
            var map = {};
            links.forEach(function (a) {
                var id = a.getAttribute("href").slice(1);
                var el = doc.getElementById(id);
                if (el) map[id] = a;
            });
            var ids = Object.keys(map);
            if (!ids.length) return;
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) {
                    if (!en.isIntersecting) return;
                    var a = map[en.target.id];
                    if (!a) return;
                    links.forEach(function (l) { l.classList.remove("is-active"); });
                    a.classList.add("is-active");
                });
            }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
            ids.forEach(function (id) { var el = doc.getElementById(id); if (el) io.observe(el); });
        }
    };

    /* ============================================================
       ٤) الطيران للسلة + تتابع الكروت + نبضة الضغط
       ============================================================ */
    var lastClickEl = null;
    doc.addEventListener("pointerdown", function (e) { lastClickEl = e.target; }, true);

    function flyToCart(sourceEl) {
        if (reduced() || lowPerf()) return;
        var bag = $("#cartCount");
        if (!bag || !sourceEl) return;
        var fromEl = sourceEl.closest ? (sourceEl.closest(".product-card") || sourceEl.closest(".tryon-stage") || sourceEl.closest(".hanger-item")) : null;
        var img = fromEl ? fromEl.querySelector("img") : null;
        var startRect = (img || sourceEl).getBoundingClientRect();
        var endRect = bag.getBoundingClientRect();
        if (!startRect.width || !endRect.width) return;
        var dot = doc.createElement("div");
        dot.className = "fly-dot";
        if (img && img.currentSrc) {
            var thumb = doc.createElement("img");
            thumb.src = img.currentSrc;
            thumb.alt = "";
            dot.appendChild(thumb);
        }
        dot.style.left = (startRect.left + startRect.width / 2 - 17) + "px";
        dot.style.top = (startRect.top + startRect.height / 2 - 17) + "px";
        doc.body.appendChild(dot);

        var dx = (endRect.left + endRect.width / 2) - (startRect.left + startRect.width / 2);
        var dy = (endRect.top + endRect.height / 2) - (startRect.top + startRect.height / 2);
        var anim = dot.animate([
            { transform: "translate(0,0) scale(1)", opacity: 1 },
            { transform: "translate(" + dx * 0.55 + "px," + (dy * 0.28 - 70) + "px) scale(0.78)", opacity: 1, offset: 0.55 },
            { transform: "translate(" + dx + "px," + dy + "px) scale(0.28)", opacity: 0.35 }
        ], { duration: 720, easing: "cubic-bezier(0.4, 0, 0.3, 1)" });
        anim.onfinish = function () {
            dot.remove();
            bag.classList.remove("is-hit");
            void bag.offsetWidth;
            bag.classList.add("is-hit");
            setTimeout(function () { bag.classList.remove("is-hit"); }, 520);
        };
    }

    function wrapCart() {
        var cart = CART();
        if (!cart || !cart.add) return;
        var orig = cart.add;
        cart.add = function (id, silent) {
            var result = orig.apply(cart, arguments);
            if (!silent) flyToCart(lastClickEl);
            return result;
        };
    }

    /* كروت المتجر: بنلف كل كارت في غلاف 3D (perspective + tilt) */
    function wrap3dCards() {
        var grid = $("#productGrid");
        if (!grid) return;
        var cols = 2;
        try {
            var tpl = getComputedStyle(grid).gridTemplateColumns || "";
            var n = tpl.trim().split(/\s+/).filter(Boolean).length;
            if (n > 0) cols = n;
        } catch (e) {}
        $$("#productGrid .product-card").forEach(function (card, i) {
            var shell = card.parentNode;
            if (!shell || !shell.classList || !shell.classList.contains("card-3d")) {
                var host = card.parentNode;
                var box = document.createElement("div");
                box.className = "card-3d";
                var tilt = document.createElement("div");
                tilt.className = "card-tilt";
                host.insertBefore(box, card);
                box.appendChild(tilt);
                tilt.appendChild(card);
                shell = box;
            }
            var col = i % cols;
            var ry = (col === 0 ? 3 : -3);
            shell.setAttribute("data-ry", String(ry));
            shell.style.setProperty("--ry", ry + "deg");
        });
    }

    function wrapStoreRender() {
        var store = STORE();
        if (!store || !store.render) return;
        var orig = store.render;
        store.render = function () {
            var result = orig.apply(store, arguments);
            try { wrap3dCards(); } catch (e) { console.error("[EXODIA V8] 3d cards", e); }
            var cards = $$("#productGrid .product-card");
            cards.forEach(function (card, i) {
                card.style.setProperty("--i", Math.min(i, 12));
                card.classList.remove("card-in");
            });
            if (!reduced()) {
                void (cards[0] && cards[0].offsetWidth);
                cards.forEach(function (card) { card.classList.add("card-in"); });
            }
            return result;
        };
    }

    function bindRipple() {
        doc.addEventListener("pointerdown", function (e) {
            if (reduced()) return;
            var btn = e.target.closest && e.target.closest(".btn-primary, .btn-checkout, .btn-outline, .btn-add-cart, .drop-remind, .filter-btn, .tryon-add");
            if (!btn) return;
            var rect = btn.getBoundingClientRect();
            var size = Math.max(rect.width, rect.height) * 1.15;
            var span = doc.createElement("span");
            span.className = "ripple";
            span.style.width = span.style.height = size + "px";
            span.style.left = (e.clientX - rect.left - size / 2) + "px";
            span.style.top = (e.clientY - rect.top - size / 2) + "px";
            btn.appendChild(span);
            setTimeout(function () { span.remove(); }, 640);
        }, true);
    }

    /* ============================================================
       ٥) الصور: بتبان بهدوء + بديل محترم لو الصورة مش موجودة
       ============================================================ */
    var PLACEHOLDER = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800"><rect width="600" height="800" fill="#0a0a0b"/>' +
        '<rect x="0.5" y="0.5" width="599" height="799" fill="none" stroke="#1c1c1f"/>' +
        '<text x="300" y="392" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-size="64" letter-spacing="6" fill="#2a2a31">EXODIA</text>' +
        '<text x="300" y="440" text-anchor="middle" font-family="Arial, sans-serif" font-size="19" letter-spacing="4" fill="#3a3a42">IMAGE SOON</text></svg>'
    );

    function bindImageFallback() {
        doc.addEventListener("error", function (e) {
            var img = e.target;
            if (!img || img.tagName !== "IMG") return;
            var stage = img.getAttribute("data-fb") || "0";
            if (stage === "0") {
                /* الملفات اللي اسمها .png.png — بنجرّب .png مرة واحدة قبل البديل */
                img.setAttribute("data-fb", "1");
                var src = img.getAttribute("src") || "";
                if (/\.png\.png$/i.test(src)) {
                    img.src = src.replace(/\.png\.png$/i, ".png");
                    return;
                }
            }
            if (img.getAttribute("data-fb") === "1") {
                img.setAttribute("data-fb", "2");
                img.src = PLACEHOLDER;
                img.classList.add("img-ready");
            }
        }, true);
    }

    function bindImageFade() {
        var imgs = $$("img[loading='lazy']");
        imgs.forEach(function (img) {
            if (img.complete && img.naturalWidth) return;
            img.classList.add("img-pending");
            img.addEventListener("load", function () {
                img.classList.remove("img-pending");
                img.classList.add("img-ready");
            }, { once: true });
        });
    }

    /* ============================================================
       ٦) انتقال بين الصفحات + أسئلة شائعة بترتيب
       ============================================================ */
    function wrapRouter() {
        var router = ROUTER();
        if (!router || !router.navigate) return;
        var orig = router.navigate;
        router.navigate = function (page) {
            if (doc.startViewTransition && !reduced()) {
                try {
                    var t = doc.startViewTransition(function () { orig(page); });
                    if (t && t.finished && t.finished.catch) t.finished.catch(function () {});
                    return;
                } catch (e) { /* نكمل عادي */ }
            }
            return orig(page);
        };
    }

    function bindFaq() {
        var items = $$(".faq-item");
        items.forEach(function (item) {
            item.addEventListener("toggle", function () {
                if (!item.open) return;
                items.forEach(function (other) { if (other !== item) other.open = false; });
            });
        });
    }

    /* ============================================================
       ٧) أزرار السوشيال اللي لينكها مش موجود
       ============================================================ */
    function bindSocial() {
        $$("[data-soon]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var net = btn.getAttribute("data-soon");
                toast("لينك " + (net === "instagram" ? "انستجرام" : "تيك توك") + " لسه مش متضاف على الموقع.");
            });
        });
    }

    /* ============================================================
       ٨) ظهور إضافي لعناصر V6
       ============================================================ */
    function extraReveals() {
        if (!window.IntersectionObserver) return;
        if (reduced()) return;
        var targets = $$(".faq-item, .insight, .recent-block, .tryon-panel");
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (!en.isIntersecting) return;
                en.target.style.transition = "opacity 0.5s ease, transform 0.5s cubic-bezier(0.22,1,0.36,1)";
                en.target.style.opacity = "1";
                en.target.style.transform = "none";
                io.unobserve(en.target);
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
        targets.forEach(function (el, i) {
            el.style.opacity = "0";
            el.style.transform = "translateY(12px)";
            el.style.transitionDelay = Math.min(i * 40, 200) + "ms";
            io.observe(el);
        });
    }


    /* ============================================================
       ٩) الانترو السينمائي — ملف intro.html جوه iframe معزول
       (شيل الـ iframe من الصفحة = الكانفس والتايمرات والصوت بيتمسحوا كلهم)
       ============================================================ */
    var Intro = {
        layer: null, frame: null, timer: 0, loadTimer: 0, done: false,
        init: function () {
            this.layer = $("#exoIntro");
            if (!this.layer || this.layer.hidden) return;
            if (window.__EXO_INTRO_PLAIN__) { this.closePlain(); return; }
            if (!window.__EXO_INTRO_PLAY__) return;
            var self = this;
            var frame = doc.createElement("iframe");
            frame.id = "exoIntroFrame";
            frame.className = "exo-intro__frame";
            frame.src = "./intro.html";
            frame.title = "مقدمة EXODIA HUB";
            frame.setAttribute("scrolling", "no");
            frame.setAttribute("allow", "autoplay");
            this.frame = frame;
            this.layer.appendChild(frame);
            doc.body.classList.add("intro-lock");

            window.addEventListener("message", function (e) {
                if (!self.frame || e.source !== self.frame.contentWindow) return;
                if (e.data && e.data.exo === "intro-exit") self.close();
            });
            doc.addEventListener("keydown", function (e) {
                if (e.key === "Escape") self.close();
            });
            /* شبكة أمان: مفيش حد يقدر يفضل محبوس في الانترو */
            var loaded = false;
            frame.addEventListener("load", function () { loaded = true; });
            this.loadTimer = setTimeout(function () {
                /* الملف مش موجود أو بطيء جداً (نسي ينسخ intro.html): منقفلش الموقع عليه */
                if (!loaded) self.close();
            }, 7000);
            this.timer = setTimeout(function () { self.close(); }, 30000);
        },
        close: function () {
            if (this.done) return;
            this.done = true;
            clearTimeout(this.timer);
            clearTimeout(this.loadTimer);
            var self = this;
            this.layer.classList.add("is-out");
            setTimeout(function () {
                if (self.frame && self.frame.parentNode) self.frame.parentNode.removeChild(self.frame);
                self.frame = null;
                if (self.layer && self.layer.parentNode) self.layer.parentNode.removeChild(self.layer);
                self.layer = null;
                doc.body.classList.remove("intro-lock");
            }, 620);
        },
        closePlain: function () {
            var self = this;
            setTimeout(function () {
                if (self.layer) self.layer.classList.add("is-out");
            }, 1000);
            setTimeout(function () {
                if (self.layer && self.layer.parentNode) self.layer.parentNode.removeChild(self.layer);
                self.layer = null;
            }, 1500);
        }
    };
    window.ExoIntro = Intro;


    /* ============================================================
       ١٠) زر «لفوق» ما يقفش على كنترولات المانيكان
       ============================================================ */
    var ToTopGuard = {
        init: function () {
            var btn = $("#toTop"), sec = $("#tryon");
            if (!btn || !sec || !window.IntersectionObserver) return;
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) {
                    btn.classList.toggle("is-suppressed", en.isIntersecting);
                });
            }, { threshold: 0.01 });
            io.observe(sec);
        }
    };


    /* ============================================================
       ١١) طرق الدفع المصرية — الأرقام كلها هنا وبس
       ============================================================ */
    /* ⬇⬇⬇ عدّل من هنا: حط رقمك/حسابك وغيّر enabled لـ true ⬇⬇⬇ */
    var PAYMENT_CONFIG = {
        cod: {
            label: "الدفع عند الاستلام",
            icon: "#i-box",
            enabled: true
        },
        instapay: {
            label: "إنستاباي",
            icon: "#i-bolt",
            enabled: false,
            handle: "ضع حساب إنستاباي هنا (IPA أو رقم الموبايل)"
        },
        vodafone: {
            label: "فودافون كاش",
            icon: "#i-bolt",
            enabled: false,
            wallet: "ضع رقم فودافون كاش هنا"
        },
        card: {
            label: "كارت (بطاقة)",
            icon: "#i-check",
            enabled: true
        }
    };
    /* ⬆⬆⬆ مفيش أي حاجة تانية محتاجة تعديل ⬆⬆⬆ */

    var ExoPay = {
        key: "cod",
        init: function () {
            var box = $("#payMethods");
            if (!box) return;
            var self = this;
            box.innerHTML = Object.keys(PAYMENT_CONFIG).map(function (k) {
                var c = PAYMENT_CONFIG[k];
                return '<button type="button" class="pay-chip' + (c.enabled ? "" : " is-off") + '" role="radio" aria-checked="false" data-pay="' + k + '">' +
                    '<svg class="ic" aria-hidden="true"><use href="' + c.icon + '"/></svg>' + c.label + "</button>";
            }).join("");
            box.addEventListener("click", function (e) {
                var b = e.target.closest("[data-pay]");
                if (b) self.select(b.getAttribute("data-pay"));
            });
            this.select("cod");
        },
        select: function (key) {
            if (!PAYMENT_CONFIG[key]) return;
            this.key = key;
            $$(".pay-chip").forEach(function (b) {
                var on = b.getAttribute("data-pay") === key;
                b.classList.toggle("is-active", on);
                b.setAttribute("aria-checked", on ? "true" : "false");
            });
            this.renderInfo();
        },
        renderInfo: function () {
            var box = $("#payInfo");
            if (!box) return;
            var k = this.key, c = PAYMENT_CONFIG[k];
            if (k === "cod") {
                box.innerHTML = 'هتدفع <strong>كاش للمندوب</strong> وقت الاستلام. الشحن بيظهر في الإجمالي فوق.';
            } else if (k === "instapay") {
                box.innerHTML = (c.enabled ? "" : '<span class="pay-warn">لسه مش مفعّل — </span>') +
                    'حوّل المبلغ على حساب إنستاباي:<div class="pay-acc"><span>' + esc(c.handle) + '</span>' +
                    '<button type="button" class="pay-copy" onclick="ExoPay.copy(\'' + k + '\')">كوبي</button></div>' +
                    '<span class="pay-note">بعد التحويل ابعت صورة التحويل على واتساب مع الطلب.</span>';
            } else if (k === "vodafone") {
                box.innerHTML = (c.enabled ? "" : '<span class="pay-warn">لسه مش مفعّل — </span>') +
                    'حوّل المبلغ على محفظة فودافون كاش:<div class="pay-acc"><span>' + esc(c.wallet) + '</span>' +
                    '<button type="button" class="pay-copy" onclick="ExoPay.copy(\'' + k + '\')">كوبي</button></div>' +
                    '<span class="pay-note">بعد التحويل ابعت صورة التحويل على واتساب مع الطلب.</span>';
            } else {
                box.innerHTML = 'الدفع بالكارت بيتم بلينك دفع من المتجر. ' +
                    '<strong>الموقع مش بياخد بيانات كارت</strong> ومش بيحصّل فلوس. ' +
                    'اختار «الدفع عند الاستلام» أو كلّمنا على واتساب ونجهزلك لينك الدفع.';
            }
            box.hidden = false;
        },
        value: function () {
            var c = PAYMENT_CONFIG[this.key] || {};
            return this.key === "instapay" ? c.handle : (this.key === "vodafone" ? c.wallet : "");
        },
        copy: function (k) {
            var c = PAYMENT_CONFIG[k] || {};
            var v = k === "instapay" ? c.handle : c.wallet;
            var done = function (ok) { toast(ok ? "اتنسخ — ابعته في واتساب" : "مش قادر أنسخ، اكتبه بإيدك"); };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(String(v || "")).then(function () { done(true); }).catch(function () { done(false); });
            } else { done(false); }
        },
        summary: function () {
            var c = PAYMENT_CONFIG[this.key] || PAYMENT_CONFIG.cod;
            if (this.key === "cod") return "الدفع عند الاستلام (كاش)";
            if (this.key === "instapay") return "إنستاباي — التحويل على " + (c.handle || "") + (c.enabled ? "" : " (لسه مش مفعّل)");
            if (this.key === "vodafone") return "فودافون كاش — التحويل على " + (c.wallet || "") + (c.enabled ? "" : " (لسه مش مفعّل)");
            return "كارت — محتاج لينك دفع من المتجر";
        }
    };
    window.ExoPay = ExoPay;

    /* ============================================================
       V8 — Depth3D: طبقة العمق
       CSS 3D بس، مفيش أي مكتبة. كل الحركة على transform/opacity،
       وفي حلقة rAF واحدة بتشتغل وقت السكرول بس، ومقفولة على
       الأجهزة الضعيفة ولو المستخدم طالب تقليل الحركة.
       ============================================================ */
    var Depth3D = {
        tier: "high",
        items: [],
        raf: 0,

        init: function () {
            var noMotion = false;
            try {
                noMotion = (typeof reduced === "function")
                    ? reduced()
                    : !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
            } catch (e) {}
            if (noMotion) {
                document.documentElement.classList.add("d3-off");
                return;
            }
            this.tier = (typeof perfTier === "function") ? perfTier() : "high";
            document.documentElement.classList.add("d3-on");
            document.documentElement.setAttribute("data-d3", this.tier);

            this.hero();
            this.stage();
            this.rail();
            this.cards();

            var self = this;
            window.addEventListener("scroll", function () { self.kick(); }, { passive: true });
            window.addEventListener("resize", function () { self.kick(); }, { passive: true });
            window.addEventListener("orientationchange", function () { self.kick(); }, { passive: true });
            this.kick();
        },

        /* عنصر بيتحرك مع السكرول: بنحسب مكانه مرة واحدة في الفريم */
        add: function (el, fn) {
            if (!el || typeof fn !== "function") return;
            this.items.push({ el: el, fn: fn });
        },
        kick: function () {
            var self = this;
            if (this.raf) return;
            this.raf = requestAnimationFrame(function () {
                self.raf = 0;
                var vh = window.innerHeight || 800;
                for (var i = 0; i < self.items.length; i++) {
                    var it = self.items[i];
                    if (!it.el || !it.el.isConnected) continue;
                    var r = it.el.getBoundingClientRect();
                    if (r.bottom < -260 || r.top > vh + 260) continue;   // برّه الشاشة: مفيش شغل
                    it.fn(r, vh);
                }
            });
        },

        /* ---------- الهيرو: ميل باللمس + الهيرو بيرجع لورا مع السكرول ---------- */
        hero: function () {
            var hero = document.getElementById("top");
            if (!hero) return;
            if (this.tier === "high") {
                var tilt = function (e) {
                    var r = hero.getBoundingClientRect();
                    if (!r.width || !r.height) return;
                    var x = (e.clientX - r.left) / r.width - 0.5;
                    var y = (e.clientY - r.top) / r.height - 0.5;
                    hero.style.setProperty("--h-ry", (x * 8).toFixed(2) + "deg");
                    hero.style.setProperty("--h-rx", (-y * 6).toFixed(2) + "deg");
                };
                var reset = function () {
                    hero.style.setProperty("--h-ry", "0deg");
                    hero.style.setProperty("--h-rx", "0deg");
                };
                hero.addEventListener("pointermove", tilt, { passive: true });
                hero.addEventListener("pointerleave", reset, { passive: true });
                hero.addEventListener("pointercancel", reset, { passive: true });
            }
            this.add(hero, function (r) {
                var p = r.height ? Math.min(1, Math.max(0, -r.top / r.height)) : 0;
                hero.style.setProperty("--h-scroll", p.toFixed(3));
            });
        },

        /* ---------- كروت المتجر: ميل مع الصباع/الماوس + ميل مع السكرول ---------- */
        cards: function () {
            var grid = document.getElementById("productGrid");
            if (!grid) return;
            var self = this;
            var fine = false;
            try { fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches; } catch (e) {}
            var live = null, pressed = null;

            function set(shell, rx, ry, mx, my, lift) {
                shell.style.setProperty("--rx", rx.toFixed(2) + "deg");
                shell.style.setProperty("--ry", ry.toFixed(2) + "deg");
                shell.style.setProperty("--mx", (mx * 100).toFixed(1) + "%");
                shell.style.setProperty("--my", (my * 100).toFixed(1) + "%");
                shell.style.setProperty("--sx", ((0.5 - mx) * 18).toFixed(1) + "px");
                shell.style.setProperty("--sy", ((0.5 - my) * 12 + 22).toFixed(1) + "px");
                shell.style.setProperty("--tz", (lift || 0).toFixed(1) + "px");
                shell.classList.add("is-live");
            }
            function clear(shell) {
                if (!shell) return;
                shell.classList.remove("is-live");
                shell.style.setProperty("--rx", "0deg");
                shell.style.setProperty("--ry", (shell.getAttribute("data-ry") || "0") + "deg");
                shell.style.setProperty("--tz", "0px");
                shell.style.setProperty("--mx", "50%");
                shell.style.setProperty("--my", "50%");
                shell.style.setProperty("--sx", "0px");
                shell.style.setProperty("--sy", "14px");
            }
            function pick(e) {
                var t = e.target;
                return (t && t.closest) ? t.closest(".card-3d") : null;
            }

            if (this.tier === "high" && fine) {
                grid.addEventListener("pointermove", function (e) {
                    var shell = pick(e);
                    if (shell !== live) { if (live) clear(live); live = shell; }
                    if (!shell) return;
                    var r = shell.getBoundingClientRect();
                    if (!r.width || !r.height) return;
                    var x = (e.clientX - r.left) / r.width;
                    var y = (e.clientY - r.top) / r.height;
                    set(shell, (0.5 - y) * 12, (x - 0.5) * 14, x, y, 14);
                }, { passive: true });
                grid.addEventListener("pointerleave", function () { if (live) { clear(live); live = null; } }, { passive: true });
            } else {
                /* موبايل: الكارت يميل ناحية الصباع وهو مضغوط */
                grid.addEventListener("pointerdown", function (e) {
                    var shell = pick(e);
                    if (!shell) return;
                    var r = shell.getBoundingClientRect();
                    if (!r.width || !r.height) return;
                    var x = (e.clientX - r.left) / r.width;
                    var y = (e.clientY - r.top) / r.height;
                    shell.classList.add("is-press");
                    set(shell, (0.5 - y) * 9, (x - 0.5) * 10, x, y, 10);
                    pressed = shell;
                }, { passive: true });
                var release = function () {
                    if (!pressed) return;
                    pressed.classList.remove("is-press");
                    clear(pressed);
                    pressed = null;
                };
                window.addEventListener("pointerup", release, { passive: true });
                window.addEventListener("pointercancel", release, { passive: true });
                window.addEventListener("scroll", release, { passive: true });
            }

            /* ميل خفيف مع السكرول: الكارت بيلف حوالين نفسه وهو داخل/طالع */
            this.add(grid, function (r, vh) {
                var mid = vh * 0.5;
                var shells = grid.children;
                for (var i = 0; i < shells.length; i++) {
                    var el = shells[i];
                    if (!el || el.nodeType !== 1 || !el.classList || !el.classList.contains("card-3d")) continue;
                    if (el === live || el === pressed) continue;
                    var cr = el.getBoundingClientRect();
                    var q = ((cr.top + cr.height * 0.5) - mid) / (vh * 0.62);
                    q = Math.max(-1.15, Math.min(1.15, q));
                    el.style.setProperty("--rx", (q * 6).toFixed(2) + "deg");
                    el.style.setProperty("--tz", (-Math.abs(q) * 22).toFixed(1) + "px");
                }
            });
        },

        /* ---------- ستيدج المانيكان: بيلف مع السحب وبيميل مع السكرول ---------- */
        stage: function () {
            var stage = document.getElementById("tryonStage");
            var body = document.getElementById("tryonBody");
            if (!stage || !body) return;
            var startX = null;
            function apply(deg) {
                body.style.setProperty("--sry", deg.toFixed(2) + "deg");
                body.style.setProperty("--srx", (Math.abs(deg) * -0.16).toFixed(2) + "deg");
            }
            stage.addEventListener("pointerdown", function (e) {
                startX = e.clientX;
                body.classList.add("is-drag");
            }, { passive: true });
            stage.addEventListener("pointermove", function (e) {
                if (startX === null) return;
                var dx = e.clientX - startX;
                var d = Math.max(-1, Math.min(1, dx / 130));
                apply(d * 17);
            }, { passive: true });
            var end = function () {
                if (startX === null) return;
                startX = null;
                body.classList.remove("is-drag");
                apply(0);
            };
            stage.addEventListener("pointerup", end, { passive: true });
            stage.addEventListener("pointercancel", end, { passive: true });
            stage.addEventListener("pointerleave", end, { passive: true });

            this.add(stage, function (r, vh) {
                if (startX !== null) return;
                var p = ((r.top + r.height * 0.5) - vh * 0.5) / vh;
                p = Math.max(-1, Math.min(1, p));
                apply(p * -6);
            });
        },

        /* ---------- LOOKBOOK: كروت بتلف حوالين بعضها مع السحب ---------- */
        rail: function () {
            var rail = document.getElementById("lookbookRail");
            if (!rail) return;
            var self = this;
            var apply = function () {
                var rr = rail.getBoundingClientRect();
                if (!rr.width) return;
                var mid = rr.left + rr.width * 0.5;
                var cards = rail.children;
                for (var i = 0; i < cards.length; i++) {
                    var el = cards[i];
                    if (!el || el.nodeType !== 1) continue;
                    var r = el.getBoundingClientRect();
                    var d = ((r.left + r.width * 0.5) - mid) / (rr.width * 0.72);
                    d = Math.max(-1.4, Math.min(1.4, d));
                    el.style.setProperty("--lry", (d * -7).toFixed(2) + "deg");
                    el.style.setProperty("--ltz", (-Math.abs(d) * 18).toFixed(1) + "px");
                    el.style.setProperty("--lop", (1 - Math.min(0.3, Math.abs(d) * 0.26)).toFixed(2));
                }
            };
            rail.addEventListener("scroll", function () { self.kick(); }, { passive: true });
            this.add(rail, apply);
        }
    };


    /* ============================================================
       تشغيل
       ============================================================ */
    function start() {
        try { Intro.init(); } catch (e) { console.error("[EXODIA V6] intro", e); }
        try { ExoPay.init(); } catch (e) { console.error("[EXODIA V6] pay", e); }
        try { ToTopGuard.init(); } catch (e) { console.error("[EXODIA V6] totop", e); }
        try { TryOn.init(); } catch (e) { console.error("[EXODIA V6] tryon", e); }
        try { NavMotion.init(); } catch (e) { console.error("[EXODIA V6] nav", e); }
        try { ActiveNav.init(); } catch (e) { console.error("[EXODIA V6] activenav", e); }
        try { wrapCart(); } catch (e) { console.error("[EXODIA V6] cart", e); }
        try { wrapStoreRender(); } catch (e) { console.error("[EXODIA V6] store", e); }
        try { wrapRouter(); } catch (e) { console.error("[EXODIA V6] router", e); }
        try { bindRipple(); } catch (e) { console.error("[EXODIA V6] ripple", e); }
        try { bindImageFallback(); } catch (e) { console.error("[EXODIA V6] imgfallback", e); }
        try { bindImageFade(); } catch (e) { console.error("[EXODIA V6] imgfade", e); }
        try { bindFaq(); } catch (e) { console.error("[EXODIA V6] faq", e); }
        try { bindSocial(); } catch (e) { console.error("[EXODIA V6] social", e); }
        try { extraReveals(); } catch (e) { console.error("[EXODIA V6] reveals", e); }
        try { Depth3D.init(); } catch (e) { console.error("[EXODIA V8] depth", e); }
    }

    if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", start);
    else start();
})();
