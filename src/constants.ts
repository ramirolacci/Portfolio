import type { Project, SkillCategory } from './types';

export const GITHUB_REPO = "https://github.com/ramirolacci";
export const LINKEDIN_PROFILE = "https://www.linkedin.com/in/ramiro-lacci-20386026a/";
export const WHATSAPP_LINK = "https://wa.me/5493876117799?text=Hola%20Ramiro%2C%20vi%20tu%20portfolio%20y%20me%20gustar%C3%ADa%20charlar%20sobre%20un%20proyecto%20o%20propuesta.";
export const EMAIL = "ramiroalejandolacci19@gmail.com";
export const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "35cca5ba-e7f0-44a5-a005-a25663fa6ea3";

export const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "";
export const EMAILJS_TEMPLATE_NOTIF = import.meta.env.VITE_EMAILJS_TEMPLATE_NOTIF || "";
export const EMAILJS_TEMPLATE_AUTO = import.meta.env.VITE_EMAILJS_TEMPLATE_AUTO || "";
export const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "";

export const PROJECTS: Project[] = [
    {
        id: "orbital",
        title: "Orbital",
        image: "/images/Orbital.png",
        demo: "https://migusto.com.ar/fabrica/DataCenter/",
        repo: "https://github.com/ramirolacci/MG-Orbital",
        translationKey: "project_orbital_desc",
        category: "fullstack",
        featured: true,
        technologies: ["react", "javascript", "css3", "supabase", "motion", "gps", "chart"],
        roleKey: "project_orbital_role",
        highlightsKey: "project_orbital_highlights"
    },
    {
        id: "bortexia",
        title: "BortexIA",
        image: "/images/BortexIA.png",
        demo: "https://bortexia.netlify.app/",
        repo: "https://github.com/ramirolacci/BortexIA",
        translationKey: "project_bortexia_desc",
        category: "interactive",
        featured: true,
        technologies: ["react", "javascript", "css3", "vite", "ai"],
        roleKey: "project_bortexia_role",
        highlightsKey: "project_bortexia_highlights"
    },
    {
        id: "cuentas-en-orden",
        title: "Cuentas en Orden",
        image: "/images/Cuentas en Orden.png",
        demo: "https://cuenta-en-orden.netlify.app/",
        repo: "https://github.com/ramirolacci/Cuentas.en.Orden",
        translationKey: "project_cuentas_desc",
        category: "fullstack",
        featured: true,
        technologies: ["react", "typescript", "tailwindcss", "supabase", "mobile", "gsap"],
        roleKey: "project_cuentas_role",
        highlightsKey: "project_cuentas_highlights"
    },
    {
        id: "waveframe",
        title: "WaveFrame Studio",
        image: "/images/waveframe.png",
        demo: "https://waveframe.com.ar/",
        repo: "https://github.com/ramirolacci/WaveFrame-Web",
        translationKey: "project_waveframe_desc",
        category: "interactive",
        featured: true,
        technologies: ["react", "typescript", "threejs", "tailwindcss", "gsap"],
        roleKey: "project_waveframe_role",
        highlightsKey: "project_waveframe_highlights"
    },
    {
        id: "migusto-flamin",
        title: "Mi Gusto Flamin' Hot",
        image: "/images/Mi Gusto Flamin Hot.png",
        demo: "https://www.migusto.com.ar/crunchy/",
        repo: "https://github.com/ramirolacci/Mi-Gusto-x-Doritos-Flamin-Hot",
        translationKey: "project5_desc",
        category: "fullstack",
        featured: true,
        technologies: ["react", "typescript", "tailwindcss", "supabase", "vite"],
        roleKey: "project5_role",
        highlightsKey: "project5_highlights"
    },
    {
        id: "golden-tickets",
        title: "Golden Tickets Mi Gusto",
        image: "/images/Golden Tickets.png",
        demo: "https://www.migusto.com.ar/tickets/",
        repo: "https://github.com/ramirolacci/GoldenTickets",
        translationKey: "project_golden_desc",
        category: "fullstack",
        featured: true,
        technologies: ["react", "typescript", "tailwindcss", "supabase", "motion"],
        roleKey: "project_golden_role",
        highlightsKey: "project_golden_highlights"
    },
    {
        id: "migusto-lasagrada",
        title: "Mi Gusto La Sagrada",
        image: "/images/La Sagrada.png",
        demo: "https://www.migusto.com.ar/LaSagrada/",
        repo: "https://github.com/ramirolacci/MG_LaSagrada",
        translationKey: "project_sagrada_desc",
        category: "frontend",
        featured: false,
        technologies: ["react", "javascript", "tailwindcss", "supabase", "gsap"],
        roleKey: "project_sagrada_role",
        highlightsKey: "project_sagrada_highlights"
    },
    {
        id: "techops",
        title: "TechOps",
        image: "/images/TechOps.png",
        demo: "https://migusto.com.ar/fabrica/sistemas/",
        repo: "https://github.com/ramirolacci/TechControl-Sistemas",
        translationKey: "project_techops_desc",
        category: "fullstack",
        featured: false,
        technologies: ["react", "typescript", "tailwindcss", "supabase", "python", "chart"],
        roleKey: "project_techops_role",
        highlightsKey: "project_techops_highlights"
    },
    {
        id: "screenflow",
        title: "ScreenFlow",
        image: "/images/ScreenFlow.png",
        demo: "https://www.migusto.com.ar/tools/videoeditor/",
        repo: "https://github.com/ramirolacci/MG.ScreenFlow",
        translationKey: "project_screenflow_desc",
        category: "interactive",
        featured: false,
        technologies: ["react", "typescript", "tailwindcss", "vite", "video"],
        roleKey: "project_screenflow_role",
        highlightsKey: "project_screenflow_highlights"
    },
    {
        id: "mg-capacitaciones",
        title: "MG Capacitaciones",
        image: "/images/MG Capacitaciones.png",
        demo: "https://www.migusto.com.ar/fabrica/capacitaciones/",
        repo: "https://github.com/ramirolacci/MG.Capacitaciones",
        translationKey: "project_capacitaciones_desc",
        category: "frontend",
        featured: false,
        technologies: ["react", "typescript", "tailwindcss", "supabase", "gsap"],
        roleKey: "project_capacitaciones_role",
        highlightsKey: "project_capacitaciones_highlights"
    },
    {
        id: "mg-halloween",
        title: "MG Halloween",
        image: "/images/MG Halloween.png",
        demo: "https://www.migusto.com.ar/halloween/",
        repo: "https://github.com/ramirolacci/MG-Halloween-ReservaPelicula",
        translationKey: "project_halloween_desc",
        category: "interactive",
        featured: false,
        technologies: ["html5", "css3", "javascript", "vite", "video", "audio"],
        roleKey: "project_halloween_role",
        highlightsKey: "project_halloween_highlights"
    },
    {
        id: "qr-generator",
        title: "QR Generator PRO",
        image: "/images/QR Generator.png",
        demo: "https://www.migusto.com.ar/tools/QR/",
        repo: "https://github.com/ramirolacci/QRgenPRO",
        translationKey: "project_qr_desc",
        category: "frontend",
        featured: false,
        technologies: ["react", "typescript", "tailwindcss", "supabase", "vite"],
        roleKey: "project_qr_role",
        highlightsKey: "project_qr_highlights"
    },
    {
        id: "photoparty",
        title: "Photo Party App",
        image: "/images/photoparty.png",
        demo: "https://mis15bianca-recuerdos.netlify.app/",
        repo: "https://github.com/ramirolacci/PhotoPartyApp",
        translationKey: "project_photoparty_desc",
        category: "interactive",
        featured: false,
        technologies: ["react", "typescript", "tailwindcss", "supabase", "threejs", "camera"],
        roleKey: "project_photoparty_role",
        highlightsKey: "project_photoparty_highlights"
    },
    {
        id: "migusto-games",
        title: "Mi Gusto Games",
        image: "/images/Games.png",
        demo: "https://www.migusto.com.ar/games/aperturas/",
        repo: "https://github.com/ramirolacci/MiGusto-Games",
        translationKey: "project_games_desc",
        category: "interactive",
        featured: false,
        technologies: ["html5", "css3", "javascript", "gsap", "joystick", "vite"],
        roleKey: "project_games_role",
        highlightsKey: "project_games_highlights"
    },
    {
        id: "sagitarium-gym",
        title: "Sagitarium Gym System",
        image: "/images/Sagitarium Gym.png",
        demo: "https://sagitariumgym.netlify.app/login",
        repo: "https://github.com/ramirolacci/Sagitarium-Gym",
        translationKey: "project_sagitarium_desc",
        category: "fullstack",
        featured: false,
        technologies: ["react", "typescript", "css3", "supabase", "gsap"],
        roleKey: "project_sagitarium_role",
        highlightsKey: "project_sagitarium_highlights"
    },
    {
        id: "kiruki",
        title: "Kiruki Make It Happen",
        image: "/images/Kiruki Make It Happen.png",
        demo: "https://kiruki-makeit.netlify.app/",
        repo: "https://github.com/ramirolacci/Kiruki-Make-It-Happen",
        translationKey: "project1_desc",
        category: "frontend",
        featured: false,
        technologies: ["react", "javascript", "css3", "gsap", "vite"]
    },
    {
        id: "bexc-gym",
        title: "Bexc 2.0 Gym",
        image: "/images/Bexc 2.0 Gym.png",
        demo: "https://bexcgym.netlify.app/",
        repo: "https://github.com/ramirolacci/Bexc2.0-Gym",
        translationKey: "project2_desc",
        category: "frontend",
        featured: false,
        technologies: ["react", "javascript", "css3", "threejs", "gsap"]
    },
    {
        id: "typerush",
        title: "TypeRush",
        image: "/images/TypeRush.png",
        demo: "https://typerush-ws.netlify.app/",
        repo: "https://github.com/ramirolacci/TypeRush",
        translationKey: "project_typerush_desc",
        category: "interactive",
        featured: false,
        technologies: ["react", "typescript", "tailwindcss", "gsap", "joystick"],
        roleKey: "project_typerush_role",
        highlightsKey: "project_typerush_highlights"
    },
    {
        id: "fiberfit",
        title: "FiberFit",
        image: "/images/FiberFit.png",
        demo: "https://fiberfit.netlify.app/",
        repo: "https://github.com/ramirolacci/FiberFit",
        translationKey: "project_fiberfit_desc",
        category: "frontend",
        featured: false,
        technologies: ["react", "typescript", "tailwindcss", "supabase", "gsap"],
        roleKey: "project_fiberfit_role",
        highlightsKey: "project_fiberfit_highlights"
    },
    {
        id: "rd-plast",
        title: "RD Plast",
        image: "/images/RD Plast.png",
        demo: "https://rd-plast.netlify.app/login",
        repo: "https://github.com/ramirolacci/RD.Plast",
        translationKey: "project_rdplast_desc",
        category: "fullstack",
        featured: false,
        technologies: ["react", "typescript", "css3", "supabase", "gsap"],
        roleKey: "project_rdplast_role",
        highlightsKey: "project_rdplast_highlights"
    }
];

