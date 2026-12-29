/* =========================================================================
   KKM-39 Amerta Baswara — Public Digital Hub Interactions
   Uses DEFAULT_MEMBERS and AMERTA_CONFIG from data.js
   ========================================================================= */

(function () {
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

  // Floating Amra corner widget
  const amraFabBtn = document.getElementById("amraFabBtn");
  const amraFabBubble = document.getElementById("amraFabBubble");
  const amraFabText = document.getElementById("amraFabText");
  if (amraFabBtn) {
    amraFabBtn.innerHTML = AMRA_IMG;
    let fabIdx = 0;
    amraFabBtn.addEventListener("click", () => {
      if (!amraFabBubble) return;
      const isOpen = amraFabBubble.classList.contains("show");
      if (isOpen) {
        fabIdx = (fabIdx + 1) % AMRA_LINES.length;
        if (amraFabText) amraFabText.textContent = AMRA_LINES[fabIdx];
      } else {
        amraFabBubble.classList.add("show");
      }
    });
    // Close bubble when clicking outside
    document.addEventListener("click", e => {
      if (!e.target.closest(".amra-fab") && amraFabBubble) {
        amraFabBubble.classList.remove("show");
      }
    });
  }
})();
