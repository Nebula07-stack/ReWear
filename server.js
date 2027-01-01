const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { exec } = require("child_process");
const PORT = 4000;

// ============================================================================
// 1. OFFICIAL CLOTHSY AI API CONFIGURATION
// ============================================================================
let CLOTHSY_API_KEY = "clothsy_live_n33BGYmUaxAttKP_kEnFmRgxZbcOguOMBHupI5UkupM"; // <-- PASTE YOUR "clothsy_live_..." KEY HERE!
const CLOTHSY_BASE_URL = "https://api.clothsyai.fabricvton.com/api/v1";

const wait = ms => new Promise(r => setTimeout(r, ms));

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

async function runClothsyTryOn(personImageId, garmentImageId, title, apiKey) {
  const idempotencyKey = crypto.randomUUID();
  let startData = null;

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

  for (let poll = 0; poll < 30; poll++) {
    await wait(2500);
    const pollRes = await fetch(`${CLOTHSY_BASE_URL}/tryons/${startData.id}`, {
      headers: { "Authorization": `Bearer ${apiKey}` }
    });
    const pollData = await pollRes.json();
    if (pollData.status === "success" && pollData.resultUrl) return pollData.resultUrl;
    if (pollData.status === "failed") throw new Error(pollData.message || "Try-on failed safety/pose check.");
  }
  throw new Error("Clothsy AI timed out while rendering. Please try again.");
}

