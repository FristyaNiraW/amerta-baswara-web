/**
 * Google Apps Script Backend untuk KKM-39 Amerta Baswara
 * Cara pakai / update:
 * 1. Buka Google Spreadsheet -> Extensions (Ekstensi) -> Apps Script
 * 2. Hapus kode lama -> Paste seluruh kode ini -> Klik Simpan (Ctrl+S)
 * 3. (Opsional) Pilih fungsi "formatSekarang" -> Klik "Jalankan" biar sheet langsung rapi!
 * 4. Klik Terapkan (Deploy) -> Kelola deployment -> ikon pensil (Edit) ->
 *    Version: Versi baru (New version) -> Terapkan
 */

const PROP_KEY = "AMERTA_BASWARA_DB_JSON";

const THEME = {
  font: "Roboto",
  navy: "#0E2A47",
  headerBg: "#163A5F",
  gold: "#D4A72C",
  subBg: "#EEF2F7",
  subText: "#475569",
  zebra: "#F8FAFC",
  white: "#FFFFFF",
  border: "#CBD5E1",
  totalBg: "#E2E8F0",
  text: "#1E293B",
  statusColors: {
    // Hijau
    "Hadir":        { bg: "#DCFCE7", fg: "#166534" },
    "Lunas":        { bg: "#DCFCE7", fg: "#166534" },
    "Kembali":      { bg: "#DCFCE7", fg: "#166534" },
    "Selesai":      { bg: "#DCFCE7", fg: "#166534" },
    "Baik":         { bg: "#DCFCE7", fg: "#166534" },
    "Masuk":        { bg: "#DCFCE7", fg: "#166534" },
    // Biru
    "Izin":         { bg: "#DBEAFE", fg: "#1E40AF" },
    "Berjalan":     { bg: "#DBEAFE", fg: "#1E40AF" },
    // Kuning / Amber
    "Sakit":        { bg: "#FEF3C7", fg: "#92400E" },
    "Haid":         { bg: "#FCE7F3", fg: "#9D174D" },
    "Belum Diganti":{ bg: "#FEF3C7", fg: "#92400E" },
    "Dipinjam":     { bg: "#FEF3C7", fg: "#92400E" },
    "Rencana":      { bg: "#FEF3C7", fg: "#92400E" },
    "Perlu Cek":    { bg: "#FEF3C7", fg: "#92400E" },
    // Merah
    "Tidak Hadir":  { bg: "#FEE2E2", fg: "#991B1B" },
    "Alpha":        { bg: "#FEE2E2", fg: "#991B1B" },
    "Rusak":        { bg: "#FEE2E2", fg: "#991B1B" },
    "Keluar":       { bg: "#FEE2E2", fg: "#991B1B" },
    // Abu-abu
    "Belum Diabsen":{ bg: "#F1F5F9", fg: "#64748B" },
    "-":            { bg: "#F1F5F9", fg: "#94A3B8" },
  },
};

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || "get_all";
  if (action === "get_all") {
    const raw = PropertiesService.getScriptProperties().getProperty(PROP_KEY);
    const data = raw ? JSON.parse(raw) : null;
    return jsonResponse({ ok: true, data });
  }
  return jsonResponse({ ok: true, status: "Amerta Baswara API Online" });
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || "{}");
    if (body.action === "sync_all" && body.data) {
      PropertiesService.getScriptProperties().setProperty(PROP_KEY, JSON.stringify(body.data));
      writeReadableSheets(body.data);
      return jsonResponse({ ok: true, savedAt: new Date().toISOString() });
    }
    return jsonResponse({ ok: false, error: "Invalid action" });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

/**
 * Jalankan fungsi ini dari menu Apps Script ("Jalankan") untuk merapikan ulang
 * seluruh sheet menggunakan data terakhir yang tersimpan tanpa perlu push dari web.
 */
function formatSekarang() {
  const raw = PropertiesService.getScriptProperties().getProperty(PROP_KEY);
  if (!raw) {
    Logger.log("Belum ada data tersimpan di PropertiesService.");
    return;
  }
  writeReadableSheets(JSON.parse(raw));
  Logger.log("Semua sheet berhasil dirapikan!");
}

/**
 * Jalankan fungsi ini dari menu Apps Script ("Jalankan") untuk RESET SEMUA DATA
 * di Spreadsheet & cloud database kembali ke 0 (kosong).
 */
