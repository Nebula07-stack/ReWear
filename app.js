let items = [], userEmail = "", userData = { favourites: [], postings: [], orders: [] }, sellerImg = "", cur = null, camStream = null, lastUploadedUrl = "";
const $ = id => document.getElementById(id);

// 1. LOGIN (WITH PASSWORD CHECK & RE-LOGIN ON WRONG PASSWORD) & FORGOT PASSWORD
async function login(guestEmail) {
  const email = guestEmail || $("emailIn").value.trim().toLowerCase();
  const pass = guestEmail ? "guest" : $("passIn").value.trim();

  if (!guestEmail && (!email.includes("@") || !pass)) {
    return alert("Please enter both your email and password (or click Guest).");
  }

  const res = await fetch("/api/login", {
    method: "POST",
    body: JSON.stringify({ email, pass })
  });
  const data = await res.json();

  if (!res.ok) {
    $("passIn").value = "";
    $("passIn").focus();
    $("authAlertText").textContent = data.error;
    $("authAlert").classList.remove("hidden");
    return;
  }

  $("authAlert").classList.add("hidden");
  userData = data;
  userEmail = email;
  $("loginBox").classList.add("hidden");
  $("userBox").classList.remove("hidden");
  $("userEmail").textContent = email === "guest@rewear.com" ? "Guest" : email;
  render();
}

function openForgotModal() {
  const prefill = $("emailIn").value.trim();
  showM("🔑 Forgot Password / Reset Password", `
    <p class="text-slate-600">Enter your account email and choose a new password to re-login:</p>
    <div id="resetMsg" class="hidden p-2 rounded font-bold"></div>
    <input id="resetEmail" type="email" value="${prefill}" placeholder="Your Account Email *" class="w-full border p-2 rounded">
    <input id="resetPass" type="password" placeholder="Enter New Password *" class="w-full border p-2 rounded">
    <button onclick="submitPasswordReset()" class="w-full bg-indigo-600 text-white py-2 rounded-lg font-bold">Reset Password & Re-Login</button>
  `);
}

async function submitPasswordReset() {
  const email = $("resetEmail").value.trim().toLowerCase();
  const newPass = $("resetPass").value.trim();
  if (!email.includes("@") || !newPass) return alert("Please enter your email and a new password.");

  const res = await fetch("/api/reset-password", {
    method: "POST",
    body: JSON.stringify({ email, newPass })
  });
  const data = await res.json();
  const msg = $("resetMsg");
  msg.classList.remove("hidden");

  if (!res.ok) {
    msg.className = "p-2 rounded bg-red-100 text-red-800";
    msg.textContent = data.error;
  } else {
    $("authAlert").classList.add("hidden");
    $("emailIn").value = email;
    $("passIn").value = "";
    closeM();
    alert(data.message);
    $("passIn").focus();
  }
}

function logout() {
  userEmail = "";
  userData = { favourites: [], postings: [], orders: [] };
  $("passIn").value = "";
  $("userBox").classList.add("hidden");
  $("loginBox").classList.remove("hidden");
  render();
}
function tab(t) { $("shopSec").classList.toggle("hidden", t !== "shop"); $("sellSec").classList.toggle("hidden", t !== "sell"); $("accSec").classList.toggle("hidden", t !== "account"); if (t === "account") renderAccount(); }
function readPhoto(e, cb) { const r = new FileReader(); r.onload = ev => cb(ev.target.result); if (e.target.files[0]) r.readAsDataURL(e.target.files[0]); }

