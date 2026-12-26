// Data awal KKM-39 Amerta Baswara (sesuai ID Card di Google Drive)
const AMERTA_CONFIG = {
  groupName: "KKM-39 Amerta Baswara",
  location: "Dusun Barisan, Desa Arjowinangun, Kec. Kalipare, Kab. Malang",
  university: "LP2M UIN Maulana Malik Ibrahim Malang",
  instagram: "kkm.amertabaswara39",
  tiktok: "kkm_amra39",
  email: "Kkm39.amertabaswara@gmail.com",
  driveIdCardUrl: "https://drive.google.com/drive/folders/1ARen449vRzFia2YK6jStDRHW0ZhIjfv-",
  storageKey: "amerta_baswara_kkm39_state_v2",
  sessionKey: "amerta_baswara_kkm39_session_v2",
};

const DIVISIONS = [
  "Ketua",
  "Wakil Ketua",
  "Sekretaris",
  "Bendahara",
  "Perlengkapan",
  "Humas",
  "PDD",
  "Acara",
  "Konsumsi",
  "Anggota",
];

const ROLE_PROFILES = {
  "Ketua": {
    group: "BPH",
    focus: "Pantau keseluruhan kas, iuran, perlengkapan, notulen, dan koordinasi seluruh divisi.",
    defaultView: "dashboard",
    allowedViews: ["dashboard", "kas", "iuran", "perlengkapan", "notulen", "amra", "anggota", "settings"],
    perms: { manageKas: true, manageIuran: true, managePerlengkapan: true, manageMembers: true, manageNotulen: true },
  },
  "Wakil Ketua": {
    group: "BPH",
    focus: "Koordinasi lintas divisi, monitoring progres proker, kas, notulen, & inventaris.",
    defaultView: "dashboard",
    allowedViews: ["dashboard", "kas", "iuran", "perlengkapan", "notulen", "amra", "anggota", "settings"],
    perms: { manageKas: true, manageIuran: true, managePerlengkapan: true, manageMembers: true, manageNotulen: true },
  },
  "Sekretaris": {
    group: "BPH",
    focus: "Kelola notulen rapat, agenda proker, administrasi anggota, dan iuran kelompok.",
    defaultView: "notulen",
    allowedViews: ["dashboard", "notulen", "iuran", "perlengkapan", "amra", "anggota", "settings"],
    perms: { manageKas: false, manageIuran: true, managePerlengkapan: false, manageMembers: true, manageNotulen: true },
  },
  "Bendahara": {
    group: "BPH",
    focus: "Kelola arus kas masuk/keluar, checklist iuran 14 anggota, struk, dan reimburse talangan.",
    defaultView: "kas",
    allowedViews: ["dashboard", "kas", "iuran", "amra", "anggota", "settings"],
    perms: { manageKas: true, manageIuran: true, managePerlengkapan: false, manageMembers: false },
  },
  "Perlengkapan": {
    group: "Divisi",
    focus: "Kelola inventaris posko, barang pinjaman eksternal, jadwal kembali, dan talangan belanja.",
    defaultView: "perlengkapan",
    allowedViews: ["perlengkapan", "amra", "anggota", "settings"],
    perms: { manageKas: false, managePerlengkapan: true, manageMembers: false },
  },
  "Humas": {
    group: "Divisi",
    focus: "Koordinasi pihak luar (Balai Desa/Pak RT) dan pantau barang pinjaman.",
    defaultView: "perlengkapan",
    allowedViews: ["perlengkapan", "amra", "anggota", "settings"],
    perms: { manageKas: false, managePerlengkapan: false, manageMembers: false },
  },
  "PDD": {
    group: "Divisi",
    focus: "Aset publikasi, dokumentasi, ID Card, dan sosmed KKM-39 Amerta Baswara.",
    defaultView: "anggota",
    allowedViews: ["anggota", "amra", "settings"],
    perms: { manageKas: false, managePerlengkapan: false, manageMembers: false },
  },
  "Acara": {
    group: "Divisi",
    focus: "Pantau kebutuhan perlengkapan acara, koordinasi tim, dan chat Amra.",
    defaultView: "perlengkapan",
    allowedViews: ["perlengkapan", "amra", "anggota", "settings"],
    perms: { manageKas: false, managePerlengkapan: false, manageMembers: false },
  },
  "Konsumsi": {
    group: "Divisi",
    focus: "Catat kebutuhan dapur/posko dan daftar talangan belanja konsumsi.",
    defaultView: "perlengkapan",
    allowedViews: ["perlengkapan", "amra", "anggota", "settings"],
    perms: { manageKas: false, managePerlengkapan: false, manageMembers: false },
  },
  "Anggota": {
    group: "Anggota",
    focus: "Lihat roster tim, koordinasi lewat Asisten Amra, dan atur PIN akun sendiri.",
    defaultView: "anggota",
    allowedViews: ["anggota", "amra", "settings"],
    perms: { manageKas: false, managePerlengkapan: false, manageMembers: false },
  },
};

