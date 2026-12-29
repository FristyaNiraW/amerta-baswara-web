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

  const AMRA_SVG = `
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Sparkles -->
      <path class="amra-sparkle" d="M22 24 L25 31 L32 34 L25 37 L22 44 L19 37 L12 34 L19 31 Z" fill="#e8c93a"/>
      <path class="amra-sparkle delay" d="M100 18 L102 23 L107 25 L102 27 L100 32 L98 27 L93 25 L98 23 Z" fill="#7dd3fc"/>
      <!-- Antenna -->
      <line x1="60" y1="30" x2="60" y2="17" stroke="#e8c93a" stroke-width="4" stroke-linecap="round"/>
      <circle class="amra-antenna-glow" cx="60" cy="14" r="6.5" fill="#e8c93a"/>
      <!-- Ears -->
      <rect x="20" y="52" width="8" height="20" rx="4" fill="#e8c93a"/>
      <rect x="92" y="52" width="8" height="20" rx="4" fill="#e8c93a"/>
      <!-- Head / Body -->
      <rect x="26" y="30" width="68" height="58" rx="22" fill="#242f48" stroke="#e8c93a" stroke-width="3.5"/>
      <!-- Visor screen -->
      <rect x="35" y="42" width="50" height="30" rx="12" fill="#131928"/>
      <!-- Glowing blinking eyes -->
      <ellipse class="amra-eye" cx="49" cy="57" rx="5.5" ry="6.5" fill="#e8c93a"/>
      <ellipse class="amra-eye" cx="71" cy="57" rx="5.5" ry="6.5" fill="#e8c93a"/>
      <!-- Smile -->
      <path d="M52 67 Q60 73 68 67" stroke="#7dd3fc" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <!-- Small body base with wave stripe -->
      <rect x="40" y="88" width="40" height="18" rx="9" fill="#1b2336" stroke="#e8c93a" stroke-width="2.5"/>
      <path d="M46 97 Q53 92 60 97 T74 97" stroke="#0e94b3" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <!-- Waving hand -->
      <g class="amra-hand-wave">
        <rect x="96" y="64" width="12" height="18" rx="6" fill="#e8c93a" transform="rotate(-18 96 64)"/>
      </g>
    </svg>`;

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
          <div class="amra-mascot">${AMRA_SVG}</div>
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
    amraFabBtn.innerHTML = AMRA_SVG;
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
