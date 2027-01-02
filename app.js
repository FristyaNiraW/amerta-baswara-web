/* =========================================================================
   KKM-39 Amerta Baswara — Kas, Bendahara & Perlengkapan Web App
   ========================================================================= */

const ICONS = {
  home: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>`,
  wallet: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>`,
  check: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m9 12 2 2 4-4"/></svg>`,
  box: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
  sparkles: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
  users: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  settings: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`,
  plus: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
  copy: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  download: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  trash: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>`,
  send: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  file: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  calendar: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  clipboard: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6"/><path d="M9 16h4"/></svg>`,
  news: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>`,
  camera: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  logout: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
};

const PAGE_META = {
  dashboard: { title: "Ringkasan", sub: "Pantau kas, iuran 14 anggota, dan inventaris perlengkapan dalam satu tempat." },
  kas: { title: "Kas & Transaksi", sub: "Catat pemasukan, pengeluaran, dan simpan foto struk/bukti transfer." },
  iuran: { title: "Iuran Anggota", sub: "Checklist pembayaran iuran 14 anggota KKM-39 Amerta Baswara." },
  perlengkapan: { title: "Perlengkapan", sub: "Inventaris posko, tracking barang pinjaman, dan talangan belanja." },
  notulen: { title: "Notulen & Absen", sub: "Catatan rapat dan absensi harian KKM-39 (Absen Harian, Sholat & Mengaji, Kegiatan)." },
  agenda: { title: "Agenda & Proker", sub: "Jadwal kegiatan, program kerja, dan tracking status untuk BPH, Humas & Acara." },
  laporan: { title: "Laporan Harian Divisi", sub: "Catat progres, capaian, kendala, dan rencana harian setiap divisi KKM-39." },
  artikel: { title: "Artikel Profil", sub: "Upload dan kelola artikel yang tampil di halaman utama profil publik KKM-39." },
  pdd: { title: "PDD & Media", sub: "Kalender konten IG/TikTok, bank aset Google Drive, dan antrean request desain." },
  amra: { title: "Asisten Amra (15)", sub: "Input cepat lewat chat santai sesuai hak akses divisimu." },
  anggota: { title: "Anggota (14 + 1)", sub: "Roster lengkap KKM-39 Amerta Baswara + AI Assistant Amra." },
  settings: { title: "Sync & Pengaturan", sub: "Hubungkan ke Google Sheets kelompok untuk database cloud 24 jam." },
};

let state = loadState();
let currentUser = loadSession();
let currentView = "dashboard";
let txFilter = "all";
let txSearch = "";
let perlengkapanTab = "inventaris"; // inventaris | pinjaman | talangan
let notulenTab = "notulen"; // notulen | absensi
let pddTab = "konten"; // konten | aset | request
let absenDate = todayStr(0);
let absenViewMode = "list"; // list | detail
let absenFilterType = "all"; // all | sholat_mengaji | kegiatan
let absenDraft = null; // draft objek sesi saat sedang diisi/diedit
let absenDirty = false; // penanda ada perubahan belum di-save
let laporanFilterDiv = "ALL"; // filter divisi pada laporan harian
let laporanRecapDate = todayStr(0); // tanggal rekap status upload harian
let activePoolId = state.iuranPools[0]?.id || "";
let pendingChatClarify = null;

function loadState() {
  try {
    const raw = localStorage.getItem(AMERTA_CONFIG.storageKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      const defaults = getDefaultState();
      const merged = { ...defaults, ...parsed };
      merged.settings = { ...defaults.settings, ...(parsed.settings || {}) };
      if (!merged.settings.sheetsUrl && AMERTA_CONFIG.defaultSheetsUrl) {
        merged.settings.sheetsUrl = AMERTA_CONFIG.defaultSheetsUrl;
      }
      merged.members = (merged.members || DEFAULT_MEMBERS).map(m => ({ ...m, pin: m.pin || "1234" }));
      if (!Array.isArray(merged.notulen)) merged.notulen = [];
      if (!Array.isArray(merged.agenda)) merged.agenda = [];
      if (!Array.isArray(merged.laporanHarian)) merged.laporanHarian = [];
      if (!Array.isArray(merged.articles)) merged.articles = [];
      if (!merged.absensi || typeof merged.absensi !== "object") merged.absensi = {};
      if (!Array.isArray(merged.pddContent)) merged.pddContent = [];
      if (!Array.isArray(merged.pddRequests)) merged.pddRequests = [];
      if (!Array.isArray(merged.pddDocs)) merged.pddDocs = [];
      if (!Array.isArray(merged.pddAssets) || !merged.pddAssets.length) merged.pddAssets = getDefaultState().pddAssets;
      return merged;
    }
  } catch (e) {
    console.warn("Gagal membaca localStorage:", e);
  }
  return getDefaultState();
}

function loadSession() {
  try {
    const id = Number(localStorage.getItem(AMERTA_CONFIG.sessionKey));
    if (!id) return null;
    return state.members.find(m => m.id === id) || null;
  } catch {
    return null;
  }
}

function saveSession(member) {
  currentUser = member;
  localStorage.setItem(AMERTA_CONFIG.sessionKey, String(member.id));
}

function clearSession() {
  currentUser = null;
  localStorage.removeItem(AMERTA_CONFIG.sessionKey);
}

function getRoleProfile(divisi) {
  return ROLE_PROFILES[divisi] || ROLE_PROFILES["PDD"];
}

function canPerm(permKey) {
  if (!currentUser) return false;
  return Boolean(getRoleProfile(currentUser.divisi).perms[permKey]);
}

function canAccessView(view) {
  if (!currentUser) return false;
  const prof = getRoleProfile(currentUser.divisi);
  const allowed = prof.allowedViews || ["anggota", "amra", "settings"];
  return allowed.includes(view);
}

function applyRoleNavVisibility() {
  document.querySelectorAll("[data-view]").forEach(btn => {
    const view = btn.dataset.view;
    btn.classList.toggle("hidden", !canAccessView(view));
  });
  const btnRekap = document.getElementById("btnQuickRekap");
  const btnAdd = document.getElementById("btnQuickAdd");
  if (btnRekap) btnRekap.classList.toggle("hidden", !canPerm("manageKas"));
  if (btnAdd) {
    if (canPerm("manageKas")) {
      btnAdd.classList.remove("hidden");
      btnAdd.innerHTML = `${ICONS.plus}<span>Catat</span>`;
    } else if (canPerm("managePerlengkapan")) {
      btnAdd.classList.remove("hidden");
      btnAdd.innerHTML = `${ICONS.plus}<span>Barang</span>`;
    } else {
      btnAdd.classList.add("hidden");
    }
  }
}

function getMemberPhoto(member) {
  if (member && member.photo) return member.photo;
  const match = (typeof DEFAULT_MEMBERS !== "undefined" ? DEFAULT_MEMBERS : []).find(d => d.id === member?.id);
  if (match && match.photo) return match.photo;
  return "";
}

function renderSidebarUser() {
  const card = document.getElementById("sidebarUserCard");
  if (!card || !currentUser) return;
  const prof = getRoleProfile(currentUser.divisi);
  const photoSrc = getMemberPhoto(currentUser);
  card.innerHTML = `
    <div class="user-avatar ${photoSrc ? "has-chibi" : ""}">${photoSrc ? `<img class="real-face-crop" src="${esc(photoSrc)}" alt="${esc(currentUser.name)}" />` : initials(currentUser.name)}</div>
    <div style="min-width:0">
      <div class="user-name">${esc(currentUser.name)}</div>
      <div class="user-role">${esc(prof.group)} · ${esc(currentUser.divisi)}</div>
    </div>
  `;
}

function saveState(syncRemote = true) {
  try {
    localStorage.setItem(AMERTA_CONFIG.storageKey, JSON.stringify(state));
  } catch (e) {
    toast("Penyimpanan browser penuh. Hapus sebagian foto struk besar.");
  }
  updateSyncIndicator();
  if (syncRemote && state.settings.sheetsUrl) {
    pushToGoogleSheets().catch(() => {});
  }
}

function updateSyncIndicator() {
  const el = document.getElementById("sidebarSyncStatus");
  if (!el) return;
  if (state.settings.sheetsUrl) {
    el.innerHTML = `<span class="sync-dot online"></span><span>Google Sheets Terhubung</span>`;
  } else {
    el.innerHTML = `<span class="sync-dot offline"></span><span>Mode Lokal (Siap Sync)</span>`;
  }
}

function formatRp(num) {
  const n = Number(num) || 0;
  return "Rp" + n.toLocaleString("id-ID");
}

function formatShortRp(num) {
  const n = Number(num) || 0;
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, "") + "jt";
  if (n >= 1000) return Math.round(n / 1000) + "rb";
  return String(n);
}

function formatDate(iso) {
  if (!iso) return "-";
  const [y, m, d] = iso.split("-");
  const bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  return `${Number(d)} ${bulan[Number(m) - 1] || m} ${y}`;
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function initials(name) {
  return String(name || "A").slice(0, 2).toUpperCase();
}

function nowTime() {
  const d = new Date();
  return d.toTimeString().slice(0, 5);
}

function getTotals() {
  const totalIn = state.transactions.filter(t => t.type === "in").reduce((s, t) => s + Number(t.amount), 0);
  const totalOut = state.transactions.filter(t => t.type === "out").reduce((s, t) => s + Number(t.amount), 0);
  const saldo = totalIn - totalOut;
  const talanganOpen = state.talangan.filter(t => t.status !== "Lunas").reduce((s, t) => s + Number(t.amount), 0);
  const activeLoans = state.loans.filter(l => l.status !== "Kembali").length;
  return { totalIn, totalOut, saldo, talanganOpen, activeLoans };
}

function toast(msg) {
  const wrap = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function generateRekapWA() {
  const { totalIn, totalOut, saldo, talanganOpen, activeLoans } = getTotals();
  const today = new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const recent = state.transactions.slice(0, 5)
    .map(t => `${t.type === "in" ? "🟢 +" : "🔴 -"}${formatRp(t.amount)} — ${t.description} (${t.pic})`)
    .join("\n");
  const openTalangan = state.talangan.filter(t => t.status !== "Lunas");
  const talText = openTalangan.length
    ? openTalangan.map(t => `• ${t.person}: ${formatRp(t.amount)} (${t.description})`).join("\n")
    : "• Nihil (semua sudah lunas 🎉)";
  const openLoans = state.loans.filter(l => l.status !== "Kembali");
  const loanText = openLoans.length
    ? openLoans.map(l => `• ${l.item} (${l.qty}) — dari ${l.from}, kembali ${formatDate(l.returnDate)}`).join("\n")
    : "• Nihil";

  return `*REKAP HARIAN — KKM-39 AMERTA BASWARA*
_${today} · Dusun Barisan, Kalipare_

💰 *Ringkasan Kas*
• Pemasukan: ${formatRp(totalIn)}
• Pengeluaran: ${formatRp(totalOut)}
• *Saldo Akhir: ${formatRp(saldo)}*

🧾 *Transaksi Terbaru*
${recent || "• Belum ada transaksi"}

🤝 *Talangan Belum Diganti (${formatRp(talanganOpen)})*
${talText}

📦 *Barang Pinjaman Aktif (${activeLoans})*
${loanText}

_Dicatat otomatis oleh ${state.settings.botName || "Amra"} (Anggota ke-15)_`;
}

async function copyRekapWA() {
  const text = generateRekapWA();
  try {
    await navigator.clipboard.writeText(text);
    toast("Rekap WA berhasil disalin! Tinggal paste ke grup.");
  } catch {
    openModal("Rekap WA (Copy Manual)", `<textarea class="textarea" rows="14" readonly>${esc(text)}</textarea>`);
  }
}

function exportTransactionsCSV() {
  const header = ["Tanggal", "Jenis", "Kategori", "Nominal", "Keterangan", "PJ", "Sumber"];
  const rows = state.transactions.map(t => [
    t.date,
    t.type === "in" ? "Masuk" : "Keluar",
    t.category,
    t.amount,
    `"${String(t.description).replace(/"/g, '""')}"`,
    `"${String(t.pic).replace(/"/g, '""')}"`,
    t.source || "",
  ]);
  const csv = [header.join(","), ...rows.map(r => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `kas-amerta-baswara-${todayStr(0)}.csv`;
  a.click();
  toast("File CSV kas berhasil diunduh.");
}

/* =========================================================================
   Modal Helpers
   ========================================================================= */
function openModal(title, html) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = html;
  document.getElementById("modalBackdrop").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.add("hidden");
}

/* =========================================================================
   Google Sheets Cloud Sync (Apps Script Web App)
   ========================================================================= */
async function pushToGoogleSheets() {
  const url = state.settings.sheetsUrl.trim();
  if (!url) return;
  const payload = {
    action: "sync_all",
    group: AMERTA_CONFIG.groupName,
    updatedAt: new Date().toISOString(),
    data: {
      transactions: state.transactions.map(({ receipt, ...rest }) => rest),
      iuranPools: state.iuranPools,
      inventory: state.inventory,
      loans: state.loans,
      talangan: state.talangan,
      notulen: state.notulen || [],
      agenda: state.agenda || [],
      laporanHarian: state.laporanHarian || [],
      articles: state.articles || [],
      pddDocs: state.pddDocs || [],
      absensi: state.absensi || {},
      members: state.members,
    },
  };
  await fetch(url, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });
  state.settings.lastSync = new Date().toISOString();
  localStorage.setItem(AMERTA_CONFIG.storageKey, JSON.stringify(state));
}

let isPullingSheets = false;

async function pullFromGoogleSheets(silent = false) {
  const url = (state.settings.sheetsUrl || "").trim();
  if (!url) {
    if (!silent) toast("Isi URL Web App Google Sheets dulu di Pengaturan.");
    return;
  }
  if (isPullingSheets) return;
  if (silent && absenDirty) return; // Jangan ganggu draft absen yang sedang diisi
  isPullingSheets = true;
  try {
    const res = await fetch(`${url}?action=get_all&t=${Date.now()}`, { cache: "no-store" });
    const json = await res.json();
    if (json && json.data) {
      const prevSnapshot = JSON.stringify({
        t: state.transactions.length,
        p: state.iuranPools,
        i: state.inventory.length,
        l: state.loans,
        ta: state.talangan,
        n: state.notulen,
        ag: state.agenda,
        lh: state.laporanHarian,
        ar: state.articles,
        pd: state.pddDocs,
        ab: state.absensi,
      });
      if (Array.isArray(json.data.transactions)) state.transactions = json.data.transactions;
      if (Array.isArray(json.data.iuranPools)) state.iuranPools = json.data.iuranPools;
      if (Array.isArray(json.data.inventory)) state.inventory = json.data.inventory;
      if (Array.isArray(json.data.loans)) state.loans = json.data.loans;
      if (Array.isArray(json.data.talangan)) state.talangan = json.data.talangan;
      if (Array.isArray(json.data.notulen)) state.notulen = json.data.notulen;
      if (Array.isArray(json.data.agenda)) state.agenda = json.data.agenda;
      if (Array.isArray(json.data.laporanHarian)) state.laporanHarian = json.data.laporanHarian;
      if (Array.isArray(json.data.articles)) state.articles = json.data.articles;
      if (Array.isArray(json.data.pddDocs)) state.pddDocs = json.data.pddDocs;
      if (json.data.absensi && typeof json.data.absensi === "object") state.absensi = json.data.absensi;
      if (Array.isArray(json.data.members) && json.data.members.length > 0) {
        state.members = json.data.members.map(m => ({ ...m, pin: m.pin || "1234" }));
      }
      const nextSnapshot = JSON.stringify({
        t: state.transactions.length,
        p: state.iuranPools,
        i: state.inventory.length,
        l: state.loans,
        ta: state.talangan,
        n: state.notulen,
        ag: state.agenda,
        lh: state.laporanHarian,
        ar: state.articles,
        pd: state.pddDocs,
        ab: state.absensi,
      });
      state.settings.lastSync = new Date().toISOString();
      saveState(false);
      if (!silent || prevSnapshot !== nextSnapshot) {
        if (!absenDirty) render();
      }
      if (!silent) toast("Data berhasil ditarik dari Google Sheets!");
    } else if (!silent) {
      toast("Sheet masih kosong. Kirim data lokal dulu (Push).");
    }
  } catch (e) {
    if (!silent) toast("Gagal menarik data. Pastikan deployment Apps Script = Anyone.");
  } finally {
    isPullingSheets = false;
  }
}

/* =========================================================================
   Navigation & Rendering
   ========================================================================= */
