// All site copy lives here, in both languages.
// Edit the strings below to change what shows up on the site — no need to
// touch the component files. `en` and `he` must stay structurally identical.
// Project links, tags and screenshots live in src/Work.jsx (projectsMeta),
// matched to work.projects below by array index.

export const translations = {
  en: {
    nav: {
      logo: "Elyashiv Swisa",
      projects: "Projects",
      about: "About",
      contact: "Contact",
      language: "Language",
    },
    hero: {
      firstName: "Elyashiv",
      lastName: "Swisa.",
      role: "Full-stack developer",
      intro: " who builds for the web and for hardware. I love coding and keep learning, and I believe in hard work and dedication.",
      seeProjects: "See my projects",
      getInTouch: "Get in touch",
      availTitle: "Available for work",
      availSub: "Looking for a full-time developer role. Open to freelance too.",
      location: "Menahamia, Israel",
      relocation: "Open to relocation",
      timeLabel: "Local time in Israel",
      stackLabel: "What I work with",
    },
    work: {
      heading: "Projects",
      sub: "Five things I've built. Each card links to the code on GitHub, and to a live demo where there is one.",
      liveSite: "Live site",
      github: "GitHub",
      noLive: "Hardware project, no live demo",
      shotAlt: "Screenshot of",
      projects: [
        {
          title: "Full-Stack To-Do List",
          desc: "My first server: a Node.js backend with a SQL database, serving two separate fronts.",
        },
        {
          title: "React To-Do Front",
          desc: "A React front end for my own server, with login, routing and context.",
        },
        {
          title: "Zit Web",
          desc: "Calculates the time difference between a DVR clock and real time.",
        },
        {
          title: "IoT with Web",
          desc: "A Wi-Fi Arduino board with a website that switches LEDs and shows the room's light level.",
        },
        {
          title: "ESP Escape Room",
          desc: "Two ESP boards talking over Wi-Fi: one acts as the server, the other as the client.",
        },
      ],
    },
    about: {
      heading: "About",
      storyBefore: "A police officer in the ",
      storyEm: "cyber division",
      storyAfter: " by day, studying practical software engineering at Kinneret by night.",
      more: "I have two years of experience from college and personal projects, plus a practical industrial engineering degree from Hispin College. I'm motivated to start my coding career on a team where I can keep learning.",
      offLabel: "Off the clock",
      offBefore: "Riding my ",
      offEm: "enduro bike",
      offAfter: " through canyons and up into the mountains.",
    },
    contact: {
      heading: "Let's work together.",
      sub: "Hiring, or have a project in mind? I'd love to hear about it.",
      emailMe: "Email me",
      email: "elishivs5@gmail.com",
      github: "GitHub",
      linkedin: "LinkedIn",
      resume: "Resume",
    },
    footer: {
      name: "Elyashiv Swisa",
      source: "Source on GitHub",
    },
  },

  he: {
    nav: {
      logo: "אליישיב סוויסה",
      projects: "פרויקטים",
      about: "אודות",
      contact: "צור קשר",
      language: "שפה",
    },
    hero: {
      firstName: "אליישיב",
      lastName: "סוויסה.",
      role: "מפתח Full-stack",
      intro: " שבונה לאינטרנט ולחומרה. אני אוהב לתכנת וללמוד כל הזמן, ומאמין בעבודה קשה ובמסירות.",
      seeProjects: "לפרויקטים שלי",
      getInTouch: "יצירת קשר",
      availTitle: "זמין לעבודה",
      availSub: "מחפש משרת פיתוח מלאה. פתוח גם לפרילנס.",
      location: "מנחמיה, ישראל",
      relocation: "פתוח למעבר מקום מגורים",
      timeLabel: "השעה בישראל",
      stackLabel: "הטכנולוגיות שלי",
    },
    work: {
      heading: "פרויקטים",
      sub: "חמישה דברים שבניתי. כל כרטיס מקשר לקוד בגיטהאב, ולאתר חי כשיש כזה.",
      liveSite: "לאתר החי",
      github: "GitHub",
      noLive: "פרויקט חומרה, אין הדגמה חיה",
      shotAlt: "צילום מסך של",
      projects: [
        {
          title: "Full-Stack To-Do List",
          desc: "השרת הראשון שלי: צד שרת ב-Node.js עם מסד נתונים SQL, שמשרת שני ממשקים נפרדים.",
        },
        {
          title: "React To-Do Front",
          desc: "ממשק React לשרת שבניתי, עם התחברות, ניתוב וקונטקסט.",
        },
        {
          title: "Zit Web",
          desc: "מחשב את הפרש הזמנים בין שעון ה-DVR לזמן האמת.",
        },
        {
          title: "IoT with Web",
          desc: "כרטיס ארדואינו עם WiFi ואתר ששולט בנוריות LED ומציג את רמת האור בחדר.",
        },
        {
          title: "ESP Escape Room",
          desc: "שני בקרי ESP שמדברים ב-WiFi: אחד משמש כשרת והשני כלקוח.",
        },
      ],
    },
    about: {
      heading: "אודות",
      storyBefore: "ביום שוטר ב",
      storyEm: "יחידת הסייבר",
      storyAfter: ", ובלילה סטודנט להנדסת תוכנה מעשית בכנרת.",
      more: "יש לי שנתיים של ניסיון מהמכללה ומפרויקטים אישיים, ותואר בהנדסת תעשייה וניהול מהמכללה בחיספין. אני מאוד מוטיבציוני להתחיל את הקריירה שלי בפיתוח, בצוות שבו אוכל להמשיך ללמוד.",
      offLabel: "אחרי שעות העבודה",
      offBefore: "רוכב על ",
      offEm: "אופנוע האנדורו",
      offAfter: " שלי בקניונים ובהרים.",
    },
    contact: {
      heading: "בואו נעבוד ביחד.",
      sub: "מגייסים, או שיש לכם פרויקט בראש? אשמח לשמוע.",
      emailMe: "שלחו לי מייל",
      email: "elishivs5@gmail.com",
      github: "GitHub",
      linkedin: "LinkedIn",
      resume: "קורות חיים",
    },
    footer: {
      name: "אליישיב סוויסה",
      source: "קוד המקור בגיטהאב",
    },
  },
};
