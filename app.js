let items = [], userEmail = "", userData = { favourites: [], postings: [] }, sellerImg = "", cur = null, camStream = null, buyerImg = null, clothImg = null;
const $ = id => document.getElementById(id);

// 1. LOGIN (EMAIL OR GUEST) & NAVIGATION
async function login(guestEmail) {
  const email = guestEmail || $("emailIn").value.trim().toLowerCase();
  if (!guestEmail && (!email.includes("@") || !$("passIn").value)) return alert("Enter email & password (or click Guest)");
  userData = await (await fetch("/api/user?email=" + encodeURIComponent(email))).json();
  userEmail = email;
  $("loginBox").classList.add("hidden"); $("userBox").classList.remove("hidden");
  $("userEmail").textContent = email === "guest@rewear.com" ? "Guest" : email;
  render();
}
function logout() { userEmail = ""; userData = { favourites: [], postings: [] }; $("userBox").classList.add("hidden"); $("loginBox").classList.remove("hidden"); render(); }
function tab(t) { $("shopSec").classList.toggle("hidden", t !== "shop"); $("sellSec").classList.toggle("hidden", t !== "sell"); $("accSec").classList.toggle("hidden", t !== "account"); if (t === "account") renderAccount(); }
function readPhoto(e, cb) { const r = new FileReader(); r.onload = ev => cb(ev.target.result); if (e.target.files[0]) r.readAsDataURL(e.target.files[0]); }

// 2. LOAD, SORT & RENDER CLOTHES CARDS
async function load() { items = await (await fetch("/api/listings")).json(); render(); }
async function toggleLove(id) {
  if (!userEmail) return alert("Please login or click Guest first!");
  userData = await (await fetch("/api/user/favourite", { method: "POST", body: JSON.stringify({ email: userEmail, itemId: id }) })).json();
  render(); if (!$("accSec").classList.contains("hidden")) renderAccount();
}
function cardHTML(i) {
  const loved = (userData.favourites || []).includes(i.id);
  return `<div class="bg-white rounded-2xl shadow-sm border overflow-hidden flex flex-col justify-between">
    <div>
      <div class="relative"><img src="${i.img}" class="w-full h-52 object-cover">
        <button onclick="toggleLove('${i.id}')" class="absolute top-2 right-2 w-8 h-8 rounded-full bg-white shadow text-lg ${loved ? "text-rose-600" : "text-slate-300"}">♥</button>
      </div>
      <div class="p-3.5"><div class="flex justify-between"><b class="text-xs text-indigo-600 uppercase">${i.brand}</b><b>$${i.price}</b></div>
        <h3 class="font-bold">${i.title}</h3><p class="text-[11px] text-slate-400">Size: <b>${i.size}</b> | Color: <b>${i.color}</b> | By: ${i.seller}</p>
      </div>
    </div>
    <div class="p-3.5 pt-0 space-y-1.5">
      <button onclick="openTry('${i.id}')" class="w-full bg-indigo-600 text-white py-1.5 rounded-xl font-bold text-xs">✨ Clothsy AI Try-On</button>
      <div class="grid grid-cols-2 gap-1.5">
        <button onclick="openBuy('${i.id}')" ${i.sold ? "disabled" : ""} class="${i.sold ? "bg-slate-300" : "bg-emerald-600"} text-white py-1.5 rounded-xl font-bold text-xs">${i.sold ? "SOLD" : "🛒 Buy"}</button>
        <button onclick="openChat('${i.id}')" class="bg-slate-800 text-white py-1.5 rounded-xl font-bold text-xs">💬 Chat</button>
      </div>
    </div>
  </div>`;
}
function render() {
  const q = $("searchIn").value.toLowerCase(), s = $("sortIn").value;
  const list = items.filter(i => (i.title + i.brand + i.color + i.size).toLowerCase().includes(q));
  list.sort((a, b) => s === "new" ? b.time - a.time : s === "old" ? a.time - b.time : s === "low" ? a.price - b.price : s === "high" ? b.price - a.price : b.rel - a.rel);
  $("grid").innerHTML = list.map(cardHTML).join("");
}
function renderAccount() {
  $("accUser").textContent = userEmail ? `Stored under Email: ${userEmail}` : "Please login or click Guest at the top.";
  $("favGrid").innerHTML = items.filter(i => userData.favourites.includes(i.id)).map(cardHTML).join("") || '<p class="text-xs text-slate-400">No favourites yet.</p>';
  $("postGrid").innerHTML = items.filter(i => userData.postings.includes(i.id) || i.seller === userEmail).map(cardHTML).join("") || '<p class="text-xs text-slate-400">No postings yet.</p>';
}