function setView(view) {
  if (currentUser && !canAccessView(view)) {
    const fallback = getRoleProfile(currentUser.divisi).defaultView || "anggota";
    toast(`Divisi ${currentUser.divisi} tidak memiliki akses ke menu itu.`);
    view = fallback;
  }
  currentView = view;
  document.querySelectorAll("[data-view]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });
  const meta = PAGE_META[view] || PAGE_META.dashboard;
  document.getElementById("pageTitle").textContent = meta.title;
  document.getElementById("desktopPageTitle").textContent = meta.title;
  document.getElementById("desktopPageSub").textContent = meta.sub;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function render() {
  const container = document.getElementById("viewContainer");
  switch (currentView) {
    case "dashboard": container.innerHTML = renderDashboard(); break;
    case "kas": container.innerHTML = renderKas(); break;
    case "iuran": container.innerHTML = renderIuran(); break;
    case "perlengkapan": container.innerHTML = renderPerlengkapan(); break;
    case "notulen": container.innerHTML = renderNotulen(); break;
    case "agenda": container.innerHTML = renderAgenda(); break;
    case "laporan": container.innerHTML = renderLaporan(); break;
    case "artikel": container.innerHTML = renderArtikel(); break;
    case "pdd": container.innerHTML = renderPdd(); break;
    case "amra":
      container.innerHTML = renderAmra();
      const box = document.getElementById("chatMessages");
      if (box) box.scrollTop = box.scrollHeight;
      break;
    case "anggota": container.innerHTML = renderAnggota(); break;
    case "settings": container.innerHTML = renderSettings(); break;
    default: container.innerHTML = renderDashboard();
  }
  bindViewEvents();
}

function renderDashboard() {
  const { totalIn, totalOut, saldo, talanganOpen, activeLoans } = getTotals();
  const mainPool = state.iuranPools[0];
  const paidCount = mainPool ? mainPool.paidMemberIds.length : 0;

  // Last 7 days expense chart
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const iso = todayStr(-i);
    const label = new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { weekday: "short" });
    const amount = state.transactions
      .filter(t => t.type === "out" && t.date === iso)
      .reduce((s, t) => s + Number(t.amount), 0);
    days.push({ iso, label, amount });
  }
  const maxDay = Math.max(...days.map(d => d.amount), 50000);

  const recentTx = state.transactions.slice(0, 5);
  const openTalangan = state.talangan.filter(t => t.status !== "Lunas");
  const prof = currentUser ? getRoleProfile(currentUser.divisi) : ROLE_PROFILES["PDD"];

  // Additional recaps for all modules
  const absenKeys = getAbsenDates();
  const absenByCat = {
    harian: absenKeys.filter(k => getAbsenCategoryOf(state.absensi[k]) === "harian").length,
    sholat_mengaji: absenKeys.filter(k => getAbsenCategoryOf(state.absensi[k]) === "sholat_mengaji").length,
    haid: absenKeys.filter(k => getAbsenCategoryOf(state.absensi[k]) === "haid").length,
    kegiatan: absenKeys.filter(k => getAbsenCategoryOf(state.absensi[k]) === "kegiatan").length,
  };
  const recentAbsen = absenKeys.slice().reverse().slice(0, 3);

  const todayIso = todayStr(0);
  const reportsToday = (state.laporanHarian || []).filter(l => l.date === todayIso);
  const uploadedDivsToday = new Set(reportsToday.map(l => l.divisi).filter(Boolean));

  const agendaList = state.agenda || [];
  const agRencana = agendaList.filter(a => a.status === "Rencana").length;
  const agBerjalan = agendaList.filter(a => a.status === "Berjalan").length;
  const agSelesai = agendaList.filter(a => a.status === "Selesai").length;
  const recentAgenda = agendaList.slice(0, 4);

  const notulenCount = (state.notulen || []).length;
  const articleCount = (state.articles || []).length;
  const kontenCount = (state.pddContent || []).length;
  const kontenTayang = (state.pddContent || []).filter(k => k.status === "Tayang").length;
  const docCount = (state.pddDocs || []).length;
  const openReqCount = (state.pddRequests || []).filter(r => r.status !== "Selesai").length;

  return `
    ${currentUser ? `
      <div class="role-banner">
        <div>
          <strong>Halo, ${esc(currentUser.name)}!</strong> (${esc(prof.group)} · ${esc(currentUser.divisi)}) — ${esc(prof.focus)}
        </div>
        <span class="badge badge-navy">${prof.perms.manageKas ? "Akses Kas Penuh" : prof.perms.managePerlengkapan ? "Akses Logistik Penuh" : "Akses Anggota"}</span>
      </div>
    ` : ""}

    <section class="hero-banner">
      <div class="hero-brand-row">
        <div class="logo-circle hero-logo">
          <img src="assets/logo-amerta.png" alt="Logo KKM-39 Amerta Baswara" />
        </div>
        <div>
          <div class="hero-tag">✦ ${esc(AMERTA_CONFIG.groupName)} · 14 Anggota + Amra</div>
          <h2 class="hero-title">Pusat Koordinasi <span>Kas &amp; Perlengkapan</span></h2>
          <p class="hero-sub">${esc(AMERTA_CONFIG.location)}</p>
        </div>
      </div>
      <div class="hero-balance">
        <div class="hero-balance-label">Saldo Kas Saat Ini</div>
        <div class="hero-balance-value">${formatRp(saldo)}</div>
      </div>
    </section>

    <section class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">Pemasukan <span class="badge badge-green">Masuk</span></div>
        <div class="stat-value green">${formatRp(totalIn)}</div>
        <div class="stat-meta">${paidCount}/${state.members.length} lunas ${mainPool ? esc(mainPool.title) : "kas"}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Pengeluaran <span class="badge badge-red">Keluar</span></div>
        <div class="stat-value red">${formatRp(totalOut)}</div>
        <div class="stat-meta">${state.transactions.filter(t => t.type === "out").length} transaksi tercatat</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Talangan Aktif <span class="badge badge-amber">Pending</span></div>
        <div class="stat-value amber">${formatRp(talanganOpen)}</div>
        <div class="stat-meta">${openTalangan.length} belum diganti</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Perlengkapan <span class="badge badge-navy">Logistik</span></div>
        <div class="stat-value">${state.inventory.length} item</div>
        <div class="stat-meta">${activeLoans} pinjaman belum kembali</div>
      </div>
    </section>

    <section class="grid-2">
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Burn Rate (7 Hari Terakhir)</div>
            <div class="card-sub">Grafik pengeluaran harian kas posko</div>
          </div>
          ${canPerm("manageKas") ? `<button class="btn btn-outline btn-sm" data-goto="kas">Lihat Kas</button>` : ""}
        </div>
        <div class="bar-chart">
          ${days.map(d => {
            const pct = Math.round((d.amount / maxDay) * 100);
            return `
              <div class="bar-col" title="${d.iso}: ${formatRp(d.amount)}">
                <div class="bar-val">${d.amount ? formatShortRp(d.amount) : ""}</div>
                <div class="bar-track"><div class="bar-fill" style="height:${d.amount ? Math.max(pct, 8) : 4}%"></div></div>
                <div class="bar-label">${esc(d.label)}</div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Talangan Belum Diganti</div>
            <div class="card-sub">Biar teman yang nalangin nggak lupa direimburse</div>
          </div>
          <button class="btn btn-outline btn-sm" data-goto="perlengkapan">Kelola</button>
        </div>
        ${openTalangan.length ? `
          <div class="tx-list">
            ${openTalangan.slice(0, 4).map(t => `
              <div class="tx-row">
                <div class="tx-info">
                  <div class="tx-desc">${esc(t.person)} — ${esc(t.description)}</div>
                  <div class="tx-meta">${formatDate(t.date)} · <span class="badge badge-amber">Belum Diganti</span></div>
                </div>
                <div class="tx-right">
                  <div class="tx-amount out">${formatRp(t.amount)}</div>
                  ${canPerm("manageKas") ? `<button class="btn btn-success btn-sm" data-reimburse="${t.id}">Ganti</button>` : ""}
                </div>
              </div>
            `).join("")}
          </div>
        ` : `<div class="empty-state">Semua talangan sudah beres! 🎉</div>`}
      </div>
    </section>

    <section class="card">
      <div class="card-header">
        <div>
          <div class="card-title">Transaksi Terbaru</div>
          <div class="card-sub">5 catatan kas terakhir kelompok</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-gold btn-sm" data-goto="amra">Chat Amra</button>
          ${canPerm("manageKas") ? `<button class="btn btn-navy btn-sm" id="dashAddTx">+ Tambah</button>` : ""}
        </div>
      </div>
      ${recentTx.length ? `<div class="tx-list">${recentTx.map(renderTxRow).join("")}</div>` : `<div class="empty-state">Belum ada transaksi.</div>`}
    </section>

    <section class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">Absensi Total <span class="badge badge-navy">${absenKeys.length} sesi</span></div>
        <div class="stat-value">${absenByCat.sholat_mengaji}</div>
        <div class="stat-meta">Harian ${absenByCat.harian} · Sholat ${absenByCat.sholat_mengaji} · Haid ${absenByCat.haid} · Keg ${absenByCat.kegiatan}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Laporan Hari Ini <span class="badge ${uploadedDivsToday.size === DIVISIONS.length ? "badge-green" : "badge-amber"}">${uploadedDivsToday.size}/${DIVISIONS.length}</span></div>
        <div class="stat-value">${reportsToday.length}</div>
        <div class="stat-meta">${DIVISIONS.length - uploadedDivsToday.size} divisi belum upload</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Agenda &amp; Proker <span class="badge badge-blue">${agendaList.length}</span></div>
        <div class="stat-value">${agSelesai}/${agendaList.length}</div>
        <div class="stat-meta">Rencana ${agRencana} · Berjalan ${agBerjalan} · Selesai ${agSelesai}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Publikasi &amp; PDD <span class="badge badge-green">${articleCount + docCount}</span></div>
        <div class="stat-value">${kontenTayang}/${kontenCount}</div>
        <div class="stat-meta">Artikel ${articleCount} · Dok ${docCount} · Notulen ${notulenCount} · Req ${openReqCount}</div>
      </div>
    </section>

    <section class="grid-2">
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Rekap Absensi Terbaru</div>
            <div class="card-sub">3 sesi terakhir dari 4 jenis absen (Harian, Sholat &amp; Mengaji, Haid, Kegiatan)</div>
          </div>
          ${canAccessView("notulen") ? `<button class="btn btn-outline btn-sm" data-goto="notulen">Buka Absen</button>` : ""}
        </div>
        ${recentAbsen.length ? `
          <div class="tx-list">
            ${recentAbsen.map(k => {
              const obj = state.absensi[k] || {};
              const cat = getAbsenCategoryOf(obj);
              let h = 0, iz = 0, sk = 0, hd = 0, al = 0;
              state.members.forEach(m => {
                const st = obj.records?.[String(m.id)]?.status || "";
                if (st === "Hadir") h++;
                else if (st === "Izin") iz++;
                else if (st === "Sakit") sk++;
                else if (st === "Haid") hd++;
                else if (st === "Tidak Hadir") al++;
              });
              return `
                <div class="tx-row">
                  <div class="tx-info">
                    <div class="tx-desc" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                      <span class="badge ${getAbsenCategoryBadgeClass(cat)}">${esc(getAbsenCategoryLabel(cat))}</span>
                      <span>${esc((obj.title || "").trim() || getAbsenCategoryLabel(cat))}</span>
                    </div>
                    <div class="tx-meta">
                      <span>${formatDate(getAbsenDateOf(k, obj))}</span>
                      <span class="badge badge-green">H: ${h}</span>
                      ${iz ? `<span class="badge badge-blue">I: ${iz}</span>` : ""}
                      ${sk ? `<span class="badge badge-amber">S: ${sk}</span>` : ""}
                      ${hd ? `<span class="badge badge-pink">HD: ${hd}</span>` : ""}
                      ${al ? `<span class="badge badge-red">A: ${al}</span>` : ""}
                    </div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        ` : `<div class="empty-state">Belum ada sesi absensi tercatat.</div>`}
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Status Laporan Harian (${formatDate(todayIso)})</div>
            <div class="card-sub">${uploadedDivsToday.size} dari ${DIVISIONS.length} divisi sudah upload hari ini</div>
          </div>
          ${canAccessView("laporan") ? `<button class="btn btn-outline btn-sm" data-goto="laporan">Buka Laporan</button>` : ""}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${DIVISIONS.map(d => {
            const done = uploadedDivsToday.has(d);
            return `<span class="badge ${done ? "badge-green" : "badge-red"}" style="padding:5px 10px;font-size:12px">${done ? "✓" : "✕"} ${esc(d)}</span>`;
          }).join("")}
        </div>
      </div>
    </section>

    <section class="grid-2">
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Rekap Agenda &amp; Proker</div>
            <div class="card-sub">Rencana (${agRencana}) · Berjalan (${agBerjalan}) · Selesai (${agSelesai})</div>
          </div>
          ${canAccessView("agenda") ? `<button class="btn btn-outline btn-sm" data-goto="agenda">Buka Agenda</button>` : ""}
        </div>
        ${recentAgenda.length ? `
          <div class="tx-list">
            ${recentAgenda.map(a => `
              <div class="tx-row">
                <div class="tx-info">
                  <div class="tx-desc">${esc(a.title)}</div>
                  <div class="tx-meta">${formatDate(a.date)} · ${esc(a.pic || "-")}</div>
                </div>
                <span class="badge ${a.status === "Selesai" ? "badge-green" : a.status === "Berjalan" ? "badge-blue" : "badge-amber"}">${esc(a.status)}</span>
              </div>
            `).join("")}
          </div>
        ` : `<div class="empty-state">Belum ada agenda atau proker.</div>`}
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Rekap Notulen, Artikel &amp; PDD</div>
            <div class="card-sub">Ringkasan seluruh arsip, konten, dan publikasi KKM-39</div>
          </div>
          ${canAccessView("pdd") ? `<button class="btn btn-outline btn-sm" data-goto="pdd">Buka PDD</button>` : ""}
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">
          <div style="padding:10px 12px;border-radius:10px;background:var(--bg);border:1px solid var(--border)">
            <div style="font-size:11.5px;color:var(--muted);font-weight:700">Notulen Rapat</div>
            <div style="font-size:20px;font-weight:800;color:var(--navy)">${notulenCount}</div>
          </div>
          <div style="padding:10px 12px;border-radius:10px;background:var(--bg);border:1px solid var(--border)">
            <div style="font-size:11.5px;color:var(--muted);font-weight:700">Artikel Profil</div>
            <div style="font-size:20px;font-weight:800;color:var(--navy)">${articleCount}</div>
          </div>
          <div style="padding:10px 12px;border-radius:10px;background:var(--bg);border:1px solid var(--border)">
            <div style="font-size:11.5px;color:var(--muted);font-weight:700">Dokumentasi Web</div>
            <div style="font-size:20px;font-weight:800;color:var(--green)">${docCount}</div>
          </div>
          <div style="padding:10px 12px;border-radius:10px;background:var(--bg);border:1px solid var(--border)">
            <div style="font-size:11.5px;color:var(--muted);font-weight:700">Request Desain Aktif</div>
            <div style="font-size:20px;font-weight:800;color:var(--amber)">${openReqCount}</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderTxRow(t) {
  const isIn = t.type === "in";
  return `
    <div class="tx-row">
      <div class="tx-left">
        <div class="tx-icon ${isIn ? "in" : "out"}">${isIn ? "↓" : "↑"}</div>
        <div class="tx-info">
          <div class="tx-desc">${esc(t.description)}</div>
          <div class="tx-meta">
            <span>${formatDate(t.date)}</span>
            <span class="badge ${isIn ? "badge-green" : "badge-navy"}">${esc(t.category)}</span>
            <span>PJ: ${esc(t.pic)}</span>
            ${t.receipt ? `<button class="badge badge-blue" data-view-receipt="${t.id}">Lihat Struk</button>` : ""}
          </div>
        </div>
      </div>
      <div class="tx-right">
        <div class="tx-amount ${isIn ? "in" : "out"}">${isIn ? "+" : "-"}${formatRp(t.amount)}</div>
        <button class="icon-btn" title="Hapus" data-del-tx="${t.id}">${ICONS.trash}</button>
      </div>
    </div>
  `;
}

function renderKas() {
  const filtered = state.transactions.filter(t => {
    if (txFilter !== "all" && t.type !== txFilter) return false;
    if (txSearch) {
      const q = txSearch.toLowerCase();
      return `${t.description} ${t.category} ${t.pic}`.toLowerCase().includes(q);
    }
    return true;
  });
  const { totalIn, totalOut, saldo } = getTotals();

  return `
    <section class="stats-grid" style="grid-template-columns:repeat(3,minmax(0,1fr))">
      <div class="stat-card">
        <div class="stat-label">Saldo Kas</div>
        <div class="stat-value">${formatRp(saldo)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Total Masuk</div>
        <div class="stat-value green">${formatRp(totalIn)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Total Keluar</div>
        <div class="stat-value red">${formatRp(totalOut)}</div>
      </div>
    </section>

    <section class="card">
      <div class="toolbar">
        <div class="filter-group">
          <button class="chip ${txFilter === "all" ? "active" : ""}" data-tx-filter="all">Semua (${state.transactions.length})</button>
          <button class="chip ${txFilter === "in" ? "active" : ""}" data-tx-filter="in">Masuk</button>
          <button class="chip ${txFilter === "out" ? "active" : ""}" data-tx-filter="out">Keluar</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <input type="search" class="input search-input" id="txSearchInput" placeholder="Cari transaksi / PJ..." value="${esc(txSearch)}" />
          <button class="btn btn-outline btn-sm" id="btnExportCsv">${ICONS.download} Export CSV</button>
          <button class="btn btn-navy btn-sm" id="btnAddTx">${ICONS.plus} Tambah</button>
        </div>
      </div>
      ${filtered.length ? `<div class="tx-list">${filtered.map(renderTxRow).join("")}</div>` : `<div class="empty-state">Tidak ada transaksi yang cocok.</div>`}
    </section>
  `;
}

function renderIuran() {
  const pool = state.iuranPools.find(p => p.id === activePoolId) || state.iuranPools[0];
  if (pool) activePoolId = pool.id;
  const paidCount = pool ? pool.paidMemberIds.length : 0;
  const totalMember = state.members.length;
  const pct = totalMember ? Math.round((paidCount / totalMember) * 100) : 0;
  const collected = pool ? paidCount * Number(pool.nominal) : 0;
  const target = pool ? totalMember * Number(pool.nominal) : 0;

  return `
    <section class="card">
      <div class="toolbar">
        <div class="filter-group">
          ${state.iuranPools.map(p => `
            <button class="chip ${p.id === activePoolId ? "active" : ""}" data-pool-id="${p.id}">
              ${esc(p.title)} (${p.paidMemberIds.length}/${totalMember})
            </button>
          `).join("")}
        </div>
        <button class="btn btn-navy btn-sm" id="btnAddPool">${ICONS.plus} Buat Pos Iuran</button>
      </div>

      ${pool ? `
        <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;margin-bottom:10px">
          <div>
            <div class="card-title">${esc(pool.title)} — ${formatRp(pool.nominal)}/orang</div>
            <div class="card-sub">Jatuh tempo: ${formatDate(pool.dueDate)} · Klik kartu anggota untuk ubah status</div>
          </div>
          <div style="text-align:right">
            <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:18px;color:var(--navy)">${formatRp(collected)} <span style="font-size:12px;color:var(--text-muted)">/ ${formatRp(target)}</span></div>
            <div class="card-sub">${paidCount} dari ${totalMember} anggota lunas (${pct}%)</div>
          </div>
        </div>
        <div class="progress-bar" style="margin-bottom:18px">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>

        <div class="iuran-grid">
          ${state.members.map(m => {
            const paid = pool.paidMemberIds.includes(m.id);
            return `
              <button class="iuran-card ${paid ? "paid" : ""}" data-toggle-iuran="${m.id}">
                <div style="text-align:left">
                  <div class="iuran-name">${m.id}. ${esc(m.name)}</div>
                  <div class="iuran-role">${esc(m.divisi)}</div>
                </div>
                <span class="badge ${paid ? "badge-green" : "badge-amber"}">${paid ? "✓ Lunas" : "Belum"}</span>
              </button>
            `;
          }).join("")}
        </div>
      ` : `<div class="empty-state">Belum ada pos iuran. Klik "Buat Pos Iuran" untuk mulai.</div>`}
    </section>
  `;
}

function renderPerlengkapan() {
  return `
    <section class="card">
      <div class="toolbar">
        <div class="filter-group">
          <button class="chip ${perlengkapanTab === "inventaris" ? "active" : ""}" data-ptab="inventaris">Inventaris (${state.inventory.length})</button>
          <button class="chip ${perlengkapanTab === "pinjaman" ? "active" : ""}" data-ptab="pinjaman">Pinjaman (${state.loans.length})</button>
          <button class="chip ${perlengkapanTab === "talangan" ? "active" : ""}" data-ptab="talangan">Talangan (${state.talangan.length})</button>
        </div>
        <div>
          ${perlengkapanTab === "inventaris" ? `<button class="btn btn-navy btn-sm" id="btnAddInv">${ICONS.plus} Tambah Barang</button>` : ""}
          ${perlengkapanTab === "pinjaman" ? `<button class="btn btn-navy btn-sm" id="btnAddLoan">${ICONS.plus} Catat Pinjaman</button>` : ""}
          ${perlengkapanTab === "talangan" ? `<button class="btn btn-navy btn-sm" id="btnAddTalangan">${ICONS.plus} Catat Talangan</button>` : ""}
        </div>
      </div>

      ${perlengkapanTab === "inventaris" ? `
        ${state.inventory.length ? `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Barang</th><th>Kategori</th><th>Jumlah</th><th>Kondisi</th><th>Lokasi</th><th>PJ</th><th></th></tr>
              </thead>
              <tbody>
                ${state.inventory.map(item => `
                  <tr>
                    <td><strong>${esc(item.name)}</strong></td>
                    <td><span class="badge badge-navy">${esc(item.category)}</span></td>
                    <td>${item.qty}</td>
                    <td><span class="badge ${item.condition === "Baik" ? "badge-green" : item.condition === "Perlu Cek" ? "badge-amber" : "badge-red"}">${esc(item.condition)}</span></td>
                    <td>${esc(item.location)}</td>
                    <td>${esc(item.pic)}</td>
                    <td><button class="icon-btn" data-del-inv="${item.id}" title="Hapus">${ICONS.trash}</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        ` : `<div class="empty-state">Belum ada barang di inventaris. Klik <strong>+ Tambah Barang</strong> untuk mulai.</div>`}
      ` : ""}

      ${perlengkapanTab === "pinjaman" ? `
        ${state.loans.length ? `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Barang</th><th>Jml</th><th>Asal Pinjaman</th><th>PJ</th><th>Tgl Kembali</th><th>Status</th><th>Aksi</th></tr>
              </thead>
              <tbody>
                ${state.loans.map(l => `
                  <tr>
                    <td><strong>${esc(l.item)}</strong></td>
                    <td>${l.qty}</td>
                    <td>${esc(l.from)}</td>
                    <td>${esc(l.pic)}</td>
                    <td>${formatDate(l.returnDate)}</td>
                    <td><span class="badge ${l.status === "Kembali" ? "badge-green" : "badge-amber"}">${esc(l.status)}</span></td>
                    <td style="display:flex;gap:6px;align-items:center">
                      <button class="btn btn-outline btn-sm" data-toggle-loan="${l.id}">${l.status === "Kembali" ? "Pinjam Lagi" : "Tandai Kembali"}</button>
                      <button class="icon-btn" data-del-loan="${l.id}" title="Hapus">${ICONS.trash}</button>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        ` : `<div class="empty-state">Belum ada catatan barang pinjaman. Klik <strong>+ Catat Pinjaman</strong> untuk mulai.</div>`}
      ` : ""}

      ${perlengkapanTab === "talangan" ? `
        <div class="tx-list">
          ${state.talangan.length ? state.talangan.map(t => `
            <div class="tx-row">
              <div class="tx-info">
                <div class="tx-desc">${esc(t.person)} — ${esc(t.description)}</div>
                <div class="tx-meta">
                  <span>${formatDate(t.date)}</span>
                  <span class="badge ${t.status === "Lunas" ? "badge-green" : "badge-amber"}">${esc(t.status)}</span>
                </div>
              </div>
              <div class="tx-right">
                <div class="tx-amount out">${formatRp(t.amount)}</div>
                ${t.status !== "Lunas" ? `<button class="btn btn-success btn-sm" data-reimburse="${t.id}">Ganti &amp; Catat Kas</button>` : ""}
                <button class="icon-btn" data-del-tal="${t.id}" title="Hapus">${ICONS.trash}</button>
              </div>
            </div>
          `).join("") : `<div class="empty-state">Belum ada catatan talangan.</div>`}
        </div>
      ` : ""}
    </section>
  `;
}

function csvEscape(val) {
  const s = String(val ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function downloadCSV(filename, headers, rows) {
  const csv = "\uFEFF" + [headers.map(csvEscape).join(","), ...rows.map(r => r.map(csvEscape).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

function isHaidTitle(title) {
  return /(?:^|[^a-z])(haid|menstruasi|datang bulan)(?:$|[^a-z])/i.test(String(title || ""));
}

function isSholatMengajiTitle(title) {
  return /(?:^|[^a-z])(sholat|salat|mengaji|ngaji|tadarus)(?:$|[^a-z])/i.test(String(title || ""));
}

function getAbsenCategoryOf(obj) {
  if (obj && (obj.category === "haid" || isHaidTitle(obj.title))) return "haid";
  if (obj && (obj.category === "sholat_mengaji" || isSholatMengajiTitle(obj.title))) return "sholat_mengaji";
  if (obj && obj.category === "harian") return "harian";
  return "kegiatan";
}

function getAbsenCategoryLabel(cat) {
  if (cat === "haid") return "Absen Haid";
  if (cat === "sholat_mengaji") return "Sholat & Mengaji";
  if (cat === "harian") return "Absen Harian";
  return "Kegiatan";
}

function getAbsenCategoryBadgeClass(cat) {
  if (cat === "haid") return "badge-pink";
  if (cat === "sholat_mengaji") return "badge-green";
  if (cat === "harian") return "badge-amber";
  return "badge-blue";
}

function cloneAbsenDay(sessionKey) {
  const src = getAbsenDay(sessionKey);
  const recs = {};
  Object.keys(src.records || {}).forEach(k => {
    recs[k] = { status: src.records[k]?.status || "", note: src.records[k]?.note || "" };
  });
  return {
    date: getAbsenDateOf(sessionKey, src),
    category: getAbsenCategoryOf(src),
    title: src.title || "",
    records: recs,
    updatedAt: src.updatedAt || null,
  };
}

function getAbsenDateOf(sessionKey, obj) {
  if (obj && obj.date) return obj.date;
  const m = String(sessionKey || "").match(/^(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : todayStr(0);
}

function getAbsenDay(sessionKey) {
  if (!state.absensi || typeof state.absensi !== "object") state.absensi = {};
  const existing = state.absensi[sessionKey];
  if (existing) {
    return { ...existing, date: getAbsenDateOf(sessionKey, existing) };
  }
  return { date: getAbsenDateOf(sessionKey), title: "", records: {}, updatedAt: null };
}

function ensureAbsenDay(sessionKey) {
  if (!state.absensi || typeof state.absensi !== "object") state.absensi = {};
  if (!state.absensi[sessionKey]) {
    state.absensi[sessionKey] = { date: getAbsenDateOf(sessionKey), title: "", records: {}, updatedAt: new Date().toISOString() };
  } else if (!state.absensi[sessionKey].date) {
    state.absensi[sessionKey].date = getAbsenDateOf(sessionKey, state.absensi[sessionKey]);
  }
  return state.absensi[sessionKey];
}

function getAbsenDates() {
  return Object.keys(state.absensi || {})
    .filter(k => {
      const rec = state.absensi[k]?.records;
      const hasTitle = Boolean((state.absensi[k]?.title || "").trim());
      return hasTitle || (rec && Object.keys(rec).length > 0);
    })
    .sort((a, b) => {
      const da = getAbsenDateOf(a, state.absensi[a]);
      const db = getAbsenDateOf(b, state.absensi[b]);
      if (da !== db) return da.localeCompare(db);
      return a.localeCompare(b);
    });
}

function getAbsenRecap(filterType = "all") {
  const allKeys = getAbsenDates();
  const dates = filterType === "all"
    ? allKeys
    : allKeys.filter(k => getAbsenCategoryOf(state.absensi[k]) === filterType);

  const rows = state.members.map(m => {
    let hadir = 0, izin = 0, sakit = 0, haid = 0, alpha = 0;
    const perDate = {};
    const byType = {
      harian: { h: 0, i: 0, s: 0, hd: 0, a: 0 },
      sholat_mengaji: { h: 0, i: 0, s: 0, hd: 0, a: 0 },
      haid: { h: 0, i: 0, s: 0, hd: 0, a: 0 },
      kegiatan: { h: 0, i: 0, s: 0, hd: 0, a: 0 },
    };

    allKeys.forEach(d => {
      const cat = getAbsenCategoryOf(state.absensi[d]);
      const st = state.absensi[d]?.records?.[String(m.id)]?.status || "-";
      if (st === "Hadir") byType[cat].h++;
      else if (st === "Izin") byType[cat].i++;
      else if (st === "Sakit") byType[cat].s++;
      else if (st === "Haid") byType[cat].hd++;
      else if (st === "Tidak Hadir") byType[cat].a++;
    });

    dates.forEach(d => {
      const st = state.absensi[d]?.records?.[String(m.id)]?.status || "-";
      perDate[d] = st;
      if (st === "Hadir") hadir++;
      else if (st === "Izin") izin++;
      else if (st === "Sakit") sakit++;
      else if (st === "Haid") haid++;
      else if (st === "Tidak Hadir") alpha++;
    });
    const total = hadir + izin + sakit + haid + alpha;
    const pct = total ? Math.round((hadir / total) * 100) : 0;
    return { member: m, hadir, izin, sakit, haid, alpha, total, pct, perDate, byType };
  });
  return { dates, rows };
}

function renderMiniStatusPills(stat) {
  return `
    <div style="display:inline-flex;gap:4px;flex-wrap:wrap;justify-content:center">
      <span class="badge badge-green" title="Hadir">H:${stat.h}</span>
      <span class="badge badge-blue" title="Izin">I:${stat.i}</span>
      <span class="badge badge-amber" title="Sakit">S:${stat.s}</span>
      ${stat.hd ? `<span class="badge badge-pink" title="Haid">HD:${stat.hd}</span>` : ""}
      <span class="badge badge-red" title="Tidak Hadir">A:${stat.a}</span>
    </div>
  `;
}

function exportAbsensiHarianCSV(sessionKey) {
  const day = (absenDraft && absenDate === sessionKey) ? absenDraft : getAbsenDay(sessionKey);
  const dStr = getAbsenDateOf(sessionKey, day);
  const catLabel = getAbsenCategoryLabel(getAbsenCategoryOf(day));
  const title = (day.title || "").trim() || catLabel;
  const headers = ["Tanggal", "Jenis", "Kegiatan / Judul", "No", "Nama", "Divisi", "Prodi", "Status", "Keterangan"];
  const rows = state.members.map((m, idx) => {
    const entry = day.records?.[String(m.id)] || { status: "Belum Diabsen", note: "" };
    return [dStr, catLabel, title, idx + 1, m.name, m.divisi, m.prodi, entry.status, entry.note || ""];
  });
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 28) || "absen";
  downloadCSV(`absensi-kkm39-${dStr}-${slug}.csv`, headers, rows);
  toast(`Absensi "${title}" (${formatDate(dStr)}) berhasil diunduh (CSV Spreadsheet)!`);
}

function exportAbsensiRekapCSV() {
  const { dates, rows } = getAbsenRecap();
  const dateHeaders = dates.map(k => {
    const dStr = getAbsenDateOf(k, state.absensi[k]);
    const t = (state.absensi[k]?.title || "").trim();
    return t ? `${dStr} (${t})` : dStr;
  });
  const headers = ["No", "Nama", "Divisi", "Prodi", ...dateHeaders, "Total Hadir", "Izin", "Sakit", "Haid", "Tidak Hadir", "% Hadir"];
  const dataRows = rows.map((r, idx) => [
    idx + 1,
    r.member.name,
    r.member.divisi,
    r.member.prodi,
    ...dates.map(d => r.perDate[d] || "-"),
    r.hadir,
    r.izin,
    r.sakit,
    r.haid,
    r.alpha,
    `${r.pct}%`,
  ]);
  downloadCSV(`rekap-absensi-kkm39-${todayStr(0)}.csv`, headers, dataRows);
  toast("Rekap absensi semua hari berhasil diunduh (CSV Spreadsheet)!");
}

function generateAbsensiWA(sessionKey) {
  const day = (absenDraft && absenDate === sessionKey) ? absenDraft : getAbsenDay(sessionKey);
  const dStr = getAbsenDateOf(sessionKey, day);
  const cat = getAbsenCategoryOf(day);
  const catLabel = getAbsenCategoryLabel(cat);
  const hadir = [], izin = [], sakit = [], haid = [], alpha = [], belum = [];
  state.members.forEach(m => {
    const entry = day.records?.[String(m.id)];
    const st = entry?.status || "";
    const note = entry?.note ? ` (${entry.note})` : "";
    if (st === "Hadir") hadir.push(m.name);
    else if (st === "Izin") izin.push(`${m.name}${note}`);
    else if (st === "Sakit") sakit.push(`${m.name}${note}`);
    else if (st === "Haid") haid.push(`${m.name}${note}`);
    else if (st === "Tidak Hadir") alpha.push(`${m.name}${note}`);
    else belum.push(m.name);
  });
  const lines = [
    `*ABSENSI ${catLabel.toUpperCase()} — KKM-39 AMERTA BASWARA*`,
    ...(day.title ? [`Kegiatan: *${day.title.trim()}*`] : []),
    `Tanggal: ${formatDate(dStr)}`,
    ``,
    `Hadir (${hadir.length}/${state.members.length}): ${hadir.length ? hadir.join(", ") : "-"}`,
    `Izin (${izin.length}): ${izin.length ? izin.join(", ") : "-"}`,
    `Sakit (${sakit.length}): ${sakit.length ? sakit.join(", ") : "-"}`,
    ...(cat === "haid" || haid.length ? [`Haid (${haid.length}): ${haid.length ? haid.join(", ") : "-"}`] : []),
    `Tidak Hadir (${alpha.length}): ${alpha.length ? alpha.join(", ") : "-"}`,
  ];
  if (belum.length) lines.push(`Belum Diabsen (${belum.length}): ${belum.join(", ")}`);
  return lines.join("\n");
}

function renderNotulen() {
  const notulenList = state.notulen || [];
  const absenDates = getAbsenDates();
  if (notulenTab !== "notulen" && notulenTab !== "absensi") notulenTab = "notulen";
  const harianCount = absenDates.filter(k => getAbsenCategoryOf(state.absensi[k]) === "harian").length;
  const sholatCount = absenDates.filter(k => getAbsenCategoryOf(state.absensi[k]) === "sholat_mengaji").length;
  const haidCount = absenDates.filter(k => getAbsenCategoryOf(state.absensi[k]) === "haid").length;
  const kegiatanCount = absenDates.filter(k => getAbsenCategoryOf(state.absensi[k]) === "kegiatan").length;
  const filteredAbsenDates = absenDates.filter(k => {
    if (absenFilterType === "all") return true;
    return getAbsenCategoryOf(state.absensi[k]) === absenFilterType;
  });
  const day = (absenViewMode === "detail" && absenDraft) ? absenDraft : getAbsenDay(absenDate);
  const dayCat = getAbsenCategoryOf(day);
  const isHaidSession = dayCat === "haid";
  const canEdit = canPerm("manageNotulen");

  const statusCounts = { Hadir: 0, Izin: 0, Sakit: 0, Haid: 0, "Tidak Hadir": 0, Belum: 0 };
  const hadirNames = [];
  const tidakHadirNames = [];
  state.members.forEach(m => {
    const st = day.records?.[String(m.id)]?.status || "";
    if (st === "Hadir") { statusCounts.Hadir++; hadirNames.push(m.name); }
    else if (st === "Izin") { statusCounts.Izin++; tidakHadirNames.push(`${m.name} (Izin)`); }
    else if (st === "Sakit") { statusCounts.Sakit++; tidakHadirNames.push(`${m.name} (Sakit)`); }
    else if (st === "Haid") { statusCounts.Haid++; tidakHadirNames.push(`${m.name} (Haid)`); }
    else if (st === "Tidak Hadir") { statusCounts["Tidak Hadir"]++; tidakHadirNames.push(`${m.name} (Alpha)`); }
    else { statusCounts.Belum++; }
  });

  const recap = getAbsenRecap(absenFilterType);
  const recapTitle = absenFilterType === "all"
    ? `Rekapitulasi Per Anggota — 4 Jenis Absen (${recap.dates.length} sesi)`
    : `Rekapitulasi ${getAbsenCategoryLabel(absenFilterType)} (${recap.dates.length} sesi)`;
  const statusStyles = {
    "Hadir": "badge-green",
    "Izin": "badge-blue",
    "Sakit": "badge-amber",
    "Haid": "badge-pink",
    "Tidak Hadir": "badge-red",
  };

  return `
    <section class="card">
      <div class="toolbar">
        <div class="filter-group">
          <button class="chip ${notulenTab === "notulen" ? "active" : ""}" data-ntab="notulen">Notulen Rapat (${notulenList.length})</button>
          <button class="chip ${notulenTab === "absensi" ? "active" : ""}" data-ntab="absensi">Absensi Harian (${absenDates.length} sesi)</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${notulenTab === "notulen"
            ? `<button class="btn btn-navy btn-sm" id="btnAddNotulen">${ICONS.plus} Tambah Notulen</button>`
            : `
              <button class="btn btn-outline btn-sm" id="btnExportAbsenAll">${ICONS.download} CSV Rekap Semua</button>
              ${canEdit ? `<button class="btn btn-navy btn-sm" id="btnNewAbsen">${ICONS.plus} Buat Absen Baru</button>` : ""}
            `}
        </div>
      </div>

      ${notulenTab === "notulen" ? `
        ${notulenList.length ? `
          <div class="tx-list">
            ${notulenList.map(n => `
              <div class="tx-row" style="align-items:flex-start">
                <div class="tx-info" style="flex:1">
                  <div class="tx-desc" style="white-space:normal">${esc(n.title)}</div>
                  <div class="tx-meta">
                    <span>${formatDate(n.date)}</span>
                    <span class="badge badge-navy">${esc(n.location || "Posko")}</span>
                    <span>Hadir: ${esc(n.attendees || "-")}</span>
                  </div>
                  <div style="font-size:13px;color:var(--text);margin-top:8px;white-space:pre-wrap;line-height:1.5">${esc(n.summary)}</div>
                </div>
                <div class="tx-right">
                  <button class="btn btn-outline btn-sm" data-copy-notulen="${n.id}">${ICONS.copy} WA</button>
                  <button class="icon-btn" data-del-notulen="${n.id}" title="Hapus">${ICONS.trash}</button>
                </div>
              </div>
            `).join("")}
          </div>
        ` : `<div class="empty-state">Belum ada notulen rapat. Klik <strong>+ Tambah Notulen</strong> atau ketik <code>notulen ...</code> di Asisten Amra.</div>`}
      ` : absenViewMode === "list" ? `
        <div style="margin-bottom:22px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
            <div>
              <h3 style="font-size:15px;font-weight:800;color:var(--navy)">Rekapitulasi Sesi Absensi (${filteredAbsenDates.length} sesi)</h3>
              <p style="font-size:12px;color:var(--muted)">Pilih jenis absen di bawah, atau klik sesi untuk melihat daftar hadir, mengedit, lalu simpan perubahan.</p>
            </div>
            <div class="filter-group">
              <button type="button" class="chip ${absenFilterType === "all" ? "active" : ""}" data-absen-filter="all">Semua (${absenDates.length})</button>
              <button type="button" class="chip ${absenFilterType === "harian" ? "active" : ""}" data-absen-filter="harian">Absen Harian (${harianCount})</button>
              <button type="button" class="chip ${absenFilterType === "sholat_mengaji" ? "active" : ""}" data-absen-filter="sholat_mengaji">Sholat &amp; Mengaji (${sholatCount})</button>
              <button type="button" class="chip ${absenFilterType === "haid" ? "active" : ""}" data-absen-filter="haid">Absen Haid (${haidCount})</button>
              <button type="button" class="chip ${absenFilterType === "kegiatan" ? "active" : ""}" data-absen-filter="kegiatan">Kegiatan (${kegiatanCount})</button>
            </div>
          </div>
          ${filteredAbsenDates.length ? `
            <div style="display:grid;gap:10px">
              ${filteredAbsenDates.slice().reverse().map(d => {
                const entryDay = state.absensi[d] || { title: "", records: {} };
                const dDisplay = getAbsenDateOf(d, entryDay);
                const cat = getAbsenCategoryOf(entryDay);
                const catLabel = getAbsenCategoryLabel(cat);
                let h = 0, iz = 0, sk = 0, hd = 0, al = 0;
                state.members.forEach(m => {
                  const st = entryDay.records?.[String(m.id)]?.status || "";
                  if (st === "Hadir") h++;
                  else if (st === "Izin") iz++;
                  else if (st === "Sakit") sk++;
                  else if (st === "Haid") hd++;
                  else if (st === "Tidak Hadir") al++;
                });
                const titleText = (entryDay.title || "").trim() || catLabel;
                return `
                  <div class="tx-row" data-open-absen="${esc(d)}" style="cursor:pointer;border:1px solid var(--border);border-radius:14px;padding:13px 16px;background:#fff;transition:border-color 0.15s,box-shadow 0.15s">
                    <div class="tx-info" style="flex:1">
                      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px">
                        <span class="badge ${getAbsenCategoryBadgeClass(cat)}">${esc(catLabel)}</span>
                        <div class="tx-desc" style="font-size:14.5px;font-weight:700;color:var(--navy);white-space:normal">${esc(titleText)}</div>
                      </div>
                      <div class="tx-meta" style="margin-top:4px;display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                        <span>${formatDate(dDisplay)}</span>
                        <span class="badge badge-green">Hadir: ${h}</span>
                        ${iz ? `<span class="badge badge-blue">Izin: ${iz}</span>` : ""}
                        ${sk ? `<span class="badge badge-amber">Sakit: ${sk}</span>` : ""}
                        ${hd ? `<span class="badge badge-pink">Haid: ${hd}</span>` : ""}
                        ${al ? `<span class="badge badge-red">Alpha: ${al}</span>` : ""}
                      </div>
                    </div>
                    <div class="tx-right" style="display:flex;gap:6px;align-items:center">
                      <button type="button" class="btn btn-outline btn-sm" data-open-absen="${esc(d)}">${canEdit ? "Lihat / Edit" : "Lihat"}</button>
                      ${canEdit ? `<button type="button" class="icon-btn" data-del-absen-date="${esc(d)}" title="Hapus sesi">${ICONS.trash}</button>` : ""}
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          ` : `<div class="empty-state">Belum ada sesi absensi untuk kategori ini. Klik <strong>+ Buat Absen Baru</strong> untuk mulai!</div>`}
        </div>

        <div style="border-top:1px solid var(--border);padding-top:16px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
            <div>
              <h3 style="font-size:14.5px;font-weight:800;color:var(--navy)">${esc(recapTitle)}</h3>
              <p style="font-size:12px;color:var(--muted)">
                ${absenFilterType === "all"
                  ? "Ringkasan jumlah Hadir (H), Izin (I), Sakit (S), Haid (HD), dan Alpha (A) tiap anggota untuk keempat jenis absen."
                  : `Total kehadiran tiap anggota khusus kategori ${esc(getAbsenCategoryLabel(absenFilterType))}.`}
              </p>
            </div>
          </div>
          ${recap.dates.length ? (absenFilterType === "all" ? `
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Nama</th>
                    <th>Divisi</th>
                    <th style="text-align:center">Absen Harian</th>
                    <th style="text-align:center">Sholat &amp; Mengaji</th>
                    <th style="text-align:center">Absen Haid</th>
                    <th style="text-align:center">Kegiatan</th>
                    <th style="text-align:center">Total H</th>
                    <th style="text-align:center">% Hadir</th>
                  </tr>
                </thead>
                <tbody>
                  ${recap.rows.map((r, i) => `
                    <tr>
                      <td>${i + 1}</td>
                      <td><strong>${esc(r.member.name)}</strong></td>
                      <td>${esc(r.member.divisi)}</td>
                      <td style="text-align:center">${renderMiniStatusPills(r.byType.harian)}</td>
                      <td style="text-align:center">${renderMiniStatusPills(r.byType.sholat_mengaji)}</td>
                      <td style="text-align:center">${renderMiniStatusPills(r.byType.haid)}</td>
                      <td style="text-align:center">${renderMiniStatusPills(r.byType.kegiatan)}</td>
                      <td style="text-align:center"><strong>${r.hadir}</strong></td>
                      <td style="text-align:center"><strong>${r.pct}%</strong></td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          ` : `
            <div class="table-wrap">
              <table>
                <thead>
                  <tr><th>#</th><th>Nama</th><th>Divisi</th><th>Hadir</th><th>Izin</th><th>Sakit</th>${absenFilterType === "haid" ? "<th>Haid</th>" : ""}<th>Tidak Hadir</th><th>% Hadir</th></tr>
                </thead>
                <tbody>
                  ${recap.rows.map((r, i) => `
                    <tr>
                      <td>${i + 1}</td>
                      <td><strong>${esc(r.member.name)}</strong></td>
                      <td>${esc(r.member.divisi)}</td>
                      <td><span class="badge badge-green">${r.hadir}</span></td>
                      <td><span class="badge badge-blue">${r.izin}</span></td>
                      <td><span class="badge badge-amber">${r.sakit}</span></td>
                      ${absenFilterType === "haid" ? `<td><span class="badge badge-pink">${r.haid}</span></td>` : ""}
                      <td><span class="badge badge-red">${r.alpha}</span></td>
                      <td><strong>${r.pct}%</strong></td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          `) : `<div class="empty-state">Belum ada riwayat absensi untuk kategori ini.</div>`}
        </div>
      ` : `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-outline btn-sm" id="btnBackAbsenList">← Kembali ke Daftar</button>
            ${absenDirty ? `<span class="badge badge-amber">Belum Disimpan</span>` : `<span class="badge badge-green">Tersimpan</span>`}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${canEdit ? `<button type="button" class="btn btn-success btn-sm" id="btnSaveAbsenTop">💾 Save Absen</button>` : ""}
            <button class="btn btn-outline btn-sm" id="btnCopyAbsenWA">${ICONS.copy} Rekap WA</button>
            <button class="btn btn-outline btn-sm" id="btnExportAbsenDay">${ICONS.download} CSV Sesi Ini</button>
            ${canEdit ? `<button class="btn btn-outline btn-sm" id="btnAbsenResetDay" style="color:var(--red)">${ICONS.trash} Hapus Sesi</button>` : ""}
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;margin-bottom:14px;padding:12px;background:var(--bg);border-radius:12px;border:1px solid var(--border)">
          <div style="display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap;flex:1;min-width:240px">
            <div style="display:flex;flex-direction:column;gap:4px">
              <label for="absenCategoryInput" style="font-size:11.5px;font-weight:700;color:var(--navy)">Jenis Absen</label>
              <select class="select" id="absenCategoryInput" ${!canEdit ? "disabled" : ""} style="width:auto;padding:7px 10px">
                <option value="harian" ${dayCat === "harian" ? "selected" : ""}>Absen Harian</option>
                <option value="sholat_mengaji" ${dayCat === "sholat_mengaji" ? "selected" : ""}>Sholat &amp; Mengaji</option>
                <option value="haid" ${dayCat === "haid" ? "selected" : ""}>Absen Haid</option>
                <option value="kegiatan" ${dayCat === "kegiatan" ? "selected" : ""}>Kegiatan</option>
              </select>
            </div>
            <div style="display:flex;flex-direction:column;gap:4px">
              <label for="absenDateInput" style="font-size:11.5px;font-weight:700;color:var(--navy)">Tanggal Absen</label>
              <input type="date" class="input" id="absenDateInput" value="${getAbsenDateOf(absenDate, day)}" ${!canEdit ? "disabled" : ""} style="width:auto;padding:7px 10px" />
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;flex:1;min-width:190px">
              <label for="absenTitleInput" style="font-size:11.5px;font-weight:700;color:var(--navy)">${dayCat === "sholat_mengaji" ? "Keterangan Waktu / Jadwal" : dayCat === "haid" ? "Keterangan Absen Haid" : dayCat === "harian" ? "Keterangan Harian" : "Nama Kegiatan"}</label>
              <input type="text" class="input" id="absenTitleInput" value="${esc(day.title || "")}" placeholder="${dayCat === "sholat_mengaji" ? "Contoh: Sholat Subuh & Tadarus" : dayCat === "haid" ? "Contoh: Absen Haid Hari ke-1" : dayCat === "harian" ? "Contoh: Absen Harian Posko" : "Contoh: Rapat Proker / Sosialisasi"}" ${!canEdit ? "disabled" : ""} style="padding:7px 10px" />
            </div>
          </div>
          ${canEdit ? `<button class="btn btn-navy btn-sm" id="btnAbsenAllHadir">✓ Tandai Semua Hadir</button>` : `<span class="badge badge-navy">Mode Lihat (Read-only)</span>`}
        </div>

        <div class="stats-grid" style="margin-bottom:14px">
          <div class="stat-card">
            <div class="stat-label">Hadir</div>
            <div class="stat-value" style="color:var(--green)">${statusCounts.Hadir}</div>
            <div class="stat-note">dari ${state.members.length} anggota</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Izin</div>
            <div class="stat-value" style="color:var(--blue)">${statusCounts.Izin}</div>
            <div class="stat-note">dengan keterangan</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Sakit</div>
            <div class="stat-value" style="color:var(--amber)">${statusCounts.Sakit}</div>
            <div class="stat-note">sedang berhalangan</div>
          </div>
          ${isHaidSession ? `
          <div class="stat-card">
            <div class="stat-label">Haid</div>
            <div class="stat-value" style="color:#be185d">${statusCounts.Haid}</div>
            <div class="stat-note">uzur syar'i</div>
          </div>
          ` : ""}
          <div class="stat-card">
            <div class="stat-label">Tidak Hadir</div>
            <div class="stat-value" style="color:var(--red)">${statusCounts["Tidak Hadir"]}</div>
            <div class="stat-note">${statusCounts.Belum ? `${statusCounts.Belum} belum diabsen` : "Semua sudah diabsen"}</div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;margin-bottom:16px">
          <div style="padding:12px;border-radius:12px;background:#ecfdf5;border:1px solid #a7f3d0">
            <div style="font-size:11.5px;font-weight:800;color:#065f46;text-transform:uppercase;margin-bottom:4px">✓ Hadir (${hadirNames.length})</div>
            <div style="font-size:12.5px;color:#064e3b;line-height:1.5">${hadirNames.length ? hadirNames.map(esc).join(", ") : "Belum ada yang ditandai hadir."}</div>
          </div>
          <div style="padding:12px;border-radius:12px;background:#fef2f2;border:1px solid #fecaca">
            <div style="font-size:11.5px;font-weight:800;color:#991b1b;text-transform:uppercase;margin-bottom:4px">✕ Tidak Hadir / Izin / Sakit (${tidakHadirNames.length})</div>
            <div style="font-size:12.5px;color:#7f1d1d;line-height:1.5">${tidakHadirNames.length ? tidakHadirNames.map(esc).join(", ") : "Tidak ada yang absen (semua aman)."}</div>
          </div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>#</th><th>Nama</th><th>Divisi</th><th>Status</th><th>Keterangan</th></tr>
            </thead>
            <tbody>
              ${state.members.map((m, i) => {
                const entry = day.records?.[String(m.id)] || { status: "", note: "" };
                return `
                  <tr>
                    <td>${i + 1}</td>
                    <td><strong>${esc(m.name)}</strong><div style="font-size:11px;color:var(--muted)">${esc(m.prodi)}</div></td>
                    <td><span class="badge badge-navy">${esc(m.divisi)}</span></td>
                    <td>
                      <div style="display:flex;gap:4px;flex-wrap:wrap">
                        ${(isHaidSession ? ["Haid", "Hadir", "Izin", "Sakit", "Tidak Hadir"] : ["Hadir", "Izin", "Sakit", "Tidak Hadir"]).map(st => `
                          <button type="button" class="chip ${entry.status === st ? "active" : ""}"
                            data-absen-member="${m.id}" data-absen-status="${st}"
                            ${!canEdit ? "disabled" : ""}
                            style="padding:4px 9px;font-size:11.5px;${entry.status === st ? (st === "Hadir" ? "background:#16a34a;border-color:#16a34a;color:#fff" : st === "Izin" ? "background:#2563eb;border-color:#2563eb;color:#fff" : st === "Sakit" ? "background:#d97706;border-color:#d97706;color:#fff" : st === "Haid" ? "background:#be185d;border-color:#be185d;color:#fff" : "background:#dc2626;border-color:#dc2626;color:#fff") : ""}">
                            ${st === "Tidak Hadir" ? "Alpha" : st}
                          </button>
                        `).join("")}
                      </div>
                    </td>
                    <td>
                      <input type="text" class="input" data-absen-note="${m.id}"
                        value="${esc(entry.note || "")}"
                        placeholder="${canEdit ? "Opsional..." : "-"}"
                        ${!canEdit ? "disabled" : ""}
                        style="padding:5px 8px;font-size:12px;min-width:120px" />
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
        ${canEdit ? `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:16px;padding:12px 14px;background:var(--bg);border-radius:12px;border:1px solid var(--border)">
            <div style="font-size:12.5px;color:var(--text-muted)">
              ${absenDirty ? "Ada perubahan yang belum disimpan. Klik <strong>Save Absen</strong> untuk menyimpan &amp; kirim ke Google Sheets." : "Semua perubahan sudah tersimpan. Kamu tetap bisa edit lalu klik <strong>Save Absen</strong>."}
            </div>
            <button type="button" class="btn btn-success" id="btnSaveAbsenBottom">💾 Save Absen</button>
          </div>
        ` : ""}
      `}
    </section>
  `;
}

function renderAgenda() {
  const agendaList = state.agenda || [];
  const rencanaCount = agendaList.filter(a => a.status === "Rencana").length;
  const berjalanCount = agendaList.filter(a => a.status === "Berjalan").length;
  const selesaiCount = agendaList.filter(a => a.status === "Selesai").length;
  const canEditAgenda = canPerm("manageAgenda");

  return `
    <section class="stats-grid" style="grid-template-columns:repeat(4,minmax(0,1fr))">
      <div class="stat-card">
        <div class="stat-label">Total Agenda</div>
        <div class="stat-value">${agendaList.length}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Rencana</div>
        <div class="stat-value amber">${rencanaCount}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Berjalan</div>
        <div class="stat-value" style="color:var(--blue)">${berjalanCount}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Selesai</div>
        <div class="stat-value green">${selesaiCount}</div>
      </div>
    </section>

    <section class="card">
      <div class="card-header">
        <div>
          <div class="card-title">Daftar Agenda &amp; Program Kerja</div>
          <div class="card-sub">Dapat diakses oleh Ketua, Wakil Ketua, Sekretaris, Humas, dan Acara.</div>
        </div>
        ${canEditAgenda ? `<button class="btn btn-navy btn-sm" id="btnAddAgenda">${ICONS.plus} Tambah Agenda</button>` : ""}
      </div>

      ${agendaList.length ? `
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Tanggal</th><th>Kegiatan / Proker</th><th>PJ / Divisi</th><th>Status</th><th>Aksi</th></tr>
            </thead>
            <tbody>
              ${agendaList.map(a => `
                <tr>
                  <td>${formatDate(a.date)}</td>
                  <td><strong>${esc(a.title)}</strong></td>
                  <td>${esc(a.pic || "-")}</td>
                  <td><span class="badge ${a.status === "Selesai" ? "badge-green" : a.status === "Berjalan" ? "badge-blue" : "badge-amber"}">${esc(a.status)}</span></td>
                  <td style="display:flex;gap:6px;align-items:center">
                    ${canEditAgenda ? `
                      <button class="btn btn-outline btn-sm" data-cycle-agenda="${a.id}">Ubah Status</button>
                      <button class="icon-btn" data-del-agenda="${a.id}" title="Hapus">${ICONS.trash}</button>
                    ` : `<span class="muted">Lihat</span>`}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      ` : `<div class="empty-state">Belum ada agenda atau proker. Klik <strong>+ Tambah Agenda</strong> atau ketik <code>agenda ...</code> di Asisten Amra.</div>`}
    </section>
  `;
}

function exportLaporanCSV() {
  const list = state.laporanHarian || [];
  const headers = ["Tanggal", "Divisi", "Penulis", "Judul Kegiatan", "Capaian / Progres", "Kendala", "Rencana Besok"];
  const rows = list.map(l => [
    l.date || "",
    l.divisi || "",
    l.author || "",
    l.title || "",
    l.progress || "",
    l.issues || "",
    l.nextPlan || "",
  ]);
  downloadCSV(`laporan-harian-divisi-kkm39-${todayStr(0)}.csv`, headers, rows);
  toast("Rekap laporan harian divisi berhasil diunduh (CSV)!");
}

function renderLaporan() {
  const allReports = state.laporanHarian || [];
  const todayIso = todayStr(0);
  const recapDate = laporanRecapDate || todayIso;
  const reportsOnRecapDate = allReports.filter(l => l.date === recapDate);
  const todayCount = allReports.filter(l => l.date === todayIso).length;
  const uploadedDivsOnDate = new Set(reportsOnRecapDate.map(l => l.divisi).filter(Boolean));
  const filtered = laporanFilterDiv === "ALL"
    ? allReports
    : allReports.filter(l => l.divisi === laporanFilterDiv);

  return `
    <div class="stats-grid" style="margin-bottom:16px">
      <div class="stat-card">
        <div class="stat-label">Total Laporan</div>
        <div class="stat-value">${allReports.length}</div>
        <div class="stat-note">seluruh divisi</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Laporan Hari Ini</div>
        <div class="stat-value" style="color:var(--green)">${todayCount}</div>
        <div class="stat-note">${formatDate(todayIso)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Sudah Upload (${formatDate(recapDate)})</div>
        <div class="stat-value" style="color:var(--navy)">${uploadedDivsOnDate.size}/${DIVISIONS.length}</div>
        <div class="stat-note">${DIVISIONS.length - uploadedDivsOnDate.size} divisi belum upload</div>
      </div>
    </div>

    <section class="card" style="margin-bottom:16px">
      <div class="toolbar" style="margin-bottom:12px">
        <div>
          <h3 style="font-size:15px;font-weight:800;color:var(--navy)">Rekap Status Upload Harian</h3>
          <p style="font-size:12px;color:var(--muted)">Cek divisi mana saja yang sudah atau belum upload laporan pada tanggal terpilih. Klik divisi untuk melihat laporannya.</p>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <label for="laporanRecapDateInput" style="font-size:12px;font-weight:700;color:var(--navy)">Tanggal:</label>
          <input type="date" class="input" id="laporanRecapDateInput" value="${esc(recapDate)}" style="width:auto;padding:6px 10px" />
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:10px">
        ${DIVISIONS.map(d => {
          const divReports = reportsOnRecapDate.filter(l => l.divisi === d);
          const isDone = divReports.length > 0;
          const authors = [...new Set(divReports.map(l => l.author).filter(Boolean))].join(", ");
          return `
            <button type="button" data-laporan-div="${esc(d)}" style="text-align:left;cursor:pointer;padding:11px 12px;border-radius:12px;border:1px solid ${isDone ? "#a7f3d0" : "#fecaca"};background:${isDone ? "#ecfdf5" : "#fef2f2"};display:flex;flex-direction:column;gap:5px;transition:transform 0.12s">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <strong style="font-size:13px;color:var(--navy)">${esc(d)}</strong>
                <span class="badge ${isDone ? "badge-green" : "badge-red"}" style="font-size:10.5px">${isDone ? "Sudah" : "Belum"}</span>
              </div>
              <div style="font-size:11.5px;color:${isDone ? "#065f46" : "#991b1b"}">
                ${isDone ? `${divReports.length} laporan${authors ? ` · ${esc(authors)}` : ""}` : "Belum upload laporan"}
              </div>
            </button>
          `;
        }).join("")}
      </div>
    </section>

    <section class="card">
      <div class="toolbar">
        <div class="filter-group" style="flex-wrap:wrap">
          <button type="button" class="chip ${laporanFilterDiv === "ALL" ? "active" : ""}" data-laporan-div="ALL">Semua (${allReports.length})</button>
          ${currentUser?.divisi ? (() => {
            const d = currentUser.divisi;
            const cnt = allReports.filter(l => l.divisi === d).length;
            return `<button type="button" class="chip ${laporanFilterDiv === d ? "active" : ""}" data-laporan-div="${esc(d)}">${esc(d)}${cnt ? ` (${cnt})` : ""}</button>`;
          })() : ""}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-outline btn-sm" id="btnExportLaporanCSV">${ICONS.download} CSV</button>
          <button type="button" class="btn btn-navy btn-sm" id="btnAddLaporan">${ICONS.plus} Tulis Laporan (${esc(currentUser?.divisi || "Divisi")})</button>
        </div>
      </div>

      ${filtered.length ? `
        <div class="tx-list">
          ${filtered.map(l => {
            const canDel = Boolean(currentUser && (l.author === currentUser.name || l.divisi === currentUser.divisi));
            return `
              <div class="tx-row" style="align-items:flex-start">
                <div class="tx-info" style="flex:1">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
                    <span class="badge badge-navy">${esc(l.divisi)}</span>
                    <span class="badge badge-amber">${formatDate(l.date)}</span>
                    <span style="font-size:12px;color:var(--muted)">oleh <strong>${esc(l.author || "-")}</strong></span>
                  </div>
                  <div class="tx-desc" style="font-size:15px;font-weight:700;color:var(--navy);white-space:normal">${esc(l.title)}</div>
                  <div style="font-size:13px;color:var(--text);margin-top:6px;white-space:pre-wrap;line-height:1.55">${esc(l.progress)}</div>
                  ${l.issues ? `<div style="font-size:12.5px;color:#991b1b;background:#fef2f2;border:1px solid #fecaca;padding:6px 10px;border-radius:8px;margin-top:8px"><strong>Kendala:</strong> ${esc(l.issues)}</div>` : ""}
                  ${l.nextPlan ? `<div style="font-size:12.5px;color:#065f46;background:#ecfdf5;border:1px solid #a7f3d0;padding:6px 10px;border-radius:8px;margin-top:6px"><strong>Rencana Besok:</strong> ${esc(l.nextPlan)}</div>` : ""}
                </div>
                <div class="tx-right" style="display:flex;gap:6px;align-items:center">
                  <button type="button" class="btn btn-outline btn-sm" data-copy-laporan="${esc(l.id)}">${ICONS.copy} WA</button>
                  ${canDel ? `<button type="button" class="icon-btn" data-del-laporan="${esc(l.id)}" title="Hapus laporan">${ICONS.trash}</button>` : ""}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      ` : `<div class="empty-state">Belum ada laporan harian${laporanFilterDiv === "ALL" ? "" : ` untuk divisi <strong>${esc(laporanFilterDiv)}</strong>`}. Klik <strong>+ Tulis Laporan</strong> untuk mencatat progres hari ini!</div>`}
    </section>
  `;
}

function openAddLaporanModal() {
  const myDiv = currentUser?.divisi || "Acara";
  openModal(`Tulis Laporan Harian — ${myDiv}`, `
    <form id="laporanForm">
      <div class="form-grid">
        <div class="form-group">
          <label>Divisi (otomatis sesuai akun)</label>
          <input class="input" type="text" value="${esc(myDiv)}" disabled style="background:#f1f5f9;font-weight:700;color:var(--navy)" />
        </div>
        <div class="form-group">
          <label>Tanggal</label>
          <input class="input" type="date" name="date" value="${esc(laporanRecapDate || todayStr(0))}" required />
        </div>
      </div>
      <div class="form-group">
        <label>Judul / Fokus Hari Ini</label>
        <input class="input" name="title" placeholder="Contoh: Survei lokasi proker / Belanja logistik / Upload Reels" required />
      </div>
      <div class="form-group">
        <label>Detail Kegiatan &amp; Capaian</label>
        <textarea class="textarea" name="progress" rows="4" placeholder="Ceritakan apa saja yang sudah dikerjakan divisi hari ini..." required></textarea>
      </div>
      <div class="form-group">
        <label>Kendala (opsional)</label>
        <input class="input" name="issues" placeholder="Contoh: Hujan sore, perlu tambahan kabel roll..." />
      </div>
      <div class="form-group">
        <label>Rencana Besok (opsional)</label>
        <input class="input" name="nextPlan" placeholder="Contoh: Finalisasi poster dan konfirmasi ke Pak RT" />
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-navy">Simpan Laporan</button>
      </div>
    </form>
  `);
  document.getElementById("laporanForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    if (!Array.isArray(state.laporanHarian)) state.laporanHarian = [];
    const divVal = myDiv;
    state.laporanHarian.unshift({
      id: "lap-" + Date.now(),
      date: String(fd.get("date") || todayStr(0)),
      divisi: divVal,
      author: currentUser?.name || divVal,
      title: String(fd.get("title") || "").trim(),
      progress: String(fd.get("progress") || "").trim(),
      issues: String(fd.get("issues") || "").trim(),
      nextPlan: String(fd.get("nextPlan") || "").trim(),
      createdAt: new Date().toISOString(),
    });
    saveState();
    closeModal();
    render();
    toast(`Laporan harian divisi ${divVal} berhasil disimpan!`);
  });
}

function renderArtikel() {
  const list = state.articles || [];
  const canEdit = canPerm("manageArticles");
  return `
    <section class="hero-banner" style="padding:18px 22px;margin-bottom:16px">
      <div>
        <div class="hero-tag">📰 Publikasi Web · Halaman Utama</div>
        <h2 class="hero-title" style="font-size:20px">Manajemen Artikel Profil KKM-39</h2>
        <p class="hero-sub">Khusus <strong>Ketua, Wakil Ketua, &amp; Sekretaris</strong>. Artikel yang di-upload akan tampil di halaman utama profil publik (<code>index.html#artikel</code>).</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <a href="index.html#artikel" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.28);color:#fff">${ICONS.external} Lihat di Profil</a>
        ${canEdit ? `<button type="button" class="btn btn-gold btn-sm" id="btnAddArtikel">${ICONS.plus} Upload Artikel</button>` : ""}
      </div>
    </section>

    <section class="card">
      <div class="toolbar">
        <div>
          <h3 style="font-size:15px;font-weight:800;color:var(--navy)">Daftar Artikel (${list.length})</h3>
          <p style="font-size:12px;color:var(--muted)">Otomatis tersinkronisasi ke Google Sheets &amp; tampil di menu Artikel halaman utama.</p>
        </div>
      </div>

      ${list.length ? `
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px">
          ${list.map(ar => `
            <article style="border:1px solid var(--border);border-radius:14px;overflow:hidden;background:#fff;display:flex;flex-direction:column">
              ${ar.cover
                ? `<img src="${esc(ar.cover)}" alt="${esc(ar.title)}" style="width:100%;height:150px;object-fit:cover;display:block" />`
                : `<div style="width:100%;height:110px;background:linear-gradient(135deg,#0e2a47,#1098b0);display:flex;align-items:center;justify-content:center;color:#f6d55c;font-weight:800;font-size:13px;letter-spacing:0.06em">AMERTA BASWARA</div>`}
              <div style="padding:14px;display:flex;flex-direction:column;gap:8px;flex:1">
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                  <span class="badge badge-navy">${esc(ar.category || "Kegiatan")}</span>
                  <span class="badge badge-amber">${formatDate(ar.date)}</span>
                </div>
                <div style="font-size:15px;font-weight:800;color:var(--navy);line-height:1.35">${esc(ar.title)}</div>
                <div style="font-size:12.5px;color:var(--muted);line-height:1.5;flex:1">${esc(ar.excerpt || String(ar.content || "").slice(0, 120) + (String(ar.content || "").length > 120 ? "..." : ""))}</div>
                <div style="font-size:11.5px;color:var(--muted)">Oleh <strong>${esc(ar.author || "BPH")}</strong></div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;padding-top:6px;border-top:1px solid var(--border)">
                  <button type="button" class="btn btn-outline btn-sm" data-preview-artikel="${esc(ar.id)}">Baca</button>
                  ${canEdit ? `
                    <button type="button" class="btn btn-outline btn-sm" data-edit-artikel="${esc(ar.id)}">Edit</button>
                    <button type="button" class="icon-btn" data-del-artikel="${esc(ar.id)}" title="Hapus artikel" style="margin-left:auto">${ICONS.trash}</button>
                  ` : ""}
                </div>
              </div>
            </article>
          `).join("")}
        </div>
      ` : `<div class="empty-state">Belum ada artikel yang di-upload. Klik <strong>+ Upload Artikel</strong> untuk menerbitkan artikel pertama di halaman utama profil!</div>`}
    </section>
  `;
}

function openArtikelModal(existing) {
  if (!canPerm("manageArticles")) {
    toast("Hanya Ketua, Wakil Ketua, atau Sekretaris yang dapat mengelola artikel.");
    return;
  }
  const isEdit = Boolean(existing);
  const categories = ["Kegiatan", "Pengabdian", "Edukasi", "UMKM", "Opini", "Pengumuman"];
  openModal(isEdit ? "Edit Artikel Profil" : "Upload Artikel Baru", `
    <form id="artikelForm">
      <div class="form-group">
        <label>Judul Artikel</label>
        <input class="input" name="title" value="${esc(existing?.title || "")}" placeholder="Contoh: Sosialisasi PHBS Bersama Warga Dusun Barisan" required />
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>Kategori</label>
          <select class="select" name="category">
            ${categories.map(c => `<option value="${esc(c)}" ${(existing?.category || "Kegiatan") === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label>Tanggal Publikasi</label>
          <input class="input" type="date" name="date" value="${esc(existing?.date || todayStr(0))}" required />
        </div>
      </div>
      <div class="form-group">
        <label>Penulis</label>
        <input class="input" name="author" value="${esc(existing?.author || (currentUser ? `${currentUser.name} (${currentUser.divisi})` : "BPH"))}" required />
      </div>
      <div class="form-group">
        <label>Foto Sampul (URL atau Upload Gambar — opsional)</label>
        <input class="input" name="coverUrl" id="artikelCoverUrl" value="${esc(existing?.cover && !String(existing.cover).startsWith("data:") ? existing.cover : "")}" placeholder="https://... (opsional)" style="margin-bottom:6px" />
        <input class="input" type="file" accept="image/*" id="artikelCoverFile" />
        <div id="artikelCoverPreview" style="margin-top:8px">
          ${existing?.cover ? `<img src="${esc(existing.cover)}" style="max-height:140px;border-radius:10px;border:1px solid var(--border)" alt="Preview" />` : ""}
        </div>
      </div>
      <div class="form-group">
        <label>Ringkasan Singkat (opsional)</label>
        <input class="input" name="excerpt" value="${esc(existing?.excerpt || "")}" placeholder="1–2 kalimat pembuka yang tampil di kartu artikel..." />
      </div>
      <div class="form-group">
        <label>Isi Artikel</label>
        <textarea class="textarea" name="content" rows="7" placeholder="Tulis isi lengkap artikel di sini..." required>${esc(existing?.content || "")}</textarea>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-navy">${isEdit ? "Simpan Perubahan" : "Publikasikan Artikel"}</button>
      </div>
    </form>
  `);

  let coverData = existing?.cover || "";
  document.getElementById("artikelCoverFile")?.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    compressImage(file, dataUrl => {
      coverData = dataUrl;
      const wrap = document.getElementById("artikelCoverPreview");
      if (wrap) wrap.innerHTML = `<img src="${dataUrl}" style="max-height:140px;border-radius:10px;border:1px solid var(--border)" alt="Preview" />`;
    });
  });

  document.getElementById("artikelForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const coverUrl = String(fd.get("coverUrl") || "").trim();
    const finalCover = coverUrl || coverData || "";
    if (!Array.isArray(state.articles)) state.articles = [];
    const payload = {
      id: existing?.id || ("art-" + Date.now()),
      title: String(fd.get("title") || "").trim(),
      category: String(fd.get("category") || "Kegiatan"),
      date: String(fd.get("date") || todayStr(0)),
      author: String(fd.get("author") || "BPH").trim(),
      cover: finalCover,
      excerpt: String(fd.get("excerpt") || "").trim(),
      content: String(fd.get("content") || "").trim(),
      updatedAt: new Date().toISOString(),
    };
    if (isEdit) {
      state.articles = state.articles.map(x => x.id === existing.id ? payload : x);
    } else {
      state.articles.unshift(payload);
    }
    saveState();
    closeModal();
    render();
    toast(isEdit ? "Artikel berhasil diperbarui!" : "Artikel berhasil dipublikasikan ke halaman utama profil!");
  });
}

function renderPdd() {
  const canManage = canPerm("managePdd");
  const konten = state.pddContent || [];
  const aset = state.pddAssets || [];
  const reqs = state.pddRequests || [];
  const docs = state.pddDocs || [];
  const published = konten.filter(k => k.status === "Tayang").length;
  const openReqs = reqs.filter(r => r.status !== "Selesai").length;

  const statusBadge = s => {
    const map = {
      "Ide": "amber",
      "Take": "blue",
      "Editing": "blue",
      "Revisi": "red",
      "Tayang": "green",
      "Antre": "amber",
      "Dikerjakan": "blue",
      "Selesai": "green",
    };
    return `<span class="badge ${map[s] || "navy"}">${esc(s)}</span>`;
  };

  return `
    <section class="stats-grid" style="margin-bottom:16px">
      <div class="stat-card">
        <div class="stat-label">Total Konten</div>
        <div class="stat-value">${konten.length}</div>
        <div class="stat-note">${published} sudah tayang</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Dokumentasi Web</div>
        <div class="stat-value" style="color:var(--green)">${docs.length}</div>
        <div class="stat-note">tampil di profil publik</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Bank Aset &amp; Drive</div>
        <div class="stat-value">${aset.length}</div>
        <div class="stat-note">Link terpusat siap akses</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Request Desain Aktif</div>
        <div class="stat-value" style="color:var(--amber)">${openReqs}</div>
        <div class="stat-note">${reqs.length} total request · ${canManage ? "Editor PDD" : "Viewer"}</div>
      </div>
    </section>

    <div class="filter-group" style="margin:0 0 14px;flex-wrap:wrap">
      <button type="button" class="chip ${pddTab === "konten" ? "active" : ""}" data-pdd-tab="konten">📅 Kalender Konten (${konten.length})</button>
      <button type="button" class="chip ${pddTab === "dokumentasi" ? "active" : ""}" data-pdd-tab="dokumentasi">📸 Dokumentasi Web (${docs.length})</button>
      <button type="button" class="chip ${pddTab === "aset" ? "active" : ""}" data-pdd-tab="aset">🗂️ Bank Aset &amp; Drive (${aset.length})</button>
      <button type="button" class="chip ${pddTab === "request" ? "active" : ""}" data-pdd-tab="request">🎨 Request Desain (${openReqs})</button>
    </div>

    ${pddTab === "konten" ? `
      <section class="card">
        <div class="card-header">
          <div>
            <h3>Kalender Konten IG &amp; TikTok</h3>
            <p class="muted" style="font-size:12.5px">Track alur: Ide → Take → Editing → Revisi → Tayang.</p>
          </div>
          ${canManage ? `<button class="btn btn-navy btn-sm" id="btnAddKonten">${ICONS.plus}<span>Tambah Konten</span></button>` : ""}
        </div>
        ${konten.length ? `
          <div class="table-wrap">
            <table class="table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Judul Konten</th>
                  <th>Platform</th>
                  <th>PJ</th>
                  <th>Status</th>
                  <th>Link / Draft</th>
                  ${canManage ? "<th>Aksi</th>" : ""}
                </tr>
              </thead>
              <tbody>
                ${[...konten].sort((a, b) => (a.date || "").localeCompare(b.date || "")).map(k => `
                  <tr>
                    <td>${esc(k.date || "-")}</td>
                    <td><strong>${esc(k.title)}</strong>${k.note ? `<div class="muted" style="font-size:11.5px">${esc(k.note)}</div>` : ""}</td>
                    <td><span class="badge navy">${esc(k.platform)}</span></td>
                    <td>${esc(k.pj || "-")}</td>
                    <td>${canManage ? `<button class="icon-btn" style="width:auto;height:auto;padding:0" title="Klik untuk ganti status" data-cycle-konten="${k.id}">${statusBadge(k.status)}</button>` : statusBadge(k.status)}</td>
                    <td>${k.url ? `<a href="${esc(k.url)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Buka ${ICONS.external}</a>` : `<span class="muted">—</span>`}</td>
                    ${canManage ? `<td><button class="icon-btn" title="Hapus" data-del-konten="${k.id}">${ICONS.trash}</button></td>` : ""}
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        ` : `<div class="empty-state">Belum ada jadwal konten. ${canManage ? "Klik <strong>Tambah Konten</strong> untuk mulai merencanakan feed &amp; TikTok!" : "Tim PDD belum menambahkan jadwal konten."}</div>`}
      </section>
    ` : ""}

    ${pddTab === "aset" ? `
      <section class="card">
        <div class="card-header">
          <div>
            <h3>Bank Aset &amp; Link Google Drive</h3>
            <p class="muted" style="font-size:12.5px">Satu pintu buat folder dokumentasi, Canva, ID Card, logo, dan akun resmi.</p>
          </div>
          ${canManage ? `<button class="btn btn-navy btn-sm" id="btnAddAset">${ICONS.plus}<span>Tambah Link</span></button>` : ""}
        </div>
        <div class="roster-grid" style="margin-top:8px">
          ${aset.map(a => `
            <article class="member-card" style="text-align:left">
              <div class="member-card-body">
                <span class="badge navy" style="margin-bottom:8px">${esc(a.category || "Aset")}</span>
                <div class="member-name" style="font-size:15px">${esc(a.title)}</div>
                <p style="font-size:12px;color:var(--text-muted);margin:6px 0 12px">${esc(a.note || "")}</p>
                <div style="display:flex;gap:8px;align-items:center">
                  <a href="${esc(a.url)}" target="_blank" rel="noopener" class="btn btn-gold btn-sm" style="flex:1;text-decoration:none;justify-content:center">Buka Link ${ICONS.external}</a>
                  ${canManage ? `<button class="icon-btn" title="Hapus" data-del-aset="${esc(a.id)}">${ICONS.trash}</button>` : ""}
                </div>
              </div>
            </article>
          `).join("")}
        </div>
      </section>
    ` : ""}

    ${pddTab === "request" ? `
      <section class="card">
        <div class="card-header">
          <div>
            <h3>Antrean Request Desain &amp; Dokumentasi</h3>
            <p class="muted" style="font-size:12.5px">Semua divisi bisa ajukan request poster, sertifikat, banner, atau liputan ke tim PDD.</p>
          </div>
          <button class="btn btn-navy btn-sm" id="btnAddPddReq">${ICONS.plus}<span>Ajukan Request</span></button>
        </div>
        ${reqs.length ? `
          <div class="table-wrap">
            <table class="table">
              <thead>
                <tr>
                  <th>Deadline</th>
                  <th>Kebutuhan</th>
                  <th>Jenis</th>
                  <th>Pemohon</th>
                  <th>Status</th>
                  ${canManage ? "<th>Aksi</th>" : ""}
                </tr>
              </thead>
              <tbody>
                ${[...reqs].sort((a, b) => (a.deadline || "").localeCompare(b.deadline || "")).map(r => `
                  <tr>
                    <td>${esc(r.deadline || "-")}</td>
                    <td><strong>${esc(r.title)}</strong>${r.note ? `<div class="muted" style="font-size:11.5px">${esc(r.note)}</div>` : ""}</td>
                    <td><span class="badge navy">${esc(r.type)}</span></td>
                    <td>${esc(r.requester || "-")}</td>
                    <td>${canManage ? `<button class="icon-btn" style="width:auto;height:auto;padding:0" title="Klik untuk ganti status" data-cycle-req="${r.id}">${statusBadge(r.status)}</button>` : statusBadge(r.status)}</td>
                    ${canManage ? `<td><button class="icon-btn" title="Hapus" data-del-req="${r.id}">${ICONS.trash}</button></td>` : ""}
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        ` : `<div class="empty-state">Belum ada request desain masuk. Klik <strong>Ajukan Request</strong> untuk minta poster, banner, atau liputan ke PDD!</div>`}
      </section>
    ` : ""}

    ${pddTab === "dokumentasi" ? `
      <section class="card">
        <div class="card-header">
          <div>
            <h3>Dokumentasi Publik Website</h3>
            <p class="muted" style="font-size:12.5px">Upload foto dokumentasi beserta caption &amp; tanggal. Otomatis tampil di halaman utama profil (<code>index.html#dokumentasi</code>).</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <a href="index.html#dokumentasi" target="_blank" rel="noopener" class="btn btn-outline btn-sm">${ICONS.external} Lihat di Profil</a>
            ${canManage ? `<button class="btn btn-navy btn-sm" id="btnAddPddDoc">${ICONS.plus}<span>Upload Dokumentasi</span></button>` : ""}
          </div>
        </div>
        ${docs.length ? `
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px">
            ${docs.map(doc => `
              <article style="border:1px solid var(--border);border-radius:14px;overflow:hidden;background:#fff;display:flex;flex-direction:column">
                <img src="${esc(doc.image)}" alt="${esc(doc.caption || "Dokumentasi")}" style="width:100%;height:175px;object-fit:cover;display:block" />
                <div style="padding:12px;display:flex;flex-direction:column;gap:6px;flex:1">
                  <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                    <span class="badge badge-amber">${formatDate(doc.date)}</span>
                    <span style="font-size:11.5px;color:var(--muted)">oleh <strong>${esc(doc.uploader || "PDD")}</strong></span>
                  </div>
                  <div style="font-size:13px;color:var(--text);line-height:1.5;flex:1">${esc(doc.caption)}</div>
                  ${canManage ? `
                    <div style="display:flex;justify-content:flex-end;padding-top:6px;border-top:1px solid var(--border)">
                      <button type="button" class="icon-btn" data-del-doc="${esc(doc.id)}" title="Hapus dokumentasi">${ICONS.trash}</button>
                    </div>
                  ` : ""}
                </div>
              </article>
            `).join("")}
          </div>
        ` : `<div class="empty-state">Belum ada dokumentasi yang di-upload. ${canManage ? "Klik <strong>+ Upload Dokumentasi</strong> untuk mulai menampilkan galeri kegiatan di halaman profil!" : "Tim PDD belum meng-upload dokumentasi."}</div>`}
      </section>
    ` : ""}
  `;
}

function openAddPddDocModal() {
  if (!canPerm("managePdd")) {
    toast("Hanya divisi PDD, Ketua, atau Wakil Ketua yang dapat meng-upload dokumentasi.");
    return;
  }
  openModal("Upload Dokumentasi ke Profil Website", `
    <form id="formAddPddDoc">
      <div class="form-group">
        <label>Foto Dokumentasi (Upload File atau URL)</label>
        <input class="input" type="file" accept="image/*" id="pddDocFile" style="margin-bottom:6px" />
        <input class="input" name="imageUrl" placeholder="Atau tempel URL gambar (https://...)" />
        <div id="pddDocPreview" style="margin-top:8px"></div>
      </div>
      <div class="form-group">
        <label>Tanggal Upload</label>
        <input class="input" type="date" name="date" value="${todayStr(0)}" required />
      </div>
      <div class="form-group">
        <label>Caption Dokumentasi</label>
        <textarea class="textarea" name="caption" rows="3" placeholder="Tulis caption kegiatan, lokasi, atau momen yang diabadikan..." required></textarea>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-navy">Upload &amp; Tampilkan di Profil</button>
      </div>
    </form>
  `);

  let imageData = "";
  document.getElementById("pddDocFile")?.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    compressImage(file, dataUrl => {
      imageData = dataUrl;
      const wrap = document.getElementById("pddDocPreview");
      if (wrap) wrap.innerHTML = `<img src="${dataUrl}" style="max-height:160px;border-radius:10px;border:1px solid var(--border)" alt="Preview" />`;
    });
  });

  document.getElementById("formAddPddDoc")?.addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const urlVal = String(fd.get("imageUrl") || "").trim();
    const finalImg = urlVal || imageData;
    if (!finalImg) {
      toast("Pilih file foto atau isi URL gambar terlebih dahulu!");
      return;
    }
    if (!Array.isArray(state.pddDocs)) state.pddDocs = [];
    state.pddDocs.unshift({
      id: "doc-" + Date.now(),
      image: finalImg,
      caption: String(fd.get("caption") || "").trim(),
      date: String(fd.get("date") || todayStr(0)),
      uploader: currentUser ? `${currentUser.name} (${currentUser.divisi})` : "PDD",
      createdAt: new Date().toISOString(),
    });
    saveState();
    closeModal();
    render();
    toast("Dokumentasi berhasil di-upload ke halaman utama profil!");
  });
}

function openAddKontenModal() {
  openModal("Tambah Jadwal Konten", `
    <form id="formAddKonten">
      <div class="form-group">
        <label>Judul Konten</label>
        <input class="input" name="title" placeholder="Contoh: Reels Pembukaan KKM Dusun Barisan" required />
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Platform</label>
          <select class="select" name="platform">
            <option>Instagram Feed</option>
            <option>Instagram Reels</option>
            <option>Instagram Story</option>
            <option>TikTok</option>
            <option>YouTube</option>
          </select>
        </div>
        <div class="form-group">
          <label>Target Tayang</label>
          <input class="input" type="date" name="date" value="${todayStr(0)}" required />
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>PJ</label>
          <select class="select" name="pj">
            <option value="Maura">Maura</option>
            <option value="Mela">Mela</option>
            <option value="Elsa">Elsa</option>
            <option value="Tim PDD">Tim PDD</option>
          </select>
        </div>
        <div class="form-group">
          <label>Status Awal</label>
          <select class="select" name="status">
            <option>Ide</option>
            <option>Take</option>
            <option>Editing</option>
            <option>Revisi</option>
            <option>Tayang</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label>Link Draft / Canva / Drive (opsional)</label>
        <input class="input" type="url" name="url" placeholder="https://..." />
      </div>
      <div class="form-group">
        <label>Catatan / Caption singkat (opsional)</label>
        <input class="input" name="note" placeholder="Konsep, audio, atau pengingat..." />
      </div>
      <button class="btn btn-navy" type="submit" style="width:100%">Simpan Konten</button>
    </form>
  `);
  document.getElementById("formAddKonten")?.addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.pddContent.push({
      id: Date.now(),
      title: String(fd.get("title") || "").trim(),
      platform: String(fd.get("platform") || "Instagram Feed"),
      date: String(fd.get("date") || todayStr(0)),
      pj: String(fd.get("pj") || "Tim PDD"),
      status: String(fd.get("status") || "Ide"),
      url: String(fd.get("url") || "").trim(),
      note: String(fd.get("note") || "").trim(),
    });
    saveState();
    closeModal();
    render();
    toast("Jadwal konten ditambahkan!");
  });
}

function openAddAsetModal() {
  openModal("Tambah Link Bank Aset", `
    <form id="formAddAset">
      <div class="form-group">
        <label>Nama Aset / Folder</label>
        <input class="input" name="title" placeholder="Contoh: Dokumentasi Hari 1–7" required />
      </div>
      <div class="form-group">
        <label>Kategori</label>
        <select class="select" name="category">
          <option>Google Drive</option>
          <option>Canva</option>
          <option>Sosial Media</option>
          <option>Dokumentasi</option>
          <option>Template</option>
        </select>
      </div>
      <div class="form-group">
        <label>URL Link</label>
        <input class="input" type="url" name="url" placeholder="https://drive.google.com/..." required />
      </div>
      <div class="form-group">
        <label>Keterangan singkat (opsional)</label>
        <input class="input" name="note" placeholder="Isi folder atau catatan penggunaan..." />
      </div>
      <button class="btn btn-navy" type="submit" style="width:100%">Simpan Link</button>
    </form>
  `);
  document.getElementById("formAddAset")?.addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.pddAssets.push({
      id: "aset-" + Date.now(),
      title: String(fd.get("title") || "").trim(),
      category: String(fd.get("category") || "Google Drive"),
      url: String(fd.get("url") || "").trim(),
      note: String(fd.get("note") || "").trim(),
    });
    saveState();
    closeModal();
    render();
    toast("Link aset berhasil ditambahkan!");
  });
}

function openAddPddReqModal() {
  openModal("Ajukan Request ke Divisi PDD", `
    <form id="formAddPddReq">
      <div class="form-group">
        <label>Judul / Kebutuhan</label>
        <input class="input" name="title" placeholder="Contoh: Poster Sosialisasi PHBS" required />
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Jenis</label>
          <select class="select" name="type">
            <option>Poster</option>
            <option>Feed / Story IG</option>
            <option>Video / Reels</option>
            <option>Banner / MMT</option>
            <option>Sertifikat</option>
            <option>Liputan / Foto</option>
          </select>
        </div>
        <div class="form-group">
          <label>Deadline</label>
          <input class="input" type="date" name="deadline" value="${todayStr(2)}" required />
        </div>
      </div>
      <div class="form-group">
        <label>Detail / Teks Wajib</label>
        <textarea class="textarea" name="note" rows="3" placeholder="Ukuran, tanggal acara, teks yang wajib muncul, referensi..."></textarea>
      </div>
      <button class="btn btn-navy" type="submit" style="width:100%">Kirim Request</button>
    </form>
  `);
  document.getElementById("formAddPddReq")?.addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.pddRequests.push({
      id: Date.now(),
      title: String(fd.get("title") || "").trim(),
      type: String(fd.get("type") || "Poster"),
      deadline: String(fd.get("deadline") || todayStr(2)),
      requester: currentUser ? `${currentUser.name} (${currentUser.divisi})` : "Anggota",
      note: String(fd.get("note") || "").trim(),
      status: "Antre",
    });
    saveState();
    closeModal();
    render();
    toast("Request desain berhasil dikirim ke PDD!");
  });
}

function renderAmra() {
  return `
    <div class="chat-shell">
      <div class="chat-header">
        <div class="chat-profile">
          <div class="amra-avatar">✦</div>
          <div>
            <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:15px">${esc(state.settings.botName || "Amra")} · Anggota ke-15</div>
            <div style="font-size:11.5px;color:rgba(255,255,255,0.75)">Online 24/7 · Kas, Pinjaman &amp; Rekap Otomatis</div>
          </div>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <button class="btn btn-outline btn-sm" id="btnChatClear" title="Bersihkan Riwayat Chat" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.28);color:#fff">${ICONS.trash}<span>Hapus Chat</span></button>
          <button class="btn btn-gold btn-sm" id="btnChatRekap">Rekap 21:00</button>
        </div>
      </div>

      <div class="chat-messages" id="chatMessages">
        ${state.chatLog.map(m => `
          <div class="bubble ${m.role}">
            ${esc(m.text).replace(/\*(.*?)\*/g, "<strong>$1</strong>").replace(/`(.*?)`/g, "<code style='background:rgba(0,0,0,0.08);padding:1px 5px;border-radius:5px;font-size:12px'>$1</code>")}
            <div class="bubble-time">${esc(m.time || "")}</div>
          </div>
        `).join("")}
      </div>

      <div class="chat-suggestions">
        <button class="chip" data-suggest="keluar 35k beli galon posko">keluar 35k beli galon</button>
        <button class="chip" data-suggest="masuk 50rb iuran kas alfan">masuk 50rb iuran</button>
        <button class="chip" data-suggest="talangin 25k fristya beli lakban">talangin 25k lakban</button>
        <button class="chip" data-suggest="pinjam 2 tenda dari karang taruna">pinjam tenda</button>
        <button class="chip" data-suggest="rekap">rekap</button>
      </div>

      <form class="chat-input-bar" id="chatForm">
        <input class="input" id="chatInput" type="text" placeholder="Ketik santai: keluar 35k beli bumbu + tempe..." autocomplete="off" />
        <button class="btn btn-navy" type="submit">${ICONS.send}</button>
      </form>
    </div>
  `;
}

function renderAnggota() {
  return `
    <section class="hero-banner" style="padding:18px 22px">
      <div>
        <div class="hero-tag">✦ Roster Tim · KKM-39</div>
        <h2 class="hero-title" style="font-size:20px">Bukan 14 Orang... Tapi <span>15!</span></h2>
        <p class="hero-sub">IG: @${esc(AMERTA_CONFIG.instagram)} · TikTok: @${esc(AMERTA_CONFIG.tiktok)} · ${esc(AMERTA_CONFIG.email)}</p>
      </div>
    </section>

    <section class="roster-grid roster-scroll">
      ${state.members.map(m => {
        const photoSrc = getMemberPhoto(m);
        return `
        <article class="member-card">
          <div class="member-card-top" style="align-items:center;gap:12px">
            ${photoSrc ? `
              <div class="chibi-avatar-wrap">
                <div class="chibi-avatar-crop">
                  <img class="chibi-avatar-img real-face-crop" src="${esc(photoSrc)}" alt="Foto ${esc(m.name)}" loading="lazy" />
                </div>
              </div>
            ` : `<div class="member-avatar">${initials(m.name)}</div>`}
            <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:4px">
              <div style="font-size:16px;font-weight:800;color:#fff;line-height:1.2;word-break:break-word">${esc(m.name)}</div>
              <span class="member-num" style="align-self:flex-start">#${String(m.id).padStart(2, "0")}</span>
            </div>
          </div>
          <div class="member-card-body">
            <div class="member-div">${esc(m.divisi)}</div>
            <div style="font-size:11px;color:var(--text-muted);margin-top:4px">${esc(m.prodi)}</div>
            <button class="btn btn-outline btn-sm" style="margin-top:12px;width:100%" data-edit-member="${m.id}">Edit Divisi</button>
          </div>
        </article>
      `;
      }).join("")}

      <article class="member-card special">
        <div class="member-card-top" style="align-items:center;gap:12px">
          <div class="chibi-avatar-wrap" style="width:68px;height:68px;background:#fffdf5">
            <div class="chibi-avatar-crop" style="background:#fffdf5">
              <img class="chibi-avatar-img" src="assets/amra-mascot.jpg" alt="Maskot Amra" loading="lazy" />
            </div>
          </div>
          <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:4px">
            <div style="font-size:16px;font-weight:800;color:#fff;line-height:1.2">${esc(state.settings.botName || "Amra")}</div>
            <span class="member-num" style="align-self:flex-start">#15 · AI</span>
          </div>
        </div>
        <div class="member-card-body">
          <div class="member-div" style="color:#8c7000">Asisten Kas &amp; Perlengkapan</div>
          <div style="font-size:11px;color:var(--text-muted);margin-top:4px">Aktif 24/7 · Jatah makan Rp0</div>
          <button class="btn btn-gold btn-sm" style="margin-top:12px;width:100%" data-goto="amra">Ajak Chat</button>
        </div>
      </article>
    </section>
  `;
}

function renderSettings() {
  const prof = currentUser ? getRoleProfile(currentUser.divisi) : ROLE_PROFILES["PDD"];
  return `
    ${currentUser ? `
      <section class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Akun Saya — ${esc(currentUser.name)}</div>
            <div class="card-sub">${esc(prof.group)} · ${esc(currentUser.divisi)} · ${esc(currentUser.prodi)}</div>
          </div>
          <button class="btn btn-danger btn-sm" id="btnSettingsLogout">${ICONS.logout} Ganti Akun</button>
        </div>
        <form id="changePinForm" style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap">
          <div class="form-group" style="margin-bottom:0;min-width:190px">
            <label for="newPinInput">Ganti PIN Login (4–6 digit)</label>
            <input class="input" id="newPinInput" type="password" inputmode="numeric" minlength="4" maxlength="6" placeholder="PIN baru" required />
          </div>
          <button class="btn btn-navy btn-sm" type="submit">Simpan PIN Baru</button>
        </form>
      </section>
    ` : ""}

    <section class="card">
      <div class="card-header">
        <div>
          <div class="card-title">Sinkronisasi Google Sheets (Database Cloud Gratis)</div>
          <div class="card-sub">Biar ke-14 anggota bisa buka data yang sama secara online 24 jam lewat Vercel.</div>
        </div>
        <span class="badge ${state.settings.sheetsUrl ? "badge-green" : "badge-amber"}">
          ${state.settings.sheetsUrl ? "Terhubung" : "Mode Lokal"}
        </span>
      </div>

      <div class="form-group">
        <label for="sheetsUrlInput">URL Web App Google Apps Script</label>
        <input class="input" id="sheetsUrlInput" type="url" placeholder="https://script.google.com/macros/s/.../exec" value="${esc(state.settings.sheetsUrl)}" />
      </div>

      <div class="form-group">
        <label for="botNameInput">Nama Asisten (Anggota ke-15)</label>
        <input class="input" id="botNameInput" type="text" value="${esc(state.settings.botName || "Amra")}" style="max-width:260px" />
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        <button class="btn btn-navy btn-sm" id="btnSaveSettings">Simpan Pengaturan</button>
        <button class="btn btn-gold btn-sm" id="btnPushSheets">Push ke Sheets</button>
        <button class="btn btn-outline btn-sm" id="btnPullSheets">Tarik dari Sheets</button>
      </div>

      ${state.settings.lastSync ? `<p class="card-sub" style="margin-top:10px">Sinkronisasi terakhir: ${new Date(state.settings.lastSync).toLocaleString("id-ID")}</p>` : ""}

      <hr style="border:none;border-top:1px solid var(--border);margin:20px 0" />

      <div class="card-title" style="font-size:14.5px;margin-bottom:8px">Cara Sambung ke Google Sheets (3 Menit)</div>
      <ol style="font-size:13px;color:var(--text-muted);padding-left:18px;display:flex;flex-direction:column;gap:5px">
        <li>Buat Google Spreadsheet baru di akun <strong>${esc(AMERTA_CONFIG.email)}</strong>.</li>
        <li>Klik menu <strong>Extensions → Apps Script</strong>, lalu tempel isi file <code>google-apps-script/Code.gs</code>.</li>
        <li>Klik <strong>Deploy → New deployment → Web app</strong> (Execute as: <em>Me</em>, Who has access: <em>Anyone</em>).</li>
        <li>Copy URL Web App yang muncul, paste ke kolom di atas, lalu klik <strong>Simpan &amp; Push ke Sheets</strong>.</li>
      </ol>
    </section>

    <section class="card">
      <div class="card-title" style="margin-bottom:6px">Backup &amp; Reset Data</div>
      <p class="card-sub" style="margin-bottom:14px">Simpan cadangan file JSON atau kembalikan ke data contoh awal.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-outline btn-sm" id="btnExportJson">${ICONS.download} Download Backup JSON</button>
        <label class="btn btn-outline btn-sm" style="cursor:pointer">
          Import Backup JSON
          <input type="file" id="importJsonInput" accept="application/json" hidden />
        </label>
        <button class="btn btn-danger btn-sm" id="btnResetDemo">Reset Data Demo</button>
      </div>
    </section>
  `;
}

/* =========================================================================
   Event Binding
   ========================================================================= */
function bindViewEvents() {
  document.querySelectorAll("[data-goto]").forEach(el => {
    el.addEventListener("click", () => setView(el.dataset.goto));
  });

  // Dashboard
  document.getElementById("dashAddTx")?.addEventListener("click", openAddTxModal);

  // Kas
  document.querySelectorAll("[data-tx-filter]").forEach(btn => {
    btn.addEventListener("click", () => { txFilter = btn.dataset.txFilter; render(); });
  });
  document.getElementById("txSearchInput")?.addEventListener("input", e => {
    txSearch = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const inp = document.getElementById("txSearchInput");
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  });
  document.getElementById("btnAddTx")?.addEventListener("click", openAddTxModal);
  document.getElementById("btnExportCsv")?.addEventListener("click", exportTransactionsCSV);
  document.querySelectorAll("[data-del-tx]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!canPerm("manageKas")) {
        toast("Hanya Bendahara / Ketua / Wakil yang bisa menghapus transaksi kas.");
        return;
      }
      if (!confirm("Hapus transaksi ini?")) return;
      state.transactions = state.transactions.filter(t => t.id !== btn.dataset.delTx);
      saveState();
      render();
      toast("Transaksi dihapus.");
    });
  });
  document.querySelectorAll("[data-view-receipt]").forEach(btn => {
    btn.addEventListener("click", () => {
      const tx = state.transactions.find(t => t.id === btn.dataset.viewReceipt);
      if (tx?.receipt) {
        openModal(`Struk — ${tx.description}`, `<img src="${tx.receipt}" class="receipt-preview" style="max-height:70vh;width:100%" alt="Struk" />`);
      }
    });
  });

  // Iuran
  document.querySelectorAll("[data-pool-id]").forEach(btn => {
    btn.addEventListener("click", () => { activePoolId = btn.dataset.poolId; render(); });
  });
  document.querySelectorAll("[data-toggle-iuran]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!canPerm("manageIuran") && !canPerm("manageKas")) {
        toast("Hanya Bendahara / Ketua / Wakil yang bisa mengubah status lunas iuran.");
        return;
      }
      const id = Number(btn.dataset.toggleIuran);
      const pool = state.iuranPools.find(p => p.id === activePoolId);
      if (!pool) return;
      if (pool.paidMemberIds.includes(id)) {
        pool.paidMemberIds = pool.paidMemberIds.filter(x => x !== id);
      } else {
        pool.paidMemberIds.push(id);
      }
      saveState();
      render();
    });
  });
  document.getElementById("btnAddPool")?.addEventListener("click", openAddPoolModal);

  // Perlengkapan
  document.querySelectorAll("[data-ptab]").forEach(btn => {
    btn.addEventListener("click", () => { perlengkapanTab = btn.dataset.ptab; render(); });
  });
  document.getElementById("btnAddInv")?.addEventListener("click", openAddInvModal);
  document.getElementById("btnAddLoan")?.addEventListener("click", openAddLoanModal);
  document.getElementById("btnAddTalangan")?.addEventListener("click", openAddTalanganModal);

  document.querySelectorAll("[data-del-inv]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!canPerm("managePerlengkapan")) { toast("Hanya Perlengkapan / Ketua / Wakil yang bisa menghapus barang."); return; }
      state.inventory = state.inventory.filter(i => i.id !== btn.dataset.delInv);
      saveState(); render(); toast("Barang dihapus.");
    });
  });
  document.querySelectorAll("[data-del-loan]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!canPerm("managePerlengkapan")) { toast("Hanya Perlengkapan / Ketua / Wakil yang bisa menghapus data pinjaman."); return; }
      state.loans = state.loans.filter(l => l.id !== btn.dataset.delLoan);
      saveState(); render(); toast("Data pinjaman dihapus.");
    });
  });
  document.querySelectorAll("[data-toggle-loan]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!canPerm("managePerlengkapan")) { toast("Hanya Perlengkapan / Ketua / Wakil yang bisa mengubah status pinjaman."); return; }
      const loan = state.loans.find(l => l.id === btn.dataset.toggleLoan);
      if (!loan) return;
      loan.status = loan.status === "Kembali" ? "Dipinjam" : "Kembali";
      saveState(); render(); toast(`Status diubah menjadi ${loan.status}.`);
    });
  });
  document.querySelectorAll("[data-del-tal]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!canPerm("managePerlengkapan") && !canPerm("manageKas")) { toast("Hanya Perlengkapan / Bendahara / Ketua / Wakil yang bisa menghapus talangan."); return; }
      state.talangan = state.talangan.filter(t => t.id !== btn.dataset.delTal);
      saveState(); render(); toast("Talangan dihapus.");
    });
  });
  document.querySelectorAll("[data-reimburse]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!canPerm("manageKas")) { toast("Hanya Bendahara / Ketua / Wakil yang bisa mencairkan reimburse ke Kas."); return; }
      const tal = state.talangan.find(t => t.id === btn.dataset.reimburse);
      if (!tal) return;
      tal.status = "Lunas";
      state.transactions.unshift({
        id: "tx-" + Date.now(),
        date: todayStr(0),
        type: "out",
        category: "Reimburse Talangan",
        amount: Number(tal.amount),
        description: `Ganti talangan ${tal.person}: ${tal.description}`,
        pic: tal.person,
        source: "Kas",
        receipt: "",
      });
      saveState();
      render();
      toast(`Talangan ${tal.person} lunas & otomatis masuk pengeluaran kas!`);
    });
  });

  // Notulen & Agenda
  document.querySelectorAll("[data-ntab]").forEach(btn => {
    btn.addEventListener("click", () => { notulenTab = btn.dataset.ntab; render(); });
  });
  document.getElementById("btnAddNotulen")?.addEventListener("click", openAddNotulenModal);
  document.getElementById("btnAddAgenda")?.addEventListener("click", openAddAgendaModal);
  document.getElementById("btnAddLaporan")?.addEventListener("click", openAddLaporanModal);
  document.getElementById("btnExportLaporanCSV")?.addEventListener("click", exportLaporanCSV);
  document.getElementById("laporanRecapDateInput")?.addEventListener("change", e => {
    if (!e.target.value) return;
    laporanRecapDate = e.target.value;
    render();
  });
  document.querySelectorAll("[data-laporan-div]").forEach(btn => {
    btn.addEventListener("click", () => {
      laporanFilterDiv = btn.dataset.laporanDiv;
      render();
    });
  });
  document.querySelectorAll("[data-copy-laporan]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const l = (state.laporanHarian || []).find(x => x.id === btn.dataset.copyLaporan);
      if (!l) return;
      const text = `*LAPORAN HARIAN DIVISI ${String(l.divisi || "").toUpperCase()}*\n📅 ${formatDate(l.date)} · PJ: ${l.author || "-"}\n\n*${l.title}*\n${l.progress}\n${l.issues ? `\n⚠️ Kendala: ${l.issues}` : ""}${l.nextPlan ? `\n➡️ Rencana Besok: ${l.nextPlan}` : ""}\n\n_KKM-39 Amerta Baswara_`;
      try { await navigator.clipboard.writeText(text); toast("Laporan harian berhasil disalin untuk WA!"); }
      catch { openModal("Laporan Harian WA", `<textarea class="textarea" rows="8" readonly>${esc(text)}</textarea>`); }
    });
  });
  document.querySelectorAll("[data-del-laporan]").forEach(btn => {
    btn.addEventListener("click", () => {
      const l = (state.laporanHarian || []).find(x => x.id === btn.dataset.delLaporan);
      if (!l) return;
      const isOwner = currentUser && (l.author === currentUser.name || l.divisi === currentUser.divisi);
      if (!isOwner) { toast("Kamu hanya dapat menghapus laporan harian divisimu sendiri."); return; }
      if (!confirm(`Hapus laporan "${l.title}"?`)) return;
      state.laporanHarian = (state.laporanHarian || []).filter(x => x.id !== btn.dataset.delLaporan);
      saveState(); render(); toast("Laporan harian dihapus.");
    });
  });
  document.getElementById("btnAddArtikel")?.addEventListener("click", () => openArtikelModal(null));
  document.querySelectorAll("[data-edit-artikel]").forEach(btn => {
    btn.addEventListener("click", () => {
      const ar = (state.articles || []).find(x => x.id === btn.dataset.editArtikel);
      if (ar) openArtikelModal(ar);
    });
  });
  document.querySelectorAll("[data-preview-artikel]").forEach(btn => {
    btn.addEventListener("click", () => {
      const ar = (state.articles || []).find(x => x.id === btn.dataset.previewArtikel);
      if (!ar) return;
      openModal(ar.title, `
        ${ar.cover ? `<img src="${esc(ar.cover)}" alt="${esc(ar.title)}" style="width:100%;max-height:240px;object-fit:cover;border-radius:12px;margin-bottom:12px" />` : ""}
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <span class="badge badge-navy">${esc(ar.category || "Kegiatan")}</span>
          <span class="badge badge-amber">${formatDate(ar.date)}</span>
          <span class="badge badge-green">Oleh: ${esc(ar.author || "BPH")}</span>
        </div>
        ${ar.excerpt ? `<p style="font-size:13.5px;font-weight:600;color:var(--navy);margin-bottom:10px">${esc(ar.excerpt)}</p>` : ""}
        <div style="font-size:13.5px;line-height:1.7;color:var(--text);white-space:pre-wrap">${esc(ar.content)}</div>
      `);
    });
  });
  document.querySelectorAll("[data-del-artikel]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!canPerm("manageArticles")) { toast("Hanya Ketua, Wakil Ketua, atau Sekretaris yang dapat menghapus artikel."); return; }
      const ar = (state.articles || []).find(x => x.id === btn.dataset.delArtikel);
      if (!ar || !confirm(`Hapus artikel "${ar.title}" dari halaman utama profil?`)) return;
      state.articles = (state.articles || []).filter(x => x.id !== btn.dataset.delArtikel);
      saveState(); render(); toast("Artikel dihapus.");
    });
  });
  document.querySelectorAll("[data-del-notulen]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!canPerm("manageNotulen")) { toast("Hanya Sekretaris / Ketua / Wakil yang bisa menghapus notulen."); return; }
      state.notulen = (state.notulen || []).filter(n => n.id !== btn.dataset.delNotulen);
      saveState(); render(); toast("Notulen dihapus.");
    });
  });
  document.querySelectorAll("[data-copy-notulen]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const n = (state.notulen || []).find(x => x.id === btn.dataset.copyNotulen);
      if (!n) return;
      const text = `*NOTULEN RAPAT — KKM-39 AMERTA BASWARA*\n*${n.title}*\nTanggal: ${formatDate(n.date)}\nLokasi: ${n.location || "Posko"}\nHadir: ${n.attendees || "-"}\n\n${n.summary}`;
      try { await navigator.clipboard.writeText(text); toast("Notulen berhasil disalin untuk grup WA!"); }
      catch { openModal("Notulen WA (Copy Manual)", `<textarea class="textarea" rows="10" readonly>${esc(text)}</textarea>`); }
    });
  });
  document.querySelectorAll("[data-del-agenda]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!canPerm("manageAgenda")) { toast("Hanya Ketua / Wakil / Sekretaris / Humas / Acara yang bisa menghapus agenda."); return; }
      state.agenda = (state.agenda || []).filter(a => a.id !== btn.dataset.delAgenda);
      saveState(); render(); toast("Agenda dihapus.");
    });
  });
  document.querySelectorAll("[data-cycle-agenda]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!canPerm("manageAgenda")) { toast("Hanya Ketua / Wakil / Sekretaris / Humas / Acara yang bisa mengubah status agenda."); return; }
      const a = (state.agenda || []).find(x => x.id === btn.dataset.cycleAgenda);
      if (!a) return;
      const order = ["Rencana", "Berjalan", "Selesai"];
      a.status = order[(order.indexOf(a.status) + 1) % order.length];
      saveState(); render(); toast(`Status diubah menjadi ${a.status}.`);
    });
  });

  // Absensi Harian (2 jenis: Sholat & Mengaji / Kegiatan + tombol Save eksplisit)
  function saveCurrentAbsenDraft() {
    if (!canPerm("manageNotulen")) {
      toast("Hanya Sekretaris / Ketua / Wakil yang bisa menyimpan absensi.");
      return;
    }
    if (!absenDraft) return;
    const d = absenDraft.date || getAbsenDateOf(absenDate, absenDraft);
    const cat = getAbsenCategoryOf(absenDraft);
    const title = (absenDraft.title || "").trim() || getAbsenCategoryLabel(cat);
    if (!state.absensi || typeof state.absensi !== "object") state.absensi = {};
    state.absensi[absenDate] = {
      date: d,
      category: cat,
      title,
      records: absenDraft.records || {},
      updatedAt: new Date().toISOString(),
    };
    absenDirty = false;
    absenDraft = null;
    absenViewMode = "list";
    saveState();
    render();
    toast(`Absensi "${title}" (${formatDate(d)}) berhasil disimpan & disinkronkan!`);
  }

  document.querySelectorAll("[data-absen-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      absenFilterType = btn.dataset.absenFilter;
      render();
    });
  });

  document.getElementById("btnNewAbsen")?.addEventListener("click", () => {
    if (!canPerm("manageNotulen")) { toast("Hanya Sekretaris / Ketua / Wakil yang bisa membuat absen baru."); return; }
    openModal("Buat Sesi Absen Baru", `
      <form id="newAbsenForm">
        <div class="form-group">
          <label>Jenis Absen</label>
          <select class="select" name="category" id="newAbsenCategory">
            <option value="harian">Absen Harian</option>
            <option value="sholat_mengaji">Sholat &amp; Mengaji</option>
            <option value="haid">Absen Haid</option>
            <option value="kegiatan">Kegiatan</option>
          </select>
        </div>
        <div class="form-group">
          <label>Tanggal</label>
          <input class="input" type="date" name="date" value="${todayStr(0)}" required />
        </div>
        <div class="form-group">
          <label id="newAbsenTitleLabel">Keterangan Harian</label>
          <input class="input" type="text" name="title" id="newAbsenTitleInput" placeholder="Contoh: Absen Harian Posko" value="Absen Harian Posko" required autofocus />
          <div id="newAbsenQuickWrap" style="display:none;gap:6px;flex-wrap:wrap;margin-top:8px">
            <button type="button" class="chip" data-quick-title="Sholat Subuh & Tadarus">Subuh &amp; Tadarus</button>
            <button type="button" class="chip" data-quick-title="Sholat Maghrib & Mengaji">Maghrib &amp; Mengaji</button>
            <button type="button" class="chip" data-quick-title="Sholat Berjamaah & Mengaji">Sholat &amp; Mengaji</button>
          </div>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px">
          <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
          <button type="submit" class="btn btn-navy">Buat &amp; Mulai Absen</button>
        </div>
      </form>
    `);
    const catEl = document.getElementById("newAbsenCategory");
    const lblEl = document.getElementById("newAbsenTitleLabel");
    const inpEl = document.getElementById("newAbsenTitleInput");
    const quickEl = document.getElementById("newAbsenQuickWrap");
    catEl?.addEventListener("change", () => {
      const val = catEl.value;
      const isSholat = val === "sholat_mengaji";
      const isHaid = val === "haid";
      const isHarian = val === "harian";
      lblEl.textContent = isSholat ? "Keterangan Waktu / Jadwal" : isHaid ? "Keterangan Absen Haid" : isHarian ? "Keterangan Harian" : "Nama Kegiatan";
      inpEl.placeholder = isSholat ? "Contoh: Sholat Subuh & Tadarus" : isHaid ? "Contoh: Absen Haid" : isHarian ? "Contoh: Absen Harian Posko" : "Contoh: Rapat Proker / Sosialisasi PHBS";
      quickEl.style.display = isSholat ? "flex" : "none";
      inpEl.value = isHarian ? "Absen Harian Posko" : isHaid ? "Absen Haid" : "";
      inpEl.focus();
    });
    document.querySelectorAll("[data-quick-title]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (inpEl) inpEl.value = btn.dataset.quickTitle;
      });
    });
    document.getElementById("newAbsenForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const rawCategory = String(fd.get("category") || "kegiatan");
      const d = String(fd.get("date") || todayStr(0));
      const title = String(fd.get("title") || "").trim() || getAbsenCategoryLabel(rawCategory);
      const category = isHaidTitle(title) ? "haid" : (isSholatMengajiTitle(title) ? "sholat_mengaji" : rawCategory);
      const sessionKey = `${d}_${Date.now()}`;
      absenDate = sessionKey;
      absenDraft = {
        date: d,
        category,
        title,
        records: {},
        updatedAt: new Date().toISOString(),
      };
      absenDirty = true;
      absenViewMode = "detail";
      closeModal();
      render();
      toast(`Draft "${title}" siap diisi. Klik Save Absen setelah selesai!`);
    });
  });

  document.getElementById("btnSaveAbsenTop")?.addEventListener("click", saveCurrentAbsenDraft);
  document.getElementById("btnSaveAbsenBottom")?.addEventListener("click", saveCurrentAbsenDraft);

  document.getElementById("btnBackAbsenList")?.addEventListener("click", () => {
    if (absenDirty && !confirm("Ada perubahan absen yang belum disimpan. Keluar tanpa menyimpan?")) return;
    absenDraft = null;
    absenDirty = false;
    absenViewMode = "list";
    render();
  });
  document.querySelectorAll("[data-open-absen]").forEach(el => {
    el.addEventListener("click", e => {
      if (e.target.closest("[data-del-absen-date]")) return;
      absenDate = el.dataset.openAbsen;
      absenDraft = cloneAbsenDay(absenDate);
      absenDirty = false;
      absenViewMode = "detail";
      render();
    });
  });
  document.getElementById("absenCategoryInput")?.addEventListener("change", e => {
    if (!canPerm("manageNotulen")) return;
    if (!absenDraft) absenDraft = cloneAbsenDay(absenDate);
    absenDraft.category = e.target.value;
    absenDirty = true;
    render();
  });
  document.getElementById("absenDateInput")?.addEventListener("change", e => {
    if (!canPerm("manageNotulen") || !e.target.value) return;
    if (!absenDraft) absenDraft = cloneAbsenDay(absenDate);
    absenDraft.date = e.target.value;
    absenDirty = true;
    render();
  });
  document.getElementById("absenTitleInput")?.addEventListener("input", e => {
    if (!canPerm("manageNotulen")) return;
    if (!absenDraft) absenDraft = cloneAbsenDay(absenDate);
    absenDraft.title = e.target.value;
    if (isHaidTitle(absenDraft.title) && absenDraft.category !== "haid") {
      absenDraft.category = "haid";
      const sel = document.getElementById("absenCategoryInput");
      if (sel) sel.value = "haid";
    } else if (!isHaidTitle(absenDraft.title) && isSholatMengajiTitle(absenDraft.title) && absenDraft.category !== "sholat_mengaji") {
      absenDraft.category = "sholat_mengaji";
      const sel = document.getElementById("absenCategoryInput");
      if (sel) sel.value = "sholat_mengaji";
    }
    absenDirty = true;
  });
  document.querySelectorAll("[data-del-absen-date]").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      if (!canPerm("manageNotulen")) { toast("Hanya Sekretaris / Ketua / Wakil yang bisa menghapus sesi absensi."); return; }
      const k = btn.dataset.delAbsenDate;
      const dDisplay = getAbsenDateOf(k, state.absensi?.[k]);
      const titleText = (state.absensi?.[k]?.title || "").trim() || formatDate(dDisplay);
      if (!confirm(`Hapus sesi absensi "${titleText}" (${formatDate(dDisplay)})?`)) return;
      if (state.absensi) delete state.absensi[k];
      saveState(); render(); toast(`Sesi absensi "${titleText}" dihapus.`);
    });
  });
  document.getElementById("btnAbsenAllHadir")?.addEventListener("click", () => {
    if (!canPerm("manageNotulen")) { toast("Hanya Sekretaris / Ketua / Wakil yang bisa mengisi absensi."); return; }
    if (!absenDraft) absenDraft = cloneAbsenDay(absenDate);
    state.members.forEach(m => {
      const prevNote = absenDraft.records[String(m.id)]?.note || "";
      absenDraft.records[String(m.id)] = { status: "Hadir", note: prevNote };
    });
    absenDirty = true;
    render();
    toast("Semua 14 anggota ditandai Hadir. Klik Save Absen untuk menyimpan!");
  });
  document.getElementById("btnAbsenResetDay")?.addEventListener("click", () => {
    if (!canPerm("manageNotulen")) { toast("Hanya Sekretaris / Ketua / Wakil yang bisa menghapus sesi absensi."); return; }
    const sourceObj = absenDraft || state.absensi?.[absenDate];
    const dDisplay = getAbsenDateOf(absenDate, sourceObj);
    const titleText = (sourceObj?.title || "").trim() || formatDate(dDisplay);
    if (!confirm(`Hapus sesi absensi "${titleText}" (${formatDate(dDisplay)})?`)) return;
    if (state.absensi) delete state.absensi[absenDate];
    absenDraft = null;
    absenDirty = false;
    absenViewMode = "list";
    saveState(); render(); toast(`Sesi absensi "${titleText}" dihapus.`);
  });
  document.querySelectorAll("[data-absen-member]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!canPerm("manageNotulen")) { toast("Hanya Sekretaris / Ketua / Wakil yang bisa mengisi absensi."); return; }
      if (!absenDraft) absenDraft = cloneAbsenDay(absenDate);
      const mid = String(btn.dataset.absenMember);
      const prevNote = absenDraft.records[mid]?.note || "";
      absenDraft.records[mid] = { status: btn.dataset.absenStatus, note: prevNote };
      absenDirty = true;
      render();
    });
  });
  document.querySelectorAll("[data-absen-note]").forEach(inp => {
    inp.addEventListener("input", () => {
      if (!canPerm("manageNotulen")) return;
      if (!absenDraft) absenDraft = cloneAbsenDay(absenDate);
      const mid = String(inp.dataset.absenNote);
      const prevStatus = absenDraft.records[mid]?.status || "";
      absenDraft.records[mid] = { status: prevStatus, note: inp.value };
      absenDirty = true;
    });
  });
  document.getElementById("btnExportAbsenDay")?.addEventListener("click", () => exportAbsensiHarianCSV(absenDate));
  document.getElementById("btnExportAbsenAll")?.addEventListener("click", exportAbsensiRekapCSV);
  document.getElementById("btnCopyAbsenWA")?.addEventListener("click", async () => {
    const text = generateAbsensiWA(absenDate);
    try { await navigator.clipboard.writeText(text); toast("Rekap absensi harian berhasil disalin untuk WA!"); }
    catch { openModal("Rekap Absensi WA (Copy Manual)", `<textarea class="textarea" rows="10" readonly>${esc(text)}</textarea>`); }
  });

  // Amra Chat
  document.getElementById("btnChatRekap")?.addEventListener("click", () => {
    pushChat("user", "rekap");
    pushChat("bot", generateRekapWA());
    copyRekapWA();
  });
  document.getElementById("btnChatClear")?.addEventListener("click", () => {
    if (!confirm("Bersihkan semua riwayat chat Amra? (Data kas, inventaris, dan absensi tetap aman.)")) return;
    state.chatLog = getDefaultState().chatLog;
    saveState(false);
    render();
    toast("Riwayat chat Amra berhasil dibersihkan.");
  });
  document.querySelectorAll("[data-suggest]").forEach(btn => {
    btn.addEventListener("click", () => {
      const inp = document.getElementById("chatInput");
      if (inp) { inp.value = btn.dataset.suggest; inp.focus(); }
    });
  });
  document.getElementById("chatForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const inp = document.getElementById("chatInput");
    const text = inp.value.trim();
    if (!text) return;
    inp.value = "";
    handleAmraMessage(text);
  });

  // PDD & Media
  document.querySelectorAll("[data-pdd-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      pddTab = btn.dataset.pddTab;
      render();
    });
  });
  document.getElementById("btnAddKonten")?.addEventListener("click", openAddKontenModal);
  document.getElementById("btnAddAset")?.addEventListener("click", openAddAsetModal);
  document.getElementById("btnAddPddReq")?.addEventListener("click", openAddPddReqModal);
  document.getElementById("btnAddPddDoc")?.addEventListener("click", openAddPddDocModal);
  document.querySelectorAll("[data-del-doc]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!canPerm("managePdd")) { toast("Hanya divisi PDD, Ketua, atau Wakil Ketua yang dapat menghapus dokumentasi."); return; }
      if (!confirm("Hapus foto dokumentasi ini dari halaman profil?")) return;
      state.pddDocs = (state.pddDocs || []).filter(d => d.id !== btn.dataset.delDoc);
      saveState();
      render();
      toast("Dokumentasi dihapus.");
    });
  });
  document.querySelectorAll("[data-cycle-konten]").forEach(btn => {
    btn.addEventListener("click", () => {
      const order = ["Ide", "Take", "Editing", "Revisi", "Tayang"];
      const item = state.pddContent.find(k => k.id === Number(btn.dataset.cycleKonten));
      if (!item) return;
      item.status = order[(order.indexOf(item.status) + 1) % order.length];
      saveState();
      render();
      toast(`Status konten diubah ke: ${item.status}`);
    });
  });
  document.querySelectorAll("[data-del-konten]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!confirm("Hapus jadwal konten ini?")) return;
      state.pddContent = state.pddContent.filter(k => k.id !== Number(btn.dataset.delKonten));
      saveState();
      render();
      toast("Konten dihapus.");
    });
  });
  document.querySelectorAll("[data-del-aset]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!confirm("Hapus link aset ini?")) return;
      state.pddAssets = state.pddAssets.filter(a => a.id !== btn.dataset.delAset);
      saveState();
      render();
      toast("Link aset dihapus.");
    });
  });
  document.querySelectorAll("[data-cycle-req]").forEach(btn => {
    btn.addEventListener("click", () => {
      const order = ["Antre", "Dikerjakan", "Selesai"];
      const item = state.pddRequests.find(r => r.id === Number(btn.dataset.cycleReq));
      if (!item) return;
      item.status = order[(order.indexOf(item.status) + 1) % order.length];
      saveState();
      render();
      toast(`Status request diubah ke: ${item.status}`);
    });
  });
  document.querySelectorAll("[data-del-req]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!confirm("Hapus request desain ini?")) return;
      state.pddRequests = state.pddRequests.filter(r => r.id !== Number(btn.dataset.delReq));
      saveState();
      render();
      toast("Request dihapus.");
    });
  });

  // Anggota
  document.querySelectorAll("[data-edit-member]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!canPerm("manageMembers") && Number(btn.dataset.editMember) !== currentUser?.id) {
        toast("Hanya BPH (Ketua/Wakil/Sekretaris) yang bisa edit divisi anggota lain.");
        return;
      }
      openEditMemberModal(Number(btn.dataset.editMember));
    });
  });

  // Settings
  document.getElementById("btnSettingsLogout")?.addEventListener("click", doLogout);
  document.getElementById("changePinForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const newPin = document.getElementById("newPinInput").value.trim();
    if (!newPin || newPin.length < 4) { toast("PIN minimal 4 digit."); return; }
    const m = state.members.find(x => x.id === currentUser.id);
    if (m) {
      m.pin = newPin;
      currentUser = m;
      saveState();
      document.getElementById("newPinInput").value = "";
      toast("PIN berhasil diperbarui!");
    }
  });
  document.getElementById("btnSaveSettings")?.addEventListener("click", () => {
    state.settings.sheetsUrl = document.getElementById("sheetsUrlInput").value.trim();
    state.settings.botName = document.getElementById("botNameInput").value.trim() || "Amra";
    saveState(false);
    render();
    toast("Pengaturan berhasil disimpan!");
  });
  document.getElementById("btnPushSheets")?.addEventListener("click", async () => {
    state.settings.sheetsUrl = document.getElementById("sheetsUrlInput").value.trim();
    if (!state.settings.sheetsUrl) { toast("Isi URL Web App dulu."); return; }
    await pushToGoogleSheets();
    saveState(false);
    render();
    toast("Data dikirim ke Google Sheets!");
  });
  document.getElementById("btnPullSheets")?.addEventListener("click", () => {
    state.settings.sheetsUrl = document.getElementById("sheetsUrlInput").value.trim();
    pullFromGoogleSheets();
  });
  document.getElementById("btnExportJson")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `backup-amerta-baswara-${todayStr(0)}.json`;
    a.click();
    toast("Backup JSON berhasil diunduh.");
  });
  document.getElementById("importJsonInput")?.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = { ...getDefaultState(), ...parsed };
        saveState();
        render();
        toast("Backup JSON berhasil di-import!");
      } catch {
        toast("File JSON tidak valid.");
      }
    };
    reader.readAsText(file);
  });
  document.getElementById("btnResetDemo")?.addEventListener("click", () => {
    if (!confirm("Reset semua data ke contoh awal?")) return;
    state = getDefaultState();
    saveState(false);
    render();
    toast("Data dikembalikan ke contoh awal.");
  });
}

