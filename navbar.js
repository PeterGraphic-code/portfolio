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
        }
        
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
        
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: #E6E6E6;
          cursor: pointer;
        }
        
        @media (max-width: 1024px) {
          .nav-links, .nav-actions {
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
          <a href="#contact" class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full text-sm font-medium transition duration-300 hidden md:block">
            Travaillons ensemble
          </a>
        </div>
        
        <button class="mobile-menu-btn">
          <i data-feather="menu"></i>
        </button>
      </nav>
    `;
    
    // Initialize theme toggle
    const themeToggle = this.shadowRoot.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const html = document.documentElement;
        const isDark = html.classList.contains('dark');
        
        if (isDark) {
          html.classList.remove('dark');
          html.classList.add('light');
          themeToggle.innerHTML = '<i data-feather="sun"></i>';
        } else {
          html.classList.remove('light');
          html.classList.add('dark');
          themeToggle.innerHTML = '<i data-feather="moon"></i>';
        }
        
        feather.replace();
      });
    }
    
    // Initialize mobile menu
    const mobileMenuBtn = this.shadowRoot.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', () => {
        // This would toggle a mobile menu - implementation would depend on your design
        alert('Menu mobile ouvrirait ici. À implémenter selon vos besoins.');
      });
    }
    
    feather.replace();
  }
}

customElements.define('custom-navbar', CustomNavbar);