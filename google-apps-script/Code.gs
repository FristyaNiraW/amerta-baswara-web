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
  // 7. Sheet: Absensi (Detail per tanggal & anggota)
  // -------------------------------------------------------------------------
  const absObj = data.absensi || {};
  const dates = Object.keys(absObj).sort();
  const absRows = [];
  dates.forEach(date => {
    const title = (absObj[date] && absObj[date].title) || "Absensi Harian";
    const rec = (absObj[date] && absObj[date].records) || {};
    members.forEach((m, idx) => {
      const entry = rec[String(m.id)] || { status: "Belum Diabsen", note: "" };
      absRows.push([date, title, idx + 1, m.name || "", m.divisi || "", m.prodi || "", entry.status || "Belum Diabsen", entry.note || ""]);
    });
  });
  buildStyledSheet(ss, {
    name: "Absensi",
    title: "ABSENSI HARIAN DETAIL — KKM-39 AMERTA BASWARA",
    subtitle: `Terakhir disinkronkan: ${stamp}  ·  ${dates.length} sesi kegiatan  ·  ${members.length} anggota`,
    headers: ["Tanggal", "Kegiatan / Judul", "No", "Nama", "Divisi", "Prodi", "Status", "Keterangan"],
    rows: absRows,
    colWidths: [115, 220, 50, 130, 130, 175, 125, 220],
    aligns: ["center", "left", "center", "left", "center", "left", "center", "left"],
    statusCols: [7],
  });

  // -------------------------------------------------------------------------
  // 8. Sheet: Rekap Absensi (Matriks per anggota)
  // -------------------------------------------------------------------------
  const dateHeaders = dates.map(date => {
    const t = (absObj[date] && absObj[date].title) ? String(absObj[date].title).trim() : "";
    return t ? `${date}\n${t}` : date;
  });
  const rekHeaders = ["No", "Nama", "Divisi", "Prodi", ...dateHeaders, "Hadir", "Izin", "Sakit", "Alpha", "% Hadir"];
  const rekRows = members.map((m, idx) => {
    let h = 0, iz = 0, sk = 0, al = 0;
    const cols = dates.map(date => {
      const entry = (absObj[date] && absObj[date].records && absObj[date].records[String(m.id)]) || null;
      const st = entry ? (entry.status || "-") : "-";
      if (st === "Hadir") h++;
      else if (st === "Izin") iz++;
      else if (st === "Sakit") sk++;
      else if (st === "Tidak Hadir") al++;
      return st;
    });
    const total = h + iz + sk + al;
    const pct = total ? h / total : 0;
    return [idx + 1, m.name || "", m.divisi || "", m.prodi || "", ...cols, h, iz, sk, al, pct];
  });

  const rekWidths = [
    50, 130, 125, 165,
    ...dates.map(() => 125),
    70, 65, 65, 70, 90,
  ];
  const rekAligns = [
    "center", "left", "center", "left",
    ...dates.map(() => "center"),
    "center", "center", "center", "center", "center",
  ];
  const rekStatusCols = dates.map((_, i) => 5 + i);
  const pctCol = rekHeaders.length;

  buildStyledSheet(ss, {
    name: "Rekap Absensi",
    title: "REKAPITULASI KEHADIRAN — KKM-39 AMERTA BASWARA",
    subtitle: `Terakhir disinkronkan: ${stamp}  ·  ${dates.length} sesi tercatat  ·  ${members.length} anggota`,
    headers: rekHeaders,
    rows: rekRows,
    colWidths: rekWidths,
    aligns: rekAligns,
    statusCols: rekStatusCols,
    percentCols: [pctCol],
    headerHeight: dates.length > 0 ? 44 : 30,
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
  sheet.setHiddenGridlines(true);

  // Pastikan jumlah kolom mencukupi
  const maxCols = sheet.getMaxColumns();
  if (maxCols < numCols) sheet.insertColumnsAfter(maxCols, numCols - maxCols);

  // Row 1: Title Banner
  sheet.getRange(1, 1, 1, numCols).merge()
    .setValue(cfg.title)
    .setBackground(THEME.navy)
    .setFontColor(THEME.white)
    .setFontFamily(THEME.font)
    .setFontSize(12)
    .setFontWeight("bold")
    .setHorizontalAlignment("left")
    .setVerticalAlignment("middle");
  sheet.setRowHeight(1, 36);

  // Row 2: Subtitle / Sync Metadata
  sheet.getRange(2, 1, 1, numCols).merge()
    .setValue(cfg.subtitle)
    .setBackground(THEME.subBg)
    .setFontColor(THEME.subText)
    .setFontFamily(THEME.font)
    .setFontSize(9)
    .setFontStyle("italic")
    .setHorizontalAlignment("left")
    .setVerticalAlignment("middle")
    .setBorder(null, null, true, null, null, null, THEME.gold, SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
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
    const emptyRange = sheet.getRange(4, 1, 1, numCols).merge();
    emptyRange
      .setValue("Belum ada data — otomatis terisi saat ada input dari web KKM-39 Amerta Baswara.")
      .setBackground(THEME.zebra)
      .setFontColor("#64748B")
      .setFontFamily(THEME.font)
      .setFontSize(9.5)
      .setFontStyle("italic")
      .setHorizontalAlignment("center")
      .setVerticalAlignment("middle")
      .setBorder(true, true, true, true, false, false, THEME.border, SpreadsheetApp.BorderStyle.SOLID);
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

function getOrCreateSheet(ss, name) {
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