/* =========================================================================
   Modals (Add / Edit Forms)
   ========================================================================= */
function openAddTxModal() {
  const memberOpts = state.members.map(m => `<option value="${esc(m.name)}">${esc(m.name)}</option>`).join("");
  openModal("Catat Transaksi Kas", `
    <form id="txForm">
      <div class="form-grid">
        <div class="form-group">
          <label>Jenis</label>
          <select class="select" name="type">
            <option value="out">Pengeluaran (Keluar)</option>
            <option value="in">Pemasukan (Masuk)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Tanggal</label>
          <input class="input" type="date" name="date" value="${todayStr(0)}" required />
        </div>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>Nominal (Rp)</label>
          <input class="input" type="number" name="amount" min="100" placeholder="35000" required />
        </div>
        <div class="form-group">
          <label>Kategori</label>
          <select class="select" name="category">
            <option>Konsumsi</option>
            <option>Perlengkapan</option>
            <option>Proker</option>
            <option>Transport</option>
            <option>Iuran Kas</option>
            <option>Publikasi</option>
            <option>Lainnya</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label>Keterangan</label>
        <input class="input" type="text" name="description" placeholder="Contoh: Beli bumbu + tempe posko" required />
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>PJ / Nama</label>
          <select class="select" name="pic">
            <option value="Bendahara">Bendahara</option>
            ${memberOpts}
          </select>
        </div>
        <div class="form-group">
          <label>Foto Struk / Bukti TF (opsional)</label>
          <input class="input" type="file" accept="image/*" id="receiptInput" />
        </div>
      </div>
      <div id="receiptPreviewWrap"></div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-navy">Simpan Transaksi</button>
      </div>
    </form>
  `);

  let receiptData = "";
  document.getElementById("receiptInput").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    compressImage(file, dataUrl => {
      receiptData = dataUrl;
      document.getElementById("receiptPreviewWrap").innerHTML = `<img src="${dataUrl}" class="receipt-preview" alt="Preview Struk" />`;
    });
  });

  document.getElementById("txForm").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.transactions.unshift({
      id: "tx-" + Date.now(),
      date: fd.get("date"),
      type: fd.get("type"),
      category: fd.get("category"),
      amount: Number(fd.get("amount")),
      description: fd.get("description").trim(),
      pic: fd.get("pic"),
      source: "Web",
      receipt: receiptData,
    });
    saveState();
    closeModal();
    render();
    toast("Transaksi berhasil dicatat!");
  });
}