function resetSemuaData() {
  const emptyData = {
    transactions: [],
    iuranPools: [],
    inventory: [],
    loans: [],
    talangan: [],
    notulen: [],
    agenda: [],
    laporanHarian: [],
    articles: [],
    pddDocs: [],
    absensi: {},
    members: [],
  };
  PropertiesService.getScriptProperties().setProperty(PROP_KEY, JSON.stringify(emptyData));
  writeReadableSheets(emptyData);
  Logger.log("Semua data & sheet berhasil di-reset ke 0!");
}

function writeReadableSheets(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const stamp = Utilities.formatDate(new Date(), "Asia/Jakarta", "dd MMM yyyy, HH:mm") + " WIB";
  const members = data.members || [];

  // -------------------------------------------------------------------------
  // 1. Sheet: Kas
  // -------------------------------------------------------------------------
  const txList = data.transactions || [];
  let totalIn = 0, totalOut = 0;
  const kasRows = txList.map(t => {
    const amt = Number(t.amount) || 0;
    const isIn = t.type === "in";
    if (isIn) totalIn += amt; else totalOut += amt;
    return [t.date || "", isIn ? "Masuk" : "Keluar", t.category || "", amt, t.description || "", t.pic || "", t.source || ""];
  });
  const kasSummary = [
    ["", "TOTAL MASUK", "", totalIn, "", "", ""],
    ["", "TOTAL KELUAR", "", totalOut, "", "", ""],
    ["", "SALDO AKHIR", "", totalIn - totalOut, "", "", ""],
  ];
  buildStyledSheet(ss, {
    name: "Kas",
    title: "LAPORAN KAS & TRANSAKSI — KKM-39 AMERTA BASWARA",
    subtitle: `Terakhir disinkronkan: ${stamp}  ·  Total ${txList.length} transaksi  ·  Saldo Akhir: Rp${(totalIn - totalOut).toLocaleString("id-ID")}`,
    headers: ["Tanggal", "Jenis", "Kategori", "Nominal", "Keterangan", "PJ", "Sumber"],
    rows: kasRows,
    summaryRows: kasSummary,
    colWidths: [115, 95, 135, 135, 290, 120, 100],
    aligns: ["center", "center", "left", "right", "left", "left", "center"],
    currencyCols: [4],
    statusCols: [2],
  });

  // -------------------------------------------------------------------------
  // 2. Sheet: Inventaris
  // -------------------------------------------------------------------------
  const invList = data.inventory || [];
  const invRows = invList.map(i => [
    i.name || "", i.category || "", Number(i.qty) || 0, i.condition || "", i.location || "", i.pic || "",
  ]);
  buildStyledSheet(ss, {
    name: "Inventaris",
    title: "INVENTARIS PERLENGKAPAN — KKM-39 AMERTA BASWARA",
    subtitle: `Terakhir disinkronkan: ${stamp}  ·  Total ${invList.length} jenis barang`,
    headers: ["Barang", "Kategori", "Jumlah", "Kondisi", "Lokasi", "PJ"],
    rows: invRows,
    colWidths: [220, 140, 90, 115, 160, 130],
    aligns: ["left", "left", "center", "center", "left", "left"],
    statusCols: [4],
  });

  // -------------------------------------------------------------------------
  // 3. Sheet: Pinjaman
  // -------------------------------------------------------------------------
  const loanList = data.loans || [];
  const loanRows = loanList.map(l => [
    l.item || "", Number(l.qty) || 0, l.from || "", l.pic || "", l.borrowDate || "", l.returnDate || "", l.status || "",
  ]);
  buildStyledSheet(ss, {
    name: "Pinjaman",
    title: "DAFTAR BARANG PINJAMAN — KKM-39 AMERTA BASWARA",
    subtitle: `Terakhir disinkronkan: ${stamp}  ·  Total ${loanList.length} catatan pinjaman`,
    headers: ["Barang", "Jumlah", "Pinjam Dari", "PJ", "Tgl Pinjam", "Tgl Kembali", "Status"],
    rows: loanRows,
    colWidths: [200, 85, 185, 120, 115, 115, 115],
    aligns: ["left", "center", "left", "left", "center", "center", "center"],
    statusCols: [7],
  });

  // -------------------------------------------------------------------------
  // 4. Sheet: Talangan
  // -------------------------------------------------------------------------
  const talList = data.talangan || [];
  let talOpen = 0, talLunas = 0;
  const talRows = talList.map(t => {
    const amt = Number(t.amount) || 0;
    if (t.status === "Lunas") talLunas += amt; else talOpen += amt;
    return [t.date || "", t.person || "", t.description || "", amt, t.status || ""];
  });
  const talSummary = [
    ["", "BELUM DIGANTI", "", talOpen, ""],
    ["", "SUDAH LUNAS", "", talLunas, ""],
    ["", "TOTAL TALANGAN", "", talOpen + talLunas, ""],
  ];
  buildStyledSheet(ss, {
    name: "Talangan",
    title: "CATATAN TALANGAN & REIMBURSE — KKM-39 AMERTA BASWARA",
    subtitle: `Terakhir disinkronkan: ${stamp}  ·  Total ${talList.length} catatan  ·  Belum Diganti: Rp${talOpen.toLocaleString("id-ID")}`,
    headers: ["Tanggal", "Nama", "Keterangan", "Nominal", "Status"],
    rows: talRows,
    summaryRows: talSummary,
    colWidths: [115, 140, 290, 135, 135],
    aligns: ["center", "left", "left", "right", "center"],
    currencyCols: [4],
    statusCols: [5],
  });

  // -------------------------------------------------------------------------
  // 5. Sheet: Notulen
  // -------------------------------------------------------------------------
  const notuList = data.notulen || [];
  const notuRows = notuList.map(n => [
    n.date || "", n.title || "", n.location || "", n.attendees || "", n.summary || "",
  ]);
  buildStyledSheet(ss, {
    name: "Notulen",
    title: "NOTULEN RAPAT — KKM-39 AMERTA BASWARA",
    subtitle: `Terakhir disinkronkan: ${stamp}  ·  Total ${notuList.length} notulen rapat`,
    headers: ["Tanggal", "Judul Rapat", "Lokasi", "Peserta", "Hasil Rapat"],
    rows: notuRows,
    colWidths: [115, 210, 165, 160, 420],
    aligns: ["center", "left", "left", "left", "left"],
    wrapData: true,
  });

  // -------------------------------------------------------------------------
  // 6. Sheet: Agenda
  // -------------------------------------------------------------------------
  const agList = data.agenda || [];
  const agRows = agList.map(a => [
    a.date || "", a.title || "", a.pic || "", a.status || "",
  ]);
  buildStyledSheet(ss, {
    name: "Agenda",
    title: "AGENDA & PROGRAM KERJA — KKM-39 AMERTA BASWARA",
    subtitle: `Terakhir disinkronkan: ${stamp}  ·  Total ${agList.length} agenda`,
    headers: ["Tanggal", "Kegiatan / Proker", "PJ / Divisi", "Status"],
    rows: agRows,
    colWidths: [115, 310, 175, 120],
    aligns: ["center", "left", "left", "center"],
    statusCols: [4],
  });

  // -------------------------------------------------------------------------
  // 7. Sheet: Absensi (Dikelompokkan rapi per sesi / kegiatan)
  // -------------------------------------------------------------------------
  const absObj = data.absensi || {};
  const sessionKeys = Object.keys(absObj).sort((a, b) => {
    const da = getAbsenDateOf(a, absObj[a]);
    const db = getAbsenDateOf(b, absObj[b]);
    if (da !== db) return da.localeCompare(db);
    return a.localeCompare(b);
  });
  buildAbsensiPerSessionSheet(ss, {
    name: "Absensi",
    title: "ABSENSI KEGIATAN — KKM-39 AMERTA BASWARA",
    subtitle: `Terakhir disinkronkan: ${stamp}  ·  ${sessionKeys.length} sesi tersimpan  ·  ${members.length} anggota`,
    absObj,
    dates: sessionKeys.slice().reverse(), // Sesi terbaru tampil paling atas
    members,
  });

  // -------------------------------------------------------------------------
  // 8. Sheet: Rekap Absensi (Per Orang untuk 3 Jenis Absen)
  // -------------------------------------------------------------------------
  buildRekapAbsensiSheet(ss, {
    name: "Rekap Absensi",
    absObj,
    sessionKeys,
    members,
  });

  // -------------------------------------------------------------------------
  // 9. Sheet: Laporan Divisi
  // -------------------------------------------------------------------------
  const lapList = data.laporanHarian || [];
  const lapRows = lapList.map(l => [
    l.date || "", l.divisi || "", l.author || "", l.title || "", l.progress || "", l.issues || "", l.nextPlan || "",
  ]);
  buildStyledSheet(ss, {
    name: "Laporan Divisi",
    title: "LAPORAN HARIAN DIVISI — KKM-39 AMERTA BASWARA",
    subtitle: `Terakhir disinkronkan: ${stamp}  ·  Total ${lapList.length} laporan harian`,
    headers: ["Tanggal", "Divisi", "Penulis", "Judul", "Capaian / Progres", "Kendala", "Rencana Besok"],
    rows: lapRows,
    colWidths: [105, 115, 110, 200, 300, 180, 180],
    aligns: ["center", "center", "left", "left", "left", "left", "left"],
  });

  // -------------------------------------------------------------------------
  // 10. Sheet: Artikel
  // -------------------------------------------------------------------------
  const artList = data.articles || [];
  const artRows = artList.map(a => [
    a.date || "", a.category || "", a.title || "", a.author || "", a.excerpt || "", a.content || "",
  ]);
  buildStyledSheet(ss, {
    name: "Artikel",
    title: "ARTIKEL PROFIL PUBLIK — KKM-39 AMERTA BASWARA",
    subtitle: `Terakhir disinkronkan: ${stamp}  ·  Total ${artList.length} artikel`,
    headers: ["Tanggal", "Kategori", "Judul", "Penulis", "Ringkasan", "Isi Artikel"],
    rows: artRows,
    colWidths: [105, 115, 220, 140, 240, 360],
    aligns: ["center", "center", "left", "left", "left", "left"],
  });

  // -------------------------------------------------------------------------
  // 11. Sheet: Dokumentasi
  // -------------------------------------------------------------------------
  const docList = data.pddDocs || [];
  const docRows = docList.map(d => [
    d.date || "", d.uploader || "", d.caption || "", String(d.image || "").startsWith("data:") ? "(Upload File)" : (d.image || ""),
  ]);
  buildStyledSheet(ss, {
    name: "Dokumentasi",
    title: "GALERI DOKUMENTASI PDD — KKM-39 AMERTA BASWARA",
    subtitle: `Terakhir disinkronkan: ${stamp}  ·  Total ${docList.length} foto dokumentasi`,
    headers: ["Tanggal", "Uploader", "Caption", "Sumber Foto"],
    rows: docRows,
    colWidths: [105, 140, 340, 220],
    aligns: ["center", "left", "left", "left"],
  });

  // -------------------------------------------------------------------------
  // 12. Hapus sheet bawaan kosong ("Sheet1") jika ada
  // -------------------------------------------------------------------------
  ["Sheet1", "Sheet 1", "Lembar1"].forEach(name => {
    const s = ss.getSheetByName(name);
    if (s && ss.getSheets().length > 1) {
      ss.deleteSheet(s);
    }
  });
}

