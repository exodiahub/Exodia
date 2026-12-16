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
        title: "جاكيت تكتيكال شتوي - EXODIA HUB",
        season: "winter",
        seasonLabel: "شتوي",
        price: 1150,
        lowStockText: "متبقي 3 قطع فقط",
        desc: "جاكيت شتوي أسود بسحاب كامل، جيوب متعددة، وأربطة للغطاء مع بطانة داخلية ناعمة دافئة.",
        /* صورتك إنت: الصور دي في نفس فولدر الموقع. لو رفعت صورة جديدة بدّل الاسم هنا */
        img: "./jacket-details.png.png",
        gallery: [
            "./jacket-details.png.png",
            "./jacket-front.png.png"
        ]
    },
    {
        id: 2,
        title: "هودي شتوي ثقيل - أسود",
        season: "winter",
        seasonLabel: "شتوي",
        price: 750,
        lowStockText: "متبقي 4 قطع فقط",
        desc: "قطن ثقيل مبطن بقصة أوفرسايز مثالية للشتاء، ينسجم مع هوية EXODIA HUB.",
        img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "بنطلون كارجو تكتيكال - أسود",
        season: "winter",
        seasonLabel: "شتوي",
        price: 680,
        desc: "قصة واسعة بجيوب جانبية عملية وخامة متينة تتحمل الاستخدام اليومي.",
        img: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        title: "تيشيرت صيفي قطن - أبيض",
        season: "summer",
        seasonLabel: "صيفي",
        price: 380,
        lowStockText: "متبقي قطعتان فقط",
        desc: "قطن ناعم ثابت اللون بقصة مريحة وعصرية.",
        img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        title: "تيشيرت صيفي أوفرسايز - أسود",
        season: "summer",
        seasonLabel: "صيفي",
        price: 420,
        desc: "تصميم ستريت وير أسود جريء بخامة عالية الجودة.",
        img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80"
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
    showToast: (msg) => {
        const toast = document.createElement("div");
        toast.innerText = msg;
        toast.style.cssText = "position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#facc15;color:#000;padding:10px 20px;border-radius:6px;z-index:99999;font-weight:900;box-shadow:0 6px 20px rgba(0,0,0,0.6);";
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2600);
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
            ordersBox.innerHTML = State.orders.length
                ? State.orders.map((o) => `<div style="border:1px solid #242429;background:#08080a;padding:12px;border-radius:8px;margin-bottom:8px;"><div style="display:flex;justify-content:space-between;font-weight:800;color:#fff;"><span>طلب: <span class="text-primary">${esc(o.id)}</span></span><span>${esc(o.total)} ج.م</span></div><div style="font-size:0.82rem;margin-top:4px;">${esc(o.statusText)} — ${esc(o.gov)}</div></div>`).join("")
                : "لم تقم بإرسال طلبات بعد.";
        }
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
    render: () => {
        const grid = document.getElementById("productGrid");
        if (!grid) return;
        let items = ProductsDB.filter((p) => {
            const matchSeason = State.currentFilter === "all" || p.season === State.currentFilter;
            const matchSearch = !State.searchQuery || p.title.toLowerCase().includes(State.searchQuery);
            return matchSeason && matchSearch;
        });

        if (State.currentSort === "price-asc") {
            items = [...items].sort((a, b) => a.price - b.price);
        } else if (State.currentSort === "price-desc") {
            items = [...items].sort((a, b) => b.price - a.price);
        }

        const sizes = ["S", "M", "L", "XL"];
        grid.innerHTML = items.map((p) => {
            const chosenSize = State.selectedSizes[p.id] || "L";
            const isWished = State.wishlist.includes(p.id);
            const imgUrl = esc(safeUrl(p.img));
            const pid = Number(p.id);
            return `
            <div class="product-card">
                <div class="product-image">
                    <img src="${imgUrl}" alt="${esc(p.title)}" loading="lazy" data-zoom="${imgUrl}" width="600" height="800" onerror="this.onerror=null;this.src=this.src.replace(/\.png\.png$/,'.png');">
                    <span class="season-badge">${esc(p.seasonLabel)}</span>
                    ${p.lowStockText ? `<span class="low-stock-badge">${esc(p.lowStockText)}</span>` : ""}
                    <button type="button" class="wish-floating-btn ${isWished ? "active" : ""}" onclick="UI.toggleWishlist(${pid})" aria-label="المفضلة">
                        <svg class="ic" aria-hidden="true"><use href="#i-heart${isWished ? "-solid" : ""}"/></svg>
                    </button>
                </div>
                <div class="product-info">
                    <div>
                        <div class="product-code">EXO-00${pid}</div>
                        <h3 class="product-title">${esc(p.title)}</h3>
                        <div class="product-price">${esc(p.price)} ج.م</div>
                        <div class="active-size-label">المقاس: <strong>${esc(chosenSize)}</strong></div>
                        <div class="sizes">
                            ${sizes.map((s) => `<button type="button" class="size-btn ${chosenSize === s ? "selected" : ""}" onclick="Store.selectSize(${pid}, '${s}')" aria-pressed="${chosenSize === s}">${s}</button>`).join("")}
                        </div>
                    </div>
                    <div class="card-btns">
                        <button type="button" class="btn-add-cart" onclick="Cart.add(${pid})">أضف للسلة</button>
                        <button type="button" class="btn-eye" onclick="UI.openGalleryModal(${pid})" title="معاينة" aria-label="معاينة"><svg class="ic" aria-hidden="true"><use href="#i-eye"/></svg></button>
                    </div>
                </div>
            </div>`;
        }).join("");
        if (typeof MotionSystem !== "undefined") MotionSystem.observeTargets();
    }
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
    remove: (index) => { State.cart.splice(index, 1); Cart.save(); Cart.updateUI(); },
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

        if (countEl) countEl.innerText = totalQty;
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
            </div>`).join("");
    },
    checkoutWhatsApp: () => {
        if (State.cart.length === 0) return UI.showToast("السلة فارغة! أضف منتجاً أولاً.");
        const name = document.getElementById("orderName").value.trim(),
              phone = document.getElementById("orderPhone").value.trim(),
              gov = document.getElementById("orderGov").value,
              address = document.getElementById("orderAddress").value.trim();
        if (!name || !phone || !address) return UI.showToast("يرجى إدخال الاسم ورقم الموبايل والعنوان.");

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

        State.orders.unshift({ id: orderId, name, phone, gov, total, step: 1, statusText: "تم تأكيد الطلب وجاري التجهيز" });
        localStorage.setItem("exodia_orders", JSON.stringify(State.orders.slice(0, 20)));
        Analytics.trackCheckout();
        UI.updateDashboard();

        let message = `*طلب جديد - EXODIA HUB*\nرقم التتبع: *${orderId}*\n\nالاسم: ${name}\nالموبايل: ${phone}\nالمحافظة: ${gov}\nالعنوان: ${address}\n\nالمنتجات:\n`;
        State.cart.forEach((item, index) => { message += `${index + 1}. ${item.title} (${item.size}) × ${item.qty} = ${item.price * item.qty} ج.م\n`; });
        message += `\nالمنتجات: ${subtotal} ج.م`;
        if (discount > 0) message += `\nالخصم (${State.promoCode}): -${discount} ج.م`;
        message += `\nالشحن: ${isFreeShip ? "مجاني" : shipping + " ج.م"}`;
        message += `\nطريقة الدفع: الدفع عند الاستلام (كاش)`;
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
    boot("rack", () => RackSystem.init());
    boot("looks", () => LooksSystem.init());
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
