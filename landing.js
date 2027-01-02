/* =========================================================================
   KKM-39 Amerta Baswara — Public Digital Hub Interactions
   Uses DEFAULT_MEMBERS and AMERTA_CONFIG from data.js
   ========================================================================= */

(function () {
  // Splash Intro Animasi Logo (muncul sekali per sesi browser)
  const splash = document.getElementById("splashOverlay");
  const splashSkip = document.getElementById("splashSkip");
  if (splash) {
    const key = "amerta_splash_seen_v1";
    const closeSplash = () => {
      splash.classList.add("done");
      try { sessionStorage.setItem(key, "1"); } catch {}
    };
    if (sessionStorage.getItem(key) === "1") {
      splash.style.display = "none";
    } else {
      const timer = setTimeout(closeSplash, 2600);
      splashSkip?.addEventListener("click", () => {
        clearTimeout(timer);
        closeSplash();
      });
    }
  }

  // Mobile Menu Toggle
  const toggleBtn = document.getElementById("mobileMenuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("open");
    });
    mobileMenu.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => mobileMenu.classList.remove("open"));
    });
  }

  // Digital Hub Tabs
  const tabs = document.querySelectorAll(".hub-tab");
  const panels = document.querySelectorAll(".hub-panel");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => t.classList.toggle("active", t === tab));
      panels.forEach(p => p.classList.toggle("active", p.id === `panel-${target}`));
    });
  });

  // Render Team Roster from data.js
  const teamGrid = document.getElementById("teamGrid");
  const filterButtons = document.querySelectorAll(".filter-chip");
  const BPH_ROLES = new Set(["Ketua", "Wakil Ketua", "Sekretaris", "Bendahara", "Bendahara II"]);

  function initials(name) {
    return (name || "?")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(s => s[0].toUpperCase())
      .join("");
  }

  const AMRA_IMG = `<img src="assets/amra-mascot.jpg" alt="Maskot Amra KKM-39 Amerta Baswara" loading="lazy" />`;

  const AMRA_LINES = [
    "Halo! Aku Amra, siap catat kas!",
    "Jangan lupa bayar iuran ya hehe",
    "Absen harian udah diisi belum?",
    "Pinjam tenda? Gas chat aku!",
    "Rekap WA jam 21:00 siap!",
  ];
  let amraLineIdx = 0;

  function renderTeam(filter = "ALL") {
    if (!teamGrid || typeof DEFAULT_MEMBERS === "undefined") return;
    const filtered = DEFAULT_MEMBERS.filter(m => {
      if (filter === "ALL") return true;
      if (filter === "BPH") return BPH_ROLES.has(m.divisi);
      return m.divisi === filter;
    });

    const cards = filtered.map(m => {
      if (m.photo) {
        return `
      <article class="member-card has-photo" data-photo="${m.photo}" data-name="${m.name}" data-role="${m.divisi} · ${m.prodi}">
        <div class="member-photo-wrap">
          <img class="member-photo" src="${m.photo}" alt="ID Card ${m.name} — ${m.divisi}" loading="lazy" />
        </div>
        <div class="member-name">${m.name}</div>
        <div class="member-role">${m.divisi}</div>
        <div class="member-prodi">${m.prodi}</div>
      </article>`;
      }
      return `
      <article class="member-card">
        <div class="member-avatar">${initials(m.name)}</div>
        <div class="member-name">${m.name}</div>
        <div class="member-role">${m.divisi}</div>
        <div class="member-prodi">${m.prodi}</div>
      </article>`;
    });

    if (filter === "ALL") {
      cards.push(`
        <article class="member-card bot-card" id="amraTeamCard" title="Klik buat nyapa Amra!">
          <div class="amra-mascot">${AMRA_IMG}</div>
          <div class="member-name">Amra</div>
          <div class="member-role">Asisten ke-15</div>
          <div class="member-prodi">Bot Kas, Inventaris &amp; Rekap</div>
          <div class="amra-card-bubble" id="amraCardBubble">${AMRA_LINES[0]}</div>
        </article>
      `);
    }

    teamGrid.innerHTML = cards.join("");

    const amraCard = document.getElementById("amraTeamCard");
    if (amraCard) {
      amraCard.addEventListener("click", () => {
        amraLineIdx = (amraLineIdx + 1) % AMRA_LINES.length;
        const bubble = document.getElementById("amraCardBubble");
        if (bubble) bubble.textContent = AMRA_LINES[amraLineIdx];
        amraCard.classList.remove("happy");
        void amraCard.offsetWidth;
        amraCard.classList.add("happy");
      });
    }
  }

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.toggle("active", b === btn));
      renderTeam(btn.dataset.filter);
    });
  });

  renderTeam("ALL");

  // ID Card Lightbox
  const lightbox = document.getElementById("idLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxName = document.getElementById("lightboxName");
  const lightboxRole = document.getElementById("lightboxRole");
  const lightboxClose = document.getElementById("lightboxClose");

  function closeLightbox() {
    if (lightbox) lightbox.classList.remove("open");
  }

  if (teamGrid && lightbox) {
    teamGrid.addEventListener("click", e => {
      const card = e.target.closest(".member-card.has-photo");
      if (!card) return;
      lightboxImg.src = card.dataset.photo;
      lightboxImg.alt = `ID Card ${card.dataset.name}`;
      lightboxName.textContent = card.dataset.name;
      lightboxRole.textContent = card.dataset.role;
      lightbox.classList.add("open");
    });
    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", e => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  // Populate dynamic links from AMERTA_CONFIG if present
  if (typeof AMERTA_CONFIG !== "undefined") {
    const driveLink = document.getElementById("driveIdCardLink");
    if (driveLink && AMERTA_CONFIG.driveIdCardUrl) {
      driveLink.href = AMERTA_CONFIG.driveIdCardUrl;
    }
  }

  // Floating Amra Public Customer Service Widget
  const amraFabBtn = document.getElementById("amraFabBtn");
  const amraPanel = document.getElementById("amraCsPanel");
  const amraClose = document.getElementById("amraCsClose");
  const amraBody = document.getElementById("amraCsBody");
  const amraChips = document.getElementById("amraCsChips");
  const amraForm = document.getElementById("amraCsForm");
  const amraInput = document.getElementById("amraCsInput");

  const AMRA_FAQ = [
    {
      label: "Tentang KKM-39",
      keys: ["apa", "tentang", "amerta", "baswara", "kkm", "kelompok", "uin"],
      answer: "KKM-39 Amerta Baswara adalah kelompok pengabdian mahasiswa LP2M UIN Maulana Malik Ibrahim Malang angkatan '24 yang bertugas di Dusun Barisan, Desa Arjowilangun, Kec. Kalipare, Kab. Malang.",
    },
    {
      label: "Lokasi & Peta",
      keys: ["lokasi", "alamat", "dimana", "di mana", "peta", "map", "posko", "kalipare", "barisan", "arjowilangun", "arjowinangun"],
      answer: `Lokasi pengabdian kami ada di Dusun Barisan, Desa Arjowilangun, Kec. Kalipare, Kab. Malang, Jawa Timur.\nLihat titiknya di bagian <a href="#peta">Peta Lokasi →</a>`,
    },
    {
      label: "Program Kerja",
      keys: ["proker", "program", "kegiatan", "kerja", "acara"],
      answer: `Fokus program kami meliputi:\n• Pendidikan (bimbel & literasi)\n• Kesehatan (PHBS & posyandu)\n• Ekonomi/UMKM (digitalisasi usaha warga)\n• Sosial & keagamaan\nDetailnya ada di tab <a href="#hub">Digital Hub →</a>`,
    },
    {
      label: "Tim & Anggota",
      keys: ["anggota", "tim", "siapa", "ketua", "divisi", "struktur", "pdd", "humas"],
      answer: `Kami terdiri dari 14 mahasiswa lintas prodi + aku (Amra, asisten ke-15)!

<strong>BPH:</strong>
1. Ilyin — Ketua
2. Alfan — Wakil Ketua
3. Mia — Sekretaris
4. Uli — Bendahara
5. Neza — Bendahara II

<strong>Divisi PDD:</strong>
6. Maura
7. Mela
8. Elsa

<strong>Divisi Perlengkapan:</strong>
9. Hafid
10. Fristya

<strong>Divisi Humas:</strong>
11. Masykur
12. Afisa

<strong>Divisi Acara:</strong>
13. Irbadl
14. Nessa

<strong>Asisten AI:</strong>
15. Amra

Cek kartu ID Card lengkapnya di bagian <a href="#tim">Tim KKM →</a>`,
    },
    {
      label: "Kontak & Sosmed",
      keys: ["kontak", "hubungi", "ig", "instagram", "tiktok", "email", "kerjasama", "kerja sama", "kolaborasi", "umkm", "wa"],
      answer: `Bisa hubungi kami lewat:\n• Email: <a href="mailto:Kkm39.amertabaswara@gmail.com">Kkm39.amertabaswara@gmail.com</a>\n• IG: <a href="https://instagram.com/kkm.amertabaswara39" target="_blank" rel="noopener">@kkm.amertabaswara39</a>\n• TikTok: <a href="https://www.tiktok.com/@kkm_amra39" target="_blank" rel="noopener">@kkm_amra39</a>`,
    },
    {
      label: "Portal Internal",
      keys: ["portal", "login", "pin", "kas", "iuran", "absen", "inventaris", "perlengkapan"],
      answer: `Untuk anggota KKM-39 yang mau catat kas, iuran, absen, inventaris, atau kelola PDD, silakan masuk lewat <a href="portal.html">Portal Tim (Login PIN) →</a>`,
    },
  ];

  function addCsMessage(role, html) {
    if (!amraBody) return;
    const div = document.createElement("div");
    div.className = `amra-msg ${role}`;
    div.innerHTML = html;
    amraBody.appendChild(div);
    amraBody.scrollTop = amraBody.scrollHeight;
  }

  function answerCsQuery(text) {
    const q = (text || "").toLowerCase();
    const match = AMRA_FAQ.find(item => item.keys.some(k => q.includes(k)));
    if (match) return match.answer;
    return `Aku belum nangkep maksudnya nih 😅 Coba klik salah satu tombol pertanyaan di bawah, atau hubungi tim lewat email <a href="mailto:Kkm39.amertabaswara@gmail.com">Kkm39.amertabaswara@gmail.com</a> ya!`;
  }

  if (amraFabBtn && amraPanel && amraBody && amraChips) {
    amraFabBtn.innerHTML = AMRA_IMG;
    addCsMessage("bot", "Halo! Aku <strong>Amra</strong>, asisten info KKM-39 Amerta Baswara 👋\nAda yang mau ditanyakan? Pilih topik di bawah atau ketik langsung ya!");

    amraChips.innerHTML = AMRA_FAQ.map((f, i) => `<button type="button" class="amra-chip" data-faq="${i}">${f.label}</button>`).join("");
    amraChips.addEventListener("click", e => {
      const chip = e.target.closest("[data-faq]");
      if (!chip) return;
      const item = AMRA_FAQ[Number(chip.dataset.faq)];
      if (!item) return;
      addCsMessage("user", item.label);
      setTimeout(() => addCsMessage("bot", item.answer), 180);
    });

    amraFabBtn.addEventListener("click", () => {
      amraPanel.classList.toggle("open");
      if (amraPanel.classList.contains("open")) {
        amraBody.scrollTop = amraBody.scrollHeight;
      }
    });
    if (amraClose) {
      amraClose.addEventListener("click", () => amraPanel.classList.remove("open"));
    }
    amraBody.addEventListener("click", e => {
      if (e.target.closest("a[href^='#']")) {
        amraPanel.classList.remove("open");
      }
    });
    if (amraForm && amraInput) {
      amraForm.addEventListener("submit", e => {
        e.preventDefault();
        const text = amraInput.value.trim();
        if (!text) return;
        amraInput.value = "";
        addCsMessage("user", text.replace(/</g, "&lt;"));
        setTimeout(() => addCsMessage("bot", answerCsQuery(text)), 220);
      });
    }
    document.addEventListener("click", e => {
      if (!e.target.closest(".amra-fab")) {
        amraPanel.classList.remove("open");
      }
    });
  }

  // Public Articles Section (syncs from Google Sheets + localStorage fallback)
  const articlesGrid = document.getElementById("publicArticlesGrid");
  const articleModal = document.getElementById("articleModal");
  const articleModalBody = document.getElementById("articleModalBody");
  const articleModalClose = document.getElementById("articleModalClose");
  let publicArticles = [];

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatArticleDate(iso) {
    if (!iso) return "-";
    const parts = String(iso).split("-");
    if (parts.length !== 3) return iso;
    const bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    return `${Number(parts[2])} ${bulan[Number(parts[1]) - 1] || parts[1]} ${parts[0]}`;
  }

  function openPublicArticle(idx) {
    const ar = publicArticles[idx];
    if (!ar || !articleModal || !articleModalBody) return;
    articleModalBody.innerHTML = `
      ${ar.cover ? `<img class="article-modal-cover" src="${escHtml(ar.cover)}" alt="${escHtml(ar.title)}" />` : ""}
      <div class="article-modal-meta">
        <span class="article-badge">${escHtml(ar.category || "Kegiatan")}</span>
        <span class="article-date">${formatArticleDate(ar.date)}</span>
        <span class="article-author">Oleh ${escHtml(ar.author || "BPH KKM-39")}</span>
      </div>
      <h3 class="article-modal-title">${escHtml(ar.title)}</h3>
      ${ar.excerpt ? `<p class="article-modal-excerpt">${escHtml(ar.excerpt)}</p>` : ""}
      <div class="article-modal-content">${escHtml(ar.content || "")}</div>
    `;
    articleModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closePublicArticle() {
    if (!articleModal) return;
    articleModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (articleModalClose) articleModalClose.addEventListener("click", closePublicArticle);
  if (articleModal) {
    articleModal.addEventListener("click", e => {
      if (e.target === articleModal) closePublicArticle();
    });
  }

  function renderPublicArticles(list) {
    if (!articlesGrid) return;
    publicArticles = Array.isArray(list) ? list : [];
    if (!publicArticles.length) {
      articlesGrid.innerHTML = `<div class="articles-empty">Belum ada artikel yang dipublikasikan. Artikel terbaru dari <strong>KKM-39 Amerta Baswara</strong> akan segera hadir di sini!</div>`;
      return;
    }
    articlesGrid.innerHTML = publicArticles.map((ar, idx) => `
      <article class="article-card" data-open-article="${idx}">
        <div class="article-cover-wrap">
          ${ar.cover
            ? `<img src="${escHtml(ar.cover)}" alt="${escHtml(ar.title)}" loading="lazy" />`
            : `<div class="article-cover-placeholder">AMERTA BASWARA</div>`}
        </div>
        <div class="article-body">
          <div class="article-meta">
            <span class="article-badge">${escHtml(ar.category || "Kegiatan")}</span>
            <span class="article-date">${formatArticleDate(ar.date)}</span>
          </div>
          <h3 class="article-title">${escHtml(ar.title)}</h3>
          <p class="article-excerpt">${escHtml(ar.excerpt || String(ar.content || "").slice(0, 120) + (String(ar.content || "").length > 120 ? "..." : ""))}</p>
          <div class="article-footer">
            <span class="article-author">Oleh ${escHtml(ar.author || "BPH")}</span>
            <span class="article-read-more">Baca selengkapnya →</span>
          </div>
        </div>
      </article>
    `).join("");
    articlesGrid.querySelectorAll("[data-open-article]").forEach(card => {
      card.addEventListener("click", () => openPublicArticle(Number(card.dataset.openArticle)));
    });
  }

  async function loadPublicArticles() {
    if (!articlesGrid || typeof AMERTA_CONFIG === "undefined") return;
    let localArticles = [];
    try {
      const raw = localStorage.getItem(AMERTA_CONFIG.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.articles)) localArticles = parsed.articles;
      }
    } catch {}
    renderPublicArticles(localArticles);

    if (AMERTA_CONFIG.defaultSheetsUrl) {
      try {
        const res = await fetch(`${AMERTA_CONFIG.defaultSheetsUrl}?action=get_all&t=${Date.now()}`, { cache: "no-store" });
        const json = await res.json();
        if (json && json.data && Array.isArray(json.data.articles) && json.data.articles.length > 0) {
          renderPublicArticles(json.data.articles);
        }
        if (json && json.data && Array.isArray(json.data.pddDocs) && json.data.pddDocs.length > 0) {
          renderPublicDocs(json.data.pddDocs);
        }
      } catch {}
    }
  }

  // Public Documentation Gallery (uploaded from PDD & Media)
  const docsGrid = document.getElementById("publicDocsGrid");
  let publicDocs = [];

  function openPublicDoc(idx) {
    const doc = publicDocs[idx];
    if (!doc || !articleModal || !articleModalBody) return;
    articleModalBody.innerHTML = `
      <img class="article-modal-cover" src="${escHtml(doc.image)}" alt="${escHtml(doc.caption || "Dokumentasi")}" style="max-height:70vh;object-fit:contain;background:#0f172a" />
      <div class="article-modal-meta">
        <span class="article-badge">Dokumentasi PDD</span>
        <span class="article-date">${formatArticleDate(doc.date)}</span>
        <span class="article-author">Oleh ${escHtml(doc.uploader || "PDD KKM-39")}</span>
      </div>
      <div class="article-modal-content" style="margin-top:10px">${escHtml(doc.caption || "")}</div>
    `;
    articleModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function renderPublicDocs(list) {
    if (!docsGrid) return;
    publicDocs = Array.isArray(list) ? list : [];
    if (!publicDocs.length) {
      docsGrid.innerHTML = `<div class="articles-empty">Belum ada foto dokumentasi yang di-upload oleh Divisi PDD.</div>`;
      return;
    }
    docsGrid.innerHTML = publicDocs.map((doc, idx) => `
      <figure class="doc-card" data-open-doc="${idx}">
        <div class="doc-img-wrap">
          <img src="${escHtml(doc.image)}" alt="${escHtml(doc.caption || "Dokumentasi KKM-39")}" loading="lazy" />
        </div>
        <figcaption class="doc-body">
          <div class="doc-meta">
            <span class="doc-date">📅 ${formatArticleDate(doc.date)}</span>
            <span class="doc-uploader">${escHtml(doc.uploader || "PDD")}</span>
          </div>
          <p class="doc-caption">${escHtml(doc.caption || "")}</p>
        </figcaption>
      </figure>
    `).join("");
    docsGrid.querySelectorAll("[data-open-doc]").forEach(el => {
      el.addEventListener("click", () => openPublicDoc(Number(el.dataset.openDoc)));
    });
  }

  function loadLocalDocs() {
    if (!docsGrid || typeof AMERTA_CONFIG === "undefined") return;
    let localDocs = [];
    try {
      const raw = localStorage.getItem(AMERTA_CONFIG.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.pddDocs)) localDocs = parsed.pddDocs;
      }
    } catch {}
    renderPublicDocs(localDocs);
  }

  loadLocalDocs();
  loadPublicArticles();
})();
