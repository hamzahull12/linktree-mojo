/* ==========================================================================
   Linktree Mojo - Application JavaScript Logic
   ========================================================================== */

// Default Demo State
const DEFAULT_STATE = {
  profile: {
    name: "MOJO GARAGE",
    bio: "Terima Jual Beli Motor 🏍️💨 | Unit Bekas Bergaransi, Cek Katalog & WA Admin",
    avatar: "./logo.jpg",
    verified: true
  },
  theme: {
    preset: "cyber-dark", // cyber-dark, glass-dark, sunset-glow, emerald-dark, luxury-gold
    buttonShape: "shape-pill",
    fontFamily: "'Outfit', sans-serif",
    hoverEffect: "hover-lift"
  },
  socials: {
    instagram: "https://instagram.com/mojogarage29",
    tiktok: "https://tiktok.com/@mojogarage",
    youtube: "",
    whatsapp: "https://wa.me/6285161892004",
    github: "",
    linkedin: "",
    twitter: "",
    email: ""
  },
  links: [
    {
      id: "link-1",
      title: "🌐 Website Resmi Mojo Garage",
      url: "https://mojogarage.vercel.app",
      icon: "fa-solid fa-globe",
      badge: "OFFICIAL WEB",
      animation: "pulse",
      active: true,
      clicks: 310
    },
    {
      id: "link-2",
      title: "💬 WhatsApp Admin (085161892004)",
      url: "https://wa.me/6285161892004?text=Halo%20Mojo%20Garage,%20saya%20mau%20tanya%20unit%20motor",
      icon: "fa-brands fa-whatsapp",
      badge: "FAST RESPONSE",
      animation: "bounce",
      active: true,
      clicks: 245
    },
    {
      id: "link-3",
      title: "📸 Instagram @mojogarage29",
      url: "https://instagram.com/mojogarage29",
      icon: "fa-brands fa-instagram",
      badge: "PROMO & UPDATES",
      animation: "none",
      active: true,
      clicks: 180
    },
    {
      id: "link-4",
      title: "🎵 TikTok @mojogarage",
      url: "https://tiktok.com/@mojogarage",
      icon: "fa-brands fa-tiktok",
      badge: "VIDEO UNIT",
      animation: "none",
      active: true,
      clicks: 140
    }
  ],
  analytics: {
    totalViews: 850
  }
};

// Available Theme Metadata
const THEME_PRESETS = [
  { id: "cyber-dark", name: "Cyber Neon", circle: "linear-gradient(135deg, #0d1117, #00f2fe)" },
  { id: "glass-dark", name: "Glassmorphism", circle: "linear-gradient(135deg, #311b92, #a855f7)" },
  { id: "sunset-glow", name: "Sunset Glow", circle: "linear-gradient(135deg, #7c2d12, #fb923c)" },
  { id: "emerald-dark", name: "Emerald", circle: "linear-gradient(135deg, #064e3b, #34d399)" },
  { id: "luxury-gold", name: "Luxury Gold", circle: "linear-gradient(135deg, #1c1917, #fbbf24)" }
];

// Available Social Platforms
const SOCIAL_PLATFORMS = [
  { id: "instagram", name: "Instagram", icon: "fa-brands fa-instagram", bg: "#e1306c" },
  { id: "tiktok", name: "TikTok", icon: "fa-brands fa-tiktok", bg: "#000000" },
  { id: "youtube", name: "YouTube", icon: "fa-brands fa-youtube", bg: "#ff0000" },
  { id: "whatsapp", name: "WhatsApp", icon: "fa-brands fa-whatsapp", bg: "#25d366" },
  { id: "github", name: "GitHub", icon: "fa-brands fa-github", bg: "#333333" },
  { id: "linkedin", name: "LinkedIn", icon: "fa-brands fa-linkedin-in", bg: "#0077b5" },
  { id: "twitter", name: "X (Twitter)", icon: "fa-brands fa-x-twitter", bg: "#1da1f2" },
  { id: "email", name: "Email", icon: "fa-solid fa-envelope", bg: "#ea4335" }
];

