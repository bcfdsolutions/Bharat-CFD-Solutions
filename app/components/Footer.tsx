import Link from "next/link";

export default function Footer() {
  return (
    <div className="bcfd-legacy-scope">
      <footer className="footer">
        <div className="footer-container">
          {/* Column 1 */}
          <div className="footer-col">
            <div className="footer-logo">
              <strong>BHARAT</strong>
              <span>CFD Solutions</span>
            </div>

            <p>
              Bharat CFD Solutions delivers advanced CFD simulation services for
              HVAC, Fire Engineering, Smoke Analysis and Performance-Based
              Design. Building safer environments through engineering
              excellence.
            </p>
          </div>

          {/* Column 2 */}
          <div className="footer-col">
            <h3>About Us</h3>

            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/case-studies">Case Studies</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="footer-col">
            <h3>Quick Links</h3>

            <ul>
              <li>
                <Link href="/services">Engineering Services</Link>
              </li>
              <li>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/term-condition">Term and Condition</Link>
              </li>
              <li>
                <a href="/sitemap.xml">Sitemap</a>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="footer-col">
            <h3>Contact Us</h3>

            <p>
              📍 1701, Plumeria, 3/1, Rt Nagar, Richards Town, Bengaluru,
              Karnataka 560005
            </p>

            <p>📞 +91 9122540666</p>

            <p>✉ info@bharatcfdsolution.com</p>

            <div className="social-icons">
              <a
                href="https://www.linkedin.com/company/bharat-cfd-solution/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin-in" />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <i className="fab fa-youtube" />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <i className="fab fa-facebook-f" />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram" />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <i className="fab fa-x-twitter" />
              </a>
            </div>
          </div>
        </div>

        <a
          href="https://wa.me/919122540666"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float"
          aria-label="Chat with Bharat CFD Solutions on WhatsApp"
        >
          <svg
            viewBox="0 0 32 32"
            width="28"
            height="28"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16.01 3.2C8.94 3.2 3.2 8.94 3.2 16c0 2.26.59 4.46 1.71 6.4L3.1 29l6.79-1.78a12.75 12.75 0 0 0 6.12 1.56h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.7 12.7 0 0 0 16.01 3.2Zm7.46 18.18c-.31.88-1.82 1.68-2.52 1.79-.65.1-1.47.14-2.37-.15-.55-.18-1.25-.41-2.15-.8-3.78-1.63-6.24-5.44-6.43-5.69-.19-.25-1.53-2.04-1.53-3.89 0-1.85.97-2.76 1.31-3.14.34-.38.75-.47 1-.47h.72c.23 0 .54-.09.84.64.31.75 1.06 2.59 1.15 2.78.09.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.39-.17.77.22.38.98 1.62 2.11 2.62 1.45 1.29 2.67 1.69 3.05 1.88.38.19.6.16.82-.1.22-.25.94-1.1 1.19-1.48.25-.38.5-.31.85-.19.35.13 2.2 1.04 2.57 1.23.38.19.63.28.72.44.09.16.09.91-.22 1.79Z" />
          </svg>
        </a>
      </footer>

      {/* COPYRIGHT OUTSIDE GRID */}
      <footer className="footer">
        <div className="footer-container">
          <p
            style={{
              justifyContent: "center",
              width: "100%",
              textAlign: "center",
            }}
          >
            © 2026{" "}
            <span className="footer-gradient">Bharat CFD Solutions</span> All
            Rights Reserved.
          </p>

          <p style={{ textAlign: "center", marginTop: "10px" }}>
            Designed and developed by{" "}
            <a
              href="https://www.ignitexsolution.com"
              className="footer-gradient"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ignitex Solution
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
