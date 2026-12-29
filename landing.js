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

  function renderTeam(filter = "ALL") {
    if (!teamGrid || typeof DEFAULT_MEMBERS === "undefined") return;
    const filtered = DEFAULT_MEMBERS.filter(m => {
      if (filter === "ALL") return true;
      if (filter === "BPH") return BPH_ROLES.has(m.divisi);
      return m.divisi === filter;
    });

    const cards = filtered.map(m => `
      <article class="member-card">
        <div class="member-avatar">${initials(m.name)}</div>
        <div class="member-name">${m.name}</div>
        <div class="member-role">${m.divisi}</div>
        <div class="member-prodi">${m.prodi}</div>
      </article>
    `);

    if (filter === "ALL") {
      cards.push(`
        <article class="member-card bot-card">
          <div class="member-avatar">AI</div>
          <div class="member-name">Amra</div>
          <div class="member-role">Asisten ke-15</div>
          <div class="member-prodi">Bot Kas, Inventaris &amp; Rekap</div>
        </article>
      `);
    }

    teamGrid.innerHTML = cards.join("");
  }

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.toggle("active", b === btn));
      renderTeam(btn.dataset.filter);
    });
  });

  renderTeam("ALL");

  // Populate dynamic links from AMERTA_CONFIG if present
  if (typeof AMERTA_CONFIG !== "undefined") {
    const driveLink = document.getElementById("driveIdCardLink");
    if (driveLink && AMERTA_CONFIG.driveIdCardUrl) {
      driveLink.href = AMERTA_CONFIG.driveIdCardUrl;
    }
  }
})();
