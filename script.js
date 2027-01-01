/**
 * ==========================================================================
 * Biruk Tadesse - Professional Portfolio Script (Clean & Complete)
 * Features: Mobile Nav, Dynamic Typing, Morphing Slideshow, 3D/Snow Modes,
 * Dynamic Projects System, LocalStorage Sync, Posters & Infinite Loop Videos.
 * ==========================================================================
 */

// --- 0. DARK / LIGHT THEME TOGGLE ---
function applyTheme(theme) {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');

    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
        btn.textContent = theme === 'dark' ? '☀️' : '🌙';
        btn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    }

    const mobileThemeIcon = document.getElementById('mobileThemeIcon');
    const mobileThemeLabel = document.getElementById('mobileThemeLabel');
    if (mobileThemeIcon) {
        mobileThemeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
    if (mobileThemeLabel) {
        mobileThemeLabel.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
    }
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem('biruk_theme', next);
    applyTheme(next);
}

document.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem('biruk_theme') === 'light' ? 'light' : 'dark';
    applyTheme(saved);
});

// --- 1. MOBILE MENU DRAWER & QUICK CONTROLS TOGGLE ---
function closeMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    const backdrop = document.getElementById('navDrawerBackdrop');
    if (navLinks) navLinks.classList.remove('show');
    if (backdrop) backdrop.classList.remove('show');
}

function closeMobileControls() {
    const popover = document.getElementById('mobileControlsPopover');
    if (popover) popover.classList.remove('show');
}

function toggleMenu() {
    closeMobileControls();
    const navLinks = document.querySelector('.nav-links');
    const backdrop = document.getElementById('navDrawerBackdrop');
    if (navLinks) {
        const isOpen = navLinks.classList.toggle('show');
        if (backdrop) backdrop.classList.toggle('show', isOpen);
    }
}

function toggleMobileControls(event) {
    if (event) event.stopPropagation();
    closeMobileMenu();
    const popover = document.getElementById('mobileControlsPopover');
    if (popover) {
        popover.classList.toggle('show');
    }
}

document.addEventListener('click', (e) => {
    const popover = document.getElementById('mobileControlsPopover');
    const btn = document.getElementById('mobileControlsBtn');
    if (popover && popover.classList.contains('show')) {
        if (!popover.contains(e.target) && (!btn || !btn.contains(e.target))) {
            popover.classList.remove('show');
        }
    }
});

// Menu-n ofumaan akka cufamu yeroo liinkiin tuqamu (Bilbilaaf)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        closeMobileMenu();
    });
});

// Active nav link state (click + scroll spy)
function setActiveNavLink(sectionId) {
    document.querySelectorAll('.nav-links a[data-section]').forEach(link => {
        link.classList.toggle('active', link.getAttribute('data-section') === sectionId);
    });
}

function updateActiveNavOnScroll() {
    const sections = ['home', 'about', 'skills', 'projects', 'contact'];
    const scrollPos = window.scrollY + 140;
    let current = 'home';

    for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
            current = id;
        }
    }
    setActiveNavLink(current);
}

window.addEventListener('scroll', updateActiveNavOnScroll, { passive: true });
document.addEventListener('DOMContentLoaded', updateActiveNavOnScroll);

// Smooth scroll to section
function navigateTo(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        setActiveNavLink(sectionId);
        element.scrollIntoView({ behavior: 'smooth' });
    }
}


// --- 2. POWERFUL TYPING EFFECT ---
const wordsData = [
    "Fullstack Developer.", 
    "Software Architect.", 
    "Frontend Developer.", 
    "Backend Developer.", 
    "Website Developer.", 
    "Android App Developer.", 
    "Desktop App Developer."
];
let charIndex = 0;
let wordIndex = 0;
let isDeleting = false;

const typeEffect = () => {
    const currentWord = wordsData[wordIndex];
    const typingElement = document.querySelector(".typing-text");

    if (!typingElement) return;

    const displayChar = isDeleting 
        ? currentWord.substring(0, charIndex--) 
        : currentWord.substring(0, charIndex++);

    typingElement.textContent = displayChar;

    if (!isDeleting && charIndex === currentWord.length + 1) {
        isDeleting = true;
        setTimeout(typeEffect, 2000); // Boqonnaa yeroo barreeffamni xumuramu
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % wordsData.length;
        setTimeout(typeEffect, 500); 
    } else {
        setTimeout(typeEffect, isDeleting ? 50 : 100);
    }
};


// --- 3. SCROLL REVEAL ANIMATION ---
const reveal = () => {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;

    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
};


// --- 4. ADVANCED IMAGE SLIDESHOW (COIN FLIP & SHAPE MORPHING) ---
const profileImages = [
    "profile.png",   // Index 0: Gold
    "profile1.png",  // Index 1: Neon Green
    "profile2.png",  // Index 2: Cyan
    "profile3.png",  // Index 3: Deep Pink
    "profile4.png",  // Index 4: Orange Red
    "profile5.png",  // Index 5: Deep Violet
    "profile6.png",  // Index 6: Gold (Geengoo)
    "profile7.png",  // Index 7: Neon Red
    "profilee.png"   // Index 8: Electric Mint (Suuraa Haaraa)
];

const shapes = [
    "50%",                                
    "60% 40% 30% 70% / 60% 30% 70% 40%",  
    "50% 50% 50% 50% / 60% 60% 40% 40%",  
    "30% 70% 70% 30% / 30% 30% 70% 70%",  
    "40% 60% 70% 30% / 40% 50% 60% 50%",  
    "70% 30% 40% 60% / 50% 70% 30% 50%",  
    "50%",                                
    "30% 70% 50% 50% / 50% 30% 70% 50%",  
    "55% 45% 70% 30% / 45% 65% 35% 55%"   
];

const borderColors = [
    "#FFD700", 
    "#00FF7F", 
    "#00FFFF", 
    "#FF1493", 
    "#FF4500", 
    "#9400D3", 
    "#FFD700", 
    "#FF0000", 
    "#00FF9D"  
];

let imgIndex = 0;
let shapeIndex = 0;
let rotationDeg = 0;
let showingFront = true;
let isCoinSpinning = false;
const preloadedProfileCache = [];

function preloadProfileImages() {
    profileImages.forEach((src, idx) => {
        const img = new Image();
        img.src = src;
        if (typeof img.decode === 'function') {
            img.decode().catch(() => {});
        }
        preloadedProfileCache[idx] = img;
    });
}

document.addEventListener('DOMContentLoaded', preloadProfileImages);

function changeProfileImage() {
    if (document.hidden || isCoinSpinning) return;

    const imgBox = document.querySelector(".profile-img-box");
    const coinFrontImg = document.getElementById("coinImgFront");
    const coinBackImg = document.getElementById("coinImgBack");
    if (!imgBox || !coinFrontImg || !coinBackImg) return;

    const nextShapeIndex = (shapeIndex + 1) % shapes.length;
    const nextImgIndex = (imgIndex + 1) % profileImages.length;
    const cachedImg = preloadedProfileCache[nextImgIndex];

    // Wait gracefully for next cycle if image is still downloading
    if (!cachedImg || !cachedImg.complete || cachedImg.naturalWidth === 0) {
        return;
    }

    isCoinSpinning = true;

    // Set the currently hidden face to the next preloaded photo before spinning
    const hiddenImg = showingFront ? coinBackImg : coinFrontImg;
    hiddenImg.src = cachedImg.src;

    imgIndex = nextImgIndex;
    shapeIndex = nextShapeIndex;
    rotationDeg += 180;
    showingFront = !showingFront;

    imgBox.style.borderRadius = shapes[shapeIndex];
    imgBox.style.setProperty('--dynamic-color', borderColors[shapeIndex]);
    imgBox.style.transform = `rotateY(${rotationDeg}deg)`;

    setTimeout(() => {
        isCoinSpinning = false;
    }, 920);
}


// --- 5. 3D VIDEO & SNOW MODES ---
let currentMode = 0; // 0: Off, 1: Video, 2: Snow
let snowTimer = null;

function syncMobileModeControl(iconClass, color, labelText) {
    const mobileIcon = document.getElementById('mobileModeIcon');
    const mobileLabel = document.getElementById('mobileModeLabel');
    if (mobileIcon) {
        mobileIcon.className = iconClass;
        mobileIcon.style.color = color;
    }
    if (mobileLabel) {
        mobileLabel.textContent = labelText;
    }
}

function toggle3DMode() {
    const body = document.body;
    const video = document.getElementById('bgVideo');
    const videoCont = document.querySelector('.video-container');
    const snowContainer = document.getElementById('snow');
    const toggleIcon = document.querySelector('.mode-toggle i');

    currentMode = (currentMode + 1) % 3;

    // Reset All Modes
    body.classList.remove('mode-3d', 'mode-snow');
    if (video) {
        video.pause();
        if (videoCont) videoCont.style.opacity = "0";
    }
    clearInterval(snowTimer);
    if (snowContainer) snowContainer.innerHTML = "";

    if (currentMode === 1) {
        // Mode 1: Video Background
        body.classList.add('mode-3d');
        if (video) {
            video.play();
            if (videoCont) videoCont.style.opacity = "1";
        }
        if (toggleIcon) {
            toggleIcon.className = "fas fa-play-circle";
            toggleIcon.style.color = "#FFD700";
        }
        syncMobileModeControl("fas fa-play-circle", "#FFD700", "Video Mode Active");
    } 
    else if (currentMode === 2) {
        // Mode 2: Snow Effect
        body.classList.add('mode-snow');
        if (toggleIcon) {
            toggleIcon.className = "fas fa-snowflake";
            toggleIcon.style.color = "#00FFFF";
        }
        syncMobileModeControl("fas fa-snowflake", "#00FFFF", "Snow Mode Active");
        snowTimer = setInterval(createSnowflake, 200);
    } 
    else {
        // Mode 0: Default
        if (toggleIcon) {
            toggleIcon.className = "fas fa-cube";
            toggleIcon.style.color = "#FFD700";
        }
        syncMobileModeControl("fas fa-cube", "#FFD700", "3D / Video Mode");
    }
}