// 3. PUBLISH SELLER LISTING
async function publish() {
  if (!userEmail) return alert("Please login or click Guest first!");
  const body = { title: $("fTitle").value, brand: $("fBrand").value, size: $("fSize").value, color: $("fColor").value, price: Number($("fPrice").value), seller: userEmail, img: sellerImg };
  const res = await fetch("/api/listings", { method: "POST", body: JSON.stringify(body) });
  const d = await res.json();
  if (!res.ok) { $("err").textContent = d.error; $("err").classList.remove("hidden"); }
  else { $("err").classList.add("hidden"); await load(); tab("account"); }
}

// 4. CLOTHSY AI TRY-ON (WHITE BG CHECK + API CALL + SMART BG-REMOVED WEARING ENGINE)
function showM(title, html) { $("mTitle").textContent = title; $("mBody").innerHTML = html; $("modalBg").classList.remove("hidden"); }
function closeM() { $("modalBg").classList.add("hidden"); if (camStream) camStream.getTracks().forEach(t => t.stop()); }

function openTry(id) {
  cur = items.find(x => x.id === id);
  showM("✨ Clothsy AI Try-On: " + cur.title, `
    <p class="bg-amber-50 p-2 rounded">Requirement: Front face + upper body + <b>plain white background</b>.</p>
    <div class="flex gap-2">
      <input type="file" accept="image/*" onchange="readPhoto(event, checkBG)" class="flex-1 border p-1 rounded">
      <button onclick="startCam()" class="bg-slate-800 text-white px-3 py-1 rounded font-bold">📸 Selfie</button>
    </div>
    <video id="cam" autoplay playsinline class="hidden w-full h-40 object-cover bg-black rounded"></video>
    <button id="snap" onclick="snapCam()" class="hidden w-full bg-indigo-600 text-white py-1.5 rounded font-bold">Capture</button>
    <div id="bgMsg" class="hidden p-2 rounded font-bold"></div>
    <div id="tryBox" class="hidden space-y-2 border-t pt-2">
      <div class="grid grid-cols-2 gap-2 text-center">
        <div><p class="font-bold text-[10px] mb-1">1. Your Photo</p><img id="origImg" class="w-full h-56 object-cover rounded-lg border"></div>
        <div><p class="font-bold text-[10px] text-indigo-600 mb-1">2. Wearing Virtually</p>
          <img id="apiImg" class="hidden w-full h-56 object-cover rounded-lg border-2 border-indigo-600">
          <canvas id="tryCanvas" width="260" height="320" class="hidden w-full h-56 object-cover rounded-lg border-2 border-indigo-600"></canvas>
        </div>
      </div>
      <div id="fitControls" class="hidden flex gap-2 items-center bg-slate-100 p-1.5 rounded">
        <span>Y:</span><input id="posY" type="range" min="70" max="200" value="125" oninput="drawSmartTryOn()" class="flex-1">
        <span>Fit:</span><input id="scaleW" type="range" min="130" max="260" value="210" oninput="drawSmartTryOn()" class="flex-1">
      </div>
    </div>`);
}
async function startCam() { camStream = await navigator.mediaDevices.getUserMedia({ video: true }); $("cam").srcObject = camStream; $("cam").classList.remove("hidden"); $("snap").classList.remove("hidden"); }
function snapCam() { const c = document.createElement("canvas"); c.width = 260; c.height = 320; c.getContext("2d").drawImage($("cam"), 0, 0, 260, 320); closeM(); openTry(cur.id); checkBG(c.toDataURL()); }