function buildStyledSheet(ss, cfg) {
  const sheet = getOrCreateSheet(ss, cfg.name);
  const headers = cfg.headers;
  const numCols = headers.length;
  const rows = cfg.rows || [];
  const summaryRows = cfg.summaryRows || [];

  // Hapus filter lama agar tidak bentrok saat clear
  const existingFilter = sheet.getFilter();
  if (existingFilter) existingFilter.remove();
  sheet.clear();
  sheet.clearFormats();
  sheet.setHiddenGridlines(false);

  // Pastikan jumlah kolom mencukupi
  const maxCols = sheet.getMaxColumns();
  if (maxCols < numCols) sheet.insertColumnsAfter(maxCols, numCols - maxCols);

  // Row 1: Title Banner (tanpa merge agar aman jika sheet berbentuk Tabel)
  sheet.getRange(1, 1, 1, numCols)
    .setBackground(THEME.navy)
    .setFontColor(THEME.white)
    .setFontFamily(THEME.font)
    .setFontSize(12)
    .setFontWeight("bold")
    .setHorizontalAlignment("left")
    .setVerticalAlignment("middle")
    .setWrap(false);
  sheet.getRange(1, 1).setValue(cfg.title);
  sheet.setRowHeight(1, 36);

  // Row 2: Subtitle / Sync Metadata (tanpa merge)
  sheet.getRange(2, 1, 1, numCols)
    .setBackground(THEME.subBg)
    .setFontColor(THEME.subText)
    .setFontFamily(THEME.font)
    .setFontSize(9)
    .setFontStyle("italic")
    .setHorizontalAlignment("left")
    .setVerticalAlignment("middle")
    .setWrap(false)
    .setBorder(null, null, true, null, null, null, THEME.gold, SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
  sheet.getRange(2, 1).setValue(cfg.subtitle);
  sheet.setRowHeight(2, 24);

  // Row 3: Table Header
  const headerRange = sheet.getRange(3, 1, 1, numCols);
  headerRange
    .setValues([headers])
    .setBackground(THEME.headerBg)
    .setFontColor(THEME.white)
    .setFontFamily(THEME.font)
    .setFontSize(10)
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle")
    .setWrap(true)
    .setBorder(true, true, true, true, true, true, "#2C5282", SpreadsheetApp.BorderStyle.SOLID);
  sheet.setRowHeight(3, cfg.headerHeight || 30);

  // Freeze judul & header
  sheet.setFrozenRows(3);

  // Data rows (mulai Row 4)
  if (rows.length > 0) {
    const dataRange = sheet.getRange(4, 1, rows.length, numCols);
    dataRange
      .setValues(rows)
      .setFontFamily(THEME.font)
      .setFontSize(9.5)
      .setFontColor(THEME.text)
      .setVerticalAlignment("middle")
      .setWrap(Boolean(cfg.wrapData))
      .setBorder(true, true, true, true, true, true, THEME.border, SpreadsheetApp.BorderStyle.SOLID);

    // Zebra striping + align per kolom
    const bgGrid = rows.map((_, rIdx) => {
      const base = rIdx % 2 === 1 ? THEME.zebra : THEME.white;
      return new Array(numCols).fill(base);
    });
    const fgGrid = rows.map(() => new Array(numCols).fill(THEME.text));
    const weightGrid = rows.map(() => new Array(numCols).fill("normal"));

    // Color-code kolom status
    (cfg.statusCols || []).forEach(col1 => {
      const cIdx = col1 - 1;
      for (let r = 0; r < rows.length; r++) {
        const val = String(rows[r][cIdx] || "").trim();
        const style = THEME.statusColors[val];
        if (style) {
          bgGrid[r][cIdx] = style.bg;
          fgGrid[r][cIdx] = style.fg;
          weightGrid[r][cIdx] = "bold";
        }
      }
    });

    dataRange.setBackgrounds(bgGrid);
    dataRange.setFontColors(fgGrid);
    dataRange.setFontWeights(weightGrid);

    // Alignment per kolom
    (cfg.aligns || []).forEach((align, idx) => {
      sheet.getRange(4, idx + 1, rows.length, 1).setHorizontalAlignment(align);
    });

    // Format Rupiah
    (cfg.currencyCols || []).forEach(col1 => {
      sheet.getRange(4, col1, rows.length, 1).setNumberFormat('"Rp"#,##0');
    });

    // Format Persen
    (cfg.percentCols || []).forEach(col1 => {
      const pRange = sheet.getRange(4, col1, rows.length, 1);
      pRange.setNumberFormat("0%");
      pRange.setFontWeight("bold");
    });

    // Tinggi baris nyaman
    if (!cfg.wrapData) {
      sheet.setRowHeights(4, rows.length, 25);
    } else {
      for (let r = 0; r < rows.length; r++) {
        sheet.setRowHeight(4 + r, 48);
      }
    }

    // Aktifkan filter pada tabel
    sheet.getRange(3, 1, rows.length + 1, numCols).createFilter();
  } else {
    const emptyRange = sheet.getRange(4, 1, 1, numCols);
    emptyRange
      .setBackground(THEME.zebra)
      .setFontColor("#64748B")
      .setFontFamily(THEME.font)
      .setFontSize(9.5)
      .setFontStyle("italic")
      .setHorizontalAlignment("left")
      .setVerticalAlignment("middle")
      .setWrap(false)
      .setBorder(true, true, true, true, false, false, THEME.border, SpreadsheetApp.BorderStyle.SOLID);
    sheet.getRange(4, 1).setValue("Belum ada data — otomatis terisi saat ada input dari web KKM-39 Amerta Baswara.");
    sheet.setRowHeight(4, 34);
  }

  // Summary rows (mis. Total Kas / Talangan)
  if (summaryRows.length > 0) {
    const startRow = 4 + Math.max(rows.length, 1) + 1;
    const sumRange = sheet.getRange(startRow, 1, summaryRows.length, numCols);
    sumRange
      .setValues(summaryRows)
      .setBackground(THEME.totalBg)
      .setFontFamily(THEME.font)
      .setFontSize(10)
      .setFontWeight("bold")
      .setFontColor(THEME.navy)
      .setVerticalAlignment("middle")
      .setBorder(true, true, true, true, true, true, "#94A3B8", SpreadsheetApp.BorderStyle.SOLID);
    sheet.setRowHeights(startRow, summaryRows.length, 26);

    (cfg.aligns || []).forEach((align, idx) => {
      sheet.getRange(startRow, idx + 1, summaryRows.length, 1).setHorizontalAlignment(align);
    });
    (cfg.currencyCols || []).forEach(col1 => {
      sheet.getRange(startRow, col1, summaryRows.length, 1).setNumberFormat('"Rp"#,##0');
    });
    // Highlight baris terakhir (Saldo Akhir / Total)
    sheet.getRange(startRow + summaryRows.length - 1, 1, 1, numCols)
      .setBackground("#FEF3C7")
      .setFontColor(THEME.navy)
      .setBorder(true, true, true, true, true, true, THEME.gold, SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
  }

  // Atur lebar kolom
  (cfg.colWidths || []).forEach((w, idx) => {
    sheet.setColumnWidth(idx + 1, w);
  });

  // Tab color elegan sesuai jenis sheet
  const tabColors = {
    "Kas": "#16A34A",
    "Inventaris": "#0E2A47",
    "Pinjaman": "#D97706",
    "Talangan": "#EA580C",
    "Notulen": "#4F46E5",
    "Agenda": "#0284C7",
    "Absensi": "#0D9488",
    "Rekap Absensi": "#D4A72C",
  };
  if (tabColors[cfg.name]) sheet.setTabColor(tabColors[cfg.name]);
}

function getAbsenDateOf(sessionKey, obj) {
  if (obj && obj.date) return obj.date;
  const m = String(sessionKey || "").match(/^(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : "";
}

function buildAbsensiPerSessionSheet(ss, cfg) {
  const sheet = getOrCreateSheet(ss, cfg.name);
  const headers = ["Tanggal", "Jenis", "Kegiatan / Judul", "Nama", "Divisi", "Prodi", "Status", "Keterangan"];
  const numCols = headers.length;
  const existingFilter = sheet.getFilter();
  if (existingFilter) existingFilter.remove();
  sheet.clear();
  sheet.clearFormats();
  sheet.setHiddenGridlines(false); // Garis grid tetap ditampilkan

  const maxCols = sheet.getMaxColumns();
  if (maxCols < numCols) sheet.insertColumnsAfter(maxCols, numCols - maxCols);

  // Row 1: Header kolom (BOLD, rapi, dengan garis border)
  sheet.getRange(1, 1, 1, numCols)
    .setValues([headers])
    .setBackground(THEME.headerBg)
    .setFontColor(THEME.white)
    .setFontFamily(THEME.font)
    .setFontSize(10)
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle")
    .setBorder(true, true, true, true, true, true, "#0E2A47", SpreadsheetApp.BorderStyle.SOLID);
  sheet.setRowHeight(1, 28);
  sheet.setFrozenRows(1);
  sheet.setTabColor("#0D9488");

  const colWidths = [110, 145, 200, 130, 125, 185, 125, 220];
  colWidths.forEach((w, idx) => sheet.setColumnWidth(idx + 1, w));

  if (!cfg.dates || cfg.dates.length === 0) {
    sheet.getRange(2, 1, 1, numCols)
      .setFontColor("#64748B")
      .setFontStyle("italic")
      .setHorizontalAlignment("left")
      .setVerticalAlignment("middle")
      .setWrap(false);
    sheet.getRange(2, 1).setValue("Belum ada data absensi.");
    return;
  }

  // Susun baris per sesi dengan 1 baris kosong pemisah di antaranya
  const allRows = [];
  const bgGrid = [];
  const fgGrid = [];
  const wtGrid = [];

  cfg.dates.forEach((sessionKey, sIdx) => {
    const dayObj = cfg.absObj[sessionKey] || {};
    const dateDisplay = getAbsenDateOf(sessionKey, dayObj) || sessionKey;
    const isHaid = dayObj.category === "haid" || isHaidTitle(dayObj.title);
    const isSholat = !isHaid && (dayObj.category === "sholat_mengaji" || isSholatMengajiTitle(dayObj.title));
    const isHarian = !isHaid && !isSholat && dayObj.category === "harian";
    const jenisLabel = isHaid ? "Absen Haid" : isSholat ? "Sholat & Mengaji" : isHarian ? "Absen Harian" : "Kegiatan";
    const title = (dayObj.title || "").trim() || jenisLabel;
    const rec = dayObj.records || {};

    cfg.members.forEach((m, rIdx) => {
      const entry = rec[String(m.id)] || { status: "Belum Diabsen", note: "" };
      const st = entry.status || "Belum Diabsen";
      allRows.push([dateDisplay, jenisLabel, title, m.name || "", m.divisi || "", m.prodi || "", st, entry.note || ""]);

      const rowBg = rIdx % 2 === 1 ? THEME.zebra : THEME.white;
      const bgs = new Array(numCols).fill(rowBg);
      const fgs = new Array(numCols).fill(THEME.text);
      const wts = new Array(numCols).fill("normal");

      // Badge warna ringan untuk kolom Jenis
      if (isHaid) {
        bgs[1] = "#FCE7F3";
        fgs[1] = "#9D174D";
        wts[1] = "bold";
      } else if (isSholat) {
        bgs[1] = "#ECFDF5";
        fgs[1] = "#065F46";
        wts[1] = "bold";
      } else if (isHarian) {
        bgs[1] = "#FEF3C7";
        fgs[1] = "#92400E";
        wts[1] = "bold";
      } else {
        bgs[1] = "#EFF6FF";
        fgs[1] = "#1E40AF";
        wts[1] = "bold";
      }

      const stStyle = THEME.statusColors[String(st).trim()];
      if (stStyle) {
        bgs[6] = stStyle.bg;
        fgs[6] = stStyle.fg;
        wts[6] = "bold";
      }
      bgGrid.push(bgs);
      fgGrid.push(fgs);
      wtGrid.push(wts);
    });

    // Jarak 1 baris kosong antar sesi absen
    if (sIdx < cfg.dates.length - 1) {
      allRows.push(["", "", "", "", "", "", "", ""]);
      bgGrid.push(new Array(numCols).fill(THEME.white));
      fgGrid.push(new Array(numCols).fill(THEME.text));
      wtGrid.push(new Array(numCols).fill("normal"));
    }
  });

  if (allRows.length > 0) {
    const dataRange = sheet.getRange(2, 1, allRows.length, numCols);
    dataRange
      .setValues(allRows)
      .setBackgrounds(bgGrid)
      .setFontColors(fgGrid)
      .setFontWeights(wtGrid)
      .setFontFamily(THEME.font)
      .setFontSize(9.5)
      .setVerticalAlignment("middle")
      .setHorizontalAlignment("center")
      .setBorder(true, true, true, true, true, true, THEME.border, SpreadsheetApp.BorderStyle.SOLID);

    // Keterangan rata kiri agar rapi dibaca
    sheet.getRange(2, 8, allRows.length, 1).setHorizontalAlignment("left");
    sheet.setRowHeights(2, allRows.length, 24);
  }
}

function isHaidTitle(title) {
  return /(?:^|[^a-z])(haid|menstruasi|datang bulan)(?:$|[^a-z])/i.test(String(title || ""));
}

function isSholatMengajiTitle(title) {
  return /(?:^|[^a-z])(sholat|salat|mengaji|ngaji|tadarus)(?:$|[^a-z])/i.test(String(title || ""));
}

function buildRekapAbsensiSheet(ss, cfg) {
  const sheet = getOrCreateSheet(ss, cfg.name);
  const headers = [
    "No", "Nama", "Divisi",
    "Harian (H)", "Harian (I)", "Harian (S)", "Harian (A)",
    "Sholat (H)", "Sholat (I)", "Sholat (S)", "Sholat (A)",
    "Keg. (H)", "Keg. (I)", "Keg. (S)", "Keg. (A)",
    "Total H", "Total I", "Total S", "Total Haid", "Total A", "% Hadir",
  ];
  const numCols = headers.length;
  const existingFilter = sheet.getFilter();
  if (existingFilter) existingFilter.remove();
  sheet.clear();
  sheet.clearFormats();
  sheet.setHiddenGridlines(false);

  const maxCols = sheet.getMaxColumns();
  if (maxCols < numCols) sheet.insertColumnsAfter(maxCols, numCols - maxCols);

  sheet.getRange(1, 1, 1, numCols)
    .setValues([headers])
    .setBackground(THEME.headerBg)
    .setFontColor(THEME.white)
    .setFontFamily(THEME.font)
    .setFontSize(9.5)
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle")
    .setWrap(true)
    .setBorder(true, true, true, true, true, true, "#0E2A47", SpreadsheetApp.BorderStyle.SOLID);
  sheet.setRowHeight(1, 34);
  sheet.setFrozenRows(1);
  sheet.setTabColor("#D4A72C");

  const widths = [
    44, 125, 118,
    72, 72, 72, 72,
    72, 72, 72, 72,
    70, 70, 70, 70,
    72, 72, 72, 76, 72, 82,
  ];
  widths.forEach((w, idx) => sheet.setColumnWidth(idx + 1, w));

  if (!cfg.members || cfg.members.length === 0) {
    sheet.getRange(2, 1).setValue("Belum ada data rekap absensi.");
    return;
  }

  const rows = cfg.members.map((m, idx) => {
    const stat = {
      harian: { h: 0, i: 0, s: 0, hd: 0, a: 0 },
      sholat_mengaji: { h: 0, i: 0, s: 0, hd: 0, a: 0 },
      haid: { h: 0, i: 0, s: 0, hd: 0, a: 0 },
      kegiatan: { h: 0, i: 0, s: 0, hd: 0, a: 0 },
    };
    cfg.sessionKeys.forEach(k => {
      const obj = cfg.absObj[k] || {};
      const cat = (obj.category === "haid" || isHaidTitle(obj.title))
        ? "haid"
        : (obj.category === "sholat_mengaji" || isSholatMengajiTitle(obj.title))
          ? "sholat_mengaji"
          : (obj.category === "harian" ? "harian" : "kegiatan");
      const st = obj.records && obj.records[String(m.id)] ? obj.records[String(m.id)].status : "";
      if (st === "Hadir") stat[cat].h++;
      else if (st === "Izin") stat[cat].i++;
      else if (st === "Sakit") stat[cat].s++;
      else if (st === "Haid") stat[cat].hd++;
      else if (st === "Tidak Hadir") stat[cat].a++;
    });
    const totH = stat.harian.h + stat.sholat_mengaji.h + stat.haid.h + stat.kegiatan.h;
    const totI = stat.harian.i + stat.sholat_mengaji.i + stat.haid.i + stat.kegiatan.i;
    const totS = stat.harian.s + stat.sholat_mengaji.s + stat.haid.s + stat.kegiatan.s;
    const totHd = stat.harian.hd + stat.sholat_mengaji.hd + stat.haid.hd + stat.kegiatan.hd;
    const totA = stat.harian.a + stat.sholat_mengaji.a + stat.haid.a + stat.kegiatan.a;
    const totAll = totH + totI + totS + totHd + totA;
    const pct = totAll ? totH / totAll : 0;

    return [
      idx + 1, m.name || "", m.divisi || "",
      stat.harian.h, stat.harian.i, stat.harian.s, stat.harian.a,
      stat.sholat_mengaji.h, stat.sholat_mengaji.i, stat.sholat_mengaji.s, stat.sholat_mengaji.a,
      stat.kegiatan.h, stat.kegiatan.i, stat.kegiatan.s, stat.kegiatan.a,
      totH, totI, totS, totHd, totA, pct,
    ];
  });

  const dataRange = sheet.getRange(2, 1, rows.length, numCols);
  dataRange
    .setValues(rows)
    .setFontFamily(THEME.font)
    .setFontSize(9.5)
    .setVerticalAlignment("middle")
    .setHorizontalAlignment("center")
    .setBorder(true, true, true, true, true, true, THEME.border, SpreadsheetApp.BorderStyle.SOLID);

  const bgGrid = rows.map((_, rIdx) => {
    const base = rIdx % 2 === 1 ? THEME.zebra : THEME.white;
    const arr = new Array(numCols).fill(base);
    // Tint lembut per kelompok kolom agar mudah dibaca
    for (let c = 3; c <= 6; c++) arr[c] = "#FFFBEB";   // Absen Harian
    for (let c = 7; c <= 10; c++) arr[c] = "#ECFDF5";  // Sholat & Mengaji
    for (let c = 11; c <= 14; c++) arr[c] = "#EFF6FF"; // Kegiatan
    for (let c = 15; c <= 20; c++) arr[c] = "#F1F5F9"; // Total
    return arr;
  });
  dataRange.setBackgrounds(bgGrid);
  sheet.getRange(2, 2, rows.length, 1).setHorizontalAlignment("left").setFontWeight("bold");
  sheet.getRange(2, 16, rows.length, 6).setFontWeight("bold");
  sheet.getRange(2, 21, rows.length, 1).setNumberFormat("0%");
  sheet.setRowHeights(2, rows.length, 24);
}

function getOrCreateSheet(ss, name) {
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