function createSnowflake() {
    const snowContainer = document.getElementById('snow');
    if (!snowContainer) return;

    const flake = document.createElement('div');
    flake.classList.add('snowflake');
    flake.innerHTML = "❄";
    
    const startLeft = Math.random() * 100;
    flake.style.left = startLeft + "vw";
    
    const duration = Math.random() * 4 + 3;
    flake.style.animationDuration = duration + "s";
    flake.style.fontSize = Math.random() * 15 + 10 + "px";
    flake.style.opacity = Math.random();

    snowContainer.appendChild(flake);

    setTimeout(() => {
        flake.remove();
    }, duration * 1000);
}


// ========================================================
// 🚀 DYNAMIC PROJECTS CATALOG (ALL 16 PROJECTS)
// ========================================================
const defaultProjects = [
   {
        title: "🏢 WabiSoftware Dev Team",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "i18n", "Auth", "Vercel"],
        cover: "videos/wabisoftware-cover.png",
        description: "A full-stack software agency & developer marketplace platform delivering mobile apps, websites, ERP systems, and AI automation for businesses in Ethiopia and worldwide. Built with Next.js, TypeScript, and Tailwind CSS, featuring verified developer profiles, project & service catalogs, courses, multi-language support (i18n), theme switching, and user authentication.",
        link: "https://wabisoftware.vercel.app/",
        githubLink: "https://github.com/birru2217/Wabi-Software-Developers-Team",
        btnText: "Visit Website",
        icon: "fas fa-globe",
        themeClass: null,
        color: "#2dd4bf",
        createdAt: "2026-12-10",
        isNew: true
    },
   {
        title: "🚀 RLMS Web",
        tags: ["PHP 8.x", "Vanilla JS", "MySQLi", "AJAX"],
        video: "videos/rlms.mp4", 
        poster: "videos/rlms-poster.jpg", 
        description: "A highly secure, 5-tier architecture Registration & Learning Management System. Features Military-grade 2FA, Smart Anti-Cheat Exams, Auto-grading, and a Telegram-style encrypted Chat Hub.",
        link: "https://eplms.page.gd/eplms/",
        btnText: "Visit Website",
        icon: "fas fa-globe",
        themeClass: "color-card-rlms",
        createdAt: "2026-06-12",
        isNew: true
    },
    {
        title: "🍽️ Riyad Fast Food",
        tags: ["PHP 8.2+", "MariaDB 11.4", "Kotlin Android", "Tailwind & AlpineJS", "ML Kit OCR/QR", "PWA & FCM", "i18n (EN/OM/AM)"],
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
        description: "Enterprise campus food ordering & prepaid wallet ecosystem (PWA + Native Kotlin Android APK). Engineered with PHP 8.2 MVC & MariaDB (27 tables), featuring atomic Prepaid Wallet & Credit (Liqii) tracking, Google ML Kit CBE Receipt OCR/QR verification, Real-Time Kitchen Queue with 5-min lock-screen alarms, 1-to-1 Device Binding, Biometric Auth, and 3-language support (EN/OM/AM) with Ethiopian Calendar.",
        link: "https://riyadfood.app",
        apkDownload: "https://riyadfood.app/downloads/RiyadFastFood.apk",
        telegramBot: "https://t.me/RiyadFoodBot",
        btnText: "Visit Website",
        icon: "fas fa-globe",
        themeClass: null,
        color: "#ff5e3a",
        profit: "+15,000 ETB Earned",
        isNew: true
    },
    {
        title: "☕ Garba Ano Cafe",
        tags: ["Cloudflare Workers", "Mobile-First PWA", "Tailwind & Motion", "ML Kit OCR/QR", "FCM Push & Badges", "Biometric / OTP", "i18n (EN/OM/AM)"],
        image: "videos/garba-cafe.webp",
        description: "A luxury mobile-first QR Digital Menu, Table Ordering & Management ecosystem for Gerba Ano Coffee (Ade Building, Bule Hora) deployed on Cloudflare Workers. Features real-time order tracking, ETB/USD currency & 3-language switching (EN/OM/AM), Email OTP recovery, Fingerprint/Passkey admin security, closed-app FCM push with unread icon badges, and automated bank receipt OCR/QR verification.",
        link: "https://garba-cafe.bulehora.workers.dev/",
        btnText: "Visit Website",
        icon: "fas fa-globe",
        themeClass: null,
        color: "#d4a373",
        profit: "+2,000 ETB Earned",
        createdAt: "2026-12-31",
        isNew: true
    },
    { 
        title: "🏢 Infoplus Job Portal", 
        tags: ["PHP 8.x", "Tailwind CSS", "AlpineJS", "MySQL"], 
        video: "videos/infoplus.mp4", 
        poster: "videos/infoplus-poster.jpg", 
        description: "A dynamic, high-performance Job Matchmaking platform. Features dual role-based access (Employer & Candidate), auto-generated OTP security, and responsive UI built with Tailwind CSS & AlpineJS.", 
        link: "https://infoplus.free.nf/",
        btnText: "Visit Website", 
        icon: "fas fa-external-link-alt", 
        themeClass: null, 
        color: "#FFD700", 
        profit: "+25,000 ETB Earned",
        createdAt: "2026-10-23",
        isNew: true
    },
    { 
        title: "🤖 AI Football Predictor Bot", 
        tags: ["Python", "Telegram API", "SQLite3", "REST API", "Data Analytics"], 
        video: "videos/predictor.mp4", 
        poster: "videos/predictor_poster.jpg", 
        description: "An intelligent Telegram bot engineered with Python to deliver data-driven football match predictions, live market odds integration, synthetic risk modeling, and multi-language support.", 
        link: "https://t.me/BirukBetting1_bot", 
        btnText: "Launch Bot", 
        icon: "fab fa-telegram", 
        themeClass: "color-card-4", 
        createdAt: "2026-11-04",
        isNew: true
    },
    {
        title: "⚡ MeetAI Copilot",
        tags: ["Chrome MV3", "JavaScript", "Groq AI", "Live STT", "CSS3"],
        poster: "videos/meet-copilot-poster.png",
        description: "A real-time AI interview and meeting copilot Chrome Extension for Google Meet. Captures live captions with smart sentence completeness detection, blocks self-echoes, highlights answers word-by-word as you read, and adapts via zero-code in-app settings.",
        link: "https://github.com/birru2217/meet-ai-copilot",
        downloadLink: "https://github.com/birru2217/meet-ai-copilot/releases/download/v2.0.0/MeetAI-Copilot-v2.0.zip",
        btnText: "Download Extension",
        icon: "fas fa-download",
        themeClass: null,
        color: "#00FF7F",
        createdAt: "2026-12-26",
        isNew: true
    },
    { 
        title: "🎓 BHU Exam System", 
        tags: ["Java Swing", "Cloud MySQL", "JDBC", "Desktop App", "RBAC", "Auto-Grading"], 
        video: "videos/bhu-exam.mp4",           // (Maqaa viidiyoo keetii yoo qabaate akkuma jirutti dhiisi)
        poster: "videos/bhu-exam-poster.jpg",   // (Maqaa poster keetii yoo qabaate akkuma jirutti dhiisi)
        description: "A high-performance standalone Desktop Examination System engineered with Java Swing and Remote Cloud MySQL. Features dual role-based access (Admin Portal & Student Exam Mode), dynamic countdown timers, instant automated scoring, and question bank management. Integrated with cloud database for plug-and-play desktop execution without requiring local servers.", 
        
        
        link: "https://github.com/birru2217/BHU-Exam-Management-System", 
        downloadLink: "https://github.com/birru2217/BHU-Exam-Management-System/releases/download/v1.0.0/BHU-Exam-System.rar.zip", 
        btnText: "Download App",
        icon: "fas fa-download", 
        themeClass: "color-card-1", 
        createdAt: "2026-01-01"
    },
    { 
        title: "🍲 Cafeteria Website", 
        tags: ["HTML/CSS", "JS", "Offline-First"], 
        video: "videos/cafe-web.mp4", 
        poster: "videos/cafe-web-poster.jpg", 
        description: "A modern, responsive web application for university dining. Features digital menus and a real-time ordering management interface.", 
        link: "http://bhu-cafeteria.free.je", 
        btnText: "Visit Website", 
        icon: "fas fa-globe", 
        themeClass: "color-card-2", 
        createdAt: "2026-02-01" 
    },
   { 
        title: "📱 Cafeteria App", 
        tags: ["Java (Native)", "XML", "Firebase"], 
        video: "videos/cafeteria.mp4",            // 👈 '-app' isa jedhu haqneerra
        poster: "videos/cafeteria-poster.jpg",    // 👈 '-app' isa jedhu haqneerra
        description: "Native mobile app designed for student convenience. Built with Java and seamlessly integrated with a central university database.", 
        link: "https://github.com/birru2217/bhu-cafeteria-android-app", 
        apkLink: "https://github.com/birru2217/bhu-cafeteria-android-app/releases/download/v1.0.0/app-release.apk",
        btnText: "Download APK", 
        icon: "fas fa-download", 
        themeClass: "color-card-3", 
        createdAt: "2026-03-01" 
    },
   { 
        title: "🍔 FoodOrder System", 
        tags: ["PHP", "MySQL", "Bootstrap 5", "AJAX"], 
        video: "videos/foodorder.mp4", 
        poster: "videos/foodorder-poster.jpg", 
        description: "A responsive online food ordering platform. Features an interactive shopping cart, real-time order tracking, multiple payment gateways, and a secure admin dashboard for menu management.", 
        link: "http://biruk-foodorder.site.je", 
        btnText: "Order Now", 
        icon: "fas fa-utensils", 
        themeClass: null, 
        color: "#e67e22", 
        createdAt: "2026-04-01" 
    },
    { 
        title: "🛒 E-Commerce Online Shopping", 
        tags: ["PHP", "MySQL", "Bootstrap", "JavaScript"], 
        description: "A fully functional e-commerce web platform for online shopping. Features secure user authentication, interactive shopping cart, product catalog with categories, and a robust admin panel.", 
        link: "https://github.com/birru2217/online-shopping-system", 
        btnText: "View Project", 
        icon: "fab fa-github", 
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
        themeClass: null, 
        color: "#e74c3c", 
        createdAt: "2026-05-15" 
    },
    { 
        title: "🌾 Agri-Business Enterprise", 
        tags: ["PHP PDO", "MySQL", "Bootstrap", "JS", "RBAC"], 
        description: "An enterprise agricultural platform connecting farmers, investors, and consumers. Features secure role-based access control, a crowdfunding ledger, and interactive inventory trackers.", 
        link: "https://github.com/birru2217/agri-business-social-enterprise", 
        btnText: "View Project", 
        icon: "fab fa-github", 
        image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80",
        themeClass: null, 
        color: "#2ecc71", 
        createdAt: "2026-05-20" 
    },
    { 
        title: "📚 PageNest Bookstore", 
        tags: ["PHP", "MySQL", "Bootstrap", "JS", "E-Commerce"], 
        description: "A comprehensive online bookstore platform. Features an interactive e-book catalog, paywall for digital PDF downloads, shopping cart, secure checkout, and detailed admin analytics.", 
        link: "https://github.com/birru2217/online-bookstore-system", 
        btnText: "View Project", 
        icon: "fab fa-github", 
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80",
        themeClass: null, 
        color: "#9b59b6", 
        createdAt: "2026-05-25" 
    },
    { 
        title: "📝 BHU Student Clearance", 
        tags: ["PHP", "MySQL", "Bootstrap", "JavaScript"], 
        description: "An automated student clearance system designed for Bule Hora University. Digitizes clearance workflows across 5 campus offices and academic departments, generating verifiable digital certificates.", 
        link: "https://github.com/birru2217/bhu-student-clearance-system", 
        btnText: "View Project", 
        icon: "fab fa-github", 
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
        themeClass: null, 
        color: "#3498db", 
        createdAt: "2026-06-05" 
    },
    { 
        title: "📊 Student Marks Management", 
        tags: ["Java Swing", "JDBC", "MySQL", "Desktop"], 
        description: "A robust desktop application for managing student academic records. Simplifies grading workflows, mark entry, and grade report generation with atomic transaction database safety.", 
        link: "https://github.com/birru2217/student-marks-management", 
        btnText: "View Code", 
        icon: "fab fa-github", 
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
        themeClass: null, 
        color: "#ffffff", 
        createdAt: "2026-06-15" 
    }
];