const DEFAULT_MEMBERS = [
  { id: 1, name: "Ilyin", divisi: "Ketua", prodi: "UIN Malang", wa: "", pin: "1234" },
  { id: 2, name: "Alfan", divisi: "Wakil Ketua", prodi: "UIN Malang", wa: "", pin: "1234" },
  { id: 3, name: "Mia", divisi: "Sekretaris", prodi: "UIN Malang", wa: "", pin: "1234" },
  { id: 4, name: "Uli", divisi: "Bendahara", prodi: "UIN Malang", wa: "", pin: "1234" },
  { id: 5, name: "Neza", divisi: "Konsumsi", prodi: "UIN Malang", wa: "", pin: "1234" },
  { id: 6, name: "Maura", divisi: "Acara", prodi: "UIN Malang", wa: "", pin: "1234" },
  { id: 7, name: "Mela", divisi: "Humas", prodi: "UIN Malang", wa: "", pin: "1234" },
  { id: 8, name: "Elsa", divisi: "Humas", prodi: "UIN Malang", wa: "", pin: "1234" },
  { id: 9, name: "Hafid", divisi: "Perlengkapan", prodi: "UIN Malang", wa: "", pin: "1234" },
  { id: 10, name: "Fristya", divisi: "Perlengkapan", prodi: "Teknik Informatika '24", wa: "", pin: "1234" },
  { id: 11, name: "Masykur", divisi: "Anggota", prodi: "UIN Malang", wa: "", pin: "1234" },
  { id: 12, name: "Afisa", divisi: "PDD", prodi: "UIN Malang", wa: "", pin: "1234" },
  { id: 13, name: "Irbadl", divisi: "Acara", prodi: "UIN Malang", wa: "", pin: "1234" },
  { id: 14, name: "Nessa", divisi: "Konsumsi", prodi: "UIN Malang", wa: "", pin: "1234" },
];

function todayStr(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function getDefaultState() {
  return {
    settings: {
      sheetsUrl: "",
      lastSync: null,
      botName: "Amra",
    },
    members: DEFAULT_MEMBERS,
    transactions: [],
    iuranPools: [],
    inventory: [],
    loans: [],
    talangan: [],
    notulen: [],
    agenda: [],
    chatLog: [
      {
        role: "bot",
        time: "08:00",
        text: "Halo tim KKM-39 Amerta Baswara! 👋 Aku *Amra*, anggota ke-15 kalian.\n\nData saat ini masih kosong & siap dipakai. Ketik santai aja buat mulai mencatat:\n• `keluar 35k beli galon posko`\n• `masuk 50rb iuran alfan`\n• `talangin 25k fristya beli lakban`\n• `pinjam 2 tenda dari balai desa`\n• `rekap` — bikin format rekap WA jam 21:00\n\nKalau keterangannya kurang jelas, aku bakal nanya balik dulu ya biar pembukuan aman! 😎",
      },
    ],
  };
}
