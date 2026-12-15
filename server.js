/**
 * server.js — سيرفر محلي للتجربة على جهازك بس (node server.js).
 * ملاحظة مهمة: جيت هاب بيجز (GitHub Pages) موقع ثابت، يعني الملف ده مش بيشتغل عليه،
 * وميزة رفع الصور من الموبايل بتشتغل مع السيرفر المحلي بس.
 *
 * اللي اتصلح هنا:
 * - السيرفر بيسمع على 127.0.0.1 بس (مش مفتوح للشبكة كلها).
 * - /save-image بيقبل طلبات من الجهاز نفسه بس، وبحد أقصى 6 ميجا، وبكتابة غير متزامنة.
 * - منع تحميل أي ملف مخفي زي .git أو .env، ومنع الخروج بره فولدر الموقع.
 */

const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT_DIR = __dirname;
const UPLOAD_DIR = path.join(ROOT_DIR, "exodia-uploads");
const HOST = "127.0.0.1";              // <== لو عايز تجرب من الموبايل على نفس الشبكة، غيّرها لـ 0.0.0.0 واعرف المخاطرة
const PORT = 8080;
const MAX_UPLOAD_BYTES = 6 * 1024 * 1024;         // 6 ميجا للصورة
const MAX_BODY_CHARS = Math.ceil(MAX_UPLOAD_BYTES * 1.4);

if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon"
};

function isLoopback(req) {
    const ip = (req.socket && req.socket.remoteAddress) || "";
    return ip === "127.0.0.1" || ip === "::1" || ip === "::ffff:127.0.0.1";
}

/* بيرجّع مسار آمن جوه فولدر الموقع، أو null لو الطلب بيحاول يخرج بره */
function resolveInsideRoot(urlPath) {
    let decoded;
    try {
        decoded = decodeURIComponent(urlPath);
    } catch (e) {
        return null;
    }
    const target = path.resolve(ROOT_DIR, "." + (decoded.startsWith("/") ? decoded : "/" + decoded));
    const rel = path.relative(ROOT_DIR, target);
    if (rel.startsWith("..") || path.isAbsolute(rel)) return null;
    if (rel.split(path.sep).some((part) => part.startsWith(".") && part !== "")) return null; // .git وخلافه
    return target;
}

function sendJson(res, status, payload) {
    res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "X-Content-Type-Options": "nosniff" });
    res.end(JSON.stringify(payload));
}

function handleSaveImage(req, res) {
    if (!isLoopback(req)) {
        return sendJson(res, 403, { ok: false, error: "local-only" });
    }
    let body = "";
    let aborted = false;
    req.on("data", (chunk) => {
        if (aborted) return;
        body += chunk;
        if (body.length > MAX_BODY_CHARS) {
            aborted = true;
            sendJson(res, 413, { ok: false, error: "too-large" });
            req.destroy();
        }
    });
    req.on("end", async () => {
        if (aborted) return;
        try {
            const { fileName, base64Data } = JSON.parse(body || "{}");
            const safeName = String(fileName || "product.png").replace(/[^a-zA-Z0-9._-]/g, "_").slice(-60);
            const cleanBase64 = String(base64Data || "").replace(/^data:image\/\w+;base64,/, "");
            const buffer = Buffer.from(cleanBase64, "base64");
            if (!buffer.length) return sendJson(res, 400, { ok: false, error: "empty" });
            if (buffer.length > MAX_UPLOAD_BYTES) return sendJson(res, 413, { ok: false, error: "too-large" });
            const finalName = `${Date.now()}_${safeName}`;
            await fs.promises.writeFile(path.join(UPLOAD_DIR, finalName), buffer);
            sendJson(res, 200, { ok: true, localPath: `./exodia-uploads/${finalName}` });
        } catch (e) {
            sendJson(res, 500, { ok: false, error: "write-failed" });
        }
    });
}

const server = http.createServer((req, res) => {
    if (req.method === "POST" && req.url === "/save-image") {
        return handleSaveImage(req, res);
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405, { Allow: "GET, HEAD" });
        return res.end("Method Not Allowed");
    }

    const urlPath = (req.url || "/").split("?")[0];
    let filePath = resolveInsideRoot(urlPath === "/" ? "/index.html" : urlPath);
    if (!filePath) {
        res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Forbidden");
    }
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, "index.html");
    }
    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Not Found");
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
        "Content-Type": MIME[ext] || "application/octet-stream",
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=3600"
    });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, HOST, () => {
    console.log(`EXODIA HUB server running on http://${HOST}:${PORT}`);
});
