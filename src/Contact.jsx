import './Contact.css'
import { ArrowRight } from "./Icons.jsx";
import { useLanguage } from "./i18n/useLanguage.js";

export default function Contact() {
    const { t } = useLanguage();

    return (
        <section className="band band-tight" id="contact">
            <div className="wrap">
                <div className="tile cta">
                    <div>
                        <h2 className="cta-title">{t.contact.heading}</h2>
                        <p className="cta-sub">{t.contact.sub}</p>
                    </div>
                    <div className="cta-side">
                        <a className="btn cta-email" href={`mailto:${t.contact.email}`}>
                            {t.contact.emailMe} <ArrowRight />
                        </a>
                        <div className="cta-links">
                            <a href="https://github.com/elyashiv67" target="_blank" rel="noopener noreferrer">{t.contact.github}</a>
                            <a href="https://www.linkedin.com/in/elyashiv-swisa/" target="_blank" rel="noopener noreferrer">{t.contact.linkedin}</a>
                            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">{t.contact.resume}</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
