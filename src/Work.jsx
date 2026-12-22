import './Work.css';
import { ArrowUpRight, GitHubIcon } from "./Icons.jsx";
import { useLanguage } from "./i18n/useLanguage.js";

// Language-independent project data. Translated title/desc live in
// src/i18n/translations.js (work.projects), matched to these by array index.
// `img` screenshots live in public/projects/ (1280×800). Hardware projects
// have no live site and get a drawn board instead (`hw`).
const projectsMeta = [
    {
        id: "fullstack-todo",
        tags: ["Node.js", "SQL", "HTML", "JavaScript"],
        live: "https://todolist-jcvt.onrender.com",
        gh: "https://github.com/elyashiv67/toDoList-2",
        img: "/projects/fullstack-todo.jpg",
        host: "todolist-jcvt.onrender.com",
        wide: true,
    },
    {
        id: "react-todo",
        tags: ["React", "CSS", "JavaScript"],
        live: "https://to-do-list-react-zhv4.onrender.com",
        gh: "https://github.com/elyashiv67/to-do-list-react",
        img: "/projects/react-todo.jpg",
        host: "to-do-list-react-zhv4.onrender.com",
    },
    {
        id: "zit-web",
        tags: ["React", "CSS", "JavaScript"],
        live: "https://elyashiv67.github.io/zit-web/",
        gh: "https://github.com/elyashiv67/zit-web",
        img: "/projects/zit-web.jpg",
        host: "elyashiv67.github.io/zit-web",
    },
    {
        id: "iot",
        tags: ["C++", "Arduino", "HTML", "JavaScript"],
        gh: "https://github.com/elyashiv67/iot_with_website",
        hw: "one",
    },
    {
        id: "esp",
        tags: ["C++", "ESP32"],
        gh: "https://github.com/elyashiv67/esp_escape_room",
        hw: "two",
    },
];

function Board({ kind }) {
    if (kind === "two") {
        return (
            <div className="board" aria-hidden="true">
                <div className="pcb pcb-two"><div className="chip" /><span className="led led-a" /></div>
                <div className="pcb pcb-two"><div className="chip" /><span className="led led-b" /></div>
                <div className="wifi" />
            </div>
        );
    }
    return (
        <div className="board" aria-hidden="true">
            <div className="pcb">
                <div className="antenna" /><div className="chip" />
                <span className="led led-a" /><span className="led led-b" /><span className="led led-c" />
            </div>
        </div>
    );
}

export default function Work() {
    const { t } = useLanguage();
    const projects = projectsMeta.map((meta, i) => ({ ...meta, ...t.work.projects[i] }));

    return (
        <section className="band" id="work">
            <div className="wrap">
                <div className="head">
                    <h2>{t.work.heading}</h2>
                    <p>{t.work.sub}</p>
                </div>
                <div className="grid fx projects">
                    {projects.map((p) => (
                        <article key={p.id} className={`tile proj${p.wide ? " proj-wide" : ""}`}>
                            <div className="shot">
                                {p.img ? (
                                    <>
                                        <div className="shot-bar" aria-hidden="true" dir="ltr">
                                            <i /><i /><i /><span>{p.host}</span>
                                        </div>
                                        <img src={p.img} width="1280" height="800" loading="lazy" decoding="async"
                                             alt={`${t.work.shotAlt} ${p.title}`} />
                                    </>
                                ) : <Board kind={p.hw} />}
                            </div>
                            <div className="proj-body">
                                <h3>{p.title}</h3>
                                <p>{p.desc}</p>
                                <ul className="tags">
                                    {p.tags.map((tag) => <li key={tag}>{tag}</li>)}
                                </ul>
                                <div className="acts">
                                    {p.live && (
                                        <a className="btn btn-p" href={p.live} target="_blank" rel="noopener noreferrer">
                                            {t.work.liveSite} <ArrowUpRight />
                                        </a>
                                    )}
                                    <a className="btn btn-g" href={p.gh} target="_blank" rel="noopener noreferrer">
                                        <GitHubIcon /> {t.work.github}
                                    </a>
                                    {!p.live && <span className="no-live">{t.work.noLive}</span>}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
