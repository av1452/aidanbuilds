import { Link } from "react-router-dom";
import { siteConfig } from "../../config/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Link to="/" className="footer-logo">
            {siteConfig.name}
          </Link>

          <p>{siteConfig.description}</p>
        </div>

        <div className="footer-contact">
          {siteConfig.contact.email && (
            <a href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
            </a>
          )}

          {siteConfig.contact.phone && (
            <a href={`tel:${siteConfig.contact.phone}`}>
              {siteConfig.contact.phone}
            </a>
          )}
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}