// App State Reference
let appState = JSON.parse(JSON.stringify(DEFAULT_STATE));

/* --- Initialization --- */
document.addEventListener("DOMContentLoaded", () => {
  loadStateFromLocalStorage();
  initEditorTabs();
  initFormInputs();
  renderPresetThemesGrid();
  renderSocialsInputs();
  renderAll();
  
  // Track page view
  appState.analytics.totalViews++;
  saveStateToLocalStorage();
  updateAnalyticsView();
});

/* --- Local Storage State --- */
function loadStateFromLocalStorage() {
  const saved = localStorage.getItem("linktree_mojo_state");
  if (saved) {
    try {
      appState = JSON.parse(saved);
    } catch (e) {
      console.error("Failed to parse saved state:", e);
      appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }
}

function saveStateToLocalStorage() {
  localStorage.setItem("linktree_mojo_state", JSON.stringify(appState));
}

/* --- App View Modes (Builder vs Public Bio) --- */
window.setAppMode = function(mode) {
  const body = document.body;
  const btnBuilder = document.getElementById("btn-mode-builder");
  const btnPreview = document.getElementById("btn-mode-preview");

  if (mode === "preview") {
    body.classList.add("mode-preview");
    btnBuilder.classList.remove("active");
    btnPreview.classList.add("active");
  } else {
    body.classList.remove("mode-preview");
    btnBuilder.classList.add("active");
    btnPreview.classList.remove("active");
  }
};

/* --- Editor Tabs Navigation --- */
function initEditorTabs() {
  const tabBtns = document.querySelectorAll(".editor-tabs .tab-btn");
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));

      btn.classList.add("active");
      const targetId = btn.getAttribute("data-tab");
      document.getElementById(targetId).classList.add("active");
    });
  });
}

/* --- Populate Editor Inputs from State --- */
function initFormInputs() {
  // Profile
  document.getElementById("input-avatar-url").value = appState.profile.avatar;
  document.getElementById("input-name").value = appState.profile.name;
  document.getElementById("input-bio").value = appState.profile.bio;
  document.getElementById("check-verified").checked = appState.profile.verified;

  // Theme controls
  document.getElementById("select-button-shape").value = appState.theme.buttonShape || "shape-pill";
  document.getElementById("select-font-family").value = appState.theme.fontFamily || "'Outfit', sans-serif";
  document.getElementById("select-animation-effect").value = appState.theme.hoverEffect || "hover-lift";
}

/* --- Master Render Function --- */
function renderAll() {
  renderEditorLinksList();
  renderBioScreen();
  updateAnalyticsView();
}

/* --- PROFILE EDIT LOGIC --- */
window.updateProfileFromForm = function() {
  appState.profile.avatar = document.getElementById("input-avatar-url").value.trim() || DEFAULT_STATE.profile.avatar;
  appState.profile.name = document.getElementById("input-name").value.trim() || "Nama Kamu";
  appState.profile.bio = document.getElementById("input-bio").value.trim();
  appState.profile.verified = document.getElementById("check-verified").checked;

  saveStateToLocalStorage();
  renderBioScreen();
};

window.generateRandomAvatar = function() {
  const seeds = ["Felix", "Aneka", "Zack", "Molly", "Buster", "Luna", "Jasper", "Callie"];
  const randomSeed = seeds[Math.floor(Math.random() * seeds.length)];
  const avatarUrl = `https://api.dicebear.com/7.x/bottts/svg?seed=${randomSeed}`;
  document.getElementById("input-avatar-url").value = avatarUrl;
  updateProfileFromForm();
};

