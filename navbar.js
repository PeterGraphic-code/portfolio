// === navbar.js ===
// Version complète avec menu mobile, dark mode et icônes Feather

class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });

    this.shadowRoot.innerHTML = `
      <style>
        nav {
          background: rgba(15, 15, 15, 0.9);
          backdrop-filter: blur(10px);
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          border-bottom: 1px solid rgba(230, 230, 230, 0.1);
        }

        .logo {
          color: #B3122A;
          font-weight: 700;
          font-size: 1.5rem;
          letter-spacing: -0.5px;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
        }

        /* --- Desktop Links --- */
        .nav-links {
          display: flex;
          gap: 2rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-link a {
          color: #E6E6E6;
          text-decoration: none;
          font-weight: 500;
          position: relative;
          transition: color 0.3s ease;
        }

        .nav-link a:hover {
          color: #B3122A;
        }

        .nav-link a::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background-color: #B3122A;
          transition: width 0.3s ease;
        }

        .nav-link a:hover::after {
          width: 100%;
        }

        /* --- Actions --- */
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .theme-toggle {
          background: none;
          border: none;
          color: #E6E6E6;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 50%;
          transition: background-color 0.3s ease;
        }

        .theme-toggle:hover {
          background-color: rgba(179, 18, 42, 0.2);
        }

        .hire-btn {
          background-color: #B3122A;
          color: white;
          padding: 0.6rem 1.2rem;
          border-radius: 9999px;
          font-size: 0.9rem;
          font-weight: 500;
          text-decoration: none;
          transition: background-color 0.3s ease;
        }

        .hire-btn:hover {
          background-color: #8c0f20;
        }

        /* --- Mobile Menu --- */
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: #E6E6E6;
          cursor: pointer;
          font-size: 1.5rem;
        }

        .mobile-menu {
          display: none;
          flex-direction: column;
          background: rgba(15, 15, 15, 0.97);
          position: fixed;
          top: 70px;
          left: 0;
          right: 0;
          padding: 2rem;
          text-align: center;
          gap: 1.5rem;
          animation: slideDown 0.4s ease forwards;
        }

        .mobile-menu.open {
          display: flex;
        }

        .mobile-menu a {
          color: #E6E6E6;
          font-size: 1.1rem;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .mobile-menu a:hover {
          color: #B3122A;
        }

        @keyframes slideDown {
          from {
            transform: translateY(-20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @media (max-width: 1024px) {
          .nav-links,
          .nav-actions {
            display: none;
          }

          .mobile-menu-btn {
            display: block;
          }
        }
      </style>

      <nav>
        <a href="/" class="logo">
          <i data-feather="pen-tool"></i>
          Peter Graphic
        </a>

        <ul class="nav-links">
          <li class="nav-link"><a href="#hero">Accueil</a></li>
          <li class="nav-link"><a href="#services">Services</a></li>
          <li class="nav-link"><a href="#portfolio">Portfolio</a></li>
          <li class="nav-link"><a href="#testimonials">Témoignages</a></li>
          <li class="nav-link"><a href="#pricing">Tarifs</a></li>
          <li class="nav-link"><a href="#contact">Contact</a></li>
        </ul>

        <div class="nav-actions">
          <button class="theme-toggle" id="themeToggle">
            <i data-feather="moon"></i>
          </button>
          <a href="#contact" class="hire-btn">Travaillons ensemble</a>
        </div>

        <button class="mobile-menu-btn" id="mobileMenuBtn">
          <i data-feather="menu"></i>
        </button>
      </nav>

      <div class="mobile-menu" id="mobileMenu">
        <a href="#hero">Accueil</a>
        <a href="#services">Services</a>
        <a href="#portfolio">Portfolio</a>
        <a href="#testimonials">Témoignages</a>
        <a href="#pricing">Tarifs</a>
        <a href="#contact">Contact</a>
        <a href="#contact" class="hire-btn" style="margin-top:1rem;">Travaillons ensemble</a>
      </div>
    `;

    // === Sélecteurs ===
    const themeToggle = this.shadowRoot.getElementById('themeToggle');
    const mobileMenuBtn = this.shadowRoot.getElementById('mobileMenuBtn');
    const mobileMenu = this.shadowRoot.getElementById('mobileMenu');
    let menuOpen = false;

    // === Gestion du thème ===
    themeToggle.addEventListener('click', () => {
      const html = document.documentElement;
      const isDark = html.classList.contains('dark');

      if (isDark) {
        html.classList.replace('dark', 'light');
        themeToggle.innerHTML = '<i data-feather="sun"></i>';
      } else {
        html.classList.replace('light', 'dark');
        themeToggle.innerHTML = '<i data-feather="moon"></i>';
      }

      feather.replace();
    });

    // === Gestion du menu mobile ===
    mobileMenuBtn.addEventListener('click', () => {
      menuOpen = !menuOpen;
      if (menuOpen) {
        mobileMenu.classList.add('open');
        mobileMenuBtn.innerHTML = '<i data-feather="x"></i>';
      } else {
        mobileMenu.classList.remove('open');
        mobileMenuBtn.innerHTML = '<i data-feather="menu"></i>';
      }
      feather.replace();
    });

    // Ferme le menu quand on clique sur un lien
    this.shadowRoot.querySelectorAll('.mobile-menu a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuOpen = false;
        mobileMenuBtn.innerHTML = '<i data-feather="menu"></i>';
        feather.replace();
      });
    });

    // Active Feather icons
    if (typeof feather !== "undefined") feather.replace();
  }
}

customElements.define('custom-navbar', CustomNavbar);