function checkBG(url) {
  const img = new Image();
  img.onload = async () => {
    const c = document.createElement("canvas"); c.width = 40; c.height = 40; const ctx = c.getContext("2d"); ctx.drawImage(img, 0, 0, 40, 40);
    const d = ctx.getImageData(0, 0, 12, 12).data; let lum = 0; for (let i = 0; i < d.length; i += 4) lum += (d[i] + d[i + 1] + d[i + 2]) / 3;
    const pass = (lum / (d.length / 4)) >= 180, m = $("bgMsg"); m.classList.remove("hidden");
    m.className = "p-2 rounded " + (pass ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800");
    if (!pass) { m.textContent = "Rejected: Please use a plain white background."; $("tryBox").classList.add("hidden"); return; }

    m.textContent = `⏳ White BG Verified! Connecting to Clothsy AI API for ${cur.brand} (${cur.size})...`;
    buyerImg = img; $("origImg").src = url; $("tryBox").classList.remove("hidden");
    $("apiImg").classList.add("hidden"); $("tryCanvas").classList.add("hidden"); $("fitControls").classList.add("hidden");

    const api = await (await fetch("/api/clothsy/try-on", {
      method: "POST",
      body: JSON.stringify({ personImage: url, garmentImage: cur.img, title: cur.title, brand: cur.brand, size: cur.size, color: cur.color })
    })).json();

    if (api.mode === "live_api" && api.outputImageUrl) {
      m.textContent = `✓ Clothsy AI Cloud Try-On Complete (${cur.brand} Size ${cur.size})!`;
      $("apiImg").src = api.outputImageUrl;
      $("apiImg").classList.remove("hidden");
    } else {
      m.textContent = `✓ Clothsy AI Smart Try-On (${cur.brand} • Size ${cur.size} • ${cur.color})!`;
      $("tryCanvas").classList.remove("hidden");
      $("fitControls").classList.remove("hidden");
      clothImg = new Image(); clothImg.crossOrigin = "Anonymous";
      clothImg.onload = drawSmartTryOn;
      clothImg.src = cur.img;
    }
  };
  img.src = url;
}

// Automatically removes the background from the garment photo so ONLY the clothes appear on the person's body!
function drawSmartTryOn() {
  const cv = $("tryCanvas"), ctx = cv.getContext("2d");
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.drawImage(buyerImg, 0, 0, cv.width, cv.height);
  if (!clothImg) return;

  const off = document.createElement("canvas"); off.width = 220; off.height = 220;
  const octx = off.getContext("2d"); octx.drawImage(clothImg, 0, 0, 220, 220);

  try {
    const imgData = octx.getImageData(0, 0, 220, 220), px = imgData.data;
    // Sample top-left corner pixel as the garment photo's background color (e.g. grey wall)
    const bgR = px[0], bgG = px[1], bgB = px[2];
    for (let i = 0; i < px.length; i += 4) {
      const r = px[i], g = px[i + 1], b = px[i + 2];
      const diff = Math.abs(r - bgR) + Math.abs(g - bgG) + Math.abs(b - bgB);
      const isWhiteOrGreyBG = diff < 68 || (r > 225 && g > 225 && b > 225);
      if (isWhiteOrGreyBG) px[i + 3] = 0; // Make background 100% transparent!
    }
    octx.putImageData(imgData, 0, 0);
  } catch (e) {}

  const w = Number($("scaleW").value), x = (cv.width - w) / 2, y = Number($("posY").value);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.28)";
  ctx.shadowBlur = 10;
  ctx.drawImage(off, x, y, w, w * 1.05);
  ctx.restore();
}

// 5. BUY & CHAT MODALS
function openBuy(id) { cur = items.find(x => x.id === id); showM("Buy: " + cur.title, `<p>Total: <b>$${cur.price}</b> (${cur.brand} • ${cur.size})</p><input id="addr" placeholder="Shipping Address *" class="w-full border p-2 rounded"><button onclick="if(!$('addr').value)return alert('Enter address');cur.sold=true;closeM();render();alert('Purchased!');" class="w-full bg-emerald-600 text-white py-2 rounded-lg font-bold">Confirm & Pay</button>`); }
function openChat(id) { cur = items.find(x => x.id === id); showM("Chat with " + cur.seller, `<div id="chatLog" class="h-32 overflow-y-auto bg-slate-50 p-2 rounded border space-y-1"><div><b>Seller:</b> Ask me anything about this ${cur.brand}!</div></div><div class="flex gap-1"><input id="cIn" placeholder="Message..." class="flex-1 border p-1.5 rounded"><button onclick="sendMsg()" class="bg-indigo-600 text-white px-3 rounded font-bold">Send</button></div>`); }
function sendMsg() { const v = $("cIn").value; if (!v) return; $("chatLog").innerHTML += `<div class="text-right text-indigo-700"><b>You:</b> ${v}</div>`; $("cIn").value = ""; setTimeout(() => $("chatLog").innerHTML += `<div><b>Seller:</b> Available! Try it with Clothsy AI.</div>`, 500); }

load();
