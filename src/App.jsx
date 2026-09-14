import './App.css'
import { useState, useEffect, useRef } from "react";
import About from "./About";
import Work from "./Work";
import Contact from "./Contact";
import { useLanguage } from "./i18n/useLanguage.js";

function useCursor() {
    const dotRef = useRef(null);
    const ringRef = useRef(null);
    const [hovering, setHovering] = useState(false);

    useEffect(() => {
        const move = (e) => {
            if (dotRef.current) dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
            if (ringRef.current) ringRef.current.style.transform = `translate(${e.clientX - 18}px, ${e.clientY - 18}px)`;
        };
        const over = (e) => { if (e.target.closest("a, button")) setHovering(true); };
        const out = () => setHovering(false);
        window.addEventListener("mousemove", move);
        window.addEventListener("mouseover", over);
        window.addEventListener("mouseout", out);
        return () => {
            window.removeEventListener("mousemove", move);
            window.removeEventListener("mouseover", over);
            window.removeEventListener("mouseout", out);
        };
    }, []);

    return { dotRef, ringRef, hovering };
}

function useFadeIn() {
    useEffect(() => {
        const els = document.querySelectorAll(".fade-in");
        const obs = new IntersectionObserver(
            (entries) => { entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }); },
            { threshold: 0.12 }
        );
        els.forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, []);
}

function useWakeServer() {
    useEffect(() => {
        // Replace with your actual Render server URL
        fetch('https://todolist-jcvt.onrender.com/ping')
            .then(res => res.json())
            .then(data => console.log('Server status:', data.message))
            .catch(err => console.error('Error waking up server:', err));
    }, []);
}

function useScrolled() {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    return scrolled;
}

export default function Portfolio() {
    const { dotRef, ringRef, hovering } = useCursor();
    useFadeIn();
    const scrolled = useScrolled();
    useWakeServer();
    const { lang, setLang, t } = useLanguage();

    return (
        <>

            {/* Cursor */}
            <div className={`cursor${hovering ? " hovering" : ""}`}>
                <div ref={dotRef} className="cursor-dot" style={{ position: "fixed" }} />
                <div ref={ringRef} className="cursor-ring" style={{ position: "fixed" }} />
            </div>

            {/* Nav */}
            <nav className={scrolled ? "scrolled" : ""}>
                <a href="#" className="nav-logo">{t.nav.logo}</a>
                <div className="nav-right">
                    <ul className="nav-links">
                        <li><a href="#about">{t.nav.about}</a></li>
                        <li><a href="#work">{t.nav.work}</a></li>
                        <li><a href="#contact">{t.nav.contact}</a></li>
                    </ul>
                    <div className="lang-switch" role="group" aria-label="Language">
                        <button
                            type="button"
                            className={lang === "en" ? "active" : ""}
                            aria-pressed={lang === "en"}
                            onClick={() => setLang("en")}
                        >
                            EN
                        </button>
                        <button
                            type="button"
                            className={lang === "he" ? "active" : ""}
                            aria-pressed={lang === "he"}
                            onClick={() => setLang("he")}
                        >
                            עב
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="hero">
                <div className="hero-bg" aria-hidden="true">
                    <span className="hero-field hero-field-lime" />
                    <span className="hero-field hero-field-teal" />
                    <span className="hero-field hero-field-ember" />
                    <span className="hero-grain" />
                </div>
                <div className="hero-line">{t.hero.available}</div>
                <div className="hero-content">
                    <div className="hero-tag">{t.hero.tag}</div>
                    <h1 className="hero-name">
                        <br /><span>{t.hero.name}</span><br />
                    </h1>
                    <p className="hero-desc">
                        {t.hero.desc}
                    </p>
                    <div className="hero-actions">
                        <a href="#work" className="btn-primary">{t.hero.viewWork}</a>
                        <a href="#contact" className="btn-ghost">{t.hero.getInTouch}</a>
                    </div>
                </div>
            </section>

            <About />
            <Work />
            <Contact />

            {/* Footer */}
            <footer>
                <span>{t.footer.copyright}</span>
                <span>{t.footer.tagline}</span>
            </footer>
        </>
    );
}
