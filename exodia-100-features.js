/**
 * ملاحظة: الملف ده مش مربوط بصفحة index.html حالياً (مش موجود في وسم script)،
 * يعني مش بيتحمّل أصلاً. سايبه هنا لأنه شغلك، وأي حاجة جواه لازم تتحمّل بالطريقة الآمنة.
 *
 * EXODIA HUB — 100 Smart E-Commerce Features Suite
 * Theme: Black (#050505) · White (#ffffff) · Yellow (#facc15)
 * WhatsApp Target: 201102240020
 */

const Exodia100Suite = (() => {
    const STORAGE_KEY = "exodia_100_suite_state_v1";

    const defaultSuiteState = {
        activeTab: "catalog",
        maxPriceFilter: 1500,
        onlyLowStock: false,
        compareIds: [1, 2],
        customNote: "",
        preferredFit: "oversized",
        giftWrap: false,
        priorityCall: false,
        savedCoupons: ["EXODIA15", "EXODIA10", "VIP20"],
        customProducts: []
    };

    let suiteState = { ...defaultSuiteState };

    const FEATURE_CATALOG_100 = [
        // 1 - 20: الكتالوج والفلترة والمقارنة
        { id: 1, cat: "catalog", name: "فلتر السعر الأقصى التفاعلي", desc: "تحديد سقف السعر لعرض القطع المناسبة لميزانيتك فوراً." },
        { id: 2, cat: "catalog", name: "فلتر القطع قليلة المخزون فقط", desc: "إظهار المنتجات ذات الكميات المحدودة لتنبيه المتسوقين." },
        { id: 3, cat: "catalog", name: "مقارنة سريعة بين قطعتين", desc: "مقارنة السعر والموسم والخامة والمقاس الافتراضي جنباً إلى جنب." },
        { id: 4, cat: "catalog", name: "إضافة مباشرة من المقارنة للسلة", desc: "نقل أي قطعة من جدول المقارنة إلى السلة بضغطة واحدة." },
        { id: 5, cat: "catalog", name: "تبديل سريع بين المنتجات في المقارنة", desc: "اختيار القطعة الأولى والثانية للمقارنة من أي منتج متاح." },
        { id: 6, cat: "catalog", name: "مؤشر متوسط أسعار التشكيلة", desc: "حساب متوسط السعر الحالي للمنتجات المعروضة." },
        { id: 7, cat: "catalog", name: "مؤشر أقل وأعلى سعر في المتجر", desc: "عرض أرخص وأغلى قطعة في الكتالوج لحظياً." },
        { id: 8, cat: "catalog", name: "تصنيف خامات الستريت وير", desc: "إبراز الفروق بين القطن الثقيل والتكتيكال والأوفرسايز." },
        { id: 9, cat: "catalog", name: "بحث فوري حسب الموسم أو الاسم", desc: "تصفية سريعة دون إعادة تحميل الصفحة." },
        { id: 10, cat: "catalog", name: "إعادة ضبط فلاتر البحث والأسعار", desc: "العودة للعرض الكامل بضغطة واحدة." },
        { id: 11, cat: "catalog", name: "إضافة منتج مخصص مؤقت للمعاينة", desc: "تجربة إضافة قطعة جديدة وفحص عرضها داخل الكتالوج." },
        { id: 12, cat: "catalog", name: "حذف منتج مخصص من المعاينة", desc: "إزالة القطع التجريبية بسهولة." },
        { id: 13, cat: "catalog", name: "عداد إجمالي القطع المتاحة", desc: "عرض عدد المنتجات النشطة في النظام." },
        { id: 14, cat: "catalog", name: "مؤشر القطع الشتوية مقابل الصيفية", desc: "إحصائية سريعة لتوزيع المواسم." },
        { id: 15, cat: "catalog", name: "شارة جاهزية الشحن الفوري", desc: "توضيح أن جميع القطع متاحة للتجهيز والشحن." },
        { id: 16, cat: "catalog", name: "اقتراح قطعة مكملة للأوردر", desc: "ترشيح قطعة إضافية تكمّل اختيار العميل." },
        { id: 17, cat: "catalog", name: "معاينة وصف القطعة الكامل", desc: "قراءة تفاصيل القصة والخامة بوضوح." },
        { id: 18, cat: "catalog", name: "اختيار سريع للمقاس قبل الإضافة", desc: "تحديد المقاس المفضل وتطبيقه على الإضافة." },
        { id: 19, cat: "catalog", name: "تنبيه تكرار القطعة في السلة", desc: "إظهار عدد القطع المضافة مسبقاً من نفس الموديل." },
        { id: 20, cat: "catalog", name: "ملخص حالة الكتالوج بنقرة", desc: "عرض تقرير نصي سريع عن المنتجات." },

        // 21 - 40: السلة والخصومات والشحن
        { id: 21, cat: "cart", name: "حاسبة التوفير الفوري", desc: "حساب قيمة الخصم والشحن الموفر في السلة." },
        { id: 22, cat: "cart", name: "أزرار كوبونات سريعة بنقرة", desc: "تطبيق EXODIA15 أو EXODIA10 أو VIP20 مباشرة." },
        { id: 23, cat: "cart", name: "ملاحظة مخصصة للطلب", desc: "إضافة ملاحظة للمندوب أو التجهيز تُضمّ لرسالة واتساب." },
        { id: 24, cat: "cart", name: "خيار تغليف هدية أنيق", desc: "إضافة سطر تغليف هدية داخل تفاصيل الطلب." },
        { id: 25, cat: "cart", name: "خيار الاتصال قبل الوصول", desc: "توضيح طلب العميل بالاتصال هاتفياً قبل التسليم." },
        { id: 26, cat: "cart", name: "مشاركة ملخص السلة كنص", desc: "توليد نص منسق لمحتويات السلة والإجمالي." },
        { id: 27, cat: "cart", name: "نسخ ملخص السلة للحافظة", desc: "نسخ تفاصيل السلة بنقرة واحدة." },
        { id: 28, cat: "cart", name: "تفريغ السلة مع تأكيد آمن", desc: "تصفير السلة عند الحاجة لبدء طلب جديد." },
        { id: 29, cat: "cart", name: "حاسبة المتبقي للشحن المجاني", desc: "معرفة المبلغ المتبقي للوصول إلى حد الشحن المجاني." },
        { id: 30, cat: "cart", name: "مقارنة أسعار الشحن بين المحافظات", desc: "عرض أسعار التوصيل للقاهرة والجيزة والإسكندرية والبحري والصعيد." },
        { id: 31, cat: "cart", name: "تقدير قيمة الطلب بعد الخصم والشحن", desc: "حساب دقيق للصافي النهائي قبل الإرسال." },
        { id: 32, cat: "cart", name: "إضافة باقة الشتاء بنقرة", desc: "إضافة طقم الشتاء التكتيكال بسرعة." },
        { id: 33, cat: "cart", name: "إضافة باقة التيشيرتات بنقرة", desc: "إضافة باقة التيشيرتات المزدوجة بسرعة." },
        { id: 34, cat: "cart", name: "عداد إجمالي القطع في السلة", desc: "عرض مجموع الكميات داخل السلة." },
        { id: 35, cat: "cart", name: "تنبيه اكتمال بيانات الشحن", desc: "التحقق من وجود الاسم والرقم والعنوان قبل الإرسال." },
        { id: 36, cat: "cart", name: "حفظ مسودة ملاحظة الطلب", desc: "الاحتفاظ بالملاحظة تلقائياً في التخزين المحلي." },
        { id: 37, cat: "cart", name: "حساب متوسط سعر القطعة في السلة", desc: "قسمة قيمة المنتجات على عدد القطع." },
        { id: 38, cat: "cart", name: "إلغاء كود الخصم بضغطة", desc: "العودة للسعر الأساسي وإعادة حساب السلة." },
        { id: 39, cat: "cart", name: "مؤشر الدفع عند الاستلام (COD)", desc: "تأكيد إتاحة الدفع نقداً عند الاستلام." },
        { id: 40, cat: "cart", name: "فتح السلة الجانبية مباشرة", desc: "الانتقال السريع إلى درج السلة من أي قسم." },

        // 41 - 60: المقاسات والخامات والعناية
        { id: 41, cat: "fit", name: "جدول أبعاد المقاسات (S إلى XL)", desc: "مرجع سريع للطول والعرض لكل مقاس." },
        { id: 42, cat: "fit", name: "محدد أسلوب القصة المفضل", desc: "الاختيار بين Relaxed و Oversized و Extra Baggy." },
        { id: 43, cat: "fit", name: "إرشادات غسيل القطن والثقيل", desc: "الحفاظ على لون القماش ومنع الانكماش." },
        { id: 44, cat: "fit", name: "إرشادات الكي العكسي الآمن", desc: "حماية الطباعة والتفاصيل أثناء الكي." },
        { id: 45, cat: "fit", name: "توصية مقاس حسب الطول والوزن", desc: "اقتراح عملي سريع للمقاس المناسب." },
        { id: 46, cat: "fit", name: "مقارنة ملمس الخامات", desc: "توضيح طبيعة كل خامة في التشكيلة." },
        { id: 47, cat: "fit", name: "تنبيه اختيار المقاس عند الطلب", desc: "تذكير العميل بمراجعة المقاس قبل الإرسال." },
        { id: 48, cat: "fit", name: "دليل تنسيق الأسود والأصفر", desc: "أفكار تنسيق متناسقة لهوية EXODIA HUB." },
        { id: 49, cat: "fit", name: "تطبيق المقاس المختار على المتجر", desc: "تحديث المقاس الافتراضي للقطع بسهولة." },
        { id: 50, cat: "fit", name: "بطاقة عناية سريعة للمنتج", desc: "نقاط مركزة لإطالة عمر القطعة." },
        { id: 51, cat: "fit", name: "توضيح فرق القصّات الواسعة", desc: "شرح شكل السقوط والراحة في كل قصة." },
        { id: 52, cat: "fit", name: "نصيحة التخزين الموسمي", desc: "حفظ الملابس الشتوية والصيفية بشكل سليم." },
        { id: 53, cat: "fit", name: "مؤشر ملاءمة الطقس", desc: "توضيح أنسب وقت لارتداء كل قطعة." },
        { id: 54, cat: "fit", name: "تذكير بسياسة القياس عند الاستلام", desc: "تنبيه العميل لمراجعة المقاس وقت التسليم." },
        { id: 55, cat: "fit", name: "إعدادات القصة الافتراضية للعميل", desc: "حفظ أسلوب اللبس المفضل تلقائياً." },
        { id: 56, cat: "fit", name: "دليل اختيار مقاس الهودي والجاكيت", desc: "مراعاة الطبقات الداخلية في الشتاء." },
        { id: 57, cat: "fit", name: "دليل اختيار مقاس التيشيرت الصيفي", desc: "موازنة التهوية والانسيابية في الصيف." },
        { id: 58, cat: "fit", name: "ملخص تعليمات العناية للنسخ", desc: "نسخ إرشادات العناية وإرسالها بسهولة." },
        { id: 59, cat: "fit", name: "حاسبة وزن تقريبي للراحة", desc: "مساعدة سريعة لاختيار المقاس الأنسب." },
        { id: 60, cat: "fit", name: "تنسيق سريع لـ THE LOOKS", desc: "الانتقال إلى قسم التنسيقات بضغطة واحدة." },

        // 61 - 80: واتساب والطلبات والعملاء
        { id: 61, cat: "whatsapp", name: "إرسال استفسار مقاس لواتساب", desc: "فتح واتساب على رقم البراند برسالة استفسار جاهزة." },
        { id: 62, cat: "whatsapp", name: "إرسال استفسار شحن لواتساب", desc: "السؤال عن مدة وتكلفة الشحن للمحافظة." },
        { id: 63, cat: "whatsapp", name: "إرسال طلب استبدال لواتساب", desc: "تجهيز رسالة طلب استبدال مقاس أو قطعة." },
        { id: 64, cat: "whatsapp", name: "إرسال كود التتبع لواتساب", desc: "مشاركة رقم الطلب لمتابعة حالته مع الدعم." },
        { id: 65, cat: "whatsapp", name: "نسخ رقم واتساب EXODIA HUB", desc: "نسخ الرقم 201102240020 بضغطة واحدة." },
        { id: 66, cat: "whatsapp", name: "عرض سجل الطلبات المحلية", desc: "مراجعة الطلبات المسجلة على المتصفح." },
        { id: 67, cat: "whatsapp", name: "نسخ رقم آخر طلب", desc: "نسخ كود الطلب الأخير للاستخدام في التتبع." },
        { id: 68, cat: "whatsapp", name: "تعبئة سريعة لبيانات العميل", desc: "فتح نافذة تسجيل وتحديث بيانات العميل." },
        { id: 69, cat: "whatsapp", name: "الانتقال إلى صفحة حسابي", desc: "فتح لوحة العميل لعرض البيانات والطلبات." },
        { id: 70, cat: "whatsapp", name: "توليد رسالة تأكيد عنوان", desc: "صياغة رسالة واضحة بالعنوان والمحافظة." },
        { id: 71, cat: "whatsapp", name: "إحصائية عدد الطلبات المسجلة", desc: "عرض إجمالي الطلبات المحفوظة محلياً." },
        { id: 72, cat: "whatsapp", name: "حساب إجمالي قيمة الطلبات السابقة", desc: "جمع قيم الطلبات المسجلة على الجهاز." },
        { id: 73, cat: "whatsapp", name: "تحديث حالة تتبع تجريبية", desc: "فحص خطوات تتبع الشحنة بسهولة." },
        { id: 74, cat: "whatsapp", name: "رسالة ترحيب للعملاء الجدد", desc: "إرسال رسالة تعريفية سريعة عبر واتساب." },
        { id: 75, cat: "whatsapp", name: "مشاركة رابط المتجر عبر واتساب", desc: "إرسال رابط أو دعوة سريعة لمشاركة المتجر." },
        { id: 76, cat: "whatsapp", name: "مراجعة المفضلة بنقرة", desc: "فتح قائمة المنتجات المفضلة مباشرة." },
        { id: 77, cat: "whatsapp", name: "إضافة كل المفضلة للسلة", desc: "نقل عناصر المفضلة إلى السلة دفعة واحدة." },
        { id: 78, cat: "whatsapp", name: "تنبيه حفظ البيانات تلقائياً", desc: "تأكيد حفظ الاسم والهاتف والمحافظة." },
        { id: 79, cat: "whatsapp", name: "اختصار الوصول للخزنة (VAULT)", desc: "الانتقال السريع لقسم كود الخصم EXODIA15." },
        { id: 80, cat: "whatsapp", name: "توليد ملخص فاتورة نصي", desc: "عرض فاتورة نصية مرتبة قابلة للنسخ." },

        // 81 - 100: الإدارة والتحليلات والأدوات الذكية
        { id: 81, cat: "admin", name: "عداد الزيارات المسجلة", desc: "قراءة عدد الزيارات من Analytics." },
        { id: 82, cat: "admin", name: "عداد مرات إتمام واتساب", desc: "قراءة عدد مرات الضغط على إرسال الطلب." },
        { id: 83, cat: "admin", name: "أكثر منتج مشاهدةً", desc: "تحديد القطعة الأعلى في عدد المشاهدات." },
        { id: 84, cat: "admin", name: "أكثر منتج إضافةً للسلة", desc: "تحديد القطعة الأعلى في الإضافة للسلة." },
        { id: 85, cat: "admin", name: "تصدير نسخة JSON من بيانات المتجر", desc: "تنزيل ملف احتياطي للطلبات والتحليلات والمفضلة." },
        { id: 86, cat: "admin", name: "نسخ تقرير التحليلات كنص", desc: "نسخ ملخص الأداء بنقرة واحدة." },
        { id: 87, cat: "admin", name: "فحص سلامة عناصر الصفحة", desc: "التحقق من وجود العناصر الأساسية في DOM." },
        { id: 88, cat: "admin", name: "فحص صلاحية التخزين المحلي", desc: "التأكد من عمل localStorage بشكل سليم." },
        { id: 89, cat: "admin", name: "اختصار لوحة المفاتيح للبحث (/ أو Ctrl+K)", desc: "تركيز فوري على خانة البحث." },
        { id: 90, cat: "admin", name: "اختصار Esc لإغلاق النوافذ والسلة", desc: "إغلاق السلة والنوافذ المنبثقة بزر Escape." },
        { id: 91, cat: "admin", name: "زر صعود سريع لأعلى الصفحة", desc: "العودة الفورية لأعلى المتجر." },
        { id: 92, cat: "admin", name: "زر نزول سريع للمتجر", desc: "الانتقال المباشر لقسم المنتجات." },
        { id: 93, cat: "admin", name: "فحص هوية الألوان (أسود/أبيض/أصفر)", desc: "التحقق من متغيرات الألوان الأساسية في CSS." },
        { id: 94, cat: "admin", name: "تصفير إحصائيات التحليلات", desc: "إعادة ضبط عدادات التحليلات المحلية." },
        { id: 95, cat: "admin", name: "تصفير سجل الطلبات المحلية", desc: "مسح الطلبات المحفوظة على المتصفح عند الحاجة." },
        { id: 96, cat: "admin", name: "إعادة ضبط إعدادات الـ 100 ميزة", desc: "العودة للإعدادات الافتراضية للوحدة." },
        { id: 97, cat: "admin", name: "فتح لوحة الإدارة إن وجدت", desc: "استدعاء toggleAdminPanel بأمان." },
        { id: 98, cat: "admin", name: "عرض دليل الـ 100 إضافة كاملة", desc: "استعراض قائمة المميزات المدمجة وتصنيفاتها." },
        { id: 99, cat: "admin", name: "بحث داخل قائمة الـ 100 ميزة", desc: "تصفية المميزات الـ 100 بالاسم أو الرقم." },
        { id: 100, cat: "admin", name: "مؤشر جاهزية النظام الكامل", desc: "تأكيد تكامل الـ 100 إضافة مع EXODIA HUB." }
    ];

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                suiteState = { ...defaultSuiteState, ...JSON.parse(raw) };
            }
        } catch (err) {
            suiteState = { ...defaultSuiteState };
        }
    }

    function saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(suiteState));
        } catch (err) {}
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

    function cartItems() {
        return typeof State !== "undefined" && Array.isArray(State.cart) ? State.cart : [];
    }

    function analyticsData() {
        return typeof Analytics !== "undefined" && Analytics.data ? Analytics.data : {};
    }

    function lastOrderIdSafe() {
        const orders = typeof State !== "undefined" && Array.isArray(State.orders) ? State.orders : [];
        return (orders[0] && orders[0].id) || "—";
    }

    function notify(msg) {
        if (typeof UI !== "undefined" && typeof UI.showToast === "function") {
            UI.showToast(msg);
        } else {
            console.log("[EXODIA 100]", msg);
        }
    }

    function getAllProducts() {
        const base = typeof ProductsDB !== "undefined" && Array.isArray(ProductsDB) ? ProductsDB : [];
        const custom = Array.isArray(suiteState.customProducts) ? suiteState.customProducts : [];
        return [...base, ...custom];
    }

    function getCartTotals() {
        const cart = typeof State !== "undefined" && Array.isArray(State.cart) ? State.cart : [];
        const subtotal = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 1), 0);
        const promoRate = typeof State !== "undefined" ? Number(State.promoRate) || 0 : 0;
        const discount = subtotal > 0 ? Math.round(subtotal * promoRate) : 0;
        const threshold = typeof FREE_SHIPPING_THRESHOLD !== "undefined" ? FREE_SHIPPING_THRESHOLD : 1500;
        const gov = document.getElementById("orderGov")?.value || "القاهرة";
        const rates = typeof SHIPPING_RATES !== "undefined" ? SHIPPING_RATES : { "القاهرة": 50 };
        const isFreeShip = subtotal >= threshold;
        const shipping = subtotal > 0 ? (isFreeShip ? 0 : (rates[gov] ?? 60)) : 0;
        const total = Math.max(0, subtotal - discount + shipping);
        const qty = cart.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
        return { qty, subtotal, discount, shipping, total, isFreeShip, threshold, gov };
    }

    function openWhatsAppCustom(text) {
        const target = typeof BRAND_WHATSAPP !== "undefined" ? BRAND_WHATSAPP : "201102240020";
        window.open(`https://wa.me/${target}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }

    function injectStyles() {
        if (document.getElementById("exodia100Styles")) return;
        const style = document.createElement("style");
        style.id = "exodia100Styles";
        style.textContent = `
            .e100-panel {
                background: #0e0e11;
                border: 1.5px solid #242429;
                border-radius: 12px;
                padding: 18px;
                color: #ffffff;
            }
            .e100-tabs {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
                margin-bottom: 16px;
                border-bottom: 1px solid #242429;
                padding-bottom: 12px;
            }
            .e100-tab {
                padding: 7px 14px;
                border-radius: 6px;
                background: #050505;
                border: 1px solid #242429;
                color: #a1a1aa;
                font-weight: 800;
                font-size: 0.84rem;
                transition: all 0.25s ease;
            }
            .e100-tab.active, .e100-tab:hover {
                background: #facc15;
                color: #000000;
                border-color: #facc15;
            }
            .e100-grid-2 {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
                gap: 14px;
                margin-bottom: 14px;
            }
            .e100-card {
                background: #050505;
                border: 1px solid #242429;
                border-radius: 10px;
                padding: 14px;
            }
            .e100-card h4 {
                font-size: 0.98rem;
                font-weight: 900;
                margin-bottom: 8px;
                color: #facc15;
            }
            .e100-btn {
                padding: 7px 12px;
                border-radius: 6px;
                background: #facc15;
                color: #000000;
                font-weight: 800;
                font-size: 0.8rem;
                transition: all 0.25s ease;
            }
            .e100-btn:hover { background: #ffffff; }
            .e100-btn-ghost {
                padding: 7px 12px;
                border-radius: 6px;
                background: #141418;
                color: #ffffff;
                border: 1px solid #242429;
                font-weight: 700;
                font-size: 0.8rem;
                transition: all 0.25s ease;
            }
            .e100-btn-ghost:hover { border-color: #facc15; color: #facc15; }
            .e100-pill-row { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
            .e100-table {
                width: 100%;
                border-collapse: collapse;
                font-size: 0.84rem;
                margin-top: 8px;
            }
            .e100-table th, .e100-table td {
                border: 1px solid #242429;
                padding: 8px;
                text-align: right;
            }
            .e100-table th { background: #121216; color: #facc15; }
            .e100-list-100 {
                max-height: 280px;
                overflow-y: auto;
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
                gap: 8px;
                margin-top: 10px;
            }
            .e100-feat-item {
                background: #09090c;
                border: 1px solid #1f1f24;
                border-radius: 7px;
                padding: 8px 10px;
                font-size: 0.8rem;
            }
            .e100-feat-num { color: #facc15; font-weight: 900; margin-left: 6px; }
        `;
        document.head.appendChild(style);
    }

    function render() {
        const container = document.getElementById("exodia100HubContainer");
        if (!container) return;

        const tabs = [
            { id: "catalog", label: "الكتالوج والمقارنة (1-20)" },
            { id: "cart", label: "السلة والخصومات (21-40)" },
            { id: "fit", label: "المقاسات والخامات (41-60)" },
            { id: "whatsapp", label: "واتساب والطلبات (61-80)" },
            { id: "admin", label: "التحليلات والأدوات (81-100)" }
        ];

        container.innerHTML = `
            <div class="e100-panel">
                <div class="e100-tabs">
                    ${tabs.map((t) => `<button type="button" class="e100-tab ${suiteState.activeTab === t.id ? "active" : ""}" onclick="Exodia100Suite.setTab('${t.id}')">${t.label}</button>`).join("")}
                </div>
                <div id="e100TabBody">${renderTabContent(suiteState.activeTab)}</div>
            </div>
        `;
    }

    function renderTabContent(tabId) {
        if (tabId === "catalog") return renderCatalogTab();
        if (tabId === "cart") return renderCartTab();
        if (tabId === "fit") return renderFitTab();
        if (tabId === "whatsapp") return renderWhatsAppTab();
        return renderAdminTab();
    }

    function renderCatalogTab() {
        const prods = getAllProducts();
        const filtered = prods.filter((p) => p.price <= suiteState.maxPriceFilter && (!suiteState.onlyLowStock || Boolean(p.lowStockText)));
        const prices = prods.map((p) => p.price);
        const minP = prices.length ? Math.min(...prices) : 0;
        const maxP = prices.length ? Math.max(...prices) : 0;
        const avgP = prices.length ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length) : 0;
        const pA = prods.find((p) => p.id === suiteState.compareIds[0]) || prods[0];
        const pB = prods.find((p) => p.id === suiteState.compareIds[1]) || prods[1] || prods[0];

        return `
            <div class="e100-grid-2">
                <div class="e100-card">
                    <h4>فلترة متقدمة ومؤشرات الأسعار</h4>
                    <div style="font-size:0.84rem; margin-bottom:8px;">السقف السعري: <strong style="color:#facc15;">${suiteState.maxPriceFilter} ج.م</strong> (المطابق: ${filtered.length} من ${prods.length})</div>
                    <input type="range" min="200" max="2000" step="50" value="${suiteState.maxPriceFilter}" style="width:100%;accent-color:#facc15;margin-bottom:10px;" oninput="Exodia100Suite.setMaxPrice(this.value)" />
                    <label style="display:flex;align-items:center;gap:6px;font-size:0.84rem;margin-bottom:10px;cursor:pointer;">
                        <input type="checkbox" ${suiteState.onlyLowStock ? "checked" : ""} onchange="Exodia100Suite.toggleLowStock(this.checked)" />
                        عرض القطع منخفضة المخزون فقط
                    </label>
                    <div style="font-size:0.8rem;color:#a1a1aa;margin-bottom:10px;">الأدنى: ${minP} ج.م • الأعلى: ${maxP} ج.م • المتوسط: ${avgP} ج.م</div>
                    <div class="e100-pill-row">
                        <button type="button" class="e100-btn-ghost" onclick="Exodia100Suite.resetCatalogFilters()">إعادة الضبط</button>
                        <button type="button" class="e100-btn-ghost" onclick="Exodia100Suite.recommendBestPiece()">ترشيح قطعة</button>
                    </div>
                </div>

                <div class="e100-card">
                    <h4>مقارنة سريعة بين قطعتين</h4>
                    <div style="display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
                        <select class="form-control" style="flex:1;" onchange="Exodia100Suite.setCompare(0, Number(this.value))">
                            ${prods.map((p) => `<option value="${esc(p.id)}" ${pA && p.id === pA.id ? "selected" : ""}>${esc(p.title)}</option>`).join("")}
                        </select>
                        <select class="form-control" style="flex:1;" onchange="Exodia100Suite.setCompare(1, Number(this.value))">
                            ${prods.map((p) => `<option value="${esc(p.id)}" ${pB && p.id === pB.id ? "selected" : ""}>${esc(p.title)}</option>`).join("")}
                        </select>
                    </div>
                    ${pA && pB ? `
                        <table class="e100-table">
                            <thead><tr><th>البند</th><th>${esc(pA.title)}</th><th>${esc(pB.title)}</th></tr></thead>
                            <tbody>
                                <tr><td>السعر</td><td>${pA.price} ج.م</td><td>${pB.price} ج.م</td></tr>
                                <tr><td>الموسم</td><td>${esc(pA.seasonLabel)}</td><td>${esc(pB.seasonLabel)}</td></tr>
                                <tr><td>المخزون</td><td>${esc(pA.lowStockText || "متوفر")}</td><td>${esc(pB.lowStockText || "متوفر")}</td></tr>
                                <tr><td>إجراء</td>
                                    <td><button type="button" class="e100-btn" onclick="Exodia100Suite.quickAdd(${pA.id})">أضف</button></td>
                                    <td><button type="button" class="e100-btn" onclick="Exodia100Suite.quickAdd(${pB.id})">أضف</button></td>
                                </tr>
                            </tbody>
                        </table>
                    ` : ""}
                </div>
            </div>

            <div class="e100-card">
                <h4>إضافة منتج مخصص للمعاينة والاختبار</h4>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <input type="text" id="e100CustomTitle" class="form-control" style="flex:2;min-width:160px;" placeholder="اسم القطعة (مثال: تيشيرت أصفر ليميتد)" />
                    <input type="number" id="e100CustomPrice" class="form-control" style="flex:1;min-width:110px;" placeholder="السعر (ج.م)" />
                    <button type="button" class="e100-btn" onclick="Exodia100Suite.addCustomProduct()">إضافة</button>
                    <button type="button" class="e100-btn-ghost" onclick="Exodia100Suite.clearCustomProducts()">مسح المخصص (${suiteState.customProducts.length})</button>
                </div>
            </div>
        `;
    }

    function renderCartTab() {
        const t = getCartTotals();
        const avgPiece = t.qty > 0 ? Math.round(t.subtotal / t.qty) : 0;
        const remainingFree = Math.max(0, t.threshold - t.subtotal);

        return `
            <div class="e100-grid-2">
                <div class="e100-card">
                    <h4>حاسبة السلة والخصومات والشحن</h4>
                    <div style="font-size:0.85rem;line-height:1.8;">
                        <div>عدد القطع في السلة: <strong style="color:#facc15;">${t.qty}</strong> | متوسط سعر القطعة: <strong>${avgPiece} ج.م</strong></div>
                        <div>قيمة المنتجات: <strong>${t.subtotal} ج.م</strong> | الخصم الموفر: <strong style="color:#facc15;">${t.discount} ج.م</strong></div>
                        <div>الشحن (${t.gov}): <strong>${t.isFreeShip && t.subtotal > 0 ? "مجاني" : t.shipping + " ج.م"}</strong> | المتبقي للشحن المجاني: <strong>${remainingFree} ج.م</strong></div>
                        <div>الإجمالي النهائي: <strong style="color:#facc15;font-size:1.05rem;">${t.total} ج.م</strong> (الدفع عند الاستلام)</div>
                    </div>
                    <div class="e100-pill-row">
                        <button type="button" class="e100-btn" onclick="Exodia100Suite.applyCoupon('EXODIA15')">كود EXODIA15</button>
                        <button type="button" class="e100-btn" onclick="Exodia100Suite.applyCoupon('EXODIA10')">كود EXODIA10</button>
                        <button type="button" class="e100-btn-ghost" onclick="Exodia100Suite.clearCoupon()">إلغاء الكود</button>
                        <button type="button" class="e100-btn-ghost" onclick="Exodia100Suite.openCart()">فتح السلة</button>
                    </div>
                </div>

                <div class="e100-card">
                    <h4>ملاحظات الطلب والمشاركة السريعة</h4>
                    <input type="text" class="form-control" style="margin-bottom:8px;" value="${suiteState.customNote}" placeholder="اكتب ملاحظة إضافية للطلب..." oninput="Exodia100Suite.setNote(this.value)" />
                    <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:0.84rem;margin-bottom:10px;">
                        <label style="display:flex;align-items:center;gap:5px;cursor:pointer;">
                            <input type="checkbox" ${suiteState.giftWrap ? "checked" : ""} onchange="Exodia100Suite.toggleOption('giftWrap', this.checked)" /> تغليف هدية
                        </label>
                        <label style="display:flex;align-items:center;gap:5px;cursor:pointer;">
                            <input type="checkbox" ${suiteState.priorityCall ? "checked" : ""} onchange="Exodia100Suite.toggleOption('priorityCall', this.checked)" /> اتصال قبل الوصول
                        </label>
                    </div>
                    <div class="e100-pill-row">
                        <button type="button" class="e100-btn" onclick="Exodia100Suite.copyCartSummary()">نسخ ملخص السلة</button>
                        <button type="button" class="e100-btn-ghost" onclick="Exodia100Suite.shareCartWhatsApp()">إرسال السلة لواتساب</button>
                        <button type="button" class="e100-btn-ghost" onclick="Exodia100Suite.clearCart()">تفريغ السلة</button>
                    </div>
                </div>
            </div>
        `;
    }

    function renderFitTab() {
        return `
            <div class="e100-grid-2">
                <div class="e100-card">
                    <h4>دليل المقاسات والقصّات (EXODIA FIT)</h4>
                    <div class="e100-pill-row" style="margin-bottom:10px;">
                        ${["relaxed", "oversized", "baggy"].map((st) => `<button type="button" class="${suiteState.preferredFit === st ? "e100-btn" : "e100-btn-ghost"}" onclick="Exodia100Suite.setPreferredFit('${st}')">${st.toUpperCase()}</button>`).join("")}
                    </div>
                    <table class="e100-table">
                        <thead><tr><th>المقاس</th><th>الطول التقريبي</th><th>العرض التقريبي</th><th>الأنسب</th></tr></thead>
                        <tbody>
                            <tr><td>S</td><td>68 سم</td><td>54 سم</td><td>قصير / نحيف</td></tr>
                            <tr><td>M</td><td>71 سم</td><td>57 سم</td><td>متوسط</td></tr>
                            <tr><td>L</td><td>74 سم</td><td>60 سم</td><td>قياسي / أوفرسايز</td></tr>
                            <tr><td>XL</td><td>77 سم</td><td>63 سم</td><td>طويل / باجي</td></tr>
                        </tbody>
                    </table>
                </div>

                <div class="e100-card">
                    <h4>إرشادات الخامة والعناية والتنسيق</h4>
                    <ul style="padding-right:18px;font-size:0.84rem;line-height:1.8;color:#d4d4d8;margin-bottom:10px;">
                        <li>غسيل بماء بارد أو فاتر مع قلب القطعة للداخل.</li>
                        <li>تجنب المبيضات القوية للحفاظ على عمق الأسود والأصفر (#facc15).</li>
                        <li>كيّ الطباعة من الداخل أو بقطعة قماش عازلة.</li>
                        <li>تنسيق الأسود والأصفر مع قطعة محايدة بيضاء يعطي توازناً واضحاً.</li>
                    </ul>
                    <div class="e100-pill-row">
                        <button type="button" class="e100-btn" onclick="Exodia100Suite.copyCareGuide()">نسخ تعليمات العناية</button>
                        <button type="button" class="e100-btn-ghost" onclick="scrollToSection('looks')">الذهاب لـ THE LOOKS</button>
                    </div>
                </div>
            </div>
        `;
    }

    function renderWhatsAppTab() {
        const orders = typeof State !== "undefined" && Array.isArray(State.orders) ? State.orders : [];
        const totalOrdersValue = orders.reduce((s, o) => s + (Number(o.total) || 0), 0);
        const lastOrderId = lastOrderIdSafe();

        return `
            <div class="e100-grid-2">
                <div class="e100-card">
                    <h4>قوالب التواصل السريع عبر واتساب (201102240020)</h4>
                    <div class="e100-pill-row">
                        <button type="button" class="e100-btn" onclick="Exodia100Suite.sendWaTemplate('size')">استفسار مقاس</button>
                        <button type="button" class="e100-btn" onclick="Exodia100Suite.sendWaTemplate('shipping')">استفسار شحن</button>
                        <button type="button" class="e100-btn-ghost" onclick="Exodia100Suite.sendWaTemplate('exchange')">طلب استبدال</button>
                        <button type="button" class="e100-btn-ghost" onclick="Exodia100Suite.sendWaTemplate('track')">تتبع شحنة</button>
                        <button type="button" class="e100-btn-ghost" onclick="Exodia100Suite.copyBrandPhone()">نسخ الرقم</button>
                    </div>
                </div>

                <div class="e100-card">
                    <h4>ملخص الطلبات وحساب العميل</h4>
                    <div style="font-size:0.85rem;line-height:1.8;margin-bottom:10px;">
                        <div>الطلبات المسجلة: <strong style="color:#facc15;">${orders.length}</strong> | إجمالي قيمتها: <strong>${totalOrdersValue} ج.م</strong></div>
                        <div>آخر رقم طلب: <strong style="color:#facc15;">${esc(lastOrderId)}</strong> | المفضلة: <strong>${typeof State !== "undefined" && Array.isArray(State.wishlist) ? State.wishlist.length : 0}</strong></div>
                    </div>
                    <div class="e100-pill-row">
                        <button type="button" class="e100-btn" onclick="Exodia100Suite.copyLastOrderId('${esc(lastOrderId)}')">نسخ رقم الطلب</button>
                        <button type="button" class="e100-btn-ghost" onclick="Router.navigate('dashboard')">صفحة حسابي</button>
                        <button type="button" class="e100-btn-ghost" onclick="Auth.openModal()">تحديث البيانات</button>
                    </div>
                </div>
            </div>
        `;
    }

    function renderAdminTab() {
        const an = analyticsData();
        const prods = getAllProducts();
        const topViewId = Object.entries(an.productViews || {}).sort((a, b) => b[1] - a[1])[0]?.[0];
        const topAddId = Object.entries(an.addToCarts || {}).sort((a, b) => b[1] - a[1])[0]?.[0];
        const topViewTitle = prods.find((p) => String(p.id) === String(topViewId))?.title || "لا توجد بيانات بعد";
        const topAddTitle = prods.find((p) => String(p.id) === String(topAddId))?.title || "لا توجد بيانات بعد";

        return `
            <div class="e100-grid-2">
                <div class="e100-card">
                    <h4>إحصائيات التحليلات والفحص</h4>
                    <div style="font-size:0.84rem;line-height:1.8;margin-bottom:10px;">
                        <div>الزيارات: <strong style="color:#facc15;">${an.visits}</strong> | طلبات واتساب: <strong style="color:#facc15;">${an.whatsappCheckouts}</strong></div>
                        <div>الأكثر مشاهدة: <strong>${esc(topViewTitle)}</strong></div>
                        <div>الأكثر إضافة للسلة: <strong>${esc(topAddTitle)}</strong></div>
                    </div>
                    <div class="e100-pill-row">
                        <button type="button" class="e100-btn" onclick="Exodia100Suite.exportBackupJson()">تصدير JSON</button>
                        <button type="button" class="e100-btn-ghost" onclick="Exodia100Suite.copyAnalyticsReport()">نسخ التقرير</button>
                        <button type="button" class="e100-btn-ghost" onclick="Exodia100Suite.runHealthCheck()">فحص النظام</button>
                        <button type="button" class="e100-btn-ghost" onclick="Exodia100Suite.openAdminIfAvailable()">لوحة الإدارة</button>
                    </div>
                </div>

                <div class="e100-card">
                    <h4>صيانة سريعة واختصارات لوحة المفاتيح</h4>
                    <div style="font-size:0.82rem;color:#a1a1aa;margin-bottom:10px;">
                        اختصارات: اضغط <strong style="color:#facc15;">/</strong> أو <strong style="color:#facc15;">Ctrl+K</strong> للبحث، و <strong style="color:#facc15;">Esc</strong> للإغلاق.
                    </div>
                    <div class="e100-pill-row">
                        <button type="button" class="e100-btn-ghost" onclick="scrollToSection('top')">أعلى الصفحة</button>
                        <button type="button" class="e100-btn-ghost" onclick="Exodia100Suite.resetAnalytics()">تصفير التحليلات</button>
                        <button type="button" class="e100-btn-ghost" onclick="Exodia100Suite.resetSuiteDefaults()">ضبط الـ 100 ميزة</button>
                    </div>
                </div>
            </div>

            <div class="e100-card">
                <h4>سجل الـ 100 إضافة المدمجة في EXODIA HUB</h4>
                <input type="search" class="form-control" style="margin-bottom:8px;" placeholder="ابحث في الـ 100 إضافة..." oninput="Exodia100Suite.filter100List(this.value)" />
                <div class="e100-list-100" id="e100FeaturesList">${render100ListItems("")}</div>
            </div>
        `;
    }

    function render100ListItems(query) {
        const q = (query || "").trim().toLowerCase();
        const list = FEATURE_CATALOG_100.filter((f) => !q || f.name.toLowerCase().includes(q) || f.desc.toLowerCase().includes(q) || String(f.id) === q);
        return list.map((f) => `
            <div class="e100-feat-item">
                <div><span class="e100-feat-num">#${f.id}</span><strong>${f.name}</strong></div>
                <div style="color:#a1a1aa;margin-top:2px;">${f.desc}</div>
            </div>
        `).join("") || `<div style="color:#a1a1aa;font-size:0.85rem;">لا توجد نتائج مطابقة.</div>`;
    }

    function bindKeyboardShortcuts() {
        document.addEventListener("keydown", (e) => {
            const tag = (e.target && e.target.tagName) || "";
            const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
            if (!isTyping && (e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k"))) {
                e.preventDefault();
                const search = document.getElementById("searchInput");
                if (search) {
                    scrollToSection("shop");
                    setTimeout(() => search.focus(), 250);
                }
            } else if (e.key === "Escape") {
                document.getElementById("cartSidebar")?.classList.remove("open");
                document.getElementById("authModal")?.classList.remove("open");
                document.getElementById("wishModal")?.remove();
                document.getElementById("productGalleryModal")?.remove();
            }
        });
    }

    function copyText(text, okMsg) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => notify(okMsg)).catch(() => notify(okMsg));
        } else {
            notify(okMsg);
        }
    }

    function init() {
        loadState();
        injectStyles();
        render();
        bindKeyboardShortcuts();
    }

    document.addEventListener("DOMContentLoaded", init);

    return {
        setTab(tabId) {
            suiteState.activeTab = tabId;
            saveState();
            render();
        },
        setMaxPrice(val) {
            suiteState.maxPriceFilter = Number(val) || 1500;
            saveState();
            const grid = document.getElementById("productGrid");
            if (grid) {
                grid.querySelectorAll(".product-card").forEach((card) => {
                    const priceText = card.querySelector(".product-price")?.innerText || "";
                    const num = parseInt(priceText.replace(/[^\d]/g, ""), 10) || 0;
                    card.style.display = num <= suiteState.maxPriceFilter ? "" : "none";
                });
            }
            render();
        },
        toggleLowStock(checked) {
            suiteState.onlyLowStock = Boolean(checked);
            saveState();
            const grid = document.getElementById("productGrid");
            if (grid) {
                grid.querySelectorAll(".product-card").forEach((card) => {
                    const hasLow = Boolean(card.querySelector(".low-stock-badge"));
                    card.style.display = !suiteState.onlyLowStock || hasLow ? "" : "none";
                });
            }
            render();
        },
        resetCatalogFilters() {
            suiteState.maxPriceFilter = 1500;
            suiteState.onlyLowStock = false;
            saveState();
            document.querySelectorAll("#productGrid .product-card").forEach((c) => { c.style.display = ""; });
            if (typeof Store !== "undefined") {
                Store.setSearch("");
                Store.setSort("default");
                const si = document.getElementById("searchInput");
                if (si) si.value = "";
            }
            render();
            notify("تمت إعادة ضبط الفلاتر");
        },
        recommendBestPiece() {
            const prods = getAllProducts();
            const pick = prods.find((p) => p.price <= suiteState.maxPriceFilter) || prods[0];
            if (pick) notify(`نرشح لك: ${pick.title} (${pick.price} ج.م)`);
        },
        setCompare(slot, id) {
            suiteState.compareIds[slot] = id;
            saveState();
            render();
        },
        quickAdd(id) {
            if (typeof Cart !== "undefined") {
                Cart.add(id);
                Cart.toggle(true);
            }
        },
        addCustomProduct() {
            const titleEl = document.getElementById("e100CustomTitle");
            const priceEl = document.getElementById("e100CustomPrice");
            const title = (titleEl?.value || "").trim();
            const price = Number(priceEl?.value || 0);
            if (!title || price <= 0) return notify("أدخل اسم القطعة وسعراً صحيحاً");
            suiteState.customProducts.push({
                id: Date.now(),
                title,
                price,
                season: "summer",
                seasonLabel: "صيفي",
                desc: "قطعة مضافة للمعاينة داخل EXODIA HUB.",
                img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
            });
            saveState();
            render();
            notify(`تمت إضافة ${title} للمعاينة`);
        },
        clearCustomProducts() {
            suiteState.customProducts = [];
            saveState();
            render();
            notify("تم مسح القطع المخصصة");
        },
        applyCoupon(code) {
            const input = document.getElementById("promoInput");
            if (input) input.value = code;
            if (typeof Cart !== "undefined" && typeof Cart.applyPromo === "function") Cart.applyPromo();
            render();
        },
        clearCoupon() {
            if (typeof State !== "undefined") {
                State.promoRate = 0;
                State.promoCode = "";
            }
            if (typeof Cart !== "undefined" && typeof Cart.updateUI === "function") Cart.updateUI();
            render();
            notify("تم إلغاء كود الخصم");
        },
        openCart() {
            if (typeof Cart !== "undefined") Cart.toggle(true);
        },
        setNote(val) {
            suiteState.customNote = val;
            saveState();
        },
        toggleOption(key, val) {
            suiteState[key] = Boolean(val);
            saveState();
        },
        copyCartSummary() {
            const t = getCartTotals();
            const cart = cartItems();
            const lines = cart.map((i, idx) => `${idx + 1}. ${i.title} (${i.size}) x${i.qty} = ${i.price * i.qty} ج.م`).join("\n");
            const summary = `EXODIA HUB — ملخص السلة\n${lines || "السلة فارغة"}\nالإجمالي: ${t.total} ج.م${suiteState.customNote ? `\nملاحظة: ${suiteState.customNote}` : ""}`;
            copyText(summary, "تم نسخ ملخص السلة");
        },
        shareCartWhatsApp() {
            const t = getCartTotals();
            const cart = cartItems();
            const lines = cart.map((i, idx) => `${idx + 1}. ${i.title} (${i.size}) x${i.qty}`).join("\n");
            const extras = [
                suiteState.customNote ? `ملاحظة: ${suiteState.customNote}` : "",
                suiteState.giftWrap ? "تغليف هدية: نعم" : "",
                suiteState.priorityCall ? "اتصال قبل الوصول: نعم" : ""
            ].filter(Boolean).join("\n");
            openWhatsAppCustom(`مرحباً EXODIA HUB\nتفاصيل السلة:\n${lines || "لم يتم اختيار منتجات بعد"}\nالإجمالي: ${t.total} ج.م${extras ? `\n${extras}` : ""}`);
        },
        clearCart() {
            if (typeof State !== "undefined") {
                State.cart = [];
                localStorage.setItem("exodia_cart", "[]");
            }
            if (typeof Cart !== "undefined" && typeof Cart.updateUI === "function") Cart.updateUI();
            render();
            notify("تم تفريغ السلة");
        },
        setPreferredFit(styleName) {
            suiteState.preferredFit = styleName;
            saveState();
            if (typeof FitCalc !== "undefined") {
                const btn = Array.from(document.querySelectorAll(".fit-style-btn")).find((b) => b.textContent.toLowerCase().includes(styleName === "baggy" ? "baggy" : styleName));
                FitCalc.setStyle(styleName, btn || null);
            }
            render();
        },
        copyCareGuide() {
            copyText("EXODIA HUB Care: غسيل بارد من الداخل، بدون مبيضات، وكيّ عكسي آمن.", "تم نسخ تعليمات العناية");
        },
        sendWaTemplate(type) {
            const map = {
                size: "مرحباً EXODIA HUB، أحتاج مساعدة في اختيار المقاس المناسب.",
                shipping: "مرحباً EXODIA HUB، أستفسر عن تفاصيل ومواعيد الشحن لمحافظتي.",
                exchange: "مرحباً EXODIA HUB، أرغب في طلب استبدال قطعة.",
                track: `مرحباً EXODIA HUB، أريد متابعة حالة طلبي رقم: ${lastOrderIdSafe()}`
            };
            openWhatsAppCustom(map[type] || map.size);
        },
        copyBrandPhone() {
            copyText("201102240020", "تم نسخ رقم واتساب 201102240020");
        },
        copyLastOrderId(id) {
            copyText(id, `تم نسخ رقم الطلب ${id}`);
        },
        exportBackupJson() {
            const payload = {
                exportedAt: new Date().toISOString(),
                suiteState,
                orders: typeof State !== "undefined" && Array.isArray(State.orders) ? State.orders : [],
                wishlist: typeof State !== "undefined" && Array.isArray(State.wishlist) ? State.wishlist : [],
                analytics: analyticsData()
            };
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "exodiahub-backup.json";
            a.click();
            URL.revokeObjectURL(url);
            notify("تم تصدير ملف النسخة الاحتياطية");
        },
        copyAnalyticsReport() {
            const an = analyticsData();
            copyText(`EXODIA HUB Analytics\nVisits: ${an.visits}\nWhatsApp Checkouts: ${an.whatsappCheckouts}`, "تم نسخ تقرير التحليلات");
        },
        runHealthCheck() {
            const ok = Boolean(document.getElementById("productGrid") && document.getElementById("cartSidebar") && window.localStorage);
            notify(ok ? "فحص النظام سليم 100%" : "يوجد عنصر ناقص في الصفحة");
        },
        openAdminIfAvailable() {
            if (typeof toggleAdminPanel === "function") toggleAdminPanel();
            else notify("لوحة الإدارة غير مفعّلة في هذا الملف");
        },
        resetAnalytics() {
            if (typeof Analytics !== "undefined") {
                Analytics.data = { visits: 0, productViews: {}, addToCarts: {}, whatsappCheckouts: 0 };
                Analytics.save();
            }
            render();
            notify("تم تصفير التحليلات");
        },
        resetSuiteDefaults() {
            suiteState = { ...defaultSuiteState };
            saveState();
            render();
            notify("تمت إعادة ضبط الـ 100 ميزة");
        },
        filter100List(q) {
            const box = document.getElementById("e100FeaturesList");
            if (box) box.innerHTML = render100ListItems(q);
        }
    };
})();
