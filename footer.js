class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background: #0a0a0a;
          color: #E6E6E6;
          padding: 4rem 2rem 2rem;
          position: relative;
        }
        
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 3rem;
        }
        
        .footer-column h3 {
          color: #B3122A;
          font-size: 1.25rem;
          margin-bottom: 1.5rem;
          position: relative;
          padding-bottom: 0.5rem;
        }
        
        .footer-column h3::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 40px;
          height: 2px;
          background-color: #B3122A;
        }
        
        .footer-column p {
          margin-bottom: 1rem;
          line-height: 1.6;
          color: #a0a0a0;
        }
        
        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .footer-links li {
          margin-bottom: 0.75rem;
        }
        
        .footer-links a {
          color: #a0a0a0;
          text-decoration: none;
          transition: color 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .footer-links a:hover {
          color: #B3122A;
        }
        
        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 1.5rem;
        }
        
        .social-links a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: #1a1a1a;
          color: #a0a0a0;
          transition: all 0.3s ease;
        }
        
        .social-links a:hover {
          background-color: #B3122A;
          color: white;
          transform: translateY(-3px);
        }
        
        .footer-bottom {
          max-width: 1200px;
          margin: 3rem auto 0;
          padding-top: 2rem;
          border-top: 1px solid #333;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
        }
        
        .copyright {
          color: #666;
          font-size: 0.875rem;
        }
        
        .legal-links {
          display: flex;
          gap: 1.5rem;
        }
        
        .legal-links a {
          color: #666;
          text-decoration: none;
          font-size: 0.875rem;
          transition: color 0.3s ease;
        }
        
        .legal-links a:hover {
          color: #B3122A;
        }
        
        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
          }
          
          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
          
          .legal-links {
            justify-content: center;
          }
        }
      </style>
      
      <footer>
        <div class="footer-content">
          <div class="footer-column">
            <h3>Peter Graphic</h3>
            <p>
              Designer graphique et développeur passionné, je crée des solutions visuelles percutantes et des expériences digitales mémorables.
            </p>
            <div class="social-links">
              <a href="#" aria-label="Instagram"><i data-feather="instagram"></i></a>
              <a href="#" aria-label="Facebook"><i data-feather="facebook"></i></a>
              <a href="#" aria-label="Behance"><i data-feather="image"></i></a>
              <a href="#" aria-label="Dribbble"><i data-feather="dribbble"></i></a>
              <a href="#" aria-label="GitHub"><i data-feather="github"></i></a>
            </div>
          </div>
          
          <div class="footer-column">
            <h3>Liens rapides</h3>
            <ul class="footer-links">
              <li><a href="#hero"><i data-feather="chevron-right"></i> Accueil</a></li>
              <li><a href="#services"><i data-feather="chevron-right"></i> Services</a></li>
              <li><a href="#portfolio"><i data-feather="chevron-right"></i> Portfolio</a></li>
              <li><a href="#pricing"><i data-feather="chevron-right"></i> Tarifs</a></li>
              <li><a href="#contact"><i data-feather="chevron-right"></i> Contact</a></li>
            </ul>
          </div>
          
          <div class="footer-column">
            <h3>Services</h3>
            <ul class="footer-links">
              <li><a href="#"><i data-feather="chevron-right"></i> Design Graphique</a></li>
              <li><a href="#"><i data-feather="chevron-right"></i> Développement Web</a></li>
              <li><a href="#"><i data-feather="chevron-right"></i> UX/UI Design</a></li>
              <li><a href="#"><i data-feather="chevron-right"></i> Photographie</a></li>
              <li><a href="#"><i data-feather="chevron-right"></i> Conseil Créatif</a></li>
            </ul>
          </div>
          
          <div class="footer-column">
            <h3>Contact</h3>
            <p>
              <i data-feather="mail" class="inline mr-2"></i>
              contact@petergraphic.com
            </p>
            <p>
              <i data-feather="phone" class="inline mr-2"></i>
              +1 (234) 567-890
            </p>
            <p>
              <i data-feather="map-pin" class="inline mr-2"></i>
              Paris, France
            </p>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p class="copyright">
            &copy; 2024 Peter Graphic. Tous droits réservés.
          </p>
          <div class="legal-links">
            <a href="#">Politique de confidentialité</a>
            <a href="#">Conditions d'utilisation</a>
            <a href="#">Mentions légales</a>
          </div>
        </div>
      </footer>
    `;
    
    feather.replace();
  }
}

customElements.define('custom-footer', CustomFooter);