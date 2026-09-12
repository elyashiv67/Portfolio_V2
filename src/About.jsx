import './About.css'
import { useLanguage } from "./i18n/useLanguage.js";

const skills = ["C#", "JavaScript", "React", "Node.js", "SQL", "Git", "Arduino", "C++", "Html", "Css" ];

export default function About() {
  const { t } = useLanguage();

  return (
    <section className="about" id="about">
      <div className="section-label">{t.about.label}</div>
      <div className="about-grid">
        <h2 className="about-heading fade-in">
          {t.about.heading.map((line, i) => (
            <span key={i}>{line}{i < t.about.heading.length - 1 && <br />}</span>
          ))}
        </h2>
        <div className="about-body fade-in">
          {t.about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <div className="skills-list">
            {skills.map((s) => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