function compressImage(file, cb) {
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const maxW = 720;
      const scale = Math.min(1, maxW / img.width);
      const canvas = document.createElement("canvas");
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      cb(canvas.toDataURL("image/jpeg", 0.72));
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function openAddPoolModal() {
  openModal("Buat Pos Iuran Baru", `
    <form id="poolForm">
      <div class="form-group"><label>Nama Iuran</label><input class="input" name="title" placeholder="Contoh: Iuran Proker Seminar" required /></div>
      <div class="form-grid">
        <div class="form-group"><label>Nominal per Orang (Rp)</label><input class="input" type="number" name="nominal" min="1000" value="25000" required /></div>
        <div class="form-group"><label>Jatuh Tempo</label><input class="input" type="date" name="dueDate" value="${todayStr(7)}" required /></div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-navy">Buat</button>
      </div>
    </form>
  `);
  document.getElementById("poolForm").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const id = "pool-" + Date.now();
    state.iuranPools.push({
      id,
      title: fd.get("title").trim(),
      nominal: Number(fd.get("nominal")),
      dueDate: fd.get("dueDate"),
      paidMemberIds: [],
    });
    activePoolId = id;
    saveState(); closeModal(); render(); toast("Pos iuran baru ditambahkan.");
  });
}

function openAddInvModal() {
  openModal("Tambah Inventaris", `
    <form id="invForm">
      <div class="form-group"><label>Nama Barang</label><input class="input" name="name" placeholder="Contoh: Tripod Kamera" required /></div>
      <div class="form-grid">
        <div class="form-group"><label>Kategori</label><input class="input" name="category" value="Perlengkapan" required /></div>
        <div class="form-group"><label>Jumlah</label><input class="input" type="number" name="qty" min="1" value="1" required /></div>
      </div>
      <div class="form-grid">
        <div class="form-group"><label>Kondisi</label>
          <select class="select" name="condition"><option>Baik</option><option>Perlu Cek</option><option>Rusak</option></select>
        </div>
        <div class="form-group"><label>Lokasi</label><input class="input" name="location" value="Posko" required /></div>
      </div>
      <div class="form-group"><label>PJ</label><input class="input" name="pic" value="Fristya" required /></div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-navy">Simpan</button>
      </div>
    </form>
  `);
  document.getElementById("invForm").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.inventory.unshift({
      id: "inv-" + Date.now(),
      name: fd.get("name").trim(),
      category: fd.get("category").trim(),
      qty: Number(fd.get("qty")),
      condition: fd.get("condition"),
      location: fd.get("location").trim(),
      pic: fd.get("pic").trim(),
    });
    saveState(); closeModal(); render(); toast("Barang ditambahkan ke inventaris.");
  });
}