// --- 6. LOAD PROJECTS & SYNC LOCALSTORAGE ---
function loadProjects() {
    const container = document.getElementById("dynamic-projects-container");
    if (!container) return;
    
    // Ragaa LocalStorage irraa fiduu
    let savedProjects = JSON.parse(localStorage.getItem('biruk_projects'));
    
    if (!savedProjects || savedProjects.length < defaultProjects.length) {
        savedProjects = defaultProjects;
    }

   // WabiSoftware yoo localStorage keessa hin jiraanne battalumatti #01 irratti dabali
    if (!savedProjects.some(p => p.title && p.title.includes("WabiSoftware"))) {
        savedProjects.unshift(defaultProjects[0]);
    }
    const wabiProject = savedProjects.find(p => p.title && p.title.includes("WabiSoftware"));
    if (wabiProject && !wabiProject.video) {
        wabiProject.cover = "videos/wabisoftware-cover.png";
    }

    // Always ensure RLMS is current with live link & video preview
    const rlmsProject = savedProjects.find(p => p.title && p.title.includes("RLMS"));
    if (rlmsProject) {
        rlmsProject.link = "https://eplms.page.gd/eplms/";
        rlmsProject.btnText = "Visit Website";
        rlmsProject.icon = "fas fa-globe";
        rlmsProject.video = "videos/rlms.mp4"; 
        rlmsProject.poster = "videos/rlms-poster.jpg";
    }

   // Always ensure Infoplus is current with live link & video preview
    const infoplusProject = savedProjects.find(p => p.title && p.title.includes("Infoplus"));
    if (infoplusProject) {
        infoplusProject.video = "videos/infoplus.mp4";
        infoplusProject.poster = "videos/infoplus-poster.jpg";
        infoplusProject.profit = "+25,000 ETB Earned";
    }

    // Always ensure Football Predictor Bot is current with video preview
    const botProject = savedProjects.find(p => p.title && (p.title.includes("Predictor Bot") || p.title.includes("Telegram")));
    if (botProject) {
        botProject.video = "videos/predictor.mp4";
        botProject.poster = "videos/predictor_poster.jpg";
    }

  const cafeteriaAppProject = savedProjects.find(p => p.title && p.title.includes("Cafeteria App"));
    if (cafeteriaAppProject) {
        cafeteriaAppProject.video = "videos/cafeteria.mp4";         // 👈 '-app' haqameera
        cafeteriaAppProject.poster = "videos/cafeteria-poster.jpg"; // 👈 '-app' haqameera
        cafeteriaAppProject.apkLink = "https://github.com/birru2217/bhu-cafeteria-android-app/releases/download/v1.0.0/app-release.apk";
        cafeteriaAppProject.btnText = "Download APK";
        cafeteriaAppProject.icon = "fas fa-download";
    }


    // Ensure BHU Exam System has correct direct download, github link and preview video
   const examProject = savedProjects.find(p => p.title && p.title.includes("BHU Exam System"));
    if (examProject) {
        examProject.tags = ["Java Swing", "Cloud MySQL", "JDBC", "Desktop App", "RBAC", "Auto-Grading"];
        examProject.description = "A high-performance standalone Desktop Examination System engineered with Java Swing and Remote Cloud MySQL. Features dual role-based access (Admin Portal & Student Exam Mode), dynamic countdown timers, instant automated scoring, and question bank management. Integrated with cloud database for plug-and-play desktop execution without requiring local servers.";
        examProject.link = "https://github.com/birru2217/BHU-Exam-Management-System";
        examProject.downloadLink = "https://github.com/birru2217/BHU-Exam-Management-System/releases/download/v1.0.0/BHU-Exam-System.rar.zip";
        examProject.btnText = "Download App";
        examProject.icon = "fas fa-download";
        examProject.video = "videos/bhu-exam.mp4";
        examProject.poster = "videos/bhu-exam-poster.jpg";
    }
    // Always ensure Cafeteria Website has the Live Website Link & Video
    const cafeWebProject = savedProjects.find(p => p.title && p.title.includes("Cafeteria Website"));
    if (cafeWebProject) {
        cafeWebProject.link = "http://bhu-cafeteria.free.je";
        cafeWebProject.btnText = "Visit Website";
        cafeWebProject.icon = "fas fa-globe";
        cafeWebProject.video = "videos/cafe-web.mp4";
        cafeWebProject.poster = "videos/cafe-web-poster.jpg";
    }
   // Always ensure FoodOrder System has the Live Website Link & Video Preview
    const foodOrderProject = savedProjects.find(p => p.title && p.title.includes("FoodOrder System"));
    if (foodOrderProject) {
        foodOrderProject.link = "http://biruk-foodorder.site.je";
        foodOrderProject.btnText = "Order Now";
        foodOrderProject.icon = "fas fa-utensils";
        foodOrderProject.video = "videos/foodorder.mp4";
        foodOrderProject.poster = "videos/foodorder-poster.jpg";
    }
    // Always ensure Riyad Fast Food exists and stays synced
    const riyadData = defaultProjects.find(p => p.title && p.title.includes("Riyad Fast Food"));
    if (riyadData) {
        let riyadProject = savedProjects.find(p => p.title && p.title.includes("Riyad Fast Food"));
        if (!riyadProject) {
            riyadProject = { ...riyadData };
            savedProjects.splice(2, 0, riyadProject);
        } else {
            Object.assign(riyadProject, {
                title: riyadData.title,
                tags: riyadData.tags,
                image: riyadData.image,
                description: riyadData.description,
                link: riyadData.link,
                apkDownload: riyadData.apkDownload,
                telegramBot: riyadData.telegramBot,
                btnText: riyadData.btnText,
                icon: riyadData.icon,
                themeClass: riyadData.themeClass,
                color: riyadData.color,
                profit: riyadData.profit,
                isNew: true
            });
        }
    }

    // Always ensure Garba Ano Cafe exists and stays synced
    const garbaData = defaultProjects.find(p => p.title && p.title.includes("Garba Ano Cafe"));
    if (garbaData) {
        let garbaProject = savedProjects.find(p => p.title && p.title.includes("Garba Ano Cafe"));
        if (!garbaProject) {
            garbaProject = { ...garbaData };
            savedProjects.splice(3, 0, garbaProject);
        } else {
            Object.assign(garbaProject, {
                title: garbaData.title,
                tags: garbaData.tags,
                image: garbaData.image,
                description: garbaData.description,
                link: garbaData.link,
                btnText: garbaData.btnText,
                icon: garbaData.icon,
                themeClass: garbaData.themeClass,
                color: garbaData.color,
                profit: garbaData.profit,
                isNew: true
            });
        }
    }

    // Always ensure MeetAI Copilot exists and stays synced
    const meetAiData = defaultProjects.find(p => p.title && p.title.includes("MeetAI Copilot"));
    if (meetAiData) {
        let meetAiProject = savedProjects.find(p => p.title && p.title.includes("MeetAI Copilot"));
        if (!meetAiProject) {
            meetAiProject = { ...meetAiData };
            savedProjects.splice(6, 0, meetAiProject);
        } else {
            Object.assign(meetAiProject, {
                title: meetAiData.title,
                tags: meetAiData.tags,
                poster: meetAiData.poster,
                description: meetAiData.description,
                link: meetAiData.link,
                downloadLink: meetAiData.downloadLink,
                btnText: meetAiData.btnText,
                icon: meetAiData.icon,
                themeClass: meetAiData.themeClass,
                color: meetAiData.color,
                isNew: true
            });
        }
    }

    // 🔒 INFOPLUS YEROO HUNDA KAARDII 2FFAA (INDEX 1) AKKA TA'U DIRQISIISUU
    const infoIndex = savedProjects.findIndex(p => p.title && p.title.includes("Infoplus"));
    if (infoIndex > -1 && infoIndex !== 1) {
        const [targetInfoplus] = savedProjects.splice(infoIndex, 1);
        savedProjects.splice(1, 0, targetInfoplus);
    }

    // 🔒 RIYAD FAST FOOD YEROO HUNDA KAARDII 3FFAA (INDEX 2) AKKA TA'U DIRQISIISUU
    const riyadIndex = savedProjects.findIndex(p => p.title && p.title.includes("Riyad Fast Food"));
    if (riyadIndex > -1 && riyadIndex !== 2) {
        const [targetRiyad] = savedProjects.splice(riyadIndex, 1);
        savedProjects.splice(2, 0, targetRiyad);
    }

    // 🔒 GARBA ANO CAFE YEROO HUNDA KAARDII 4FFAA (INDEX 3) AKKA TA'U DIRQISIISUU
    const garbaIndex = savedProjects.findIndex(p => p.title && p.title.includes("Garba Ano Cafe"));
    if (garbaIndex > -1 && garbaIndex !== 3) {
        const [targetGarba] = savedProjects.splice(garbaIndex, 1);
        savedProjects.splice(3, 0, targetGarba);
    }

    // 🔒 TELEGRAM / AI FOOTBALL BOT KAARDII 5FFAA (INDEX 4) IRRATTI SIQSUU
    const botIndex = savedProjects.findIndex(p => 
        p.title && (p.title.includes("Predictor Bot") || p.title.includes("Telegram"))
    );
    if (botIndex > -1 && botIndex !== 4) {
        const [targetBot] = savedProjects.splice(botIndex, 1);
        savedProjects.splice(4, 0, targetBot);
    }

    // 🔒 MEETAI COPILOT YEROO HUNDA KAARDII 7FFAA (INDEX 6) AKKA TA'U DIRQISIISUU
    const meetAiIndex = savedProjects.findIndex(p => p.title && p.title.includes("MeetAI Copilot"));
    if (meetAiIndex > -1 && meetAiIndex !== 6) {
        const [targetMeetAi] = savedProjects.splice(meetAiIndex, 1);
        savedProjects.splice(6, 0, targetMeetAi);
    }

    // Always ensure BHU Student Clearance has the working banner image
    const clearanceProject = savedProjects.find(p => p.title && p.title.includes("Student Clearance"));
    if (clearanceProject) {
        clearanceProject.image = "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80";
    }

    // Save updated data to localStorage
    localStorage.setItem("biruk_projects", JSON.stringify(savedProjects));
    
    let htmlContent = "";

    const defaultFallbackBanner = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80";
    const bannerMap = [
        { match: "E-Commerce", image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80" },
        { match: "Agri-Business", image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80" },
        { match: "PageNest", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80" },
        { match: "Student Clearance", image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80" },
        { match: "Student Marks", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" }
    ];

    savedProjects.forEach(p => {
        if (!p.video && !p.image && !p.cover && !p.poster) {
            const matched = bannerMap.find(item => p.title && p.title.includes(item.match));
            p.image = matched ? matched.image : defaultFallbackBanner;
        }
    });

    // LAKKOOFSA (#01, #02...) ITTI DABALUUN TOORU
    savedProjects.forEach((project, index) => {
        const projectNum = String(index + 1).padStart(2, '0'); // Fakkeenyaaf: 01, 02, 03...

        let tagsHtml = "";
        if (Array.isArray(project.tags)) {
            project.tags.forEach(tag => {
                tagsHtml += `<span>${tag.trim()}</span>`;
            });
        }

        // Full-card background video ykn banner/cover image yoo qabaate
        let videoHtml = "";
        if (project.video) {
            let posterAttr = project.poster ? `poster="${project.poster}"` : "";

            videoHtml = `
                <div class="project-video-wrapper">
                    <video class="project-preview-video" 
                           autoplay 
                           muted 
                           loop 
                           playsinline 
                           preload="auto"
                           onended="this.currentTime = 0; this.play();" 
                           ${posterAttr}>
                        <source src="${project.video}" type="video/mp4">
                        Your browser does not support HTML5 video.
                    </video>
                </div>
            `;
        } else {
            const imgSrc = project.image || project.cover || project.poster || defaultFallbackBanner;
            videoHtml = `
                <div class="project-video-wrapper">
                    <img class="project-preview-img" src="${imgSrc}" alt="${project.title} Banner" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${defaultFallbackBanner}';">
                </div>
            `;
        }

        // Badge "NEW"
        let newBadge = project.isNew ? `<div class="badge-new">NEW</div>` : "";

        // 3D Animated Profit / Earned Badge (real client projects only)
        let profitBadge = project.profit ? `
            <div class="profit-badge-3d" style="--profit-delay: ${((index % 3) * 0.9).toFixed(1)}s;" aria-label="${project.profit}">
                <span class="profit-coin" aria-hidden="true">💰</span>
                <span class="profit-text">${project.profit}</span>
            </div>
        ` : "";
        const profitCardClass = project.profit ? "has-profit-badge" : "";

        // Card Colors & Themes
        let cardStyle = "";
        let titleStyle = "";
        let btnStyle = "";
        let cardClass = project.themeClass ? project.themeClass : "custom-added-card";

        if (!project.themeClass) {
            const cardColor = project.color || '#FFD700';
            cardStyle = `border-top-color: ${cardColor};`;
            titleStyle = `color: ${cardColor};`;
            btnStyle = `background: ${cardColor}; color: #000;`;
        }

        const defaultExpandedClass = window.innerWidth > 768 ? 'expanded' : '';

        htmlContent += `
            <div class="project-card ${cardClass} has-project-video ${profitCardClass} ${defaultExpandedClass} reveal" style="${cardStyle}">
                ${newBadge}
                ${profitBadge}
                ${videoHtml}
                <div class="project-card-content">
                    <!-- SARARA TOKKORRA WALBIRA: #01 TITLE WALIIN -->
                    <div class="card-title-row">
                        <span class="card-num-badge">#${projectNum}</span>
                        <h3 style="${titleStyle}">${project.title}</h3>
                    </div>
                    <div class="tech-tags">${tagsHtml}</div>

                    <!-- DRAWER HAARAA KAARDIIWWAN HUNDAAF TA'U -->
                    <div class="project-desc-drawer">
                        <p>${project.description}</p>
                    </div>

                  
                  <!-- BUTTONS: DOWNLOAD (APK / DESKTOP) + GITHUB CODE + FLOATING INFO -->
                    <div class="card-actions-wrapper">
                        <a href="${(project.downloadLink || project.apkLink) ? (project.downloadLink || project.apkLink) : project.link}" 
                           class="btn-view" 
                           ${(project.downloadLink || project.apkLink) ? 'target="_blank" rel="noopener noreferrer" download' : 'target="_blank" rel="noopener noreferrer"'} 
                           style="${btnStyle}">
                            <i class="${project.icon || 'fas fa-external-link-alt'}"></i> 
                            <span>${project.btnText || 'View Project'}</span>
                        </a>

                        ${project.apkDownload ? `
                            <a href="${project.apkDownload}" class="btn-apk-code" download title="Download Android APK" aria-label="Download Android APK">
                                <i class="fab fa-android"></i>
                            </a>
                        ` : ''}

                        ${(project.downloadLink || project.apkLink || project.githubLink) ? `
                            <a href="${project.githubLink ? project.githubLink : project.link}" class="btn-github-code" target="_blank" rel="noopener noreferrer" title="View Source Code on GitHub">
                                <i class="fab fa-github"></i>
                            </a>
                        ` : ''}

                        <button type="button" class="btn-toggle-desc" onclick="toggleCardDetails(this)" aria-label="Toggle Project Details" title="Toggle Project Details">
                            <span>Info</span> <i class="fas fa-chevron-up"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    // Add New Project Card
    htmlContent += `
        <div class="project-card add-new-card reveal" onclick="authenticateAndAdd()">
            <div class="project-card-content" style="justify-content: center; align-items: center; text-align: center;">
                <i class="fas fa-plus-circle"></i>
                <h3>Add New Project</h3>
            </div>
        </div>
    `;

    container.innerHTML = htmlContent;

    // 👇 VIIDIYOON MATUMAA AKKA HIN DHAABBANNE GOCHUUF (INFINITE RECYCLE LOOP) 👇
    container.querySelectorAll('.project-preview-video').forEach(video => {
        video.muted = true;
        video.loop = true;
        
        // Yeroo dhumu battalumatti deebisee akka jalqabu
        video.addEventListener('ended', function() {
            this.currentTime = 0;
            this.play();
        });

        // Tasa browser-riin yoo pause godhe deebisee akka taphatu
        video.addEventListener('pause', function() {
            this.play();
        });
    });
    
    if (typeof reveal === "function") reveal();
}


// --- 7. SECURITY & ADD PROJECT MODAL (MAGIC 3D AUTH) ---
function authenticateAndAdd() {
    const authModal = document.getElementById('devAuthModal');
    const passInput = document.getElementById('devPasswordInput');
    const errBox = document.getElementById('devAuthError');
    const eyeBtn = document.getElementById('authEyeBtn');
    if (!authModal) return;

    if (passInput) {
        passInput.value = '';
        passInput.type = 'password';
    }
    if (eyeBtn) eyeBtn.innerHTML = `<i class="fas fa-eye"></i>`;
    if (errBox) {
        errBox.classList.remove('show');
        errBox.textContent = '';
    }

    authModal.classList.add('active');
    authModal.setAttribute('aria-hidden', 'false');
    setTimeout(() => {
        if (passInput) passInput.focus();
    }, 120);
}

function closeDevAuthModal() {
    const authModal = document.getElementById('devAuthModal');
    if (!authModal) return;
    authModal.classList.remove('active');
    authModal.setAttribute('aria-hidden', 'true');
}

function toggleAuthPassVisibility() {
    const passInput = document.getElementById('devPasswordInput');
    const eyeBtn = document.getElementById('authEyeBtn');
    if (!passInput || !eyeBtn) return;

    if (passInput.type === 'password') {
        passInput.type = 'text';
        eyeBtn.innerHTML = `<i class="fas fa-eye-slash"></i>`;
    } else {
        passInput.type = 'password';
        eyeBtn.innerHTML = `<i class="fas fa-eye"></i>`;
    }
}

function verifyDevPassword() {
    const passInput = document.getElementById('devPasswordInput');
    const errBox = document.getElementById('devAuthError');
    const authBox = document.getElementById('devAuthBox');
    if (!passInput) return;

    if (passInput.value === "@Biruk2217") {
        closeDevAuthModal();
        const modal = document.getElementById('addProjectModal');
        if (modal) modal.style.display = 'flex';
    } else {
        if (errBox) {
            errBox.textContent = "❌ Access Denied! Incorrect Password.";
            errBox.classList.add('show');
        }
        if (authBox) {
            authBox.classList.remove('auth-shake');
            void authBox.offsetWidth;
            authBox.classList.add('auth-shake');
        }
        passInput.focus();
        passInput.select();
    }
}

// Enter tuqnaan akka banuu fi Escape/Outside click yeroo tuqan akka cufamu
document.addEventListener('keydown', (e) => {
    const authModal = document.getElementById('devAuthModal');
    if (!authModal || !authModal.classList.contains('active')) return;

    if (e.key === 'Enter') {
        e.preventDefault();
        verifyDevPassword();
    } else if (e.key === 'Escape') {
        closeDevAuthModal();
    }
});

document.addEventListener('click', (e) => {
    const authModal = document.getElementById('devAuthModal');
    if (authModal && e.target === authModal) {
        closeDevAuthModal();
    }
});

function closeProjectModal() {
    const modal = document.getElementById('addProjectModal');
    if (modal) modal.style.display = 'none';
}

function saveNewProject() {
    const title = document.getElementById('p_title').value;
    const tagsInput = document.getElementById('p_tags').value;
    const desc = document.getElementById('p_desc').value;
    const link = document.getElementById('p_link').value;
    const color = document.getElementById('p_color').value;

    if (!title || !tagsInput || !desc || !link || !color) {
        alert("⚠️ Please fill all fields!");
        return;
    }

    const tagsArray = tagsInput.split(',');

    const newProj = {
        title: title,
        tags: tagsArray,
        description: desc,
        link: link,
        btnText: "View Project",
        icon: "fas fa-external-link-alt",
        color: color,       
        themeClass: null,   
        isNew: true
    };

    let currentProjects = JSON.parse(localStorage.getItem('biruk_projects')) || defaultProjects;
    currentProjects.push(newProj);
    localStorage.setItem('biruk_projects', JSON.stringify(currentProjects));

    // Clear form inputs
    document.getElementById('p_title').value = '';
    document.getElementById('p_tags').value = '';
    document.getElementById('p_desc').value = '';
    document.getElementById('p_link').value = '';
    document.getElementById('p_color').value = '';
    
    closeProjectModal();
    loadProjects();
    alert("✅ Project Added Successfully!");
}


// --- 8. INITIALIZATION & EVENT LISTENERS ---
window.addEventListener('scroll', reveal);

window.addEventListener('DOMContentLoaded', () => {
    // 1. Load dynamic projects
    loadProjects();

    // 2. Start typing effect
    typeEffect();

    // 3. Initial scroll check
    reveal();

    // 4. Floating profile effect
    const imgBox = document.querySelector(".profile-img-box");
    if (imgBox) imgBox.classList.add("levitate");

    // 5. Morphing profile slideshow every 4s
    setInterval(changeProfileImage, 4000);

   // 6. Initialize Magic Interactive Name
    initHeroNameCanvas();
    initMagicName();

    // 7. Initialize Full-Portfolio Electric Cursor
    initElectricCursor();

    // 8. Initialize About Me Auto-Demo Swap
    initAboutAutoSwap();

    // 9. Initialize 3D Contact Photo Tilt (PC Only)
    initContact3DPhoto();
});

// --- CARD INFO DRAWER TOGGLE (PC IRRAA BANAA, BILBILA IRRAA CUFAA) ---
function toggleCardDetails(button) {
    const card = button.closest('.project-card');
    if (card) {
        card.classList.toggle('expanded');
    }
}

let wasDesktopView = window.innerWidth > 768;
window.addEventListener('resize', () => {
    const isDesktopView = window.innerWidth > 768;
    if (isDesktopView !== wasDesktopView) {
        wasDesktopView = isDesktopView;
        document.querySelectorAll('#dynamic-projects-container .project-card:not(.add-new-card)').forEach(card => {
            card.classList.toggle('expanded', isDesktopView);
        });
    }
});
// --- 9. HIRE ME / PROJECT INQUIRY FORM (TELEGRAM & EMAIL) ---
const HIRE_CONFIG = {
    telegramUsername: "brex2217", // Maqaa Telegram (@ malee)
    email: "tadessebiruk515@gmail.com"
};

function clearHireStatus() {
    const statusBox = document.getElementById('hireFormStatus');
    if (statusBox) {
        statusBox.className = 'hire-status-msg';
        statusBox.textContent = '';
    }
    document.querySelectorAll('#hireInquiryForm .hire-field-error').forEach(el => {
        el.classList.remove('hire-field-error');
    });
}

function showHireStatus(message, type) {
    const statusBox = document.getElementById('hireFormStatus');
    const hireBox = document.getElementById('hireMeBox');
    if (!statusBox) return;

    statusBox.textContent = message;
    statusBox.className = `hire-status-msg ${type}`;

    if (type === 'error' && hireBox) {
        hireBox.classList.remove('hire-shake');
        void hireBox.offsetWidth; // Shake animation irra deebi'ee akka hojjetuuf
        hireBox.classList.add('hire-shake');
    }
}

function getValidatedHireData() {
    clearHireStatus();

    const nameEl = document.getElementById('hire_name');
    const emailEl = document.getElementById('hire_email');
    const typeEl = document.getElementById('hire_type');
    const budgetEl = document.getElementById('hire_budget');
    const detailsEl = document.getElementById('hire_details');

    const fields = [nameEl, emailEl, typeEl, budgetEl, detailsEl];
    let hasEmpty = false;

    fields.forEach(el => {
        if (!el || !el.value.trim()) {
            if (el) el.classList.add('hire-field-error');
            hasEmpty = true;
        }
    });

    if (hasEmpty) {
        showHireStatus("⚠️ Please fill in all required fields before sending.", "error");
        return null;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailEl.value.trim())) {
        emailEl.classList.add('hire-field-error');
        showHireStatus("⚠️ Please enter a valid email address.", "error");
        return null;
    }

    return {
        name: nameEl.value.trim(),
        email: emailEl.value.trim(),
        projectType: typeEl.value,
        budget: budgetEl.value,
        details: detailsEl.value.trim()
    };
}

let lastHireMessage = "";

function copyHireMessage(text) {
    lastHireMessage = text;
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text).catch(() => {});
    }
    try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
    } catch (e) {
        // Ignore clipboard fallback errors
    }
    return Promise.resolve();
}

function copyLastHireMessage(btnEl) {
    if (!lastHireMessage) return;
    copyHireMessage(lastHireMessage);
    if (btnEl) {
        const prev = btnEl.textContent;
        btnEl.textContent = "✅ Copied!";
        setTimeout(() => {
            btnEl.textContent = prev;
        }, 1800);
    }
}

function buildHireFormattedMessage(data) {
    return (
        `Hello Biruk! I would like to discuss a project with you.\n\n` +
        `👤 Name: ${data.name}\n` +
        `📧 Email: ${data.email}\n` +
        `💼 Project Type: ${data.projectType}\n` +
        `💰 Budget: ${data.budget}\n\n` +
        `📝 Project Details:\n${data.details}`
    );
}

function showHireSuccessWithActions(text, actionsHtml) {
    const statusBox = document.getElementById('hireFormStatus');
    if (!statusBox) return;

    statusBox.innerHTML = `
        <div class="hire-status-text">${text}</div>
        <div class="hire-fallback-actions">${actionsHtml}</div>
    `;
    statusBox.className = 'hire-status-msg success';
}

const MAX_PROJECT_FILE_BYTES = 5 * 1024 * 1024; // 5MB

function formatFileSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function handleProjectFileChange(inputEl) {
    const selectedBox = document.getElementById('projectFileSelected');
    const nameEl = document.getElementById('projectFileName');
    const sizeEl = document.getElementById('projectFileSize');
    const placeholderEl = document.getElementById('projectFilePlaceholder');

    if (!inputEl || !inputEl.files || !inputEl.files[0]) {
        clearProjectFile();
        return;
    }

    const file = inputEl.files[0];
    if (file.size > MAX_PROJECT_FILE_BYTES) {
        clearProjectFile();
        showHireStatus("⚠️ Attached file exceeds the 5MB limit. Please choose a smaller file.", "error");
        return;
    }

    if (nameEl) nameEl.textContent = file.name;
    if (sizeEl) sizeEl.textContent = `(${formatFileSize(file.size)})`;
    if (selectedBox) selectedBox.style.display = 'flex';
    if (placeholderEl) placeholderEl.textContent = "Change attached file";
}

function clearProjectFile() {
    const inputEl = document.getElementById('projectFile');
    const selectedBox = document.getElementById('projectFileSelected');
    const nameEl = document.getElementById('projectFileName');
    const sizeEl = document.getElementById('projectFileSize');
    const placeholderEl = document.getElementById('projectFilePlaceholder');

    if (inputEl) inputEl.value = '';
    if (nameEl) nameEl.textContent = '';
    if (sizeEl) sizeEl.textContent = '';
    if (selectedBox) selectedBox.style.display = 'none';
    if (placeholderEl) placeholderEl.textContent = "Choose a file or tap to attach (PDF, Image, Doc, ZIP)";
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function sendViaTelegram() {
    const data = getValidatedHireData();
    if (!data) return;

    const fileInput = document.getElementById('projectFile');
    const attachedFile = fileInput && fileInput.files && fileInput.files[0] ? fileInput.files[0] : null;

    let fullMessage = buildHireFormattedMessage(data);
    if (attachedFile) {
        fullMessage += `\n\n📎 Attached file ready: ${attachedFile.name} (I will drop it in this chat!)`;
    }

    copyHireMessage(fullMessage);

    const tgAppUrl = `tg://resolve?domain=${HIRE_CONFIG.telegramUsername}&text=${encodeURIComponent(fullMessage)}`;
    const tgWebUrl = `https://t.me/${HIRE_CONFIG.telegramUsername}?text=${encodeURIComponent(fullMessage)}`;

    window.location.href = tgAppUrl;

    const fileNote = attachedFile
        ? ` You can drop "${escapeHtml(attachedFile.name)}" directly inside the Telegram chat once it opens.`
        : "";

    showHireSuccessWithActions(
        `✅ Opening Telegram with your message! It is also copied to your clipboard—just paste if needed.${fileNote}`,
        `<a href="${tgWebUrl}" target="_blank" rel="noopener noreferrer" class="hire-fallback-btn hire-fallback-primary">Open Telegram Web</a>` +
        `<button type="button" class="hire-fallback-btn hire-fallback-secondary" onclick="copyLastHireMessage(this)">📋 Copy Message</button>`
    );
}

async function sendViaEmail() {
    const data = getValidatedHireData();
    if (!data) return;

    const fileInput = document.getElementById('projectFile');
    const attachedFile = fileInput && fileInput.files && fileInput.files[0] ? fileInput.files[0] : null;

    if (attachedFile && attachedFile.size > MAX_PROJECT_FILE_BYTES) {
        showHireStatus("⚠️ Attached file exceeds the 5MB limit. Please choose a smaller file.", "error");
        return;
    }

    const subject = `New Project Inquiry: ${data.projectType} (${data.budget}) - from ${data.name}`;
    const body = buildHireFormattedMessage(data);
    copyHireMessage(body);

    const mailtoUrl = `mailto:${HIRE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const showMailtoFallback = (reasonText) => {
        const attachNote = attachedFile
            ? ` Please remember to attach "${escapeHtml(attachedFile.name)}" manually in your mail app.`
            : "";
        showHireSuccessWithActions(
            `${reasonText}${attachNote}`,
            `<a href="${mailtoUrl}" class="hire-fallback-btn hire-fallback-primary">Open Email App</a>` +
            `<button type="button" class="hire-fallback-btn hire-fallback-secondary" onclick="copyLastHireMessage(this)">📋 Copy Message</button>`
        );
    };

    if (window.location.protocol === "file:") {
        window.location.href = mailtoUrl;
        showMailtoFallback("📩 Opening your Email app with your message pre-filled!");
        return;
    }

    const emailBtn = document.getElementById('btnSendEmail');
    const tgBtn = document.getElementById('btnSendTelegram');
    const originalBtnHtml = emailBtn.innerHTML;

    emailBtn.disabled = true;
    tgBtn.disabled = true;
    emailBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> <span>Sending...</span>`;

    try {
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("email", data.email);
        formData.append("projectType", data.projectType);
        formData.append("budget", data.budget);
        formData.append("message", data.details);
        formData.append("_subject", subject);
        formData.append("_template", "table");
        formData.append("_captcha", "false");
        formData.append("_replyto", data.email);

        if (attachedFile) {
            formData.append("attachment", attachedFile);
        }

        const response = await fetch(`https://formsubmit.co/ajax/${HIRE_CONFIG.email}`, {
            method: "POST",
            headers: {
                "Accept": "application/json"
            },
            body: formData
        });

        const rawText = await response.text();
        let result = {};
        try {
            result = JSON.parse(rawText);
        } catch (parseErr) {
            throw new Error("Server returned an invalid response.");
        }

        if (response.ok && (result.success === "true" || result.success === true)) {
            showHireStatus("✅ Inquiry & attachment sent directly to Biruk's Gmail!", "success");
            document.getElementById('hireInquiryForm').reset();
            clearProjectFile();
        } else {
            throw new Error(result.message || "Submission failed");
        }
    } catch (error) {
        console.error("Email send fallback:", error);
        showMailtoFallback("📩 Direct send unavailable right now — tap Open Email App below (your message is pre-filled & copied!).");
    } finally {
        emailBtn.disabled = false;
        tgBtn.disabled = false;
        emailBtn.innerHTML = originalBtnHtml;
    }
}
// --- 10. MAGIC INTERACTIVE DOT-PARTICLE NAME (ONE LINE + MANY DOTS) ---
function initHeroNameCanvas() {
    const canvas = document.getElementById('heroNameCanvas');
    const wrap = document.getElementById('heroNameWrap');
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext('2d');
    const TEXT = "Biruk Tadesse";

    let width = 0;
    let height = 0;
    let lastWidth = 0;
    let lastIsMobile = null;
    let particles = [];
    let animId = null;

    const pointer = {
        x: -9999,
        y: -9999,
        active: false
    };

    function buildHeroParticles() {
        const isMobile = window.innerWidth <= 768;
        const availableWidth = wrap.clientWidth || (isMobile ? window.innerWidth - 32 : 560);
        const cssWidth = Math.max(Math.min(availableWidth, isMobile ? window.innerWidth - 24 : 600), 240);
        const cssHeight = isMobile ? 74 : 94;

        width = Math.floor(cssWidth);
        height = cssHeight;
        lastWidth = width;
        lastIsMobile = isMobile;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const offCanvas = document.createElement('canvas');
        offCanvas.width = width;
        offCanvas.height = height;
        const offCtx = offCanvas.getContext('2d');

        let fontSize = isMobile ? 52 : 74;
        const maxTextWidth = width - (isMobile ? 12 : 8);
        offCtx.font = `800 ${fontSize}px 'Poppins', sans-serif`;
        const measured = offCtx.measureText(TEXT).width;
        if (measured > maxTextWidth) {
            fontSize = Math.floor(fontSize * (maxTextWidth / measured));
        }

        offCtx.font = `800 ${fontSize}px 'Poppins', sans-serif`;
        offCtx.textAlign = isMobile ? 'center' : 'left';
        offCtx.textBaseline = 'middle';
        offCtx.fillStyle = '#ffffff';
        offCtx.fillText(TEXT, isMobile ? width / 2 : 2, height / 2);

        const imgData = offCtx.getImageData(0, 0, width, height).data;
        const gap = width > 460 ? 4 : 3;
        const baseDotRadius = gap * 0.39;

        particles = [];
        for (let y = 0; y < height; y += gap) {
            for (let x = 0; x < width; x += gap) {
                const idx = (y * width + x) * 4;
                if (imgData[idx + 3] > 128) {
                    const leftEmpty = x - gap >= 0 && imgData[(y * width + (x - gap)) * 4 + 3] <= 128;
                    const rightEmpty = x + gap < width && imgData[(y * width + (x + gap)) * 4 + 3] <= 128;

                    let role = 'gold';
                    if (leftEmpty || rightEmpty || Math.random() < 0.22) {
                        role = 'core';
                    }

                    particles.push({
                        baseX: x,
                        baseY: y,
                        x: x + (Math.random() - 0.5) * 16,
                        y: y + (Math.random() - 0.5) * 16,
                        vx: 0,
                        vy: 0,
                        baseRadius: baseDotRadius,
                        role: role,
                        hoverIndex: Math.floor(Math.random() * 3),
                        phase: Math.random() * Math.PI * 2
                    });
                }
            }
        }
    }

    function animateHeroDots(time) {
        ctx.clearRect(0, 0, width, height);

        const isVideoOrDark = document.documentElement.getAttribute('data-theme') !== 'light' || document.body.classList.contains('mode-3d');
        const palette = isVideoOrDark
            ? {
                gold: '#FFD700',
                core: '#FFFFFF',
                hover: ['#00FFFF', '#00FF7F', '#FFD700']
            }
            : {
                gold: '#B45309',
                core: '#0F172A',
                hover: ['#059669', '#0284C7', '#E11D48']
            };

        const radiusBoost = isVideoOrDark ? 1.15 : 1;
        const pushRadius = width > 460 ? 80 : 58;
        const t = time * 0.002;

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            let boost = 0;

            if (pointer.active) {
                const dx = p.x - pointer.x;
                const dy = p.y - pointer.y;
                const dist = Math.hypot(dx, dy);

                if (dist < pushRadius && dist > 0.01) {
                    const force = (1 - dist / pushRadius);
                    boost = force;
                    const pushPower = force * 8.5;
                    p.vx += (dx / dist) * pushPower;
                    p.vy += (dy / dist) * pushPower;
                }
            }

            const idleX = Math.sin(t + p.phase) * 0.45;
            const idleY = Math.cos(t + p.phase) * 0.45;
            p.vx += (p.baseX + idleX - p.x) * 0.12;
            p.vy += (p.baseY + idleY - p.y) * 0.12;

            p.vx *= 0.80;
            p.vy *= 0.80;

            p.x += p.vx;
            p.y += p.vy;

            const speed = Math.hypot(p.vx, p.vy);
            const isMoving = boost > 0.05 || speed > 0.7;
            const drawRadius = p.baseRadius * radiusBoost * (1 + Math.min(boost * 1.1 + speed * 0.055, 1.3));

            ctx.beginPath();
            ctx.arc(p.x, p.y, drawRadius, 0, Math.PI * 2);
            ctx.fillStyle = isMoving ? palette.hover[p.hoverIndex] : palette[p.role];
            ctx.fill();
        }

        animId = requestAnimationFrame(animateHeroDots);
    }

    function updatePointer(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        pointer.x = clientX - rect.left;
        pointer.y = clientY - rect.top;
        pointer.active = true;
    }

    canvas.addEventListener('mousemove', (e) => {
        updatePointer(e.clientX, e.clientY);
    });

    canvas.addEventListener('mouseleave', () => {
        pointer.active = false;
    });

    canvas.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches[0]) {
            updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    canvas.addEventListener('touchmove', (e) => {
        if (e.touches && e.touches[0]) {
            updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    canvas.addEventListener('touchend', () => {
        pointer.active = false;
    });

    canvas.addEventListener('touchcancel', () => {
        pointer.active = false;
    });

    window.addEventListener('resize', () => {
        const isMobile = window.innerWidth <= 768;
        const currentWidth = wrap.clientWidth || (isMobile ? window.innerWidth - 32 : 560);
        if (Math.abs(currentWidth - lastWidth) > 5 || isMobile !== lastIsMobile) {
            buildHeroParticles();
        }
    });

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            buildHeroParticles();
            if (!animId) animId = requestAnimationFrame(animateHeroDots);
        });
    } else {
        buildHeroParticles();
        animId = requestAnimationFrame(animateHeroDots);
    }
}

function initMagicName() {
    const canvas = document.getElementById('magicNameCanvas');
    const wrap = document.getElementById('magicSignatureWrap');
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext('2d');
    const TEXT = "BIRUK TADESSE";

    let width = 0;
    let height = 0;
    let lastWidth = 0;
    let particles = [];
    let animId = null;

    const pointer = {
        x: -9999,
        y: -9999,
        active: false
    };

    function buildDotParticles() {
        const cssWidth = Math.max(wrap.clientWidth || (window.innerWidth - 40), 280);
        // Bilbila irratti height xiqqoo xiqqaata, PC irratti bal'aa ta'a
        const cssHeight = cssWidth > 768 ? 190 : 120;

        width = cssWidth;
        height = cssHeight;
        lastWidth = cssWidth;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Offscreen canvas irratti "BIRUK TADESSE" sarara tokkotti barreessinee dot-itti jijjiirra
        const offCanvas = document.createElement('canvas');
        offCanvas.width = width;
        offCanvas.height = height;
        const offCtx = offCanvas.getContext('2d');

        // Font size hammam iyyuu yoo ta'e sarara tokko keessa akka galu shallaguu
        let fontSize = Math.min(width * 0.115, 112);
        offCtx.font = `800 ${fontSize}px 'Poppins', sans-serif`;
        const measured = offCtx.measureText(TEXT).width;
        const maxTextWidth = width - 36;
        if (measured > maxTextWidth) {
            fontSize = Math.floor(fontSize * (maxTextWidth / measured));
        }

        offCtx.font = `800 ${fontSize}px 'Poppins', sans-serif`;
        offCtx.textAlign = 'center';
        offCtx.textBaseline = 'middle';
        offCtx.fillStyle = '#ffffff';
        offCtx.fillText(TEXT, width / 2, height / 2);

        const imgData = offCtx.getImageData(0, 0, width, height).data;

        // Baay'ina dot-ootaa (density): gap xiqqaa = dot hedduu
        const gap = width > 800 ? 5 : (width > 480 ? 4 : 3);
        const baseDotRadius = gap * 0.36;

        particles = [];
        for (let y = 0; y < height; y += gap) {
            for (let x = 0; x < width; x += gap) {
                const idx = (y * width + x) * 4;
                if (imgData[idx + 3] > 128) {
                    // Qarqara (edges) irratti halluu Cyan/Pink, keessa irratti White/Gold
                    const leftEmpty = x - gap >= 0 && imgData[(y * width + (x - gap)) * 4 + 3] <= 128;
                    const rightEmpty = x + gap < width && imgData[(y * width + (x + gap)) * 4 + 3] <= 128;

                    let role = 'core';
                    if (leftEmpty) {
                        role = 'left';
                    } else if (rightEmpty) {
                        role = 'right';
                    } else if (Math.random() < 0.12) {
                        role = 'accent';
                    }

                    particles.push({
                        baseX: x,
                        baseY: y,
                        x: x + (Math.random() - 0.5) * 20,
                        y: y + (Math.random() - 0.5) * 20,
                        vx: 0,
                        vy: 0,
                        baseRadius: baseDotRadius,
                        role: role,
                        hoverIndex: Math.floor(Math.random() * 4),
                        phase: Math.random() * Math.PI * 2
                    });
                }
            }
        }
    }

    function animateDots(time) {
        ctx.clearRect(0, 0, width, height);

        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        const palette = isLight
            ? {
                core: '#0F172A',
                left: '#0284C7',
                right: '#E11D48',
                accent: '#D97706',
                hover: ['#059669', '#D97706', '#0284C7', '#E11D48']
            }
            : {
                core: '#FFFFFF',
                left: '#00FFFF',
                right: '#FF0055',
                accent: '#FFD700',
                hover: ['#00FF7F', '#FFD700', '#00FFFF', '#FF0055']
            };

        const pushRadius = width > 768 ? 95 : 65;
        const t = time * 0.002;

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            let boost = 0;

            if (pointer.active) {
                const dx = p.x - pointer.x;
                const dy = p.y - pointer.y;
                const dist = Math.hypot(dx, dy);

                if (dist < pushRadius && dist > 0.01) {
                    const force = (1 - dist / pushRadius);
                    boost = force;
                    const pushPower = force * 9.5;
                    p.vx += (dx / dist) * pushPower;
                    p.vy += (dy / dist) * pushPower;
                }
            }

            // Gara bakka isaatti deebisuu (Spring physics) + sochii xiqqaayyoo idle
            const idleX = Math.sin(t + p.phase) * 0.55;
            const idleY = Math.cos(t + p.phase) * 0.55;
            p.vx += (p.baseX + idleX - p.x) * 0.11;
            p.vy += (p.baseY + idleY - p.y) * 0.11;

            p.vx *= 0.80;
            p.vy *= 0.80;

            p.x += p.vx;
            p.y += p.vy;

            const speed = Math.hypot(p.vx, p.vy);
            const isMoving = boost > 0.05 || speed > 0.8;
            const drawRadius = p.baseRadius * (1 + Math.min(boost * 1.15 + speed * 0.06, 1.35));

            ctx.beginPath();
            ctx.arc(p.x, p.y, drawRadius, 0, Math.PI * 2);
            ctx.fillStyle = isMoving ? palette.hover[p.hoverIndex] : palette[p.role];
            ctx.fill();
        }

        animId = requestAnimationFrame(animateDots);
    }

    function updatePointer(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        pointer.x = clientX - rect.left;
        pointer.y = clientY - rect.top;
        pointer.active = true;
    }

    canvas.addEventListener('mousemove', (e) => {
        updatePointer(e.clientX, e.clientY);
    });

    canvas.addEventListener('mouseleave', () => {
        pointer.active = false;
    });

    canvas.addEventListener('touchmove', (e) => {
        if (e.touches && e.touches[0]) {
            updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    canvas.addEventListener('touchend', () => {
        pointer.active = false;
    });

    window.addEventListener('resize', () => {
        const currentWrapWidth = wrap.clientWidth || (window.innerWidth - 40);
        if (Math.abs(currentWrapWidth - lastWidth) > 5) {
            buildDotParticles();
        }
    });

    // Font Poppins erga fe'amee booda dot-oota sirriitti ijaari
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            buildDotParticles();
            if (!animId) animId = requestAnimationFrame(animateDots);
        });
    } else {
        buildDotParticles();
        animId = requestAnimationFrame(animateDots);
    }
}

// --- 11. FULL-PORTFOLIO ELECTRIC CURSOR LIGHTNING EFFECT ---
function initElectricCursor() {
    const canvas = document.getElementById('electricCursorCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const darkColors = ['#00FF7F', '#FFD700', '#00FFFF'];
    const lightColors = ['#059669', '#D97706', '#0284C7'];

    let width = window.innerWidth;
    let height = window.innerHeight;
    let nodes = [];
    let bursts = [];
    let animId = null;

    const mouse = {
        x: -9999,
        y: -9999,
        active: false
    };

    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;

        // Bilbila (<= 768px) irratti electric effect guutummaatti dhaabi
        if (width <= 768) {
            if (animId) {
                cancelAnimationFrame(animId);
                animId = null;
            }
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            nodes = [];
            bursts = [];
            return;
        }

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        createNodes();

        if (!animId) {
            animate();
        }
    }

    function createNodes() {
        const count = width > 768 ? 46 : 20;
        nodes = [];
        for (let i = 0; i < count; i++) {
            nodes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.75,
                vy: (Math.random() - 0.5) * 0.75,
                radius: Math.random() * 1.8 + 1.2,
                colorIndex: i % 3
            });
        }
    }

    // Sarara balaqqeessa elektirikii (Jagged Lightning Bolt) uumuu
    function drawLightningBolt(x1, y1, x2, y2, color, alpha, segments = 7, jaggedness = 16) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const dist = Math.hypot(dx, dy);
        if (dist < 2) return;

        // Kallattii perpendicular ta'e barbaaduu
        const nx = -dy / dist;
        const ny = dx / dist;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(x1, y1);

        for (let i = 1; i < segments; i++) {
            const t = i / segments;
            const offset = (Math.random() - 0.5) * jaggedness * Math.sin(t * Math.PI);
            const px = x1 + dx * t + nx * offset;
            const py = y1 + dy * t + ny * offset;
            ctx.lineTo(px, py);
        }

        ctx.lineTo(x2, y2);
        ctx.strokeStyle = color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 1.4;
        ctx.shadowColor = color;
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.restore();
    }

    function spawnElectricBurst(x, y) {
        const boltCount = 7;
        for (let i = 0; i < boltCount; i++) {
            const angle = (Math.PI * 2 * i) / boltCount + (Math.random() - 0.5) * 0.5;
            const length = 35 + Math.random() * 45;
            bursts.push({
                x1: x,
                y1: y,
                x2: x + Math.cos(angle) * length,
                y2: y + Math.sin(angle) * length,
                colorIndex: i % 3,
                life: 1
            });
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        const activeColors = isLight ? lightColors : darkColors;

        const attractRadius = 220;
        const strikeRadius = 165;
        let activeArcs = 0;
        const maxArcs = 7;

        for (let i = 0; i < nodes.length; i++) {
            const node = nodes[i];

            // Sochii idilee
            node.x += node.vx;
            node.y += node.vy;

            // Yoo daangaa iskiriinii bira ga'u deebisuu
            if (node.x < 0 || node.x > width) node.vx *= -1;
            if (node.y < 0 || node.y > height) node.vy *= -1;

            let nearMouse = false;

            if (mouse.active) {
                const dx = mouse.x - node.x;
                const dy = mouse.y - node.y;
                const dist = Math.hypot(dx, dy);

                // Node-oonni gara cursor-itti harkifamuu (qabachuuf itti fiigu)
                if (dist < attractRadius && dist > 18) {
                    const pull = (1 - dist / attractRadius) * 0.45;
                    node.x += (dx / dist) * pull * 3.2;
                    node.y += (dy / dist) * pull * 3.2;
                }

                // Yeroo itti dhiyaatan balaqqeessi elektirikii cursor rukutuu
                if (dist < strikeRadius && activeArcs < maxArcs) {
                    nearMouse = true;
                    activeArcs++;
                    const alpha = Math.min(0.85, (1 - dist / strikeRadius) * 1.1);
                    drawLightningBolt(node.x, node.y, mouse.x, mouse.y, activeColors[node.colorIndex], alpha, 7, 18);
                }
            }

            // Node ifa xiqqoo qabu pirojektii keessatti kaasuu
            ctx.save();
            ctx.beginPath();
            ctx.arc(node.x, node.y, nearMouse ? node.radius * 1.7 : node.radius, 0, Math.PI * 2);
            ctx.fillStyle = activeColors[node.colorIndex];
            ctx.globalAlpha = nearMouse ? 0.85 : (isLight ? 0.45 : 0.28);
            ctx.fill();
            ctx.restore();
        }

        // Wiirtuu elektirikii cursor naannoo
        if (mouse.active) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(mouse.x, mouse.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = isLight ? '#0F172A' : '#FFFFFF';
            ctx.shadowColor = isLight ? '#059669' : '#00FF7F';
            ctx.shadowBlur = 16;
            ctx.globalAlpha = 0.85;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(mouse.x, mouse.y, 13, 0, Math.PI * 2);
            ctx.strokeStyle = isLight ? '#0284C7' : '#00FFFF';
            ctx.lineWidth = 1;
            ctx.globalAlpha = 0.35;
            ctx.stroke();
            ctx.restore();
        }

        // Burst sparks yeroo click godhamu
        for (let i = bursts.length - 1; i >= 0; i--) {
            const b = bursts[i];
            drawLightningBolt(b.x1, b.y1, b.x2, b.y2, activeColors[b.colorIndex], b.life * 0.9, 5, 14);
            b.life -= 0.08;
            if (b.life <= 0) {
                bursts.splice(i, 1);
            }
        }

        if (window.innerWidth <= 768) {
            animId = null;
            return;
        }
        animId = requestAnimationFrame(animate);
    }

    // Event listeners
    window.addEventListener('resize', resizeCanvas);

    document.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 768) return;
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
    });

    document.addEventListener('mouseleave', () => {
        mouse.active = false;
    });

    document.addEventListener('mousedown', (e) => {
        if (window.innerWidth <= 768) return;
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
        spawnElectricBurst(e.clientX, e.clientY);
    });

    resizeCanvas();
}
// --- 12. TOGGLE ABOUT ME: CODE <-> PREVIEW (WITH EYE-CATCHING AUTO DEMO SWAP) ---
let aboutUserInteracted = false;
let aboutDemoTimers = [];

