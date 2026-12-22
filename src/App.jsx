import './App.css'
import { useState, useEffect } from "react";
import About from "./About";
import Work from "./Work";
import Contact from "./Contact";
import { ArrowDown, ArrowUpRight } from "./Icons.jsx";
import { useLanguage } from "./i18n/useLanguage.js";

const skills = ["React", "JavaScript", "Node.js", "C#", "SQL", "C++", "Arduino", "Git", "HTML", "CSS"];
const SECTION_IDS = ["work", "about", "contact"];

function useWakeServer() {
    useEffect(() => {
        // Wakes the Render server so the live to-do demos respond faster.
        fetch('https://todolist-jcvt.onrender.com/ping')
            .then(res => res.json())
            .then(data => console.log('Server status:', data.message))
            .catch(err => console.error('Error waking up server:', err));
    }, []);
}

// Highlights the nav link of the section currently in the middle of the screen.
function useActiveSection(ids) {
    const [active, setActive] = useState("");
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
            { rootMargin: "-45% 0px -50% 0px" }
        );
        ids.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
        return () => observer.disconnect();
    }, [ids]);
    return active;
}

// Lime border glow that follows the mouse. Mouse/trackpad only — skipped on touch.
function useSpotlight() {
    useEffect(() => {
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        let frame = 0;
        const onMove = (e) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const grid = e.target.closest?.(".fx");
                if (!grid) return;
                grid.querySelectorAll(".tile").forEach((tile) => {
                    const r = tile.getBoundingClientRect();
                    tile.style.setProperty("--x", `${e.clientX - r.left}px`);
                    tile.style.setProperty("--y", `${e.clientY - r.top}px`);
                });
            });
        };
        document.addEventListener("pointermove", onMove, { passive: true });
        return () => { document.removeEventListener("pointermove", onMove); cancelAnimationFrame(frame); };
    }, []);
}

function IsraelClock() {
    const format = () => new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Jerusalem", hour: "2-digit", minute: "2-digit" });
    const [time, setTime] = useState(format);
    useEffect(() => {
        const id = setInterval(() => setTime(format()), 15000);
        return () => clearInterval(id);
    }, []);
    return <span className="clock" dir="ltr">{time}</span>;
}

export default function Portfolio() {
    useWakeServer();
    useSpotlight();
    const active = useActiveSection(SECTION_IDS);
    const { lang, setLang, t } = useLanguage();

    return (
        <>
            <nav className="nav">
                <div className="wrap nav-inner">
                    <a href="#top" className="nav-logo">{t.nav.logo}</a>
                    <ul className="nav-links">
                        <li><a href="#work" className={active === "work" ? "on" : ""}>{t.nav.projects}</a></li>
                        <li><a href="#about" className={active === "about" ? "on" : ""}>{t.nav.about}</a></li>
                        <li><a href="#contact" className={active === "contact" ? "on" : ""}>{t.nav.contact}</a></li>
                    </ul>
                    <div className="lang-switch" role="group" aria-label={t.nav.language}>
                        <button type="button" lang="en" className={lang === "en" ? "on" : ""} aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
                        <button type="button" lang="he" className={lang === "he" ? "on" : ""} aria-pressed={lang === "he"} onClick={() => setLang("he")}>עב</button>
                    </div>
                </div>
            </nav>

            <main id="top">
                <section className="hero">
                    <div className="wrap grid fx">
                        <div className="tile intro">
                            <div className="intro-glow" aria-hidden="true" />
                            <h1 className="intro-name">
                                {t.hero.firstName}<br /><span>{t.hero.lastName}</span>
                            </h1>
                            <p className="intro-text"><b>{t.hero.role}</b>{t.hero.intro}</p>
                            <div className="btns">
                                <a className="btn btn-p" href="#work">{t.hero.seeProjects} <ArrowDown /></a>
                                <a className="btn btn-g" href="#contact">{t.hero.getInTouch}</a>
                            </div>
                        </div>

                        <div className="tile avail">
                            <div>
                                <h2 className="avail-title"><i className="dot" aria-hidden="true" />{t.hero.availTitle}</h2>
                                <p className="avail-sub">{t.hero.availSub}</p>
                            </div>
                            <div className="place">
                                <div>
                                    <div className="label">{t.hero.location}</div>
                                    <div className="label dim">{t.hero.relocation}</div>
                                </div>
                                <div className="place-time" aria-label={t.hero.timeLabel}><IsraelClock /></div>
                            </div>
                        </div>

                        <div className="tile stack">
                            <div className="label">{t.hero.stackLabel}</div>
                            <ul className="chips">
                                {skills.map((s) => <li key={s}>{s}</li>)}
                            </ul>
                        </div>
                    </div>
                </section>

                <Work />
                <About />
                <Contact />
            </main>

            <footer className="footer">
                <div className="wrap footer-inner">
                    <span>© {new Date().getFullYear()} {t.footer.name}</span>
                    <a href="https://github.com/elyashiv67" target="_blank" rel="noopener noreferrer">{t.footer.source} <ArrowUpRight /></a>
                </div>
            </footer>
        </>
    );
}