// ============================================================================
// 2. PERMANENT JSON DATABASE (9 Single-Garment Clothes Examples on Main Page!)
// ============================================================================
// ============================================================================
// 2. PERMANENT JSON DATABASE (Forces Image Refresh in data.json!)
// ============================================================================
const ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="28" fill="#4f46e5"/><path d="M60 32c-5 0-9 4-9 9h6c0-1.7 1.3-3 3-3s3 1.3 3 3c0 2-1.5 3-4 4.5L22 68c-3 1.8-4 5.5-2 8.5 1.2 1.8 3.2 2.5 5.2 2.5h69.6c2 0 4-.7 5.2-2.5 2-3 1-6.7-2-8.5L63 47.5V45c4-1.5 6-5 6-9 0-5-4-9-9-9zm0 23.5L88 72H32l28-16.5z" fill="#ffffff"/><circle cx="92" cy="28" r="9" fill="#fbbf24"/></svg>`;
const DB_FILE = path.join(__dirname, "data.json");

const defaultData = {
  listings: [
    { id: "1", title: "Classic White Crewneck T-Shirt", brand: "PureCotton", size: "M", color: "White", cond: "Brand New", price: 18, time: Date.now() - 3600000 * 2, rel: 98, sold: false, seller: "minimal@rewear.com", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500" },
    { id: "2", title: "Black Graphic Streetwear Tee", brand: "MetroWear", size: "L", color: "Black", cond: "Like New", price: 22, time: Date.now() - 3600000 * 6, rel: 95, sold: false, seller: "vintage@rewear.com", img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500" },
    { id: "3", title: "Vintage Indigo Denim Jacket", brand: "EcoDenim Co.", size: "L", color: "Indigo Blue", cond: "Vintage Good", price: 45, time: Date.now() - 3600000 * 12, rel: 94, sold: false, seller: "vintage@rewear.com", img: "https://images.unsplash.com/photo-1601333144130-8cbb312386b6?w=500" },
    { id: "4", title: "Crimson Merino Wool Sweater", brand: "NordicKnit", size: "M", color: "Crimson Red", cond: "Like New", price: 38, time: Date.now() - 3600000 * 20, rel: 92, sold: false, seller: "minimal@rewear.com", img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500" },
    { id: "5", title: "Heavyweight Fleece Pullover Hoodie", brand: "CozyLoom", size: "XL", color: "Charcoal Grey", cond: "Like New", price: 34, time: Date.now() - 3600000 * 28, rel: 90, sold: false, seller: "stylist@rewear.com", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500" },
    { id: "6", title: "Oxford Button-Down Dress Shirt", brand: "HeritageTailor", size: "M", color: "Sky Blue", cond: "Brand New", price: 29, time: Date.now() - 3600000 * 36, rel: 89, sold: false, seller: "minimal@rewear.com", img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500" },
    { id: "7", title: "Tailored Linen Casual Blazer", brand: "UrbanThread", size: "S", color: "Beige Sand", cond: "Like New", price: 65, time: Date.now() - 3600000 * 48, rel: 87, sold: false, seller: "stylist@rewear.com", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500" },
    { id: "8", title: "Classic White Casual Dress Shirt", brand: "MotoCraft", size: "L", color: "Crisp White", cond: "Vintage Good", price: 35, time: Date.now() - 3600000 * 60, rel: 86, sold: false, seller: "vintage@rewear.com", img: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500" },
    { id: "9", title: "Pastel Knit Winter Cardigan", brand: "SoftWeave", size: "S", color: "Cream White", cond: "Like New", price: 32, time: Date.now() - 3600000 * 72, rel: 84, sold: false, seller: "stylist@rewear.com", img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500" }
  ],
  usersDB: {
    "guest@rewear.com": { email: "guest@rewear.com", pass: "guest", favourites: [], postings: [], orders: [] },
    "vintage@rewear.com": { email: "vintage@rewear.com", pass: "123", favourites: ["1", "4"], postings: ["2", "3", "8"], orders: [] },
    "minimal@rewear.com": { email: "minimal@rewear.com", pass: "123", favourites: ["3"], postings: ["1", "4", "6"], orders: [] },
    "stylist@rewear.com": { email: "stylist@rewear.com", pass: "123", favourites: ["8"], postings: ["5", "7", "9"], orders: [] }
  }
};

// Overwrite sample listings in data.json so updated images ALWAYS show up immediately!
let db = fs.existsSync(DB_FILE) ? JSON.parse(fs.readFileSync(DB_FILE, "utf8")) : defaultData;
const userUploadedListings = (db.listings || []).filter(x => Number(x.id) > 100);
db.listings = [...userUploadedListings, ...defaultData.listings];
const saveDB = () => fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
saveDB();


const getUser = email => {
  if (!db.usersDB[email]) db.usersDB[email] = { email, pass: "", favourites: [], postings: [], orders: [] };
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

    if (url.pathname === "/api/login") {
      const email = (d.email || "").toLowerCase().trim();
      if (email === "guest@rewear.com") return sendJSON(res, 200, getUser(email));
      const existing = db.usersDB[email];
      if (existing && existing.pass && existing.pass !== d.pass) {
        return sendJSON(res, 401, { error: "❌ Wrong password for " + email + "! Please re-login with the correct password or click 'Forgot?'." });
      }
      const u = getUser(email);
      if (!u.pass) u.pass = d.pass;
      saveDB();
      return sendJSON(res, 200, u);
    }

    if (url.pathname === "/api/reset-password") {
      const email = (d.email || "").toLowerCase().trim();
      if (!db.usersDB[email]) return sendJSON(res, 404, { error: "No account found under " + email + "." });
      db.usersDB[email].pass = d.newPass;
      saveDB();
      return sendJSON(res, 200, { ok: true, message: "✓ Password reset successful! Please re-login with your new password." });
    }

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

    if (url.pathname === "/api/clothsy/try-on") {
      const activeKey = (d.apiKey || CLOTHSY_API_KEY || "").trim();
      if (d.apiKey && d.apiKey.startsWith("clothsy_")) CLOTHSY_API_KEY = d.apiKey.trim();

      if (!activeKey.startsWith("clothsy_")) {
        return sendJSON(res, 400, { error: "Missing API Key! Paste your 'clothsy_live_...' key in the box above or on Line 12 of server.js." });
      }

      try {
        const personImageId = await uploadToClothsyImages(d.personImage, activeKey);
        const garmentImageId = await uploadToClothsyImages(d.garmentImage, activeKey);
        const title = `${d.brand} ${d.color} ${d.title || "garment"} (Size ${d.size})`.slice(0, 120);
        const resultUrl = await runClothsyTryOn(personImageId, garmentImageId, title, activeKey);
        return sendJSON(res, 200, { outputImageUrl: resultUrl });
      } catch (err) {
        return sendJSON(res, 503, { error: err.message });
      }
    }
  });
}).listen(PORT, () => {
  console.log(`ReWear AI running at http://localhost:${PORT}`);
  exec(`start msedge --app="http://localhost:${PORT}"`);
});
