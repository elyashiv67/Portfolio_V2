import { useEffect, useState } from "react";
import { translations } from "./translations";
import { LanguageContext } from "./languageContextObject.js";

function getInitialLang() {
    try {
        const saved = localStorage.getItem("lang");
        if (saved === "en" || saved === "he") return saved;
    } catch {
        // localStorage unavailable — fall back to default
    }
    return "en";
}

export function LanguageProvider({ children }) {
    const [lang, setLang] = useState(getInitialLang);

    useEffect(() => {
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
        try {
            localStorage.setItem("lang", lang);
        } catch {
            // ignore write failures (private browsing, etc.)
        }
    }, [lang]);

    const value = {
        lang,
        setLang,
        toggleLang: () => setLang((l) => (l === "en" ? "he" : "en")),
        t: translations[lang],
    };

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