function cancelAboutAutoDemo() {
    aboutUserInteracted = true;
    aboutDemoTimers.forEach(t => clearTimeout(t));
    aboutDemoTimers = [];
    const btn = document.getElementById('aboutToggleBtn');
    if (btn) btn.classList.remove('is-auto-pressing');
}

function toggleAboutPreview(btn, isAuto = false) {
    if (!isAuto) {
        cancelAboutAutoDemo();
    }

    const editorWindow = document.querySelector('.code-about-window');
    const tabText = document.getElementById('aboutTabText');
    const tabIcon = document.getElementById('aboutTabIcon');
    const termPrompt = document.getElementById('aboutTermPrompt');
    if (!editorWindow || !btn) return;

    // 3D Swap Glow Effect
    editorWindow.classList.add('is-swapping');
    setTimeout(() => {
        editorWindow.classList.remove('is-swapping');
    }, 380);

    const isPreview = editorWindow.classList.toggle('is-preview');

    if (isPreview) {
        btn.classList.add('active');
        btn.innerHTML = `<i class="fas fa-code"></i> <span>Code</span>`;
        if (tabText) tabText.textContent = "about_me.preview";
        if (tabIcon) tabIcon.className = "fas fa-file-alt";
        if (termPrompt) termPrompt.textContent = "> previewing: About Me";
    } else {
        btn.classList.remove('active');
        btn.innerHTML = `<i class="fas fa-eye"></i> <span>Preview</span>`;
        if (tabText) tabText.textContent = "biruk_profile.js";
        if (tabIcon) tabIcon.className = "fab fa-js";
        if (termPrompt) termPrompt.textContent = "> node biruk_profile.js";
    }
}

