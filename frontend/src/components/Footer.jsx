import Logo from './Logo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-about">
            <Logo />
            <p>
              Helping businesses move forward through professional websites, practical business
              systems, and thoughtful digital solutions.
            </p>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Our Services</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Our Services</h4>
            <ul>
              <li><a href="#services">Web Development</a></li>
              <li><a href="#services">POS & Inventory</a></li>
              <li><a href="#services">Business Automation</a></li>
              <li><a href="#services">E-Commerce</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Let's Connect</h4>
            <ul>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#contact">Discuss a Project</a></li>
              <li><a href="#contact">Request a Website</a></li>
              <li><a href="#contact">Business Inquiries</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} <strong>Effah Global.</strong> All rights reserved.
          </p>
          <div className="footer-socials">
            <a href="#contact" className="social-link" aria-label="Contact Effah Global">
              E
            </a>
            <a href="#portfolio" className="social-link" aria-label="View our portfolio">
              P
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
