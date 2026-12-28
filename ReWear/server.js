const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { exec } = require("child_process");
const PORT = 4000;

// ============================================================================
// 1. OFFICIAL CLOTHSY AI API CONFIGURATION
// ============================================================================
const CLOTHSY_API_KEY = "clothsy_live_pdY_-vU6k1mUZ2FZH-N3YdWVF42zhhzNTeXfxpUn3-k"; // <-- PASTE YOUR "clothsy_live_..." KEY HERE!
const CLOTHSY_BASE_URL = "https://api.clothsyai.fabricvton.com/api/v1";

// Upload ANY image (Base64 OR Web URL) to Clothsy `POST /images` to get an `img_...` ID
// This avoids Clothsy's "No Redirects on URLs" error!
async function uploadToClothsyImages(imageInput) {
  let buffer, mime = "image/jpeg";

  if (imageInput.startsWith("http")) {
    // Download the garment image on our server (which follows redirects!)
    const imgRes = await fetch(imageInput);
    mime = imgRes.headers.get("content-type") || "image/jpeg";
    buffer = Buffer.from(await imgRes.arrayBuffer());
  } else {
    // Convert Base64 DataURL to binary Buffer
    const match = imageInput.match(/^data:(image\/\w+);base64,(.+)$/);
    if (match) {
      mime = match[1];
      buffer = Buffer.from(match[2], "base64");
    } else {
      buffer = Buffer.from(imageInput, "base64");
    }
  }

  const ext = mime.includes("png") ? "png" : "jpg";
  const form = new FormData();
  form.append("file", new Blob([buffer], { type: mime }), `upload.${ext}`);

  const res = await fetch(`${CLOTHSY_BASE_URL}/images`, {
    method: "POST",
    headers: { "Authorization": `Bearer ${CLOTHSY_API_KEY.trim()}` },
    body: form
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || data.code || "Upload to /images failed");
  return data.id; // Returns "img_..."
}

// ============================================================================
// 2. DATABASES: Clothes Listings & Email-Keyed User Storage
// ============================================================================
const listings = [
  { id: "1", title: "Vintage Denim Jacket", brand: "Levi's", size: "L", color: "Indigo", price: 45, time: Date.now() - 86400000, rel: 95, sold: false, seller: "vintage@rewear.com", img: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500" },
  { id: "2", title: "Merino Wool Sweater", brand: "Uniqlo U", size: "M", color: "Red", price: 38, time: Date.now() - 172800000, rel: 88, sold: false, seller: "minimal@rewear.com", img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500" },
  { id: "3", title: "Cotton Trench Coat", brand: "Zara", size: "S", color: "Beige", price: 65, time: Date.now() - 3600000, rel: 92, sold: false, seller: "stylist@rewear.com", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500" }
];

const usersDB = {
  "guest@rewear.com": { email: "guest@rewear.com", favourites: [], postings: [] },
  "vintage@rewear.com": { email: "vintage@rewear.com", favourites: ["2"], postings: ["1"] }
};
const getUser = email => (usersDB[email] = usersDB[email] || { email, favourites: [], postings: [] });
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
  if (req.method === "GET" && url.pathname === "/api/listings") return sendJSON(res, 200, listings);
  if (req.method === "GET" && url.pathname === "/api/user") return sendJSON(res, 200, getUser(url.searchParams.get("email")));

  let body = "";
  req.on("data", chunk => body += chunk);
  req.on("end", async () => {
    const d = JSON.parse(body || "{}");

    if (url.pathname === "/api/user/favourite") {
      const u = getUser(d.email);
      const i = u.favourites.indexOf(d.itemId);
      i > -1 ? u.favourites.splice(i, 1) : u.favourites.push(d.itemId);
      return sendJSON(res, 200, u);
    }

    if (url.pathname === "/api/listings") {
      if (!d.title || !d.brand || !d.size || !d.color || !d.price || !d.img) {
        return sendJSON(res, 400, { error: "All fields & photo are required for Clothsy AI!" });
      }
      const item = { id: String(Date.now()), time: Date.now(), rel: 99, sold: false, ...d };
      listings.unshift(item);
      getUser(d.seller).postings.unshift(item.id);
      return sendJSON(res, 201, item);
    }

    // OFFICIAL CLOTHSY AI VIRTUAL TRY-ON ROUTE (/api/clothsy/try-on)
    if (url.pathname === "/api/clothsy/try-on") {
      const hasValidKey = CLOTHSY_API_KEY && CLOTHSY_API_KEY.startsWith("clothsy_");
      if (!hasValidKey) {
        return sendJSON(res, 200, { mode: "canvas_fallback", reason: "No clothsy_live_ key set in server.js" });
      }

      try {
        console.log("1. Uploading buyer & garment photos to Clothsy AI /images...");
        const personImageId = await uploadToClothsyImages(d.personImage);
        const garmentImageId = await uploadToClothsyImages(d.garmentImage);

        console.log("2. Starting Clothsy AI Virtual Try-On (takes ~15-30 seconds)...");
        const tryOnRes = await fetch(`${CLOTHSY_BASE_URL}/tryons/sync`, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${CLOTHSY_API_KEY.trim()}`,
            "Idempotency-Key": crypto.randomUUID(),
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            personImageId,
            garmentImageId,
            title: `${d.brand} ${d.color} ${d.title || "garment"} (Size ${d.size})`.slice(0, 120),
            consent: true
          })
        });

        let ai = await tryOnRes.json();
        console.log("Clothsy Sync Response:", ai);

        // If status is "pending" (HTTP 202), poll GET /tryons/{id} every 3s until finished
        while (ai.status === "pending" && ai.id) {
          await new Promise(r => setTimeout(r, 3000));
          const pollRes = await fetch(`${CLOTHSY_BASE_URL}/tryons/${ai.id}`, {
            headers: { "Authorization": `Bearer ${CLOTHSY_API_KEY.trim()}` }
          });
          ai = await pollRes.json();
          console.log("Clothsy Poll Status:", ai.status);
        }

        if (ai.status === "success" && ai.resultUrl) {
          return sendJSON(res, 200, { mode: "live_api", outputImageUrl: ai.resultUrl });
        } else {
          return sendJSON(res, 200, { mode: "api_error", error: ai.error || ai.message || ai.code || "Clothsy AI rejected image" });
        }
      } catch (err) {
        console.error("Clothsy AI Error:", err.message);
        return sendJSON(res, 200, { mode: "api_error", error: err.message });
      }
    }
  });
}).listen(PORT, () => {
  console.log(`App running at http://localhost:${PORT}`);
  exec(`start msedge --app="http://localhost:${PORT}"`);
});
