#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
EXODIA HUB — بناء صفحات المنتجات + sitemap + robots (SEO)

شغّله من جوه فولدر الموقع (اللي فيه index.html):

    python seo_build.py

بيعمل إيه:
  1. بيقرا المنتجات الحقيقية من فايربيز (نفس اللي المتجر بيعرضه).
  2. بيعمل صفحة لكل منتج في فولدر p/ — عنوان ووصف وسعر ومقاسات وبيانات Product لمحركات البحث.
  3. بيعمل صفحة p/index.html فيها كل القطع.
  4. بيعمل sitemap.xml و robots.txt.
  5. بيحدّث index.html: بيانات المنتجات لمحركات البحث + لينكات القطع في الفوتر.

آمن إنك تشغّله أكتر من مرة. لو المنتجات اتغيرت من لوحة التحكم، شغّله تاني وارفع.
مش بيلمس التصميم ولا السلة ولا الطلبات.
"""

import base64
import datetime
import html
import json
import os
import re
import sys
import urllib.request

SITE = "https://exodiahub.github.io/Exodia"
VERSION = "6"  # v6: نص الشحن بقى 20 محافظة بدل «كل المحافظات»
TODAY = datetime.date.today().isoformat()
WHATSAPP = "https://wa.me/201102240020"
CAT_AR = {"jackets": "جواكت", "pants": "بناطيل", "other": "قطع", "hoodies": "هودي"}
SIZE_ORDER = ["S", "M", "L", "XL", "XXL", "3XL"]


# ---------- أدوات صغيرة ----------

def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def write(path, text):
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)


def esc(s):
    return html.escape(str(s or ""), quote=True)


def fs_to_py(v):
    if not isinstance(v, dict):
        return None
    if "stringValue" in v:
        return v["stringValue"]
    if "integerValue" in v:
        return int(v["integerValue"])
    if "doubleValue" in v:
        return float(v["doubleValue"])
    if "booleanValue" in v:
        return bool(v["booleanValue"])
    if "nullValue" in v:
        return None
    if "arrayValue" in v:
        return [fs_to_py(x) for x in (v["arrayValue"].get("values") or [])]
    if "mapValue" in v:
        return {k: fs_to_py(x) for k, x in (v["mapValue"].get("fields") or {}).items()}
    return None


def order_sizes(keys):
    letters = [k for k in SIZE_ORDER if k in keys]
    nums = sorted([k for k in keys if str(k).isdigit()], key=lambda x: int(x))
    rest = [k for k in keys if k not in letters and k not in nums]
    return letters + nums + rest


# ---------- المنتجات ----------

def fetch_products():
    idx = read("index.html")
    m = re.search(r"projects/([A-Za-z0-9\-]+)/databases/\(default\)/documents/products", idx)
    if not m:
        sys.exit("مش لاقي رابط المنتجات في index.html — اتأكد إنك في فولدر الموقع الصح.")
    project = m.group(1)
    km = re.search(r"key=([A-Za-z0-9_\-]{20,})", idx[m.end():m.end() + 800])
    if not km:
        sys.exit("مش لاقي مفتاح فايربيز في index.html.")
    url = ("https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/products"
           "?key=%s&pageSize=100" % (project, km.group(1)))
    req = urllib.request.Request(url, headers={"User-Agent": "exodia-seo/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            data = json.loads(r.read().decode("utf-8"))
    except Exception as e:
        sys.exit("مقدرتش أجيب المنتجات من فايربيز: %s" % e)

    out = []
    for doc in data.get("documents") or []:
        f = {k: fs_to_py(v) for k, v in (doc.get("fields") or {}).items()}
        pid = int(f.get("id") or 0)
        if not pid:
            continue
        stock = f.get("stock") if isinstance(f.get("stock"), dict) else {}
        sold_out = [str(x) for x in (f.get("soldOut") or [])]
        sizes = order_sizes(stock.keys())
        avail = [s for s in sizes if int(stock.get(s) or 0) > 0 and s not in sold_out]
        out.append({
            "id": pid,
            "title": (f.get("title") or "قطعة").strip(),
            "desc": (f.get("desc") or "").strip(),
            "price": int(round(float(f.get("price") or 0))),
            "old_price": int(round(float(f.get("oldPrice") or 0))),
            "cat": f.get("cat") or "",
            "img": f.get("img") or "",
            "sizes": sizes,
            "avail": avail,
            "stock_total": sum(int(stock.get(s) or 0) for s in sizes),
            "sold_out": sold_out,
            "season": f.get("seasonLabel") or ("شتوي" if f.get("season") == "winter" else "صيفي"),
        })
    out.sort(key=lambda p: p["id"])
    return out


def ensure_image(p):
    """صورة القطعة كملف حقيقي (مش base64) عشان تصلح للينكات والمعاينة.

    بنكتبها في ملف جديد img/pN-db.jpg ومبنلمسش صور الموقع القديمة،
    وبنحدّثها لو الصورة اتغيرت من لوحة التحكم.
    """
    img = p["img"]
    if isinstance(img, str) and img.startswith("data:"):
        m = re.match(r"data:([^;]+);base64,(.*)", img, re.S)
        if not m:
            return "og-cover.jpg"
        mime = m.group(1)
        ext = "jpg" if ("jpeg" in mime or "jpg" in mime) else mime.split("/")[-1]
        path = "img/p%d-db.%s" % (p["id"], ext)
        raw = base64.b64decode(m.group(2))
        old = b""
        if os.path.exists(path):
            with open(path, "rb") as f:
                old = f.read()
        if old != raw:
            os.makedirs("img", exist_ok=True)
            with open(path, "wb") as f:
                f.write(raw)
        return path
    if isinstance(img, str) and img.strip():
        return img.strip()
    return "og-cover.jpg"


def page_url(p):
    return "%s/p/exo-%03d.html" % (SITE, p["id"])


def abs_url(rel):
    return rel if rel.startswith("http") else "%s/%s" % (SITE, rel.lstrip("./"))


def description_for(p):
    if p["desc"]:
        return p["desc"]
    bits = ["%s من EXODIA HUB." % p["title"]]
    bits.append(ship_text() + ".")
    if p["avail"]:
        bits.append("المقاسات المتاحة: %s." % " و ".join(p["avail"]))
    return " ".join(bits)


def meta_description(p):
    d = "%s — %d ج.م. %s." % (p["title"], p["price"], ship_text())
    if p["desc"]:
        d = "%s %s." % (p["desc"], ship_text())
    return d[:300]


CSS = """
:root{--bg:#050505;--card:#0b0b0c;--line:#1c1c1f;--gold:#facc15;--muted:#8b8b93;--white:#fff}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--white);font-family:'Cairo',system-ui,-apple-system,Tahoma,sans-serif;line-height:1.7}
a{color:inherit;text-decoration:none}
.wrap{max-width:1040px;margin:0 auto;padding:0 clamp(14px,4vw,32px)}
.top{border-bottom:1px solid var(--line);position:sticky;top:0;background:rgba(5,5,5,.92);backdrop-filter:blur(8px);z-index:5}
.top .wrap{display:flex;align-items:center;justify-content:space-between;gap:14px;height:62px}
.brand{font-family:'Anton',Impact,sans-serif;letter-spacing:.16em;font-size:19px;direction:ltr}
.brand b{color:var(--gold)}
.top nav a{font-size:13px;color:var(--muted);margin-inline-start:16px}
.top nav a:hover{color:var(--gold)}
.crumbs{font-size:12px;color:var(--muted);padding:16px 0 0}
.crumbs a:hover{color:var(--gold)}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(16px,3vw,38px);align-items:start;padding:18px 0 44px}
@media(max-width:760px){.grid{grid-template-columns:1fr}}
.shot{background:var(--card);border:1px solid var(--line);border-radius:18px;overflow:hidden}
.shot img{display:block;width:100%;height:auto}
h1{font-size:clamp(24px,4.4vw,36px);line-height:1.35;margin:0 0 10px}
.price{font-family:'Anton',Impact,sans-serif;font-size:30px;color:var(--gold);direction:ltr;display:inline-block}
.price s{color:#5a5a60;font-size:18px;margin-inline-start:10px}
.tag{display:inline-block;font-size:12px;border:1px solid var(--line);border-radius:999px;padding:3px 12px;color:var(--muted);margin-inline-start:8px;vertical-align:middle}
.tag.ok{color:var(--gold);border-color:rgba(250,204,21,.4)}
.desc{color:#d7d7dc;font-size:15px;margin:16px 0}
.sizes{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 18px}
.size{min-width:44px;text-align:center;padding:7px 12px;border:1px solid var(--line);border-radius:10px;font-size:13px;color:#e6e6ea}
.size.off{color:#4c4c52;text-decoration:line-through}
.size small{display:block;font-size:10px;color:var(--muted)}
.btn{display:inline-block;text-align:center;padding:14px 22px;border-radius:12px;font-weight:700;font-size:15px;border:1px solid var(--gold)}
.btn-main{background:var(--gold);color:#0a0a0a}
.btn-ghost{color:var(--gold);background:transparent}
.cta{display:flex;gap:10px;flex-wrap:wrap;margin:8px 0 22px}
.perks{list-style:none;padding:0;margin:0;border-top:1px solid var(--line);padding-top:14px}
.perks li{font-size:13.5px;color:#c9c9cf;padding:5px 0 5px 20px;position:relative}
.perks li::before{content:"—";position:absolute;right:0;color:var(--gold)}
h2{font-size:19px;margin:38px 0 14px}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}
.card{display:block;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}
.card img{display:block;width:100%;height:auto;aspect-ratio:3/4;object-fit:cover}
.card .b{display:block;padding:10px 12px 14px}
.card .n{display:block;font-size:13px;line-height:1.5;min-height:2.9em}
.card .p{display:block;margin-top:4px;color:var(--gold);font-size:14px;direction:ltr;font-weight:700}
footer{border-top:1px solid var(--line);margin-top:30px;padding:26px 0 40px;font-size:12.5px;color:var(--muted)}
footer a{color:var(--muted);margin-inline-end:14px}
footer a:hover{color:var(--gold)}
table{width:100%;border-collapse:collapse;font-size:13px;margin-top:8px}
th,td{border:1px solid var(--line);padding:8px 10px;text-align:right;color:#d7d7dc}
th{color:var(--muted);font-weight:400}
"""

FONTS = (
    '<link rel="preconnect" href="https://fonts.googleapis.com">'
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
    '<link href="https://fonts.googleapis.com/css2?family=Anton&family=Cairo:wght@400;700;900&display=swap" rel="stylesheet">'
)


def head_block(title, desc, canonical, image, extra=""):
    return """<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>%s</title>
<meta name="description" content="%s">
<link rel="canonical" href="%s">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#050505">
<meta property="og:type" content="product">
<meta property="og:site_name" content="EXODIA HUB">
<meta property="og:title" content="%s">
<meta property="og:description" content="%s">
<meta property="og:image" content="%s">
<meta property="og:image:alt" content="%s">
<meta property="og:url" content="%s">
<meta property="og:locale" content="ar_EG">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="%s">
<meta name="twitter:description" content="%s">
<meta name="twitter:image" content="%s">
%s
<style>%s</style>
</head>
<body>
""" % (
        esc(title), esc(desc), esc(canonical), esc(title), esc(desc), esc(image),
        esc(title), esc(canonical), esc(title), esc(desc), esc(image), extra, CSS,
    )


def top_bar():
    return """<header class="top"><div class="wrap">
<a class="brand" href="../">EXODIA <b>HUB</b></a>
<nav><a href="../#shop">المتجر</a><a href="index.html">كل القطع</a><a href="%s" rel="noopener">واتساب</a></nav>
</div></header>
""" % WHATSAPP


def footer_block():
    return """<footer><div class="wrap">
<a href="../">الرئيسية</a><a href="index.html">كل القطع</a><a href="../#shop">المتجر</a><a href="../#track">تتبع شحنتك</a><a href="%s" rel="noopener">واتساب</a>
<div style="margin-top:12px">EXODIA HUB — ستريت وير بخامات ثقيلة ومقاسات مضبوطة. الدفع عند الاستلام في %d محافظة.</div>
</div></footer>
""" % (WHATSAPP, len(SHIPPING_RATES))


SIZE_CHART = """<h2>جدول المقاسات</h2>
<table><thead><tr><th>المقاس</th><th>العرض (سم)</th><th>الطول (سم)</th><th>الأنسب لـ</th></tr></thead>
<tbody>
<tr><td>S</td><td>54</td><td>68</td><td>قصير / نحيف</td></tr>
<tr><td>M</td><td>57</td><td>71</td><td>متوسط</td></tr>
<tr><td>L</td><td>60</td><td>74</td><td>قياسي / أوفرسايز</td></tr>
<tr><td>XL</td><td>63</td><td>77</td><td>طويل / باجي</td></tr>
</tbody></table>"""


# أسعار الشحن الاحتياطية (لو مقدرناش نقراها من صفحة المتجر)
FALLBACK_SHIPPING = [
    ("القاهرة", 50),
    ("الجيزة", 50),
    ("الإسكندرية", 65),
    ("القليوبية", 70),
    ("الشرقية", 70),
    ("الدقهلية", 70),
    ("البحيرة", 70),
    ("المنوفية", 70),
    ("الغربية", 70),
    ("كفر الشيخ", 70),
    ("دمياط", 70),
    ("بورسعيد", 70),
    ("الإسماعيلية", 70),
    ("السويس", 70),
    ("شمال سيناء", 70),
    ("جنوب سيناء", 70),
    ("بني سويف", 70),
    ("الفيوم", 70),
    ("المنيا", 70),
    ("مطروح", 70),
]

# بتتظبط في main() من صفحة المتجر
SHIPPING_RATES = list(FALLBACK_SHIPPING)


def load_shipping_rates():
    """أسعار الشحن بتتقرا من SHIPPING_RATES اللي في index.html نفسه،

    عشان بيانات جوجل تفضل مطابقة للمحافظات والأسعار اللي في الشيك أوت.
    """
    idx = read("index.html")
    m = re.search(r"SHIPPING_RATES\s*=\s*\{(.*?)\}", idx, re.S)
    if m:
        pairs = re.findall(r'"([^"]+)"\s*:\s*(\d+)', m.group(1))
        if pairs:
            return [(k, int(v)) for k, v in pairs]
    return list(FALLBACK_SHIPPING)
FREE_SHIPPING_OVER = 1500
RETURN_DAYS = 14
DELIVERY_MIN_DAYS = 1  # التوصيل من يوم لـ 3 أيام
DELIVERY_MAX_DAYS = 3


def ship_text():
    """جملة الشحن اللي بتظهر في الصفحات — عدد المحافظات بيتحسب من أسعار الشحن نفسها."""
    return "الدفع عند الاستلام والشحن لـ%d محافظة" % len(SHIPPING_RATES)


def shipping_details():
    """بيانات الشحن لمحركات البحث: سعر كل منطقة زي ما هو في المتجر + مدة التوصيل.

    المدة اللي بيقولها صاحب المتجر: من يوم لـ 3 أيام.
    بنقسمها تحضير (0-1 يوم) + شحن (1-2 يوم) = من يوم لـ 3 أيام.
    """
    handling = {"@type": "QuantitativeValue", "minValue": 0, "maxValue": 1, "unitCode": "DAY"}
    transit = {"@type": "QuantitativeValue", "minValue": 1,
               "maxValue": max(1, DELIVERY_MAX_DAYS - 1), "unitCode": "DAY"}
    return [{
        "@type": "OfferShippingDetails",
        "shippingRate": {"@type": "MonetaryAmount", "value": str(rate), "currency": "EGP"},
        "shippingDestination": {
            "@type": "DefinedRegion",
            "addressCountry": "EG",
            "addressRegion": region,
        },
        "deliveryTime": {
            "@type": "ShippingDeliveryTime",
            "handlingTime": dict(handling),
            "transitTime": dict(transit),
        },
    } for region, rate in SHIPPING_RATES]


def return_policy():
    """استبدال المقاس خلال 14 يوم، والعميل هو اللي بيدفع شحن الاستبدال.

    جوجل عايز رقم واحد لشحن الاستبدال، وسعر الشحن عندنا بيختلف بالمحافظة
    (من 50 لـ 80)، فبنحط أرخص سعر وهو 50 ج.م.
    """
    return {
        "@type": "MerchantReturnPolicy",
        "applicableCountry": "EG",
        "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
        "merchantReturnDays": RETURN_DAYS,
        "returnMethod": "https://schema.org/ReturnByMail",
        "returnFees": "https://schema.org/ReturnShippingFees",
        "returnShippingFeesAmount": {
            "@type": "MonetaryAmount",
            "value": str(min(r for _, r in SHIPPING_RATES)),
            "currency": "EGP",
        },
        "description": "استبدال المقاس خلال %d يوم، وشحن الاستبدال على العميل" % RETURN_DAYS,
    }


def product_node(p):
    """بيانات القطعة كاملة بالحقول اللي جوجل محتاجها لعرضها كمنتج."""
    node = {
        "@type": "Product",
        "name": p["title"],
        "sku": "EXO-%03d" % p["id"],
        "mpn": "EXO-%03d" % p["id"],
        "url": page_url(p),
        "image": [abs_url(ensure_image(p))],
        "description": description_for(p),
        "category": CAT_AR.get(p["cat"], "قطع"),
        "brand": {"@type": "Brand", "name": "EXODIA HUB"},
        "offers": {
            "@type": "Offer",
            "url": page_url(p),
            "priceCurrency": "EGP",
            "price": str(p["price"]),
            "priceValidUntil": "%d-12-31" % (datetime.date.today().year + 1),
            "availability": "https://schema.org/InStock" if p["avail"] else "https://schema.org/OutOfStock",
            "itemCondition": "https://schema.org/NewCondition",
            "seller": {"@type": "Organization", "name": "EXODIA HUB", "url": SITE + "/"},
            "areaServed": {"@type": "Country", "name": "EG"},
            "shippingDetails": shipping_details(),
            "hasMerchantReturnPolicy": return_policy(),
        },
    }
    if p["sizes"]:
        node["size"] = p["sizes"]
    if "أسود" in p["title"]:
        node["color"] = "أسود"
    return node


def product_jsonld(p):
    crumbs = {
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "EXODIA HUB", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "المتجر", "item": SITE + "/#shop"},
            {"@type": "ListItem", "position": 3, "name": p["title"], "item": page_url(p)},
        ],
    }
    return json.dumps({"@context": "https://schema.org", "@graph": [product_node(p), crumbs]}, ensure_ascii=False, indent=1)


def product_page(p, products):
    img_rel = ensure_image(p)
    img_abs = abs_url(img_rel)
    others = [q for q in products if q["id"] != p["id"]][:4]
    size_chips = []
    for s in p["sizes"]:
        ok = s in p["avail"]
        size_chips.append('<span class="size%s">%s</span>' % ("" if ok else " off", esc(s)))
    sizes_html = ('<div class="sizes">%s</div>' % "".join(size_chips)) if size_chips else ""

    stock_line = "متوفر" if p["avail"] else "غير متوفر حالياً"
    if p["avail"] and p["stock_total"] and p["stock_total"] <= 6:
        stock_line = "متوفر — آخر %d قطع" % p["stock_total"]

    old = ('<s>%d ج.م</s>' % p["old_price"]) if p["old_price"] > p["price"] else ""
    letter_sizes = [s for s in p["sizes"] if s in SIZE_ORDER]
    chart = SIZE_CHART if letter_sizes else ""
    related = "".join(
        '<a class="card" href="exo-%03d.html"><img src="%s" alt="%s" loading="lazy" width="600" height="800">'
        '<span class="b"><span class="n">%s</span><span class="p">%d ج.م</span></span></a>'
        % (q["id"], esc("../" + ensure_image(q)), esc(q["title"]), esc(q["title"]), q["price"])
        for q in others
    )

    body = top_bar()
    body += '<main class="wrap">'
    body += '<div class="crumbs"><a href="../">الرئيسية</a> / <a href="index.html">كل القطع</a> / %s</div>' % esc(p["title"])
    body += '<div class="grid"><div class="shot"><img src="%s" alt="%s" width="900" height="1200"></div><div>' % (
        esc("../" + img_rel), esc(p["title"] + " — EXODIA HUB"))
    body += '<h1>%s</h1>' % esc(p["title"])
    body += '<div><span class="price">%d ج.م</span>%s<span class="tag%s">%s</span><span class="tag">%s</span></div>' % (
        p["price"], old, " ok" if p["avail"] else "", stock_line, esc(p["season"]))
    body += '<p class="desc">%s</p>' % esc(description_for(p))
    body += sizes_html
    body += ('<div class="cta"><a class="btn btn-main" href="../#shop">شوفه في المتجر</a>'
             '<a class="btn btn-ghost" href="%s" rel="noopener" data-order="%s">اطلبه على واتساب</a></div>'
             % (WHATSAPP, esc(p["title"])))
    body += ('<ul class="perks"><li>الدفع عند الاستلام في %d محافظة</li>'
             '<li>شحن مجاني فوق 1500 ج.م</li>'
             '<li>استبدال المقاس خلال 14 يوم</li></ul>') % len(SHIPPING_RATES)
    body += '</div></div>'
    body += chart
    if related:
        body += '<h2>قطع تانية من EXODIA HUB</h2><div class="cards">%s</div>' % related
    body += '</main>'
    body += footer_block()
    body += '<script>document.querySelectorAll("[data-order]").forEach(function(a){a.addEventListener("click",function(e){var t=a.getAttribute("data-order")||"";a.href="%s?text="+encodeURIComponent("عايز أطلب: "+t);});});</script>' % WHATSAPP
    body += "</body>\n</html>\n"

    title = "%s | EXODIA HUB" % p["title"]
    extra = (
        '<meta property="product:price:amount" content="%d">'
        '<meta property="product:price:currency" content="EGP">'
        '<meta property="product:availability" content="%s">'
        '<script type="application/ld+json">%s</script>'
        % (p["price"], "in stock" if p["avail"] else "out of stock", product_jsonld(p))
    )
    return head_block(title, meta_description(p), page_url(p), img_abs, extra) + body


def index_page(products):
    cards = "".join(
        '<a class="card" href="exo-%03d.html"><img src="%s" alt="%s" loading="lazy" width="600" height="800">'
        '<span class="b"><span class="n">%s</span><span class="p">%d ج.م</span></span></a>'
        % (p["id"], esc("../" + ensure_image(p)), esc(p["title"]), esc(p["title"]), p["price"])
        for p in products
    )
    items = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "url": page_url(p), "name": p["title"]}
            for i, p in enumerate(products)
        ],
    }
    body = top_bar()
    body += '<main class="wrap"><div class="crumbs"><a href="../">الرئيسية</a> / كل القطع</div>'
    body += '<h1 style="margin:18px 0 6px">كل قطع EXODIA HUB</h1>'
    body += '<p class="desc">التشكيلة الحالية: %d قطع. %s.</p>' % (len(products), ship_text())
    body += '<div class="cards" style="padding-bottom:30px">%s</div></main>' % cards
    body += footer_block()
    body += "</body>\n</html>\n"
    extra = '<script type="application/ld+json">%s</script>' % json.dumps(items, ensure_ascii=False)
    return head_block("كل القطع | EXODIA HUB", "كل قطع EXODIA HUB — أسعار ومقاسات وتفاصيل كل قطعة. " + ship_text() + ".",
                      SITE + "/p/", SITE + "/og-cover.jpg", extra) + body


def sitemap(products):
    urls = [(SITE + "/", "1.0", "weekly"), (SITE + "/p/", "0.8", "weekly")]
    urls += [(page_url(p), "0.9", "weekly") for p in products]
    body = "".join(
        "  <url>\n    <loc>%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>%s</changefreq>\n    <priority>%s</priority>\n  </url>\n"
        % (u, TODAY, cf, pr) for u, pr, cf in urls
    )
    return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n%s</urlset>\n' % body


def site_schema(products):
    graph = [product_node(p) for p in products]
    graph.append({
        "@type": "WebSite",
        "url": SITE + "/",
        "name": "EXODIA HUB",
        "inLanguage": "ar-EG",
        "publisher": {"@type": "Organization", "name": "EXODIA HUB", "url": SITE + "/"},
    })
    return json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False, indent=1)


LINKS_BLOCK = """<!-- EXO-SEO-PRODUCTS -->
<style>
.exo-seo-links{display:flex;flex-wrap:wrap;gap:10px 18px;justify-content:center;align-items:center;border-top:1px solid #1c1c1f;margin-top:14px;padding:16px clamp(14px,4vw,32px) 4px}
.exo-seo-links a{color:#8b8b93;font-size:13px;text-decoration:none}
.exo-seo-links a:hover{color:#facc15}
.exo-seo-links span{flex-basis:100%;text-align:center;color:#5a5a60;font-size:11px;letter-spacing:.14em;margin-bottom:2px}
</style>
<div class="exo-seo-links" role="navigation" aria-label="كل القطع">
<span>ALL PIECES</span>
__LINKS__
</div>
<!-- /EXO-SEO-PRODUCTS -->
"""


def patch_index(products):
    idx = read("index.html")
    original = idx

    # 1) بيانات المنتجات لمحركات البحث
    new_schema = site_schema(products)
    pat = re.compile(r'(<script type="application/ld\+json" id="exoProductSchema">)(.*?)(</script>)', re.S)
    if pat.search(idx):
        idx = pat.sub(lambda m: m.group(1) + "\n" + new_schema + "\n  " + m.group(3), idx, count=1)
    else:
        block = ('  <!-- بيانات المنتجات لمحركات البحث -->\n  '
                 '<script type="application/ld+json" id="exoProductSchema">\n' + new_schema + "\n  </script>\n")
        idx = idx.replace("</head>", block + "</head>", 1)

    # 2) لينكات القطع في الفوتر (عشان جوجل يوصل للصفحات)
    links = "\n".join('<a href="p/exo-%03d.html">%s</a>' % (p["id"], esc(p["title"])) for p in products)
    block = LINKS_BLOCK.replace("__LINKS__", links + '\n<a href="p/">كل القطع</a>')
    old = re.search(r"<!-- EXO-SEO-PRODUCTS -->.*?<!-- /EXO-SEO-PRODUCTS -->\n?", idx, re.S)
    if old:
        idx = idx[:old.start()] + block + idx[old.end():]
    elif "</footer>" in idx:
        idx = idx.replace("</footer>", block + "  </footer>", 1)
    else:
        idx = idx.replace("</body>", block + "</body>", 1)

    if idx != original:
        write("index.html", idx)
        return True
    return False


def main():
    if not os.path.exists("index.html"):
        sys.exit("شغّل السكربت من جوه فولدر الموقع (اللي فيه index.html).")

    global SHIPPING_RATES
    SHIPPING_RATES = load_shipping_rates()

    products = fetch_products()
    if not products:
        sys.exit("مفيش منتجات راجعة من فايربيز — مش هكتب حاجة.")

    os.makedirs("p", exist_ok=True)
    for p in products:
        write("p/exo-%03d.html" % p["id"], product_page(p, products))
    write("p/index.html", index_page(products))
    write("sitemap.xml", sitemap(products))
    write("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: %s/sitemap.xml\n" % SITE)
    changed = patch_index(products)

    print("تم (نسخة %s):" % VERSION)
    print("  - %d صفحة منتج في p/" % len(products))
    print("  - p/index.html")
    print("  - sitemap.xml و robots.txt")
    print("  - الشحن: %d محافظة (من %s لـ %s ج.م)" % (
        len(SHIPPING_RATES),
        min(r for _, r in SHIPPING_RATES),
        max(r for _, r in SHIPPING_RATES),
    ))
    print("  - index.html: %s" % ("اتحدّث" if changed else "مش محتاج تغيير"))
    for p in products:
        print("    %s  %s  %d ج.م  %s" % ("EXO-%03d" % p["id"], p["title"], p["price"], page_url(p)))


if __name__ == "__main__":
    main()
