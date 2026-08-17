import fs from 'fs';
import path from 'path';

const logoPath = path.resolve('c:/fullsatack/linktree-mojo/logo.jpg');
const logoBase64 = fs.readFileSync(logoPath).toString('base64');

const htmlContent = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mojo Garage - Official Bio Link</title>
  <meta name="description" content="Mojo Garage - Terima Jual Beli Motor Bekas Bergaransi. Cek Katalog Unit & Chat Admin.">
  
  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@500;700&display=swap" rel="stylesheet">
  
  <!-- FontAwesome Icons -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <style>
    :root {
      --bg-gradient: radial-gradient(circle at 50% 0%, #1e293b 0%, #0f172a 60%, #020617 100%);
      --card-bg: rgba(30, 41, 59, 0.75);
      --card-border: rgba(255, 255, 255, 0.15);
      --card-hover-bg: rgba(51, 65, 85, 0.9);
      --accent-color: #38bdf8;
      --accent-glow: rgba(56, 189, 248, 0.4);
      --text-main: #f8fafc;
      --text-muted: #94a3b8;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    
    body {
      font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
      background: var(--bg-gradient);
      color: var(--text-main);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      padding: 40px 16px;
      line-height: 1.5;
    }

    .bio-container {
      width: 100%;
      max-width: 440px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    /* Logo Avatar */
    .avatar-frame {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      padding: 4px;
      background: linear-gradient(135deg, #38bdf8, #818cf8, #38bdf8);
      box-shadow: 0 0 30px var(--accent-glow);
      margin-bottom: 16px;
      transition: transform 0.3s ease;
    }
    .avatar-frame:hover {
      transform: scale(1.05);
    }
    .avatar-frame img {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      object-fit: cover;
      background: #ffffff;
    }

    /* Profile Header */
    .brand-title {
      font-size: 24px;
      font-weight: 800;
      letter-spacing: -0.5px;
      margin-bottom: 6px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .verified-icon {
      color: #38bdf8;
      font-size: 18px;
    }

    .brand-subtitle {
      font-size: 13px;
      font-weight: 700;
      color: #38bdf8;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      background: rgba(56, 189, 248, 0.15);
      border: 1px solid rgba(56, 189, 248, 0.3);
      padding: 4px 14px;
      border-radius: 99px;
      margin-bottom: 12px;
    }

    .brand-desc {
      font-size: 14px;
      color: var(--text-muted);
      text-align: center;
      max-width: 340px;
      margin-bottom: 24px;
    }

    /* Social Icons Row */
    .social-bar {
      display: flex;
      gap: 14px;
      margin-bottom: 28px;
    }
    .social-icon-btn {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid var(--card-border);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      text-decoration: none;
      backdrop-filter: blur(10px);
      transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .social-icon-btn:hover {
      transform: translateY(-4px) scale(1.1);
      background: rgba(56, 189, 248, 0.2);
      border-color: var(--accent-color);
      color: var(--accent-color);
      box-shadow: 0 8px 20px var(--accent-glow);
    }

    /* Links Stack */
    .links-stack {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin-bottom: 36px;
    }

    .link-card {
      position: relative;
      width: 100%;
      min-height: 54px;
      padding: 12px 18px;
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 99px;
      color: #ffffff;
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      backdrop-filter: blur(12px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
      transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      overflow: hidden;
    }

    .link-card:hover {
      transform: translateY(-3px);
      background: var(--card-hover-bg);
      border-color: var(--accent-color);
      box-shadow: 0 12px 30px var(--accent-glow);
    }

    .link-left {
      display: flex;
      align-items: center;
      gap: 12px;
      flex: 1;
      min-width: 0;
    }

    .link-left span {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
    }

    .link-icon-box {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: rgba(56, 189, 248, 0.15);
      color: var(--accent-color);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      flex-shrink: 0;
    }

    .link-badge {
      font-size: 10px;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 99px;
      background: var(--accent-color);
      color: #0f172a;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      white-space: nowrap;
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
    }

    /* Mobile Responsiveness */
    @media (max-width: 480px) {
      body {
        padding: 24px 12px;
      }
      .bio-container {
        max-width: 100%;
      }
      .link-card {
        padding: 10px 14px;
        font-size: 13px;
        min-height: 48px;
      }
      .link-badge {
        font-size: 9px;
        padding: 3px 8px;
      }
      .link-icon-box {
        width: 28px;
        height: 28px;
        font-size: 14px;
      }
      .avatar-frame {
        width: 100px;
        height: 100px;
      }
      .brand-title {
        font-size: 20px;
      }
    }

    /* Pulse Glow Animation for Featured Button */
    .featured-pulse {
      animation: pulseGlow 2.5s infinite;
      border-color: var(--accent-color);
    }
    @keyframes pulseGlow {
      0% { box-shadow: 0 0 0 0 rgba(56, 189, 248, 0.5); }
      70% { box-shadow: 0 0 0 12px rgba(56, 189, 248, 0); }
      100% { box-shadow: 0 0 0 0 rgba(56, 189, 248, 0); }
    }

    /* Footer */
    footer {
      font-size: 12px;
      color: var(--text-muted);
      text-align: center;
      margin-top: auto;
    }
    footer strong { color: #ffffff; }
  </style>
</head>
<body>

  <div class="bio-container">
    
    <!-- Logo Avatar -->
    <div class="avatar-frame">
      <img src="data:image/jpeg;base64,${logoBase64}" alt="Logo Mojo Garage">
    </div>

    <!-- Title & Subtitle -->
    <h1 class="brand-title">
      MOJO GARAGE
      <span class="verified-icon" title="Terverifikasi"><i class="fa-solid fa-circle-check"></i></span>
    </h1>
    <div class="brand-subtitle">TERIMA JUAL BELI MOTOR</div>
    <p class="brand-desc">Katalog Sepeda Motor Bekas Bergaransi & Unit Impian. Hubungi kami untuk konsultasi & test ride!</p>

    <!-- Social Media Quick Buttons -->
    <div class="social-bar">
      <a href="https://instagram.com/mojogarage29" target="_blank" class="social-icon-btn" title="Instagram @mojogarage29">
        <i class="fa-brands fa-instagram"></i>
      </a>
      <a href="https://tiktok.com/@mojogarage" target="_blank" class="social-icon-btn" title="TikTok @mojogarage">
        <i class="fa-brands fa-tiktok"></i>
      </a>
      <a href="https://wa.me/6285161892004?text=Halo%20Mojo%20Garage,%20saya%20mau%20tanya%20unit%20motor" target="_blank" class="social-icon-btn" title="WhatsApp 085161892004">
        <i class="fa-brands fa-whatsapp"></i>
      </a>
      <a href="https://mojogarage.vercel.app" target="_blank" class="social-icon-btn" title="Website Resmi">
        <i class="fa-solid fa-globe"></i>
      </a>
    </div>

    <!-- Link Cards Stack -->
    <div class="links-stack">
      
      <!-- 1. Website Resmi -->
      <a href="https://mojogarage.vercel.app" target="_blank" class="link-card featured-pulse">
        <div class="link-left">
          <div class="link-icon-box"><i class="fa-solid fa-globe"></i></div>
          <span>🌐 Website Resmi Mojo Garage</span>
        </div>
        <span class="link-badge">OFFICIAL WEB</span>
      </a>

      <!-- 2. WhatsApp Admin -->
      <a href="https://wa.me/6285161892004?text=Halo%20Mojo%20Garage,%20saya%20mau%20tanya%20unit%20motor" target="_blank" class="link-card">
        <div class="link-left">
          <div class="link-icon-box"><i class="fa-brands fa-whatsapp"></i></div>
          <span>💬 WhatsApp Admin (085161892004)</span>
        </div>
        <span class="link-badge">FAST RESPONSE</span>
      </a>

      <!-- 3. Instagram -->
      <a href="https://instagram.com/mojogarage29" target="_blank" class="link-card">
        <div class="link-left">
          <div class="link-icon-box"><i class="fa-brands fa-instagram"></i></div>
          <span>📸 Instagram @mojogarage29</span>
        </div>
        <span class="link-badge">PROMO & UPDATES</span>
      </a>

      <!-- 4. TikTok -->
      <a href="https://tiktok.com/@mojogarage" target="_blank" class="link-card">
        <div class="link-left">
          <div class="link-icon-box"><i class="fa-brands fa-tiktok"></i></div>
          <span>🎵 TikTok @mojogarage</span>
        </div>
        <span class="link-badge">VIDEO UNIT</span>
      </a>

    </div>

    <!-- Footer -->
    <footer>
      <p>© 2026 <strong>Mojo Garage</strong> — Terima Jual Beli Motor</p>
    </footer>

  </div>

  <!-- Smart TikTok / In-App Browser Deep Link Handler -->
  <script>
    document.addEventListener("DOMContentLoaded", function() {
      var ua = navigator.userAgent || navigator.vendor || window.opera;
      var isTikTok = /TikTok|ByteLocale|musical_ly/i.test(ua);
      var isAndroid = /Android/i.test(ua);

      document.addEventListener("click", function(e) {
        var a = e.target.closest("a");
        if (!a || !a.href) return;

        var href = a.href;

        // 1. WhatsApp Deep Link
        if (href.indexOf("wa.me/") !== -1 || href.indexOf("api.whatsapp.com/") !== -1) {
          var phone = "";
          if (href.indexOf("wa.me/") !== -1) {
            phone = href.split("wa.me/")[1].split("?")[0].replace(/[^0-9]/g, "");
          } else if (href.indexOf("phone=") !== -1) {
            phone = href.split("phone=")[1].split("&")[0].replace(/[^0-9]/g, "");
          }
          var text = href.indexOf("text=") !== -1 ? href.split("text=")[1].split("&")[0] : "";
          if (phone) {
            e.preventDefault();
            window.location.href = "whatsapp://send?phone=" + phone + (text ? "&text=" + text : "");
            return;
          }
        }

        // 2. Instagram Deep Link
        if (href.indexOf("instagram.com/") !== -1) {
          var parts = href.split("instagram.com/")[1];
          if (parts) {
            var username = parts.split("/")[0].split("?")[0];
            if (username && isTikTok) {
              e.preventDefault();
              if (isAndroid) {
                window.location.href = "intent://instagram.com/_u/" + username + "#Intent;package=com.instagram.android;scheme=https;end;";
              } else {
                window.location.href = "instagram://user?username=" + username;
              }
              return;
            }
          }
        }

        // 3. TikTok Deep Link
        if (href.indexOf("tiktok.com/@") !== -1) {
          var ttParts = href.split("tiktok.com/@")[1];
          if (ttParts) {
            var ttUsername = ttParts.split("/")[0].split("?")[0];
            if (ttUsername && isTikTok && isAndroid) {
              e.preventDefault();
              window.location.href = "intent://tiktok.com/@" + ttUsername + "#Intent;package=com.zhiliaoapp.musically;scheme=https;end;";
              return;
            }
          }
        }

        // 4. External Web Link
        if (isTikTok && isAndroid && href.indexOf("http") === 0) {
          var cleanUrl = href.replace("https://", "").replace("http://", "");
          e.preventDefault();
          window.location.href = "intent://" + cleanUrl + "#Intent;scheme=https;action=android.intent.action.VIEW;end;";
          return;
        }
      });
    });
  </script>

</body>
</html>
`;

fs.writeFileSync(path.resolve('c:/fullsatack/linktree-mojo/my-linktree-bio.html'), htmlContent, 'utf-8');
console.log('Successfully generated my-linktree-bio.html!');