function initAboutAutoSwap() {
    const editorWindow = document.querySelector('.code-about-window');
    const btn = document.getElementById('aboutToggleBtn');
    if (!editorWindow || !btn) return;

    let hasPlayedDemo = false;

    const runAutoDemo = () => {
        if (hasPlayedDemo || aboutUserInteracted) return;
        hasPlayedDemo = true;

        // 1. Sekondii 1.6 booda ofii isaatii "Preview" xuqee agarsiisa
        aboutDemoTimers.push(setTimeout(() => {
            if (aboutUserInteracted) return;
            btn.classList.add('is-auto-pressing');

            aboutDemoTimers.push(setTimeout(() => {
                if (aboutUserInteracted) return;
                btn.classList.remove('is-auto-pressing');
                toggleAboutPreview(btn, true);
            }, 220));
        }, 1600));

        // 2. Sekondii 2.6 booda ammas ofii isaatii "Code" xuqee deebisa
        aboutDemoTimers.push(setTimeout(() => {
            if (aboutUserInteracted) return;
            btn.classList.add('is-auto-pressing');

            aboutDemoTimers.push(setTimeout(() => {
                if (aboutUserInteracted) return;
                btn.classList.remove('is-auto-pressing');
                toggleAboutPreview(btn, true);
            }, 220));
        }, 4400));
    };

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
                    runAutoDemo();
                    observer.disconnect();
                }
            });
        }, { threshold: 0.4 });

        observer.observe(editorWindow);
    } else {
        runAutoDemo();
    }
}

// --- 13. CONTACT 3D PHOTO INTERACTIVE TILT (DESKTOP ONLY) ---
function initContact3DPhoto() {
    const card = document.getElementById('contact3dCard');
    if (!card) return;

    const wrap = card.closest('.contact-3d-photo-wrap');
    if (!wrap) return;

    wrap.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 991) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 16;
        const rotateX = -((y - centerY) / centerY) * 14;

        card.classList.add('is-tilting');
        card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.03)`;
    });

    wrap.addEventListener('mouseleave', () => {
        card.classList.remove('is-tilting');
        card.style.transform = '';
    });
}