// 2. LOAD, SORT & RENDER CLOTHES CARDS (WITH "SGD $" CURRENCY UNIT)
async function load() {
  items = await (await fetch("/api/listings")).json();
  if (userEmail) userData = await (await fetch("/api/user?email=" + encodeURIComponent(userEmail))).json();
  render();
}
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
        <span class="absolute top-2 left-2 bg-black/70 text-white text-[10px] font-bold px-2 py-0.5 rounded">${i.cond || "Like New"}</span>
        <button onclick="toggleLove('${i.id}')" class="absolute top-2 right-2 w-8 h-8 rounded-full bg-white shadow text-lg ${loved ? "text-rose-600" : "text-slate-300"}">♥</button>
      </div>
      <div class="p-3.5">
        <div class="flex justify-between items-center">
          <b class="text-xs text-indigo-600 uppercase">${i.brand}</b>
          <b class="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">SGD $${i.price}</b>
        </div>
        <h3 class="font-bold mt-1">${i.title}</h3><p class="text-[11px] text-slate-400">Size: <b>${i.size}</b> | Color: <b>${i.color}</b> | By: ${i.seller}</p>
      </div>
    </div>
    <div class="p-3.5 pt-0 space-y-1.5">
      <button onclick="openTry('${i.id}')" class="w-full bg-indigo-600 text-white py-1.5 rounded-xl font-bold text-xs">✨ Clothsy AI Try-On</button>
      <div class="grid grid-cols-2 gap-1.5">
        <button onclick="openBuy('${i.id}')" ${i.sold ? "disabled" : ""} class="${i.sold ? "bg-slate-300" : "bg-emerald-600"} text-white py-1.5 rounded-xl font-bold text-xs">${i.sold ? "SOLD" : "🛒 Buy (SGD $" + i.price + ")"}</button>
        <button onclick="openChat('${i.id}')" class="bg-slate-800 text-white py-1.5 rounded-xl font-bold text-xs">💬 Chat</button>
      </div>
    </div>
  </div>`;
}
function render() {
  const q = $("searchIn").value.toLowerCase(), s = $("sortIn").value;
  const list = items.filter(i => (i.title + i.brand + i.color + i.size + (i.cond || "")).toLowerCase().includes(q));
  list.sort((a, b) => s === "new" ? b.time - a.time : s === "old" ? a.time - b.time : s === "low" ? a.price - b.price : s === "high" ? b.price - a.price : b.rel - a.rel);
  $("grid").innerHTML = list.map(cardHTML).join("");
}
function renderAccount() {
  $("accUser").textContent = userEmail ? `Stored under Email: ${userEmail}` : "Please login or click Guest at the top.";
  $("favGrid").innerHTML = items.filter(i => (userData.favourites || []).includes(i.id)).map(cardHTML).join("") || '<p class="text-xs text-slate-400">No favourites yet.</p>';
  $("postGrid").innerHTML = items.filter(i => (userData.postings || []).includes(i.id) || i.seller === userEmail).map(cardHTML).join("") || '<p class="text-xs text-slate-400">No postings yet.</p>';
  $("ordGrid").innerHTML = items.filter(i => (userData.orders || []).includes(i.id)).map(cardHTML).join("") || '<p class="text-xs text-slate-400">No purchased orders yet.</p>';
}

// 3. PUBLISH SELLER LISTING
async function publish() {
  if (!userEmail) return alert("Please login or click Guest first!");
  const body = { title: $("fTitle").value, brand: $("fBrand").value, size: $("fSize").value, color: $("fColor").value, cond: $("fCond").value, price: Number($("fPrice").value), seller: userEmail, img: sellerImg };
  const res = await fetch("/api/listings", { method: "POST", body: JSON.stringify(body) });
  const d = await res.json();
  if (!res.ok) { $("err").textContent = d.error; $("err").classList.remove("hidden"); }
  else { $("err").classList.add("hidden"); await load(); tab("account"); }
}

// 4. PURE CLOTHSY AI VIRTUAL TRY-ON
function showM(title, html) { $("mTitle").textContent = title; $("mBody").innerHTML = html; $("modalBg").classList.remove("hidden"); }
function closeM() { $("modalBg").classList.add("hidden"); if (camStream) camStream.getTracks().forEach(t => t.stop()); }

function openTry(id) {
  cur = items.find(x => x.id === id);
  const savedKey = localStorage.getItem("clothsy_key") || "";
  showM("✨ Clothsy AI Try-On: " + cur.title, `
    <p class="bg-amber-50 p-2 rounded">Requirement: Front face + upper body + <b>plain white background</b>.</p>
    <input id="apiKeyIn" type="password" value="${savedKey}" onchange="localStorage.setItem('clothsy_key', this.value)" placeholder="Optional: Paste clothsy_live_... key here if not in server.js" class="w-full border p-1.5 rounded text-[11px]">
    <div class="flex gap-2">
      <input type="file" accept="image/*" onchange="readPhoto(event, checkBG)" class="flex-1 border p-1 rounded">
      <button onclick="startCam()" class="bg-slate-800 text-white px-3 py-1 rounded font-bold">📸 Selfie</button>
    </div>
    <video id="cam" autoplay playsinline class="hidden w-full h-40 object-cover bg-black rounded"></video>
    <button id="snap" onclick="snapCam()" class="hidden w-full bg-indigo-600 text-white py-1.5 rounded font-bold">Capture</button>
    <div id="bgMsg" class="hidden p-2 rounded font-bold"></div>
    <button id="retryBtn" onclick="checkBG(lastUploadedUrl)" class="hidden w-full bg-amber-500 text-white py-1.5 rounded-lg font-bold">🔄 Retry Clothsy AI Now</button>
    <div id="tryBox" class="hidden space-y-2 border-t pt-2">
      <div class="grid grid-cols-2 gap-2 text-center">
        <div><p class="font-bold text-[10px] mb-1">1. Your Photo</p><img id="origImg" class="w-full h-60 object-cover rounded-lg border"></div>
        <div><p class="font-bold text-[10px] text-indigo-600 mb-1">2. Clothsy AI Result</p>
          <div id="loadingBox" class="w-full h-60 rounded-lg border-2 border-dashed border-indigo-400 flex items-center justify-center p-3 text-indigo-600 font-bold">⏳ Clothsy AI Rendering (~15-30s)...</div>
          <img id="apiImg" class="hidden w-full h-60 object-cover rounded-lg border-2 border-indigo-600">
        </div>
      </div>
      <a id="dlBtn" href="#" target="_blank" download="Clothsy_AI_TryOn.jpg" class="hidden block text-center w-full bg-indigo-100 text-indigo-800 py-1.5 rounded-lg font-bold">📥 Open / Save Clothsy AI Photo</a>
    </div>`);
}

async function startCam() { camStream = await navigator.mediaDevices.getUserMedia({ video: true }); $("cam").srcObject = camStream; $("cam").classList.remove("hidden"); $("snap").classList.remove("hidden"); }
function snapCam() { const c = document.createElement("canvas"); c.width = 400; c.height = 480; c.getContext("2d").drawImage($("cam"), 0, 0, 400, 480); closeM(); openTry(cur.id); checkBG(c.toDataURL("image/jpeg")); }

function checkBG(url) {
  lastUploadedUrl = url;
  const img = new Image();
  img.onload = async () => {
    const c = document.createElement("canvas"); c.width = 40; c.height = 40; const ctx = c.getContext("2d"); ctx.drawImage(img, 0, 0, 40, 40);
    const d = ctx.getImageData(0, 0, 12, 12).data; let lum = 0; for (let i = 0; i < d.length; i += 4) lum += (d[i] + d[i + 1] + d[i + 2]) / 3;
    const pass = (lum / (d.length / 4)) >= 180, m = $("bgMsg"); m.classList.remove("hidden");
    m.className = "p-2 rounded " + (pass ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800");
    if (!pass) { m.textContent = "Rejected: Please use a plain white background."; $("tryBox").classList.add("hidden"); return; }

    m.textContent = `⏳ White BG Verified! Generating real Clothsy AI Try-On for ${cur.brand} (${cur.size})...`;
    $("origImg").src = url;
    $("tryBox").classList.remove("hidden");
    $("loadingBox").classList.remove("hidden");
    $("apiImg").classList.add("hidden");
    $("dlBtn").classList.add("hidden");
    $("retryBtn").classList.add("hidden");

    const keyVal = $("apiKeyIn") ? $("apiKeyIn").value.trim() : "";
    const res = await fetch("/api/clothsy/try-on", {
      method: "POST",
      body: JSON.stringify({ apiKey: keyVal, personImage: url, garmentImage: cur.img, title: cur.title, brand: cur.brand, size: cur.size, color: cur.color })
    });
    const api = await res.json();

    if (res.ok && api.outputImageUrl) {
      m.textContent = `✓ Clothsy AI Try-On Complete (${cur.brand} • Size ${cur.size} • ${cur.color})!`;
      $("loadingBox").classList.add("hidden");
      $("apiImg").src = api.outputImageUrl;
      $("apiImg").classList.remove("hidden");
      $("dlBtn").href = api.outputImageUrl;
      $("dlBtn").classList.remove("hidden");
    } else {
      m.className = "p-2 rounded bg-amber-100 text-amber-900";
      m.textContent = `⚠️ ${api.error || "Clothsy AI server busy"}`;
      $("loadingBox").textContent = "Clothsy AI Server Busy — Click Retry Above";
      $("retryBtn").classList.remove("hidden");
    }
  };
  img.src = url;
}

// 5. BUY (WITH SGD $) & CHAT MODALS
function openBuy(id) {
  cur = items.find(x => x.id === id);
  showM("Buy: " + cur.title, `<p>Total Amount: <b class="text-emerald-700">SGD $${cur.price}</b> (${cur.brand} • Size ${cur.size})</p><input id="addr" placeholder="Singapore Shipping Address *" class="w-full border p-2 rounded"><button onclick="confirmBuy()" class="w-full bg-emerald-600 text-white py-2 rounded-lg font-bold">Confirm & Pay SGD $${cur.price}</button>`);
}
async function confirmBuy() {
  if (!$("addr").value) return alert("Enter shipping address");
  await fetch("/api/buy", { method: "POST", body: JSON.stringify({ email: userEmail || "guest@rewear.com", itemId: cur.id }) });
  closeM(); await load(); alert("Order Confirmed! Saved to My Account -> Purchased Orders.");
}
function openChat(id) { cur = items.find(x => x.id === id); showM("Chat with " + cur.seller, `<div id="chatLog" class="h-32 overflow-y-auto bg-slate-50 p-2 rounded border space-y-1"><div><b>Seller:</b> Ask me anything about this ${cur.brand} (SGD $${cur.price})!</div></div><div class="flex gap-1"><input id="cIn" placeholder="Message..." class="flex-1 border p-1.5 rounded"><button onclick="sendMsg()" class="bg-indigo-600 text-white px-3 rounded font-bold">Send</button></div>`); }
function sendMsg() { const v = $("cIn").value; if (!v) return; $("chatLog").innerHTML += `<div class="text-right text-indigo-700"><b>You:</b> ${v}</div>`; $("cIn").value = ""; setTimeout(() => $("chatLog").innerHTML += `<div><b>Seller:</b> Available! Try it with Clothsy AI.</div>`, 500); }

// 6. MP4 VIDEO RECORDER & AUTO-DEMO TOUR
let mediaRecorder = null, recordedChunks = [];
async function toggleRecording() {
  const btn = $("recBtn");
  if (mediaRecorder && mediaRecorder.state === "recording") { mediaRecorder.stop(); btn.textContent = "🎥 Record MP4"; return; }
  try {
    const stream = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 30 }, audio: true });
    recordedChunks = [];
    mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.ondataavailable = e => { if (e.data.size > 0) recordedChunks.push(e.data); };
    mediaRecorder.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(recordedChunks, { type: "video/mp4" }));
      a.download = "ReWear_AI_Demo_Video.mp4"; a.click();
      $("demoBanner").classList.add("hidden");
    };
    mediaRecorder.start(); btn.textContent = "⏹️ Stop & Save MP4";
  } catch (e) { alert("Select the ReWear AI window and click Share to record!"); }
}
const wait = ms => new Promise(r => setTimeout(r, ms));
async function runAutoDemoTour() {
  const b = $("demoBanner"); b.classList.remove("hidden");
  b.textContent = "1/5: Logging in with Email (Email stores Favourites, Postings & Orders)...";
  $("emailIn").value = "vintage@rewear.com"; $("passIn").value = "123"; await login(); await wait(2500);
  b.textContent = "2/5: Sorting Clothes by Price (SGD) & Timeline + Saving Favourites (♥)...";
  $("sortIn").value = "low"; render(); await wait(2000);
  if (items[0]) await toggleLove(items[0].id); await wait(2000);
  b.textContent = "3/5: Seller Portal — Enforcing Mandatory Brand, Size, Color & Price (SGD)...";
  tab("sell"); await wait(2000); await publish(); await wait(2500);
  b.textContent = "4/5: Clothsy AI Virtual Try-On & White Background Verification...";
  tab("shop"); await wait(1500); openTry(items[0].id); await wait(4000); closeM();
  b.textContent = "5/5: My Account Storage — Viewing Saved Favourites, Postings & Orders!";
  tab("account"); await wait(3500);
  b.textContent = "✓ Demo Complete! Click '⏹️ Stop & Save MP4' to save your video.";
}

load();
