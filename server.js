const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { exec } = require("child_process");
const PORT = 4000;

// ============================================================================
// 1. OFFICIAL CLOTHSY AI API CONFIGURATION
//    IMPORTANT: Paste your "clothsy_live_..." API key inside the quotes below!
// ============================================================================
let CLOTHSY_API_KEY = "clothsy_live_n33BGYmUaxAttKP_kEnFmRgxZbcOguOMBHupI5UkupM"; // <-- PASTE YOUR "clothsy_live_..." KEY HERE!
const CLOTHSY_BASE_URL = "https://api.clothsyai.fabricvton.com/api/v1";

const wait = ms => new Promise(r => setTimeout(r, ms));

// Step A: Upload image (Base64 or URL) to Clothsy `POST /images` -> returns `img_...`
async function uploadToClothsyImages(imageInput, apiKey) {
  let buffer, mime = "image/jpeg";
  if (imageInput.startsWith("http")) {
    const imgRes = await fetch(imageInput);
    mime = imgRes.headers.get("content-type") || "image/jpeg";
    buffer = Buffer.from(await imgRes.arrayBuffer());
  } else {
    const m = imageInput.match(/^data:(image\/\w+);base64,(.+)$/);
    if (m) { mime = m[1]; buffer = Buffer.from(m[2], "base64"); }
    else buffer = Buffer.from(imageInput, "base64");
  }
  const form = new FormData();
  form.append("file", new Blob([buffer], { type: mime }), "photo.jpg");

  const res = await fetch(`${CLOTHSY_BASE_URL}/images`, {
    method: "POST",
    headers: { "Authorization": `Bearer ${apiKey}` },
    body: form
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || data.code || "Image upload failed");
  return data.id;
}

// Step B: Official Clothsy Async Try-On (`POST /tryons` with 503 Retry + `GET /tryons/{id}` Polling)
async function runClothsyTryOn(personImageId, garmentImageId, title, apiKey) {
  const idempotencyKey = crypto.randomUUID();
  let startData = null;

  // Retry up to 4 times with backoff (1s, 2s, 4s) if Clothsy returns 502/503 UNAVAILABLE
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(`${CLOTHSY_BASE_URL}/tryons`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Idempotency-Key": idempotencyKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ personImageId, garmentImageId, title, consent: true })
    });
    startData = await res.json();
    console.log(`[Clothsy POST /tryons Attempt ${attempt + 1}] HTTP ${res.status}:`, startData);

    if (res.status === 202 || res.status === 200) break;
    if ([429, 500, 502, 503].includes(res.status)) {
      await wait(Math.pow(2, attempt) * 1500);
      continue;
    }
    throw new Error(startData.error || startData.code || "Failed to start Clothsy try-on");
  }

  if (!startData || !startData.id) {
    throw new Error(startData?.error || "Clothsy AI GPU servers are busy (503). Please click Retry in 10 seconds.");
  }

  // Step C: Poll `GET /tryons/{id}` every 2.5 seconds until status is "success" or "failed"
  for (let poll = 0; poll < 30; poll++) {
    await wait(2500);
    const pollRes = await fetch(`${CLOTHSY_BASE_URL}/tryons/${startData.id}`, {
      headers: { "Authorization": `Bearer ${apiKey}` }
    });
    const pollData = await pollRes.json();
    console.log(`[Clothsy Poll ${poll + 1}] Status:`, pollData.status);

    if (pollData.status === "success" && pollData.resultUrl) return pollData.resultUrl;
    if (pollData.status === "failed") throw new Error(pollData.message || "Try-on failed safety/pose check.");
  }
  throw new Error("Clothsy AI timed out while rendering. Please try again.");
}

