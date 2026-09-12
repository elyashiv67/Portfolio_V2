import './Work.css';
import { useLanguage } from "./i18n/useLanguage.js";

// Language-independent project data. Translated title/desc live in
// src/i18n/translations.js, matched to these by array index.
const projectsMeta = [
  {
    num: "01",
    tags: ["React" , "css" , "javascript"],
    link: "https://elyashiv67.github.io/zit-web/",
    gitLink: "https://github.com/elyashiv67/zit-web"
  },
  {
    num: "02",
    tags: ["node.js" , "html" , "css" , "javascript", "Sql"],
    link: "https://todolist-jcvt.onrender.com",
    gitLink: "https://github.com/elyashiv67/toDoList-2"
  },
  {
    num: "03",
    tags: ["React" , "css" , "javascript"],
    link: "https://to-do-list-react-zhv4.onrender.com",
    gitLink: "https://github.com/elyashiv67/to-do-list-react"
  },
  {
    num: "04",
    tags: ["C++" , "Html", "Css", "Javascript"],
    link: "#",
    gitLink: "https://github.com/elyashiv67/iot_with_website"
  },
  {
    num: "05",
    tags: ["c++"],
    link: "#",
    gitLink: "https://github.com/elyashiv67/esp_escape_room"
  }
];

export default function Work() {
  const { t } = useLanguage();
  const projects = projectsMeta.map((meta, i) => ({ ...meta, ...t.work.projects[i] }));

  return (
    <section className="work" id="work">
      <div className="section-label">{t.work.label}</div>
      <div className="projects-grid">
        {projects.map((p) => (
          <div key={p.num} className="project-card fade-in">
            <div className="project-num">{p.num}</div>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-desc">{p.desc}</p>
            <div className="project-tags">
              {p.tags.map((tag) => (
                <span key={tag} className="project-tag">{tag}</span>
              ))}
            </div>
            {p.link !== "#" && (
                <a href={p.link} className="project-link" target={"_blank"}>{t.work.viewProject}</a>
            )}
            {p.gitLink !== "#" && (
                <a href={p.gitLink} className="project-link" target={"_blank"}>{t.work.viewGithub}</a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