function openAddLoanModal() {
  openModal("Catat Barang Pinjaman", `
    <form id="loanForm">
      <div class="form-group"><label>Nama Barang</label><input class="input" name="item" placeholder="Contoh: Tenda 3x3" required /></div>
      <div class="form-grid">
        <div class="form-group"><label>Jumlah</label><input class="input" type="number" name="qty" min="1" value="1" required /></div>
        <div class="form-group"><label>PJ</label><input class="input" name="pic" value="Fristya" required /></div>
      </div>
      <div class="form-group"><label>Pinjam Dari</label><input class="input" name="from" placeholder="Contoh: Balai Desa / Karang Taruna" required /></div>
      <div class="form-group"><label>Jadwal Kembali</label><input class="input" type="date" name="returnDate" value="${todayStr(3)}" required /></div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-navy">Simpan</button>
      </div>
    </form>
  `);
  document.getElementById("loanForm").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.loans.unshift({
      id: "loan-" + Date.now(),
      item: fd.get("item").trim(),
      qty: Number(fd.get("qty")),
      from: fd.get("from").trim(),
      pic: fd.get("pic").trim(),
      borrowDate: todayStr(0),
      returnDate: fd.get("returnDate"),
      status: "Dipinjam",
    });
    saveState(); closeModal(); render(); toast("Barang pinjaman dicatat.");
  });
}