// ============================================================================
// 2. PERMANENT JSON DATABASE & APP ICON
// ============================================================================
const ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="28" fill="#4f46e5"/><path d="M60 32c-5 0-9 4-9 9h6c0-1.7 1.3-3 3-3s3 1.3 3 3c0 2-1.5 3-4 4.5L22 68c-3 1.8-4 5.5-2 8.5 1.2 1.8 3.2 2.5 5.2 2.5h69.6c2 0 4-.7 5.2-2.5 2-3 1-6.7-2-8.5L63 47.5V45c4-1.5 6-5 6-9 0-5-4-9-9-9zm0 23.5L88 72H32l28-16.5z" fill="#ffffff"/><circle cx="92" cy="28" r="9" fill="#fbbf24"/></svg>`;
const DB_FILE = path.join(__dirname, "data.json");
const defaultData = {
  listings: [
    { id: "1", title: "Vintage 90s Denim Jacket", brand: "EcoDenim Co.", size: "L", color: "Indigo", cond: "Vintage Good", price: 45, time: Date.now() - 86400000, rel: 95, sold: false, seller: "vintage@rewear.com", img: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500" },
    { id: "2", title: "Merino Wool Crew Sweater", brand: "NordicKnit", size: "M", color: "Crimson", cond: "Like New", price: 38, time: Date.now() - 172800000, rel: 88, sold: false, seller: "minimal@rewear.com", img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500" },
    { id: "3", title: "Organic Cotton Trench Coat", brand: "UrbanThread", size: "S", color: "Beige", cond: "Like New", price: 65, time: Date.now() - 3600000, rel: 92, sold: false, seller: "stylist@rewear.com", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500" }
  ],
  usersDB: {
    "guest@rewear.com": { email: "guest@rewear.com", favourites: [], postings: [], orders: [] },
    "vintage@rewear.com": { email: "vintage@rewear.com", favourites: ["2"], postings: ["1"], orders: [] }
  }
};

let db = fs.existsSync(DB_FILE) ? JSON.parse(fs.readFileSync(DB_FILE, "utf8")) : defaultData;
const saveDB = () => fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
const getUser = email => {
  if (!db.usersDB[email]) db.usersDB[email] = { email, favourites: [], postings: [], orders: [] };
  if (!db.usersDB[email].orders) db.usersDB[email].orders = [];
  return db.usersDB[email];
};
const sendJSON = (res, code, data) => { res.writeHead(code, { "Content-Type": "application/json" }); res.end(JSON.stringify(data)); };

// ============================================================================
// 3. HTTP SERVER & API ROUTES
// ============================================================================
http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (req.method === "GET" && url.pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    return res.end(fs.readFileSync(path.join(__dirname, "index.html")));
  }
  if (req.method === "GET" && url.pathname === "/app.js") {
    res.writeHead(200, { "Content-Type": "application/javascript" });
    return res.end(fs.readFileSync(path.join(__dirname, "app.js")));
  }
  if (req.method === "GET" && url.pathname === "/icon.svg") {
    res.writeHead(200, { "Content-Type": "image/svg+xml" });
    return res.end(ICON_SVG);
  }
  if (req.method === "GET" && url.pathname === "/manifest.json") {
    return sendJSON(res, 200, { name: "ReWear AI", short_name: "ReWear AI", start_url: "/", display: "standalone", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] });
  }
  if (req.method === "GET" && url.pathname === "/api/listings") return sendJSON(res, 200, db.listings);
  if (req.method === "GET" && url.pathname === "/api/user") return sendJSON(res, 200, getUser(url.searchParams.get("email")));

  let body = "";
  req.on("data", chunk => body += chunk);
  req.on("end", async () => {
    const d = JSON.parse(body || "{}");

    if (url.pathname === "/api/user/favourite") {
      const u = getUser(d.email);
      const i = u.favourites.indexOf(d.itemId);
      i > -1 ? u.favourites.splice(i, 1) : u.favourites.push(d.itemId);
      saveDB();
      return sendJSON(res, 200, u);
    }

    if (url.pathname === "/api/buy") {
      const item = db.listings.find(x => x.id === d.itemId);
      if (item) { item.sold = true; if (d.email) getUser(d.email).orders.unshift(item.id); saveDB(); }
      return sendJSON(res, 200, { ok: true });
    }

    if (url.pathname === "/api/listings") {
      if (!d.title || !d.brand || !d.size || !d.color || !d.price || !d.img) {
        return sendJSON(res, 400, { error: "All fields (Brand, Size, Color, Price) & Photo are mandatory for Clothsy AI!" });
      }
      const item = { id: String(Date.now()), time: Date.now(), rel: 99, sold: false, cond: d.cond || "Like New", ...d };
      db.listings.unshift(item);
      getUser(d.seller).postings.unshift(item.id);
      saveDB();
      return sendJSON(res, 201, item);
    }

    // OFFICIAL CLOTHSY AI VIRTUAL TRY-ON ROUTE
    if (url.pathname === "/api/clothsy/try-on") {
      const activeKey = (d.apiKey || CLOTHSY_API_KEY || "").trim();
      if (d.apiKey && d.apiKey.startsWith("clothsy_")) CLOTHSY_API_KEY = d.apiKey.trim();

      if (!activeKey.startsWith("clothsy_")) {
        return sendJSON(res, 400, { error: "Missing API Key! Please paste your 'clothsy_live_...' key in the box above or on Line 12 of server.js." });
      }

      try {
        console.log("Uploading person & garment images to Clothsy AI...");
        const personImageId = await uploadToClothsyImages(d.personImage, activeKey);
        const garmentImageId = await uploadToClothsyImages(d.garmentImage, activeKey);
        const title = `${d.brand} ${d.color} ${d.title || "garment"} (Size ${d.size})`.slice(0, 120);

        const resultUrl = await runClothsyTryOn(personImageId, garmentImageId, title, activeKey);
        return sendJSON(res, 200, { outputImageUrl: resultUrl });
      } catch (err) {
        console.error("Clothsy AI Error:", err.message);
        return sendJSON(res, 503, { error: err.message });
      }
    }
  });
}).listen(PORT, () => {
  console.log(`ReWear AI running at http://localhost:${PORT}`);
  exec(`start msedge --app="http://localhost:${PORT}"`);
});
