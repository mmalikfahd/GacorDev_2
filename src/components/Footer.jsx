import footerSocialsData from "../data/socials";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-name">
        Malik<span className="footer-name-accent"> Fahd</span>
      </p>
      <p className="footer-tagline">
        Frontend Developer · Crafting Clean & Creative Web Experiences
      </p>
      <div className="footer-socials">
        {footerSocialsData.map((s) => (
          <a
            key={s.href}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
          >
            <i data-feather={s.icon} />
          </a>
        ))}
      </div>
      <p className="footer-copyright">
        &copy; 2025 Malik Fahd. All rights reserved.
      </p>
    </footer>
  );
}