export const SKILLS: SkillCategory[] = [
    {
        category: "Languages",
        translationKey: "languages_heading",
        icon: "bx-code-alt",
        items: [
            { name: "HTML5", icon: "bxl-html5", badge: "html5" },
            { name: "CSS3", icon: "bxl-css3", badge: "css3" },
            { name: "JavaScript", icon: "bxl-javascript", badge: "js" },
            { name: "TypeScript", icon: "bxl-typescript", badge: "ts" },
            { name: "Python", icon: "bxl-python", badge: "python" },
            { name: "Ruby", icon: "bxs-diamond", badge: "ruby" },
            { name: "PHP", icon: "bxl-php", badge: "php" },
        ]
    },
    {
        category: "Frameworks",
        translationKey: "frameworks_heading",
        icon: "bx-cog",
        items: [
            { name: "React", icon: "bxl-react", badge: "react" },
            { name: "Node.js", icon: "bxl-nodejs", badge: "node" },
            { name: "Tailwind CSS", icon: "bxl-tailwind-css", badge: "tailwind" },
            { name: "Bootstrap", icon: "bxl-bootstrap", badge: "bootstrap" },
            { name: "GSAP", icon: "bx-movie-play", badge: "gsap" },
            { name: "Rails", icon: "bx-layer", badge: "rails" },
        ]
    },
    {
        category: "Databases",
        translationKey: "databases_heading",
        icon: "bx-data",
        items: [
            { name: "MySQL", icon: "bxs-data", badge: "mysql" },
            { name: "Supabase", icon: "bx-cloud", badge: "supabase" },
            { name: "phpMyAdmin", icon: "bxs-data", badge: "phpmyadmin" },
        ]
    },
    {
        category: "IDE",
        translationKey: "ide_heading",
        icon: "bx-laptop",
        items: [
            { name: "Visual Studio Code", icon: "bxl-visual-studio", badge: "vscode" },
            { name: "Cursor", icon: "bx-navigation", badge: "cursor" },
            { name: "Antigravity", icon: "bx-rocket", badge: "antigravity" },
            { name: "Replit", icon: "bx-code", badge: "replit" },
        ]
    },
    {
        category: "Hostings",
        translationKey: "hostings_heading",
        icon: "bx-cloud",
        items: [
            { name: "Hostinger", icon: "bx-globe", badge: "hostinger" },
            { name: "Netlify", icon: "bx-cloud-upload", badge: "netlify" },
            { name: "Vercel", icon: "bx-terminal", badge: "vercel" },
        ]
    },
    {
        category: "Other Tools",
        translationKey: "other_tools_heading",
        icon: "bx-grid-alt",
        items: [
            { name: "GitHub", icon: "bxl-github", badge: "github" },
            { name: "Git", icon: "bxl-git", badge: "git" },
            { name: "Adobe XD", icon: "bxl-adobe", badge: "adobexd" },
            { name: "Slack", icon: "bxl-slack", badge: "slack" },
            { name: "Jira", icon: "bx-task", badge: "jira" },
        ]
    }
];

