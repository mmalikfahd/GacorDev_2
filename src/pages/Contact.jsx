import { useState, useEffect } from "react";
import contactsData from "../data/contacts";
import "./Contact.css";

const GUESTBOOK_KEY = "portofolio_guestbook";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [guestbook, setGuestbook] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof feather !== "undefined") feather.replace();
  });

  useEffect(() => {
    const saved = localStorage.getItem(GUESTBOOK_KEY);
    if (saved) {
      try {
        setGuestbook(JSON.parse(saved));
      } catch {
        // ignore
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(GUESTBOOK_KEY, JSON.stringify(guestbook));
  }, [guestbook]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const entry = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      date: new Date().toLocaleString("id-ID"),
    };

    setGuestbook((prev) => [entry, ...prev]);
    setName("");
    setEmail("");
    setMessage("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="contact">
      <div className="contact-container">
        <h2 className="contact-heading">
          Get In <span className="contact-heading-accent">Touch</span>
        </h2>
        <div className="contact-divider" />
        <p className="contact-subtitle">
          Punya pertanyaan atau ingin bekerja sama? Jangan ragu untuk menghubungi saya melalui salah satu platform di bawah ini.
        </p>

        <div className="contact-grid">
          {contactsData.map((c) => (
            <ContactCard key={c.label} {...c} />
          ))}
        </div>

        <div className="contact-form-card">
          <h3 className="contact-form-title">Kirim Pesan</h3>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="contact-form-row">
              <input
                type="text"
                placeholder="Nama"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="contact-input"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="contact-input"
                required
              />
            </div>
            <textarea
              placeholder="Pesan"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="contact-textarea"
              required
            />
            <button type="submit" className="contact-submit">
              {submitted ? "Terkirim!" : "Kirim Pesan"}
            </button>
          </form>
        </div>

        {guestbook.length > 0 && (
          <div className="guestbook">
            <h3 className="guestbook-title">
              Buku Tamu <span className="contact-heading-accent">({guestbook.length})</span>
            </h3>
            <div className="guestbook-list">
              {guestbook.map((entry) => (
                <div key={entry.id} className="guestbook-entry">
                  <div className="guestbook-header">
                    <strong className="guestbook-name">{entry.name}</strong>
                    <span className="guestbook-date">{entry.date}</span>
                  </div>
                  <p className="guestbook-message">{entry.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ContactCard({ icon, label, value, href }) {
  const [hover, setHover] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`contact-card ${hover ? "contact-card-hover" : ""}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <span className="contact-card-icon">
        <i data-feather={icon} />
      </span>
      <div>
        <p className="contact-card-label">{label}</p>
        <p className="contact-card-value">{value}</p>
      </div>
    </a>
  );
}