/* --- LINKS MANAGEMENT LOGIC --- */
function renderEditorLinksList() {
  const container = document.getElementById("links-editor-list");
  const countBadge = document.getElementById("links-count-badge");
  countBadge.textContent = appState.links.length;

  if (appState.links.length === 0) {
    container.innerHTML = `
      <div class="text-center p-4 text-muted">
        <i class="fa-solid fa-link-slash fa-2x mb-2"></i>
        <p>Belum ada link. Klik "Tambah Link Baru" di atas.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = appState.links.map((link, idx) => `
    <div class="link-editor-item">
      <div class="link-item-left">
        <div class="drag-handle" title="Urutan">
          <i class="fa-solid fa-grip-vertical"></i>
        </div>
        <div class="link-item-icon">
          <i class="${link.icon || 'fa-solid fa-link'}"></i>
        </div>
        <div class="link-item-info">
          <div class="link-item-title">
            ${escapeHtml(link.title)}
            ${link.badge ? `<span class="badge-tag">${escapeHtml(link.badge)}</span>` : ''}
          </div>
          <div class="link-item-url">${escapeHtml(link.url)}</div>
        </div>
      </div>
      
      <div class="link-item-actions">
        <button class="btn btn-sm btn-text" onclick="moveLinkItem(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} title="Pindah Ke Atas">
          <i class="fa-solid fa-chevron-up"></i>
        </button>
        <button class="btn btn-sm btn-text" onclick="moveLinkItem(${idx}, 1)" ${idx === appState.links.length - 1 ? 'disabled' : ''} title="Pindah Ke Bawah">
          <i class="fa-solid fa-chevron-down"></i>
        </button>
        <button class="btn btn-sm btn-outline" onclick="openEditLinkModal('${link.id}')" title="Edit Link">
          <i class="fa-solid fa-pen"></i>
        </button>
        <button class="btn btn-sm btn-danger" onclick="deleteLinkItem('${link.id}')" title="Hapus Link">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    </div>
  `).join('');
}

window.moveLinkItem = function(index, direction) {
  const targetIndex = index + direction;
  if (targetIndex < 0 || targetIndex >= appState.links.length) return;

  const temp = appState.links[index];
  appState.links[index] = appState.links[targetIndex];
  appState.links[targetIndex] = temp;

  saveStateToLocalStorage();
  renderAll();
};

window.deleteLinkItem = function(id) {
  if (confirm("Apakah kamu yakin ingin menghapus link ini?")) {
    appState.links = appState.links.filter(l => l.id !== id);
    saveStateToLocalStorage();
    renderAll();
  }
};

/* --- MODAL LINK EDIT / ADD --- */
window.addNewLinkModal = function() {
  document.getElementById("modal-link-title").innerHTML = '<i class="fa-solid fa-plus"></i> Tambah Link Baru';
  document.getElementById("edit-link-id").value = "";
  document.getElementById("edit-link-title-input").value = "";
  document.getElementById("edit-link-url-input").value = "https://";
  document.getElementById("edit-link-icon-input").value = "fa-solid fa-link";
  document.getElementById("edit-link-badge-input").value = "";
  document.getElementById("edit-link-animation-input").value = "none";
  document.getElementById("edit-link-active-input").checked = true;

  previewModalIcon();
  openModal("modal-link-form");
};

window.openEditLinkModal = function(id) {
  const link = appState.links.find(l => l.id === id);
  if (!link) return;

  document.getElementById("modal-link-title").innerHTML = '<i class="fa-solid fa-pen"></i> Edit Link';
  document.getElementById("edit-link-id").value = link.id;
  document.getElementById("edit-link-title-input").value = link.title;
  document.getElementById("edit-link-url-input").value = link.url;
  document.getElementById("edit-link-icon-input").value = link.icon || "fa-solid fa-link";
  document.getElementById("edit-link-badge-input").value = link.badge || "";
  document.getElementById("edit-link-animation-input").value = link.animation || "none";
  document.getElementById("edit-link-active-input").checked = link.active !== false;

  previewModalIcon();
  openModal("modal-link-form");
};

window.previewModalIcon = function() {
  const iconClass = document.getElementById("edit-link-icon-input").value.trim();
  const previewBox = document.getElementById("modal-icon-preview-box");
  previewBox.innerHTML = `<i class="${iconClass || 'fa-solid fa-link'}"></i>`;
};

window.saveLinkFromModal = function() {
  const id = document.getElementById("edit-link-id").value;
  const title = document.getElementById("edit-link-title-input").value.trim();
  const url = document.getElementById("edit-link-url-input").value.trim();
  const icon = document.getElementById("edit-link-icon-input").value.trim();
  const badge = document.getElementById("edit-link-badge-input").value.trim();
  const animation = document.getElementById("edit-link-animation-input").value;
  const active = document.getElementById("edit-link-active-input").checked;

  if (!title || !url) {
    alert("Judul dan URL tidak boleh kosong!");
    return;
  }

  if (id) {
    // Update
    const link = appState.links.find(l => l.id === id);
    if (link) {
      link.title = title;
      link.url = url;
      link.icon = icon;
      link.badge = badge;
      link.animation = animation;
      link.active = active;
    }
  } else {
    // Create new
    const newId = "link-" + Date.now();
    appState.links.push({
      id: newId,
      title,
      url,
      icon,
      badge,
      animation,
      active,
      clicks: 0
    });
  }

  saveStateToLocalStorage();
  renderAll();
  closeModal("modal-link-form");
};

/* --- SOCIAL MEDIA INPUTS LOGIC --- */
function renderSocialsInputs() {
  const container = document.getElementById("socials-form-grid");
  container.innerHTML = SOCIAL_PLATFORMS.map(platform => `
    <div class="social-input-card">
      <div class="social-icon-box" style="background: ${platform.bg}">
        <i class="${platform.icon}"></i>
      </div>
      <input type="url" 
             placeholder="${platform.name} URL..." 
             value="${escapeHtml(appState.socials[platform.id] || '')}"
             oninput="updateSocialInput('${platform.id}', this.value)">
    </div>
  `).join('');
}

window.updateSocialInput = function(platformKey, value) {
  appState.socials[platformKey] = value.trim();
  saveStateToLocalStorage();
  renderBioScreen();
};

/* --- THEMES LOGIC --- */
function renderPresetThemesGrid() {
  const container = document.getElementById("themes-preset-grid");
  container.innerHTML = THEME_PRESETS.map(preset => `
    <div class="theme-card ${appState.theme.preset === preset.id ? 'active' : ''}" onclick="selectThemePreset('${preset.id}')">
      <div class="theme-preview-circle" style="background: ${preset.circle}"></div>
      <span class="theme-name">${preset.name}</span>
    </div>
  `).join('');
}

window.selectThemePreset = function(presetId) {
  appState.theme.preset = presetId;
  saveStateToLocalStorage();
  renderPresetThemesGrid();
  renderBioScreen();
};

window.updateThemeStyleFromForm = function() {
  appState.theme.buttonShape = document.getElementById("select-button-shape").value;
  appState.theme.fontFamily = document.getElementById("select-font-family").value;
  appState.theme.hoverEffect = document.getElementById("select-animation-effect").value;

  saveStateToLocalStorage();
  renderBioScreen();
};

/* --- BIO SCREEN RENDER (LIVE PREVIEW) --- */
function renderBioScreen() {
  const body = document.body;
  const bioScreen = document.getElementById("bio-screen-render");

  // Apply Theme Preset CSS Class to Body
  THEME_PRESETS.forEach(p => body.classList.remove(`theme-${p.id}`));
  body.classList.add(`theme-${appState.theme.preset}`);

  // Apply custom font & button shape variables
  bioScreen.style.setProperty("--bio-font-family", appState.theme.fontFamily);
  
  let btnRadius = "9999px";
  if (appState.theme.buttonShape === "shape-rounded") btnRadius = "12px";
  if (appState.theme.buttonShape === "shape-sharp") btnRadius = "2px";
  bioScreen.style.setProperty("--bio-btn-radius", btnRadius);

  // Render Avatar, Name, Bio, Badge
  const avatarImg = document.getElementById("bio-avatar-img");
  avatarImg.src = appState.profile.avatar;
  avatarImg.onerror = () => { avatarImg.src = DEFAULT_STATE.profile.avatar; };

  document.getElementById("bio-display-name").textContent = appState.profile.name;
  
  const bioDesc = document.getElementById("bio-description");
  bioDesc.textContent = appState.profile.bio;
  bioDesc.style.display = appState.profile.bio ? "block" : "none";

  document.getElementById("bio-verified-badge").style.display = appState.profile.verified ? "inline-flex" : "none";

  // Render Social Icons Row
  const socialsContainer = document.getElementById("bio-socials-container");
  const activeSocials = SOCIAL_PLATFORMS.filter(p => appState.socials[p.id]);

  socialsContainer.innerHTML = activeSocials.map(p => `
    <a href="${escapeHtml(appState.socials[p.id])}" target="_blank" rel="noopener noreferrer" class="bio-social-link" title="${p.name}">
      <i class="${p.icon}"></i>
    </a>
  `).join('');

  // Render Links Stack
  const linksContainer = document.getElementById("bio-links-container");
  const activeLinks = appState.links.filter(l => l.active !== false);

  if (activeLinks.length === 0) {
    linksContainer.innerHTML = `<div class="text-center p-3 text-muted">Belum ada link publik yang ditambahkan.</div>`;
    return;
  }

  linksContainer.innerHTML = activeLinks.map(link => {
    let animClass = "";
    if (link.animation === "pulse") animClass = "anim-pulse";
    if (link.animation === "bounce") animClass = "anim-bounce";
    if (link.animation === "shimmer") animClass = "anim-shimmer";

    return `
      <a href="${escapeHtml(link.url)}" 
         target="_blank" 
         rel="noopener noreferrer"
         class="bio-link-btn ${animClass}" 
         onclick="trackLinkClick('${link.id}')">
        <div class="bio-link-content">
          <i class="${link.icon || 'fa-solid fa-link'} bio-link-icon"></i>
          <span>${escapeHtml(link.title)}</span>
        </div>
        ${link.badge ? `<span class="bio-link-badge">${escapeHtml(link.badge)}</span>` : ''}
      </a>
    `;
  }).join('');
}

/* --- ANALYTICS LOGIC --- */
window.trackLinkClick = function(id) {
  const link = appState.links.find(l => l.id === id);
  if (link) {
    link.clicks = (link.clicks || 0) + 1;
    saveStateToLocalStorage();
    updateAnalyticsView();
  }
};

function updateAnalyticsView() {
  document.getElementById("stat-total-views").textContent = appState.analytics.totalViews || 0;

  const totalClicks = appState.links.reduce((acc, l) => acc + (l.clicks || 0), 0);
  document.getElementById("stat-total-clicks").textContent = totalClicks;

  // Find top link
  let topLink = "-";
  if (appState.links.length > 0) {
    const sorted = [...appState.links].sort((a, b) => (b.clicks || 0) - (a.clicks || 0));
    if (sorted[0] && (sorted[0].clicks || 0) > 0) {
      topLink = sorted[0].title;
    }
  }
  document.getElementById("stat-top-link").textContent = topLink;

  // Render detail breakdown list
  const listContainer = document.getElementById("analytics-detail-list");
  listContainer.innerHTML = appState.links.map(l => `
    <div class="analytics-row">
      <span class="truncate"><strong>${escapeHtml(l.title)}</strong></span>
      <span class="badge-standalone">${l.clicks || 0} Klik</span>
    </div>
  `).join('');
}

window.resetAnalyticsStats = function() {
  if (confirm("Reset seluruh data statistik klik ke 0?")) {
    appState.analytics.totalViews = 0;
    appState.links.forEach(l => l.clicks = 0);
    saveStateToLocalStorage();
    updateAnalyticsView();
  }
};

/* --- STANDALONE SINGLE HTML EXPORTER --- */
window.exportStandaloneHtml = function() {
  const themeClass = `theme-${appState.theme.preset}`;
  const fontStyle = appState.theme.fontFamily;
  let btnRadius = "9999px";
  if (appState.theme.buttonShape === "shape-rounded") btnRadius = "12px";
  if (appState.theme.buttonShape === "shape-sharp") btnRadius = "2px";

  const activeSocials = SOCIAL_PLATFORMS.filter(p => appState.socials[p.id]);
  const activeLinks = appState.links.filter(l => l.active !== false);

  const htmlContent = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(appState.profile.name)} - Bio Link</title>
  <meta name="description" content="${escapeHtml(appState.profile.bio)}">
  
  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Outfit:wght@500;700;800&family=Plus+Jakarta+Sans:wght@500;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
  
  <!-- FontAwesome Icons -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <style>
    :root {
      --bio-bg: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
      --bio-card-bg: rgba(255, 255, 255, 0.08);
      --bio-card-border: rgba(255, 255, 255, 0.15);
      --bio-card-text: #ffffff;
      --bio-card-hover-bg: rgba(255, 255, 255, 0.18);
      --bio-accent-color: #38bdf8;
      --bio-font-family: ${fontStyle};
      --bio-btn-radius: ${btnRadius};
    }

    .theme-cyber-dark {
      --bio-bg: radial-gradient(circle at top left, #0d1117, #010409 100%);
      --bio-card-bg: rgba(13, 17, 23, 0.8);
      --bio-card-border: #00f2fe;
      --bio-card-text: #00f2fe;
      --bio-card-hover-bg: #00f2fe;
      --bio-card-hover-text: #010409;
      --bio-accent-color: #4facfe;
    }
    .theme-glass-dark {
      --bio-bg: radial-gradient(circle at 50% 0%, #311b92 0%, #000000 100%);
      --bio-card-bg: rgba(255, 255, 255, 0.07);
      --bio-card-border: rgba(255, 255, 255, 0.25);
      --bio-card-text: #ffffff;
      --bio-card-hover-bg: rgba(255, 255, 255, 0.22);
      --bio-accent-color: #a855f7;
    }
    .theme-sunset-glow {
      --bio-bg: linear-gradient(160deg, #431407 0%, #7c2d12 40%, #1e1b4b 100%);
      --bio-card-bg: rgba(251, 146, 60, 0.12);
      --bio-card-border: rgba(251, 146, 60, 0.3);
      --bio-card-text: #ffedd5;
      --bio-card-hover-bg: rgba(251, 146, 60, 0.3);
      --bio-accent-color: #fb923c;
    }
    .theme-emerald-dark {
      --bio-bg: linear-gradient(135deg, #064e3b 0%, #022c22 100%);
      --bio-card-bg: rgba(16, 185, 129, 0.12);
      --bio-card-border: rgba(52, 211, 153, 0.3);
      --bio-card-text: #ecfdf5;
      --bio-card-hover-bg: rgba(52, 211, 153, 0.28);
      --bio-accent-color: #34d399;
    }
    .theme-luxury-gold {
      --bio-bg: radial-gradient(circle at center, #1c1917 0%, #0c0a09 100%);
      --bio-card-bg: rgba(217, 119, 6, 0.1);
      --bio-card-border: rgba(245, 158, 11, 0.5);
      --bio-card-text: #fef3c7;
      --bio-card-hover-bg: #f59e0b;
      --bio-card-hover-text: #0c0a09;
      --bio-accent-color: #fbbf24;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: var(--bio-font-family);
      background: var(--bio-bg);
      color: var(--bio-card-text);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      padding: 40px 16px;
    }

    .bio-wrapper {
      width: 100%;
      max-width: 480px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .avatar-wrapper {
      width: 96px;
      height: 96px;
      border-radius: 50%;
      padding: 3px;
      background: linear-gradient(135deg, var(--bio-accent-color), rgba(255,255,255,0.4));
      margin-bottom: 14px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    }
    .avatar-wrapper img {
      width: 100%; height: 100%; border-radius: 50%; object-fit: cover;
    }

    .bio-name {
      font-size: 22px; font-weight: 700; margin-bottom: 6px; display: flex; align-items: center; gap: 6px;
    }
    .verified-icon { color: var(--bio-accent-color); }
    .bio-tagline { font-size: 14px; opacity: 0.85; text-align: center; max-width: 340px; margin-bottom: 20px; line-height: 1.4; }

    .socials-row { display: flex; gap: 14px; margin-bottom: 28px; flex-wrap: wrap; justify-content: center; }
    .social-btn {
      width: 42px; height: 42px; border-radius: 50%;
      background: var(--bio-card-bg); border: 1px solid var(--bio-card-border);
      color: var(--bio-card-text); display: flex; align-items: center; justify-content: center;
      font-size: 18px; text-decoration: none; transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .social-btn:hover { transform: translateY(-3px) scale(1.1); color: var(--bio-accent-color); }

    .links-stack { width: 100%; display: flex; flex-direction: column; gap: 14px; margin-bottom: 36px; }
    .link-btn {
      position: relative; width: 100%; min-height: 52px; padding: 12px 18px;
      background: var(--bio-card-bg); border: 1px solid var(--bio-card-border);
      border-radius: var(--bio-btn-radius); color: var(--bio-card-text);
      text-decoration: none; font-size: 14px; font-weight: 600;
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      backdrop-filter: blur(12px); transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      overflow: hidden;
    }
    .link-btn:hover {
      transform: translateY(-2px); background: var(--bio-card-hover-bg);
      border-color: var(--bio-accent-color);
    }
    .link-content { display: flex; align-items: center; gap: 12px; flex: 1; min-width: 0; text-align: left; }
    .link-content span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
    .link-icon { font-size: 18px; color: var(--bio-accent-color); width: 24px; text-align: center; flex-shrink: 0; }
    .link-badge { font-size: 10px; font-weight: 800; padding: 4px 10px; border-radius: 99px; background: var(--bio-accent-color); color: #000; white-space: nowrap; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; line-height: 1; }

    @media (max-width: 480px) {
      .bio-wrapper { padding: 0 4px; }
      .link-btn { padding: 10px 14px; font-size: 13px; min-height: 48px; }
      .link-badge { font-size: 9px; padding: 3px 8px; }
      .link-icon { font-size: 16px; width: 20px; }
      .bio-name { font-size: 20px; }
      .avatar-wrapper { width: 84px; height: 84px; }
    }

    footer { margin-top: auto; font-size: 12px; opacity: 0.6; text-align: center; }

    /* Special Animations */
    .anim-pulse { animation: pulseGlow 2s infinite; }
    @keyframes pulseGlow {
      0% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.4); }
      70% { box-shadow: 0 0 0 10px rgba(255, 255, 255, 0); }
      100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); }
    }
    .anim-bounce { animation: subtleBounce 2.5s infinite; }
    @keyframes subtleBounce {
      0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
      40% { transform: translateY(-6px); }
      60% { transform: translateY(-3px); }
    }
  </style>
</head>
<body class="${themeClass}">
  <div class="bio-wrapper">
    <div class="avatar-wrapper">
      <img src="${escapeHtml(appState.profile.avatar)}" alt="${escapeHtml(appState.profile.name)}">
    </div>
    
    <h1 class="bio-name">
      ${escapeHtml(appState.profile.name)}
      ${appState.profile.verified ? `<span class="verified-icon"><i class="fa-solid fa-circle-check"></i></span>` : ''}
    </h1>
    
    ${appState.profile.bio ? `<p class="bio-tagline">${escapeHtml(appState.profile.bio)}</p>` : ''}

    <div class="socials-row">
      ${activeSocials.map(p => `
        <a href="${escapeHtml(appState.socials[p.id])}" target="_blank" class="social-btn" title="${p.name}">
          <i class="${p.icon}"></i>
        </a>
      `).join('')}
    </div>

    <div class="links-stack">
      ${activeLinks.map(link => {
        let animClass = "";
        if (link.animation === "pulse") animClass = "anim-pulse";
        if (link.animation === "bounce") animClass = "anim-bounce";
        return `
          <a href="${escapeHtml(link.url)}" target="_blank" class="link-btn ${animClass}">
            <div class="link-content">
              <i class="${link.icon || 'fa-solid fa-link'} link-icon"></i>
              <span>${escapeHtml(link.title)}</span>
            </div>
            ${link.badge ? `<span class="link-badge">${escapeHtml(link.badge)}</span>` : ''}
          </a>
        `;
      }).join('')}
    </div>

    <footer>
      <p>Dibuat dengan Linktree Mojo Standalone</p>
    </footer>
  </div>

  <script>
    document.addEventListener("DOMContentLoaded", function() {
      var ua = navigator.userAgent || navigator.vendor || window.opera;
      var isTikTok = /TikTok|ByteLocale|musical_ly/i.test(ua);
      var isAndroid = /Android/i.test(ua);

      document.addEventListener("click", function(e) {
        var a = e.target.closest("a");
        if (!a || !a.href) return;
        var href = a.href;

        if (href.indexOf("wa.me/") !== -1 || href.indexOf("api.whatsapp.com/") !== -1) {
          var phoneMatch = href.match(/(?:wa\.me\/|phone=)(\d+)/);
          var textMatch = href.match(/text=([^&]+)/);
          if (phoneMatch) {
            var phone = phoneMatch[1];
            var text = textMatch ? textMatch[1] : "";
            e.preventDefault();
            window.location.href = "whatsapp://send?phone=" + phone + (text ? "&text=" + text : "");
            return;
          }
        }

        if (href.indexOf("instagram.com/") !== -1 && isTikTok) {
          var igMatch = href.match(/instagram\.com\/([a-zA-Z0-9_\.]+)/);
          if (igMatch && igMatch[1]) {
            e.preventDefault();
            if (isAndroid) {
              window.location.href = "intent://instagram.com/_u/" + igMatch[1] + "#Intent;package=com.instagram.android;scheme=https;end;";
            } else {
              window.location.href = "instagram://user?username=" + igMatch[1];
            }
            return;
          }
        }

        if (isTikTok && isAndroid && href.indexOf("http") === 0) {
          var cleanUrl = href.replace(/^https?:\/\//, "");
          e.preventDefault();
          window.location.href = "intent://" + cleanUrl + "#Intent;scheme=https;action=android.intent.action.VIEW;end;";
          return;
        }
      });
    });
  </script>
</body>
</html>`;

  downloadFile("my-linktree-bio.html", htmlContent, "text/html");
};

/* --- BACKUP / RESTORE DATA JSON --- */
window.exportDataJson = function() {
  const jsonStr = JSON.stringify(appState, null, 2);
  document.getElementById("modal-code-title").innerHTML = '<i class="fa-solid fa-file-code"></i> Backup Data JSON';
  document.getElementById("modal-code-textarea").value = jsonStr;
  openModal("modal-code");
};

window.copyModalCode = function() {
  const textarea = document.getElementById("modal-code-textarea");
  textarea.select();
  document.execCommand("copy");
  alert("Kode JSON berhasil disalin ke clipboard!");
};

/* --- QR CODE LOGIC --- */
window.openQrModal = function() {
  const qrContainer = document.getElementById("qrcode-render-container");
  qrContainer.innerHTML = "";

  const currentUrl = window.location.href;
  document.getElementById("qr-target-url-text").textContent = currentUrl;

  if (window.QRCode) {
    new QRCode(qrContainer, {
      text: currentUrl,
      width: 180,
      height: 180,
      colorDark: "#0f172a",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });
  } else {
    qrContainer.textContent = "QRCode Library Not Loaded";
  }

  openModal("modal-qr");
};

window.downloadQrCodeImage = function() {
  const img = document.querySelector("#qrcode-render-container img");
  if (img && img.src) {
    const a = document.createElement("a");
    a.href = img.src;
    a.download = "linktree-mojo-qr.png";
    a.click();
  } else {
    alert("Gagal mengunduh QR Code");
  }
};

/* --- LOAD SAMPLE / RESET --- */
window.loadSampleData = function() {
  if (confirm("Muat data sampel demo? Data yang ada saat ini akan digantikan.")) {
    appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
    saveStateToLocalStorage();
    initFormInputs();
    renderAll();
  }
};

window.resetToEmptyData = function() {
  if (confirm("Kosongkan seluruh data profil & link?")) {
    appState.profile.name = "Nama Kamu";
    appState.profile.bio = "";
    appState.profile.verified = false;
    appState.links = [];
    Object.keys(appState.socials).forEach(k => appState.socials[k] = "");

    saveStateToLocalStorage();
    initFormInputs();
    renderAll();
  }
};

/* --- HELPER UTILITIES --- */
function openModal(id) {
  document.getElementById(id).classList.add("active");
}
window.closeModal = function(id) {
  document.getElementById(id).classList.remove("active");
};

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