function openAddTalanganModal() {
  const memberOpts = state.members.map(m => `<option value="${esc(m.name)}" ${m.name === "Fristya" ? "selected" : ""}>${esc(m.name)}</option>`).join("");
  openModal("Catat Talangan Belanja", `
    <form id="talForm">
      <div class="form-grid">
        <div class="form-group"><label>Siapa yang Nalangin?</label><select class="select" name="person">${memberOpts}</select></div>
        <div class="form-group"><label>Nominal (Rp)</label><input class="input" type="number" name="amount" min="100" required /></div>
      </div>
      <div class="form-group"><label>Buat Beli Apa?</label><input class="input" name="description" placeholder="Contoh: Beli galon & lakban" required /></div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-navy">Simpan</button>
      </div>
    </form>
  `);
  document.getElementById("talForm").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.talangan.unshift({
      id: "tal-" + Date.now(),
      date: todayStr(0),
      person: fd.get("person"),
      description: fd.get("description").trim(),
      amount: Number(fd.get("amount")),
      status: "Belum Diganti",
    });
    saveState(); closeModal(); render(); toast("Talangan berhasil dicatat!");
  });
}

function openAddNotulenModal() {
  openModal("Tambah Notulen Rapat", `
    <form id="notulenForm">
      <div class="form-group"><label>Judul Rapat</label><input class="input" name="title" placeholder="Contoh: Rapat Koordinasi Minggu ke-1" required /></div>
      <div class="form-grid">
        <div class="form-group"><label>Tanggal</label><input class="input" type="date" name="date" value="${todayStr(0)}" required /></div>
        <div class="form-group"><label>Lokasi</label><input class="input" name="location" value="Posko Dusun Barisan" required /></div>
      </div>
      <div class="form-group"><label>Peserta Hadir</label><input class="input" name="attendees" placeholder="Contoh: 14 orang (Lengkap)" /></div>
      <div class="form-group"><label>Ringkasan Hasil Rapat</label><textarea class="textarea" name="summary" rows="4" placeholder="Tulis poin-poin keputusan rapat..." required></textarea></div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-navy">Simpan Notulen</button>
      </div>
    </form>
  `);
  document.getElementById("notulenForm").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    if (!Array.isArray(state.notulen)) state.notulen = [];
    state.notulen.unshift({
      id: "notu-" + Date.now(),
      date: fd.get("date"),
      title: fd.get("title").trim(),
      location: fd.get("location").trim(),
      attendees: fd.get("attendees").trim(),
      summary: fd.get("summary").trim(),
    });
    saveState(); closeModal(); render(); toast("Notulen rapat disimpan!");
  });
}

