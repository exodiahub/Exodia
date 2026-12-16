/**
 * EXODIA HUB — لوحة إدارة المنتجات
 *
 * ⚠️ اقرا السطور دي قبل أي حاجة — اللوحة مش هتفتح غير بعد ما تعملها:
 *
 * 1) Firebase Console → Authentication → Sign-in method → فعّل "Email/Password".
 * 2) نفس الصفحة → تبويب Users → Add user → اكتب إيميلك وباسورد قوية (دي باسوردك إنت، مش في الكود).
 * 3) Project settings (الترس) → Your apps → Web app → انسخ كائن firebaseConfig والصقه في FIREBASE_CONFIG تحت.
 *
 * مفيش أي باسورد أو إيميل أدمن مكتوب في الملف ده ولا في أي ملف تاني في الموقع.
 * لو FIREBASE_CONFIG فاضية، أو مفيش مستخدم مسجّل دخول: اللوحة بتظهر مقفولة برسالة عربي،
 * ومفيش أي طريق لتعديل المنتجات من غير تسجيل دخول ناجح.
 */

/* ===== 1) إعدادات Firebase (من Firebase Console) ===== */
const FIREBASE_CONFIG = {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
};

/* ===== 2) اختياري: لو عايز تقفل اللوحة على إيميلات معيّنة، اكتبهم هنا ===== */
const ADMIN_EMAILS = [];   // مثال: ["owner@example.com", "manager@example.com"]

/* ===== 3) إصدار الـ SDK (موديولات ES من جوجل، مفيش مكتبات تانية) ===== */
const FIREBASE_SDK = "10.12.2";

