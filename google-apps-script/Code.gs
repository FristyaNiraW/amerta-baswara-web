/**
 * Google Apps Script Backend untuk KKM-39 Amerta Baswara
 * Cara pakai (3 menit):
 * 1. Buat Google Spreadsheet baru di akun Kkm39.amertabaswara@gmail.com
 * 2. Menu Extensions -> Apps Script -> Hapus kode lama -> Paste seluruh kode ini
 * 3. Klik Deploy -> New deployment -> Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy URL Web App (.../exec) lalu paste ke menu "Sync & Pengaturan" di web!
 */

const PROP_KEY = "AMERTA_BASWARA_DB_JSON";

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

function writeReadableSheets(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // Sheet 1: Kas
  const kas = getOrCreateSheet(ss, "Kas");
  kas.clear();
  kas.appendRow(["Tanggal", "Jenis", "Kategori", "Nominal", "Keterangan", "PIC", "Sumber"]);
  (data.transactions || []).forEach(t => {
    kas.appendRow([t.date, t.type === "in" ? "Masuk" : "Keluar", t.category, t.amount, t.description, t.pic, t.source || ""]);
  });

  // Sheet 2: Inventaris
  const inv = getOrCreateSheet(ss, "Inventaris");
  inv.clear();
  inv.appendRow(["Barang", "Kategori", "Jumlah", "Kondisi", "Lokasi", "PIC"]);
  (data.inventory || []).forEach(i => {
    inv.appendRow([i.name, i.category, i.qty, i.condition, i.location, i.pic]);
  });

  // Sheet 3: Pinjaman
  const loans = getOrCreateSheet(ss, "Pinjaman");
  loans.clear();
  loans.appendRow(["Barang", "Jumlah", "Pinjam Dari", "PIC", "Tgl Pinjam", "Tgl Kembali", "Status"]);
  (data.loans || []).forEach(l => {
    loans.appendRow([l.item, l.qty, l.from, l.pic, l.borrowDate, l.returnDate, l.status]);
  });

  // Sheet 4: Talangan
  const tal = getOrCreateSheet(ss, "Talangan");
  tal.clear();
  tal.appendRow(["Tanggal", "Nama", "Keterangan", "Nominal", "Status"]);
  (data.talangan || []).forEach(t => {
    tal.appendRow([t.date, t.person, t.description, t.amount, t.status]);
  });

  // Sheet 5: Notulen
  const notu = getOrCreateSheet(ss, "Notulen");
  notu.clear();
  notu.appendRow(["Tanggal", "Judul Rapat", "Lokasi", "Peserta", "Hasil Rapat"]);
  (data.notulen || []).forEach(n => {
    notu.appendRow([n.date, n.title, n.location, n.attendees, n.summary]);
  });

  // Sheet 6: Agenda
  const ag = getOrCreateSheet(ss, "Agenda");
  ag.clear();
  ag.appendRow(["Tanggal", "Kegiatan / Proker", "PIC / Divisi", "Status"]);
  (data.agenda || []).forEach(a => {
    ag.appendRow([a.date, a.title, a.pic, a.status]);
  });

  // Sheet 7: Absensi Harian (Detail per tanggal)
  const abs = getOrCreateSheet(ss, "Absensi");
  abs.clear();
  abs.appendRow(["Tanggal", "Kegiatan / Judul", "Nama", "Divisi", "Prodi", "Status", "Keterangan"]);
  const absObj = data.absensi || {};
  const members = data.members || [];
  const dates = Object.keys(absObj).sort();
  dates.forEach(date => {
    const title = (absObj[date] && absObj[date].title) || "Absensi Harian";
    const rec = (absObj[date] && absObj[date].records) || {};
    members.forEach(m => {
      const entry = rec[String(m.id)] || { status: "Belum Diabsen", note: "" };
      abs.appendRow([date, title, m.name, m.divisi, m.prodi, entry.status, entry.note || ""]);
    });
  });

  // Sheet 8: Rekap Absensi (Matriks per anggota)
  const rek = getOrCreateSheet(ss, "Rekap Absensi");
  rek.clear();
  const dateHeaders = dates.map(date => {
    const title = (absObj[date] && absObj[date].title) ? String(absObj[date].title).trim() : "";
    return title ? date + " (" + title + ")" : date;
  });
  rek.appendRow(["Nama", "Divisi", "Prodi", ...dateHeaders, "Total Hadir", "Izin", "Sakit", "Tidak Hadir", "% Kehadiran"]);
  members.forEach(m => {
    let h = 0, iz = 0, sk = 0, al = 0;
    const cols = dates.map(date => {
      const entry = (absObj[date] && absObj[date].records && absObj[date].records[String(m.id)]) || null;
      const st = entry ? entry.status : "-";
      if (st === "Hadir") h++;
      else if (st === "Izin") iz++;
      else if (st === "Sakit") sk++;
      else if (st === "Tidak Hadir") al++;
      return st;
    });
    const total = h + iz + sk + al;
    const pct = total ? Math.round((h / total) * 100) + "%" : "0%";
    rek.appendRow([m.name, m.divisi, m.prodi, ...cols, h, iz, sk, al, pct]);
  });
}

function getOrCreateSheet(ss, name) {
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