function openAddAgendaModal() {
  openModal("Tambah Agenda / Proker", `
    <form id="agendaForm">
      <div class="form-group"><label>Nama Kegiatan / Proker</label><input class="input" name="title" placeholder="Contoh: Sosialisasi Program Kerja di Balai Desa" required /></div>
      <div class="form-grid">
        <div class="form-group"><label>Tanggal</label><input class="input" type="date" name="date" value="${todayStr(1)}" required /></div>
        <div class="form-group"><label>PJ / Divisi</label><input class="input" name="pic" placeholder="Contoh: Acara / Humas" value="${esc(currentUser?.divisi || "BPH")}" required /></div>
      </div>
      <div class="form-group"><label>Status</label>
        <select class="select" name="status"><option>Rencana</option><option>Berjalan</option><option>Selesai</option></select>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-navy">Simpan Agenda</button>
      </div>
    </form>
  `);
  document.getElementById("agendaForm").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    if (!Array.isArray(state.agenda)) state.agenda = [];
    state.agenda.unshift({
      id: "ag-" + Date.now(),
      date: fd.get("date"),
      title: fd.get("title").trim(),
      pic: fd.get("pic").trim(),
      status: fd.get("status"),
    });
    saveState(); closeModal(); render(); toast("Agenda baru ditambahkan!");
  });
}

