import './About.css'
import { useLanguage } from "./i18n/useLanguage.js";

export default function About() {
    const { t } = useLanguage();

    return (
        <section className="band band-tight" id="about">
            <div className="wrap">
                <div className="head"><h2>{t.about.heading}</h2></div>
                <div className="grid fx">
                    <div className="tile story">
                        <p className="story-lead">
                            {t.about.storyBefore}<em>{t.about.storyEm}</em>{t.about.storyAfter}
                        </p>
                        <p className="story-more">{t.about.more}</p>
                    </div>
                    <div className="tile off">
                        <div className="label">{t.about.offLabel}</div>
                        <p className="off-text">
                            {t.about.offBefore}<span>{t.about.offEm}</span>{t.about.offAfter}
                        </p>
                        <div className="hills" aria-hidden="true" />
                    </div>
                </div>
            </div>
        </section>
    );
}