const ExodiaAdmin = (() => {
    const CUSTOM_DB_KEY = "exodia_admin_products_v1";

    let snapshotProducts = [];
    let fbUser = null;
    let fbAuth = null;
    let fbApi = null;
    let lastError = "";

    /* ---------- أدوات صغيرة ---------- */
    function esc(value) {
        return String(value === undefined || value === null ? "" : value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function safeUrl(value) {
        const url = String(value || "").trim();
        if (!url) return "";
        if (/^[a-z][a-z0-9+.-]*:/i.test(url)) {
            return /^(https?:|data:image\/)/i.test(url) ? url : "";
        }
        return url;
    }

    function notify(msg) {
        if (typeof UI !== "undefined" && typeof UI.showToast === "function") {
            UI.showToast(msg);
        } else {
            console.log("[EXODIA ADMIN]", msg);
        }
    }

    function isConfigured() {
        return Boolean(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId && FIREBASE_CONFIG.appId);
    }

    function isSignedIn() {
        return Boolean(fbUser);
    }

    function overlayEl() {
        return document.getElementById("exodiaAdminOverlay");
    }

    function boxEl() {
        return document.getElementById("exodiaAdminBox");
    }

    function firebaseMessage(err) {
        const code = (err && err.code) || "";
        const map = {
            "auth/invalid-credential": "الإيميل أو الباسورد غلط.",
            "auth/wrong-password": "الباسورد غلط.",
            "auth/user-not-found": "مفيش مستخدم بالإيميل ده في Firebase.",
            "auth/invalid-email": "صيغة الإيميل مش صح.",
            "auth/too-many-requests": "محاولات كتير. استنى دقيقة وجرب تاني.",
            "auth/network-request-failed": "مشكلة في النت. جرب تاني.",
            "auth/operation-not-allowed": "لازم تفعّل Email/Password في Firebase Authentication الأول.",
            "auth/unauthorized-domain": "الدومين بتاعك مش مضاف في Authorized domains في Firebase."
        };
        return map[code] || ("تعذر تسجيل الدخول" + (code ? " (" + code + ")" : ""));
    }

    /* ---------- Firebase ---------- */
    async function loadFirebase() {
        if (fbApi) return fbApi;
        const base = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK}`;
        const [appMod, authMod] = await Promise.all([
            import(`${base}/firebase-app.js`),
            import(`${base}/firebase-auth.js`)
        ]);
        const app = appMod.initializeApp(FIREBASE_CONFIG);
        fbAuth = authMod.getAuth(app);
        fbApi = { auth: authMod };
        authMod.onAuthStateChanged(fbAuth, (user) => {
            const email = (user && user.email ? user.email : "").toLowerCase();
            const allowed = !ADMIN_EMAILS.length || ADMIN_EMAILS.map((e) => String(e).toLowerCase()).includes(email);
            fbUser = user && allowed ? user : null;
            if (!overlayEl() || !overlayEl().classList.contains("open")) return;
            if (isSignedIn()) {
                syncProductsDB();
                renderDashboard();
            } else if (user && !allowed) {
                renderLocked("not-allowed");
            } else {
                renderLoginView();
            }
        });
        return fbApi;
    }

    /* ---------- المنتجات (تخزين محلي على الجهاز ده) ---------- */
    function syncProductsDB() {
        if (typeof ProductsDB === "undefined" || !Array.isArray(ProductsDB)) return;
        if (!snapshotProducts.length) {
            snapshotProducts = ProductsDB.map((p) => ({ ...p }));
        }
        let savedList = [];
        try {
            savedList = JSON.parse(localStorage.getItem(CUSTOM_DB_KEY)) || [];
        } catch (e) {
            savedList = [];
        }
        if (Array.isArray(savedList) && savedList.length > 0) {
            ProductsDB.length = 0;
            savedList.forEach((item) => ProductsDB.push({ ...item }));
        } else {
            ProductsDB.length = 0;
            snapshotProducts.forEach((item) => ProductsDB.push({ ...item }));
        }
    }

    function saveProductsDB() {
        if (typeof ProductsDB === "undefined") return;
        try {
            localStorage.setItem(CUSTOM_DB_KEY, JSON.stringify(ProductsDB));
        } catch (e) {
            notify("تعذر حفظ المنتجات في المتصفح. الصور الكبيرة بتملأ التخزين — استخدم رابط صورة بدل ملف.");
        }
    }

    function refreshStoreViews() {
        if (typeof Store !== "undefined" && typeof Store.render === "function") Store.render();
        if (typeof RackSystem !== "undefined" && typeof RackSystem.init === "function") RackSystem.init();
        if (typeof LooksSystem !== "undefined" && typeof LooksSystem.init === "function") LooksSystem.init();
    }

    /* ---------- الشكل ---------- */
    function injectAdminStyles() {
        if (document.getElementById("exodiaAdminStyles")) return;
        const style = document.createElement("style");
        style.id = "exodiaAdminStyles";
        style.textContent = `
            #exodiaAdminOverlay {
                position: fixed; inset: 0;
                background: rgba(0, 0, 0, 0.88);
                backdrop-filter: blur(6px);
                z-index: 99990;
                display: none; justify-content: center; align-items: center;
                padding: 14px; overflow-y: auto;
            }
            #exodiaAdminOverlay.open { display: flex; }
            .adm-box {
                width: 100%; max-width: 780px; max-height: 90vh; overflow-y: auto;
                background: #0b0b0e; border: 1.5px solid #facc15; border-radius: 12px;
                padding: 20px; color: #ffffff; box-shadow: 0 18px 50px rgba(0, 0, 0, 0.8);
            }
            .adm-head {
                display: flex; justify-content: space-between; align-items: center;
                border-bottom: 1px solid #242429; padding-bottom: 12px; margin-bottom: 16px;
                gap: 8px; flex-wrap: wrap;
            }
            .adm-title { font-size: 1.15rem; font-weight: 900; }
            .adm-title span { color: #facc15; }
            .adm-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; margin-bottom: 12px; }
            .adm-field label { display: block; font-size: 0.8rem; color: #a1a1aa; margin-bottom: 4px; font-weight: 700; }
            .adm-input, .adm-select, .adm-textarea {
                width: 100%; padding: 9px 11px; background: #050505;
                border: 1px solid #242429; border-radius: 7px; color: #ffffff;
                font-family: inherit; font-size: 0.9rem;
            }
            .adm-input:focus, .adm-select:focus, .adm-textarea:focus { border-color: #facc15; }
            .adm-btn { padding: 10px 16px; border-radius: 7px; background: #facc15; color: #000; font-weight: 900; font-size: 0.85rem; }
            .adm-btn:hover { background: #ffffff; }
            .adm-btn-sec {
                padding: 9px 14px; border-radius: 7px; background: #141419; color: #ffffff;
                border: 1px solid #242429; font-weight: 800; font-size: 0.82rem;
                min-height: 40px;
            }
            .adm-btn-sec:hover { border-color: #facc15; color: #facc15; }
            .adm-btn-del {
                padding: 8px 12px; border-radius: 6px; background: #241012; color: #fca5a5;
                border: 1px solid #7f1d1d; font-weight: 800; font-size: 0.78rem; min-height: 38px;
            }
            .adm-prod-row {
                display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;
                background: #050505; border: 1px solid #242429; border-radius: 8px;
                padding: 10px 12px; margin-bottom: 8px;
            }
            .adm-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 16px; }
            .adm-stat { background: #050505; border: 1px solid #242429; border-radius: 8px; padding: 10px; text-align: center; }
            .adm-stat strong { display: block; font-size: 1.2rem; color: #facc15; }
            .adm-stat span { font-size: 0.76rem; color: #a1a1aa; }
            .adm-locked {
                border: 1px dashed #3f3f46; border-radius: 10px; padding: 18px;
                background: #050505; font-size: 0.9rem; line-height: 1.9;
            }
            .adm-locked h3 { color: #facc15; font-size: 1rem; margin-bottom: 8px; }
            .adm-locked ol { padding-inline-start: 20px; color: #d4d4d8; }
            .adm-locked code {
                background: #141419; border: 1px solid #242429; border-radius: 4px;
                padding: 1px 6px; font-size: 0.82rem; direction: ltr; display: inline-block;
            }
            .adm-note { font-size: 0.76rem; color: #a1a1aa; margin-top: 10px; line-height: 1.7; }
        `;
        document.head.appendChild(style);
    }

    function ensureOverlay() {
        if (overlayEl()) return;
        const overlay = document.createElement("div");
        overlay.id = "exodiaAdminOverlay";
        overlay.innerHTML = `<div class="adm-box" id="exodiaAdminBox" role="dialog" aria-modal="true" aria-label="لوحة الإدارة"></div>`;
        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) close();
        });
        document.body.appendChild(overlay);
    }

    const CLOSE_BTN = `<button type="button" class="adm-btn-sec" onclick="ExodiaAdmin.close()" aria-label="إغلاق"><svg class="ic" aria-hidden="true"><use href="#i-xmark"/></svg></button>`;

    /* ---------- الشاشات ---------- */
    function renderLocked(reason) {
        const box = boxEl();
        if (!box) return;
        const reasons = {
            "not-configured": "إعدادات Firebase لسه فاضية في الملف <code>admin.js</code>، فمفيش طريقة آمنة للدخول.",
            "sdk-failed": "مش قادر أحمّل Firebase. اتأكد من النت، ومن إن الدومين مضاف في Authorized domains.",
            "not-allowed": "الإيميل اللي سجلت بيه مش من الإيميلات المسموح لها باللوحة."
        };
        box.innerHTML = `
            <div class="adm-head">
                <div class="adm-title">لوحة إدارة <span>EXODIA HUB</span></div>
                ${CLOSE_BTN}
            </div>
            <div class="adm-locked">
                <h3>اللوحة مقفولة</h3>
                <p>${reasons[reason] || reasons["not-configured"]}</p>
                ${reason === "not-configured" ? `
                <p style="margin-top:12px;font-weight:800;">اللي محتاج تعمله مرة واحدة:</p>
                <ol>
                    <li>افتح Firebase Console واعمل مشروع (مجاني).</li>
                    <li>Authentication ← Sign-in method ← فعّل <code>Email/Password</code>.</li>
                    <li>Authentication ← Users ← <code>Add user</code> واكتب إيميلك وباسورد قوية.</li>
                    <li>Project settings ← Your apps ← Web app ← انسخ <code>firebaseConfig</code>.</li>
                    <li>الصقها في <code>FIREBASE_CONFIG</code> أول <code>admin.js</code> وارفع الملف.</li>
                </ol>
                <p class="adm-note">مفيش أي باسورد مكتوب في كود الموقع. التحقق كله بيحصل عند Firebase، والكود مش بيحتفظ بأسرار.</p>
                ` : ""}
                ${lastError ? `<p class="adm-note">تفاصيل تقنية: ${esc(lastError)}</p>` : ""}
            </div>`;
    }

    function renderLoginView() {
        const box = boxEl();
        if (!box) return;
        box.innerHTML = `
            <div class="adm-head">
                <div class="adm-title">تسجيل دخول الإدارة</div>
                ${CLOSE_BTN}
            </div>
            <form id="admLoginForm">
                <div class="adm-field" style="margin-bottom:10px;">
                    <label for="admEmailInput">البريد الإلكتروني</label>
                    <input type="email" id="admEmailInput" class="adm-input" autocomplete="username" required />
                </div>
                <div class="adm-field" style="margin-bottom:12px;">
                    <label for="admPassInput">كلمة المرور</label>
                    <input type="password" id="admPassInput" class="adm-input" autocomplete="current-password" required />
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="submit" class="adm-btn">دخول</button>
                    <button type="button" class="adm-btn-sec" onclick="ExodiaAdmin.close()">إلغاء</button>
                </div>
                <p class="adm-note">الدخول بيتحقق منه Firebase Authentication. مفيش باسورد محفوظ في كود الموقع.</p>
            </form>`;
        const form = document.getElementById("admLoginForm");
        if (form) form.addEventListener("submit", (e) => ExodiaAdmin.login(e));
        setTimeout(() => document.getElementById("admEmailInput")?.focus(), 80);
    }

    function renderDashboard() {
        const box = boxEl();
        if (!box) return;
        if (!isSignedIn()) return renderLocked(isConfigured() ? "not-configured" : "not-configured");

        const list = typeof ProductsDB !== "undefined" ? ProductsDB : [];
        const ordersCount = typeof State !== "undefined" && Array.isArray(State.orders) ? State.orders.length : 0;
        const visitsCount = typeof Analytics !== "undefined" && Analytics.data ? Analytics.data.visits : 0;

        box.innerHTML = `
            <div class="adm-head">
                <div class="adm-title">لوحة إدارة <span>EXODIA HUB</span></div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="adm-btn-sec" onclick="ExodiaAdmin.logout()">تسجيل خروج</button>
                    ${CLOSE_BTN}
                </div>
            </div>

            <div class="adm-stats">
                <div class="adm-stat"><strong>${esc(list.length)}</strong><span>إجمالي المنتجات</span></div>
                <div class="adm-stat"><strong>${esc(ordersCount)}</strong><span>الطلبات (المتصفح ده)</span></div>
                <div class="adm-stat"><strong>${esc(visitsCount)}</strong><span>الزيارات (المتصفح ده)</span></div>
            </div>

            <form id="admAddForm" style="background:#050505;border:1px solid #242429;border-radius:10px;padding:14px;margin-bottom:16px;">
                <h3 style="font-size:0.98rem;font-weight:900;color:#facc15;margin-bottom:10px;">إضافة منتج جديد</h3>
                <div class="adm-grid">
                    <div class="adm-field">
                        <label for="admProdTitle">اسم المنتج</label>
                        <input type="text" id="admProdTitle" class="adm-input" placeholder="مثال: تيشيرت أصفر ليميتد" required />
                    </div>
                    <div class="adm-field">
                        <label for="admProdPrice">السعر (ج.م)</label>
                        <input type="number" id="admProdPrice" class="adm-input" min="1" placeholder="450" required />
                    </div>
                    <div class="adm-field">
                        <label for="admProdSeason">الموسم</label>
                        <select id="admProdSeason" class="adm-select">
                            <option value="winter">شتوي</option>
                            <option value="summer">صيفي</option>
                        </select>
                    </div>
                    <div class="adm-field">
                        <label for="admProdCat">القسم في المتجر</label>
                        <select id="admProdCat" class="adm-select">
                            <option value="auto">تلقائي من الاسم</option>
                            <option value="jackets">جواكت</option>
                            <option value="hoodies">هودي</option>
                            <option value="tees">تيشيرتات</option>
                            <option value="pants">بناطيل</option>
                        </select>
                    </div>
                </div>
                <div class="adm-grid">
                    <div class="adm-field">
                        <label for="admProdImg">رابط الصورة</label>
                        <input type="text" id="admProdImg" class="adm-input" placeholder="https://... أو ./my-photo.jpg" />
                    </div>
                    <div class="adm-field">
                        <label for="admProdStock">شارة مخزون منخفض (اختياري)</label>
                        <input type="text" id="admProdStock" class="adm-input" placeholder="مثال: متبقي 3 قطع فقط" />
                    </div>
                </div>
                <div class="adm-field" style="margin-bottom:10px;">
                    <label for="admProdFile">أو ارفع صورة من جهازك (تشتغل مع server.js بس)</label>
                    <input type="file" id="admProdFile" accept="image/*" class="adm-input" />
                    <div id="admImgStatus" class="adm-note"></div>
                </div>
                <div class="adm-field" style="margin-bottom:12px;">
                    <label for="admProdDesc">وصف المنتج</label>
                    <textarea id="admProdDesc" class="adm-textarea" rows="2" placeholder="الخامة والقصة..."></textarea>
                </div>
                <button type="submit" class="adm-btn">إضافة المنتج للمتجر</button>
            </form>

            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                <h3 style="font-size:0.98rem;font-weight:900;">المنتجات الحالية (${esc(list.length)})</h3>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="adm-btn-sec" onclick="ExodiaAdmin.changePassword()">إعادة تعيين كلمة السر</button>
                    <button type="button" class="adm-btn-sec" onclick="ExodiaAdmin.resetDefaultProducts()">استعادة الافتراضي</button>
                </div>
            </div>

            <div>
                ${list.map((p, idx) => `
                    <div class="adm-prod-row">
                        <div style="display:flex;align-items:center;gap:10px;">
                            <img src="${esc(safeUrl(p.img))}" alt="" style="width:44px;height:44px;object-fit:cover;border-radius:6px;border:1px solid #242429;" onerror="this.style.display='none'" />
                            <div>
                                <div style="font-weight:800;font-size:0.88rem;">${esc(p.title)}</div>
                                <div style="font-size:0.78rem;color:#a1a1aa;">${esc(p.seasonLabel || p.season)} ${p.lowStockText ? "• " + esc(p.lowStockText) : ""}</div>
                            </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:8px;">
                            <input type="number" id="admPrice_${idx}" class="adm-input" style="width:96px;padding:6px 8px;" value="${esc(p.price)}" min="1" aria-label="سعر ${esc(p.title)}" />
                            <button type="button" class="adm-btn-sec" onclick="ExodiaAdmin.updatePrice(${idx})">حفظ السعر</button>
                            <button type="button" class="adm-btn-del" onclick="ExodiaAdmin.deleteProduct(${idx})">حذف</button>
                        </div>
                    </div>
                `).join("") || '<p style="color:#a1a1aa;font-size:0.85rem;">لا توجد منتجات حالياً.</p>'}
            </div>

            <p class="adm-note">
                المنتجات بتتحفظ في المتصفح اللي إنت فاتح منه اللوحة (localStorage)، فالتعديلات مش بتوصل لزوار الموقع على أجهزتهم.
                لما تجهز Firestore، هننقل الحفظ هناك عشان كل الزوار يشوفوا نفس المنتجات.
            </p>`;

        const form = document.getElementById("admAddForm");
        if (form) form.addEventListener("submit", (e) => ExodiaAdmin.addProduct(e));

        const fileInput = document.getElementById("admProdFile");
        if (fileInput) {
            fileInput.addEventListener("change", async () => {
                const file = fileInput.files && fileInput.files[0];
                const status = document.getElementById("admImgStatus");
                if (!file || !status) return;
                status.textContent = "جارٍ الرفع...";
                try {
                    const dataUrl = await new Promise((resolve, reject) => {
                        const reader = new FileReader();
                        reader.onload = () => resolve(String(reader.result || ""));
                        reader.onerror = () => reject(new Error("read-failed"));
                        reader.readAsDataURL(file);
                    });
                    const resp = await fetch("/save-image", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ fileName: file.name || "product.png", base64Data: dataUrl })
                    });
                    const json = await resp.json();
                    if (json && json.ok && json.localPath) {
                        document.getElementById("admProdImg").value = json.localPath;
                        status.textContent = "تم النسخ لمجلد الموقع: " + json.localPath;
                    } else {
                        status.textContent = "مرفوض من السيرفر.";
                    }
                } catch (e) {
                    status.textContent = "الرفع مش متاح على جيت هاب (محتاج server.js). ارفع الصورة مع الموقع أو استخدم رابط صورة.";
                }
            });
        }
    }

    /* ---------- التحكم ---------- */
    async function open() {
        injectAdminStyles();
        ensureOverlay();
        const ov = overlayEl();
        if (ov) ov.classList.add("open");

        if (!isConfigured()) {
            renderLocked("not-configured");
            return;
        }
        if (isSignedIn()) {
            syncProductsDB();
            renderDashboard();
            return;
        }
        renderLoginView();
        try {
            await loadFirebase();
            if (isSignedIn()) { syncProductsDB(); renderDashboard(); }
        } catch (e) {
            lastError = e && e.message ? e.message : "";
            renderLocked("sdk-failed");
        }
    }

    function close() {
        const ov = overlayEl();
        if (ov) ov.classList.remove("open");
    }

    /* ---------- التهيئة ---------- */
    function init() {
        injectAdminStyles();
        /* قراءة المنتجات المحفوظة بتشتغل دايمًا (قراءة بس) — الكتابة مقفولة لحد ما تسجّل دخول */
        syncProductsDB();
        refreshStoreViews();
    }

    document.addEventListener("DOMContentLoaded", init);

    return {
        toggle() {
            const ov = overlayEl();
            if (ov && ov.classList.contains("open")) close();
            else open();
        },
        open,
        close,
        async login(e) {
            e.preventDefault();
            const email = (document.getElementById("admEmailInput")?.value || "").trim();
            const pass = document.getElementById("admPassInput")?.value || "";
            if (!email || !pass) return notify("اكتب الإيميل والباسورد.");
            try {
                await loadFirebase();
                await fbApi.auth.signInWithEmailAndPassword(fbAuth, email, pass);
                notify("تم تسجيل الدخول");
            } catch (err) {
                notify(firebaseMessage(err));
            }
        },
        async logout() {
            try {
                if (fbApi && fbAuth) await fbApi.auth.signOut(fbAuth);
            } catch (e) { /* متجاهل */ }
            fbUser = null;
            renderLoginView();
            notify("تم تسجيل الخروج");
        },
        addProduct(e) {
            e.preventDefault();
            if (!isSignedIn()) return notify("اللوحة مقفولة. سجّل دخول الأول.");
            if (typeof ProductsDB === "undefined") return;
            const title = (document.getElementById("admProdTitle")?.value || "").trim();
            const price = Number(document.getElementById("admProdPrice")?.value || 0);
            const season = document.getElementById("admProdSeason")?.value || "summer";
            const img = safeUrl((document.getElementById("admProdImg")?.value || "").trim());
            const lowStockText = (document.getElementById("admProdStock")?.value || "").trim();
            const desc = (document.getElementById("admProdDesc")?.value || "").trim() || "منتج جديد من تشكيلة EXODIA HUB.";
            if (!title || price <= 0) return notify("أدخل اسم المنتج وسعراً صحيحاً");

            const nextId = ProductsDB.reduce((m, item) => Math.max(m, Number(item.id) || 0), 0) + 1;
            const catPick = (document.getElementById("admProdCat")?.value || "auto");
            const newItem = { id: nextId, title, season, seasonLabel: season === "winter" ? "شتوي" : "صيفي", price, desc, img };
            /* القسم: إما اختيار صريح من اللوحة، أو يتحدد من اسم المنتج أوتوماتيك */
            newItem.cat = catPick !== "auto" ? catPick
                : (typeof guessCat === "function" ? guessCat(title) : "other");
            if (lowStockText) newItem.lowStockText = lowStockText;

            ProductsDB.push(newItem);
            saveProductsDB();
            refreshStoreViews();
            renderDashboard();
            notify(`تمت إضافة "${title}"`);
        },
        updatePrice(idx) {
            if (!isSignedIn()) return notify("اللوحة مقفولة. سجّل دخول الأول.");
            if (typeof ProductsDB === "undefined" || !ProductsDB[idx]) return;
            const val = Number(document.getElementById(`admPrice_${idx}`)?.value || 0);
            if (val <= 0) return notify("أدخل سعراً صحيحاً");
            ProductsDB[idx].price = val;
            saveProductsDB();
            refreshStoreViews();
            renderDashboard();
            notify("تم تحديث السعر");
        },
        deleteProduct(idx) {
            if (!isSignedIn()) return notify("اللوحة مقفولة. سجّل دخول الأول.");
            if (typeof ProductsDB === "undefined" || !ProductsDB[idx]) return;
            const removed = ProductsDB[idx].title;
            ProductsDB.splice(idx, 1);
            saveProductsDB();
            refreshStoreViews();
            renderDashboard();
            notify(`تم حذف "${removed}"`);
        },
        resetDefaultProducts() {
            if (!isSignedIn()) return notify("اللوحة مقفولة. سجّل دخول الأول.");
            if (!snapshotProducts.length || typeof ProductsDB === "undefined") return;
            localStorage.removeItem(CUSTOM_DB_KEY);
            ProductsDB.length = 0;
            snapshotProducts.forEach((item) => ProductsDB.push({ ...item }));
            refreshStoreViews();
            renderDashboard();
            notify("تمت استعادة المنتجات الافتراضية");
        },
        async changePassword() {
            if (!isSignedIn()) return notify("اللوحة مقفولة. سجّل دخول الأول.");
            try {
                await fbApi.auth.sendPasswordResetEmail(fbAuth, fbUser.email);
                notify("بعتنالك إيميل لإعادة تعيين كلمة السر على " + fbUser.email);
            } catch (err) {
                notify(firebaseMessage(err));
            }
        }
    };
})();

function toggleAdminPanel() {
    ExodiaAdmin.toggle();
}