function openEditMemberModal(memberId) {
  const m = state.members.find(x => x.id === memberId);
  if (!m) return;
  openModal(`Edit Anggota #${m.id} — ${m.name}`, `
    <form id="memberForm">
      <div class="form-group"><label>Nama Panggilan</label><input class="input" name="name" value="${esc(m.name)}" required /></div>
      <div class="form-group"><label>Divisi / Jabatan</label>
        <select class="select" name="divisi">
          ${DIVISIONS
            .map(d => `<option ${m.divisi === d ? "selected" : ""}>${d}</option>`).join("")}
        </select>
      </div>
      <div class="form-group"><label>Jurusan / Angkatan</label><input class="input" name="prodi" value="${esc(m.prodi)}" /></div>
      <div class="form-group"><label>No. WA (opsional)</label><input class="input" name="wa" placeholder="0812..." value="${esc(m.wa)}" /></div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn btn-navy">Simpan</button>
      </div>
    </form>
  `);
  document.getElementById("memberForm").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    m.name = fd.get("name").trim();
    m.divisi = fd.get("divisi");
    m.prodi = fd.get("prodi").trim();
    m.wa = fd.get("wa").trim();
    saveState(); closeModal(); render(); toast(`Data ${m.name} diperbarui.`);
  });
}

/* =========================================================================
   Asisten "Amra" — Smart Quick-Input Parser (ala Jesse)
   ========================================================================= */
function pushChat(role, text) {
  state.chatLog.push({ role, text, time: nowTime() });
  if (state.chatLog.length > 60) state.chatLog = state.chatLog.slice(-60);
  saveState(false);
  render();
}

function parseAmount(text) {
  const m = text.match(/(\d+(?:[.,]\d+)?)\s*(jt|juta|k|rb|ribu)?/i);
  if (!m) return null;
  const num = parseFloat(m[1].replace(",", "."));
  const unit = (m[2] || "").toLowerCase();
  if (unit === "jt" || unit === "juta") return Math.round(num * 1000000);
  if (unit === "k" || unit === "rb" || unit === "ribu") return Math.round(num * 1000);
  return num >= 500 ? Math.round(num) : null;
}

function detectMember(text) {
  const lower = text.toLowerCase();
  return state.members.find(m => lower.includes(m.name.toLowerCase()))?.name || null;
}

function handleAmraMessage(raw) {
  pushChat("user", raw);
  const lower = raw.toLowerCase();

  if (lower.includes("rekap") || lower.includes("saldo")) {
    if (!canPerm("manageKas")) {
      pushChat("bot", `Rekap Kas hanya bisa diakses oleh **Bendahara / Ketua / Wakil** 🔒\n\nUntuk divisi ${currentUser?.divisi || "kamu"}, coba ketik:\n• \`talangin 25k beli ...\`\n• \`pinjam 2 tenda dari balai desa\``);
      return;
    }
    pushChat("bot", generateRekapWA());
    return;
  }

  // Handle follow-up clarification
  if (pendingChatClarify) {
    const desc = raw.trim();
    const { type, amount } = pendingChatClarify;
    pendingChatClarify = null;
    state.transactions.unshift({
      id: "tx-" + Date.now(),
      date: todayStr(0),
      type,
      category: type === "in" ? "Iuran Kas" : "Lainnya",
      amount,
      description: desc,
      pic: detectMember(raw) || "Bendahara",
      source: "Amra",
      receipt: "",
    });
    saveState();
    pushChat("bot", `Mantap, sekarang jelas! ✅\nSudah masuk Buku Kas (${type === "in" ? "+" : "-"}${formatRp(amount)}): *${desc}*.`);
    return;
  }

  // Notulen cepat
  if (lower.startsWith("notulen")) {
    if (!canPerm("manageNotulen")) {
      pushChat("bot", "Maaf, pencatatan *Notulen Rapat* khusus untuk **Sekretaris / Ketua / Wakil** 🔒");
      return;
    }
    const content = raw.replace(/^notulen\s*/i, "").trim();
    if (!content) {
      pushChat("bot", "Tulis ringkasan rapatnya sekalian ya. Contoh:\n`notulen bahas jadwal piket dan persiapan pembukaan`");
      return;
    }
    if (!Array.isArray(state.notulen)) state.notulen = [];
    state.notulen.unshift({
      id: "notu-" + Date.now(),
      date: todayStr(0),
      title: `Notulen Cepat (${nowTime()})`,
      location: "Posko Dusun Barisan",
      attendees: "-",
      summary: content,
    });
    saveState();
    pushChat("bot", `Siap Sekretaris! 📝 Notulen sudah masuk ke menu **Notulen & Agenda**:\n• *${content}*`);
    return;
  }

  // Agenda cepat
  if (lower.startsWith("agenda")) {
    if (!canPerm("manageAgenda")) {
      pushChat("bot", "Maaf, tambah *Agenda / Proker* khusus untuk **Ketua / Wakil / Sekretaris / Humas / Acara** 🔒");
      return;
    }
    const content = raw.replace(/^agenda\s*/i, "").trim();
    if (!content) {
      pushChat("bot", "Tulis nama kegiatannya ya. Contoh:\n`agenda sosialisasi proker di balai desa`");
      return;
    }
    if (!Array.isArray(state.agenda)) state.agenda = [];
    state.agenda.unshift({
      id: "ag-" + Date.now(),
      date: todayStr(0),
      title: content,
      pic: currentUser?.divisi || "BPH",
      status: "Rencana",
    });
    saveState();
    pushChat("bot", `Mantap! 📅 Agenda baru tercatat di menu **Agenda & Proker**:\n• *${content}* (Status: Rencana)`);
    return;
  }

  // Pinjaman
  if (lower.includes("pinjam")) {
    const qtyMatch = raw.match(/pinjam\s+(\d+)\s+(.+?)\s+dari\s+(.+)/i);
    if (qtyMatch) {
      state.loans.unshift({
        id: "loan-" + Date.now(),
        item: qtyMatch[2].trim(),
        qty: Number(qtyMatch[1]),
        from: qtyMatch[3].trim(),
        pic: detectMember(raw) || "Fristya",
        borrowDate: todayStr(0),
        returnDate: todayStr(3),
        status: "Dipinjam",
      });
      saveState();
      pushChat("bot", `Siap! Barang pinjaman tercatat 📦:\n• *${qtyMatch[2].trim()}* (${qtyMatch[1]} unit)\n• Dari: ${qtyMatch[3].trim()}\n• Cek di tab *Perlengkapan → Pinjaman*.`);
      return;
    }
    pushChat("bot", "Biar rapi, tulis format kayak gini ya:\n`pinjam 2 tenda dari balai desa`");
    return;
  }

  // Talangan
  if (lower.includes("talang")) {
    const amount = parseAmount(raw);
    if (!amount) {
      pushChat("bot", "Nominal talangannya berapa nih? Contoh: `talangin 25k fristya beli lakban`");
      return;
    }
    const person = detectMember(raw) || "Fristya";
    const desc = raw.replace(/talang\w*/i, "").replace(/(\d+(?:[.,]\d+)?)\s*(jt|juta|k|rb|ribu)?/i, "").replace(new RegExp(person, "i"), "").trim() || "Belanja perlengkapan";
    state.talangan.unshift({
      id: "tal-" + Date.now(),
      date: todayStr(0),
      person,
      description: desc,
      amount,
      status: "Belum Diganti",
    });
    saveState();
    pushChat("bot", `Oke, talangan *${person}* sebesar *${formatRp(amount)}* (${desc}) sudah masuk daftar *Belum Diganti* di tab Perlengkapan! 🤝`);
    return;
  }

  // Kas masuk / keluar
  if (lower.includes("keluar") || lower.includes("beli") || lower.includes("bayar") || lower.includes("masuk") || lower.includes("transfer") || lower.includes("tf")) {
    if (!canPerm("manageKas")) {
      pushChat("bot", `Maaf ${currentUser?.name || ""}, pencatatan *Kas & Transaksi* khusus untuk **Bendahara / Ketua / Wakil** 🔒\n\nKalau kamu beli barang pakai uang pribadi, ketik pakai kata *talangin* ya:\n• \`talangin 25k ${currentUser?.name || "fristya"} beli lakban\``);
      return;
    }
    const isIn = lower.includes("masuk") || lower.includes("iuran") || lower.includes("transfer") || lower.includes("tf");
    const type = (lower.includes("keluar") || lower.includes("beli")) ? "out" : (isIn ? "in" : "out");
    const amount = parseAmount(raw);
    if (!amount) {
      pushChat("bot", "Waduh nominalnya belum kebaca nih. Contoh: `keluar 35k beli bumbu + tempe` atau `masuk 50rb iuran alfan`.");
      return;
    }
    const cleaned = raw
      .replace(/\b(keluar|masuk|transfer|tf|ya|bang|min|amra)\b/gi, "")
      .replace(/(\d+(?:[.,]\d+)?)\s*(jt|juta|k|rb|ribu)?/i, "")
      .trim();

    if (cleaned.length < 4) {
      pendingChatClarify = { type, amount };
      pushChat("bot", `Eitss tunggu dulu! Nominal *${formatRp(amount)}* ini buat apa ya? Kas utama, iuran ID card, atau keperluan proker?\n\nBalas keterangannya dulu baru aku catat ke Buku Kas! 🧐`);
      return;
    }

    const cat = type === "in" ? "Iuran Kas" : (lower.includes("makan") || lower.includes("galon") || lower.includes("bumbu") || lower.includes("tempe") ? "Konsumsi" : (lower.includes("lakban") || lower.includes("kabel") || lower.includes("baterai") ? "Perlengkapan" : "Proker"));
    state.transactions.unshift({
      id: "tx-" + Date.now(),
      date: todayStr(0),
      type,
      category: cat,
      amount,
      description: cleaned,
      pic: detectMember(raw) || (type === "in" ? "Anggota" : "Bendahara"),
      source: "Amra",
      receipt: "",
    });
    saveState();
    const { saldo } = getTotals();
    pushChat("bot", `Gacor bosku! Langsung masuk Buku Kas ✅\n• ${type === "in" ? "🟢 +" : "🔴 -"}${formatRp(amount)} — *${cleaned}*\n• Kategori: ${cat}\n• Saldo sekarang: *${formatRp(saldo)}*`);
    return;
  }

  pushChat("bot", "Aku belum nangkep perintah itu nih 😅\nCoba ketik salah satu:\n• `keluar 35k beli galon posko`\n• `masuk 50rb iuran alfan`\n• `talangin 25k fristya beli lakban`\n• `pinjam 2 tenda dari balai desa`\n• `rekap`");
}

function doLogout() {
  clearSession();
  document.getElementById("appShell").classList.add("hidden");
  document.getElementById("loginScreen").classList.remove("hidden");
  document.getElementById("loginPin").value = "";
  document.getElementById("loginError").classList.add("hidden");
  populateLoginMembers();
}

function populateLoginMembers() {
  const divSel = document.getElementById("loginDivisi");
  const memSel = document.getElementById("loginMember");
  if (!divSel || !memSel) return;
  const filterDiv = divSel.value || "ALL";
  const list = filterDiv === "ALL"
    ? state.members
    : state.members.filter(m => m.divisi === filterDiv);
  memSel.innerHTML = list.length
    ? list.map(m => `<option value="${m.id}">${m.id}. ${esc(m.name)} — ${esc(m.divisi)}</option>`).join("")
    : `<option value="">Belum ada anggota di divisi ini</option>`;
}

function initLoginScreen() {
  const divSel = document.getElementById("loginDivisi");
  divSel.innerHTML = `<option value="ALL">Semua Divisi (14 Anggota)</option>` +
    DIVISIONS.map(d => {
      const count = state.members.filter(m => m.divisi === d).length;
      const grp = getRoleProfile(d).group;
      return `<option value="${esc(d)}">${esc(grp)} — ${esc(d)} (${count})</option>`;
    }).join("");
  divSel.addEventListener("change", populateLoginMembers);
  populateLoginMembers();

  document.getElementById("loginForm").addEventListener("submit", e => {
    e.preventDefault();
    const errEl = document.getElementById("loginError");
    const memId = Number(document.getElementById("loginMember").value);
    const pin = document.getElementById("loginPin").value.trim();
    const member = state.members.find(m => m.id === memId);
    if (!member) {
      errEl.textContent = "Pilih nama anggota terlebih dahulu.";
      errEl.classList.remove("hidden");
      return;
    }
    if (pin !== String(member.pin || "1234")) {
      errEl.textContent = "PIN salah! Coba cek lagi (default: 1234).";
      errEl.classList.remove("hidden");
      return;
    }
    errEl.classList.add("hidden");
    saveSession(member);
    enterApp();
    toast(`Selamat datang, ${member.name} (${member.divisi})!`);
  });
}

function enterApp() {
  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");
  renderSidebarUser();
  applyRoleNavVisibility();
  updateSyncIndicator();
  const prof = getRoleProfile(currentUser.divisi);
  setView(prof.defaultView || "dashboard");
  // Otomatis tarik data terbaru dari Google Sheets saat masuk portal
  if (state.settings.sheetsUrl) {
    pullFromGoogleSheets(true);
  }
}

/* =========================================================================
   Init
   ========================================================================= */
function init() {
  // Hydrate static icons
  document.querySelectorAll("[data-icon]").forEach(el => {
    const key = el.dataset.icon;
    if (ICONS[key]) el.innerHTML = ICONS[key];
  });

  // Nav click listeners
  document.querySelectorAll("[data-view]").forEach(btn => {
    btn.addEventListener("click", () => setView(btn.dataset.view));
  });

  document.getElementById("btnQuickRekap")?.addEventListener("click", copyRekapWA);
  document.getElementById("btnQuickAdd")?.addEventListener("click", () => {
    if (canPerm("manageKas")) openAddTxModal();
    else if (canPerm("managePerlengkapan")) openAddInvModal();
  });
  document.getElementById("btnLogout")?.addEventListener("click", doLogout);
  document.getElementById("btnMobileLogout")?.addEventListener("click", doLogout);
  document.getElementById("modalClose")?.addEventListener("click", closeModal);
  document.getElementById("modalBackdrop")?.addEventListener("click", e => {
    if (e.target.id === "modalBackdrop") closeModal();
  });

  initLoginScreen();

  if (currentUser) {
    enterApp();
  } else {
    document.getElementById("loginScreen").classList.remove("hidden");
    document.getElementById("appShell").classList.add("hidden");
  }

  // Auto-sync di background saat tab kembali aktif & tiap 25 detik
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && currentUser && state.settings.sheetsUrl) {
      pullFromGoogleSheets(true);
    }
  });
  setInterval(() => {
    if (!document.hidden && currentUser && state.settings.sheetsUrl) {
      pullFromGoogleSheets(true);
    }
  }, 25000);
}

document.addEventListener("DOMContentLoaded", init);
