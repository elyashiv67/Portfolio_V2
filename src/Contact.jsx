import './Contact.css'
import { useLanguage } from "./i18n/useLanguage.js";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section className="contact" id="contact">
      <div className="section-label">{t.contact.label}</div>
      <h2 className="contact-heading fade-in">
        {t.contact.heading[0]}<br />{t.contact.heading[1]}
      </h2>
      <p className="contact-sub fade-in">
        {t.contact.sub}
      </p>
      <a href={`mailto:${t.contact.email}`} className="contact-email fade-in">
        {t.contact.email}
      </a>
      <div className="socials fade-in">
        <a href="https://github.com/elyashiv67" target={"_blank"} rel={"noopener noreferrer"}>{t.contact.github}</a>
        <a href="https://www.linkedin.com/in/elyashiv-swisa/" target={"_blank"} rel={"noopener noreferrer"}>{t.contact.linkedin}</a>
          <a href="/resume.pdf" target={"_blank"} rel={"noopener noreferrer"}>{t.contact.resume}</a>
      </div>
    </section>
  );
}
