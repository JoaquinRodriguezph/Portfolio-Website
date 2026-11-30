// --- Wait for the entire page to load before running scripts ---
document.addEventListener('DOMContentLoaded', () => {

    // --- DATA FOR YOUR PROJECTS ---
    // 'category' can be 'ai', 'personal', or 'school'. Cards render in array order, so keep each category newest first.
    // 'image' is a local path (e.g., 'images/project1.jpg') or a URL. Leave it '' for no image.
    // 'date' is optional and shown under the title.
    const projects = [
        // ===== AI & MACHINE LEARNING (featured) =====
        {
            title: "Filipino Hate-Speech Detection with LoRA and QLoRA",
            date: "November 2026",
            description: "Fine-tuned RoBERTa-Tagalog and XLM-R with LoRA to detect hate speech in 14,000 Tagalog, English and Taglish election tweets, compared against full fine-tuning and a TF-IDF baseline over 3 seeds. LoRA reached 99.6% of full fine-tuning's macro-F1 (0.789 vs 0.793) while training 1.07% of the parameters, with 45% less peak GPU memory. A 4-bit Qwen2.5-1.5B fine-tuned with QLoRA rose from 0.36 zero-shot to 0.81 macro-F1. Error analysis across 16 models covered conflicting labels, train-test overlap, short tweets and a name-swap test. Built with AI coding assistance (Claude).",
            tags: ["Python", "PyTorch", "Hugging Face Transformers", "PEFT", "bitsandbytes", "scikit-learn"],
            link: "https://drive.google.com/drive/folders/1xzNcdyTdduU0UEiXT2b2pMG00caPsBW8?usp=drive_link",
            category: "ai",
            image: ""
        },
        {
            title: "PharmaAssist",
            date: "October 2026",
            description: "An AI chat assistant for pharmacy staff that answers policy questions from internal documents with section-level citations (RAG) and looks up live stock, expiry and restock data through read-only tool calls to my Pharmacy Inventory & Sales Tracker API. Moving safety decisions into code raised my 25-question evaluation from 16 to 19. Compared local Llama 3.2 (Q4 vs Q8) with hosted Gemini: Q4 matched Q8's pass rate with 1.4 GB less VRAM and a 2.8 s median response. Served through FastAPI and Docker with 685 automated tests. Built with AI coding assistance (Claude).",
            tags: ["Python", "ChromaDB", "Ollama", "Gemini API", "FastAPI", "Docker", "pytest"],
            link: "https://github.com/JoaquinRodriguezph/pharmaassist",
            category: "ai",
            image: ""
        },

        // ===== PERSONAL PROJECTS =====
        {
            title: "Odoo Pharmacy ERP",
            date: "November 2026",
            description: "A working ERP for a fictional pharmacy on Odoo 20 Community in Docker, covering sales, CRM, purchasing, inventory (FEFO picking, quarantine and cold-chain locations), invoicing with Philippine localization, and HR. Includes a custom pharmacy_restock module with an approval workflow, role-based access and a QWeb near-expiry report (25 unit tests), plus a validated legacy CSV migration that reconciled 16 products, 17 lots and 7,170 units.",
            tags: ["Odoo 20", "Python", "XML/QWeb", "PostgreSQL", "Docker Compose", "Bash"],
            link: "https://github.com/JoaquinRodriguezph/odoo-pharmacy-erp",
            category: "personal",
            image: "odoo-pharmacy-erp.png" // PLACEHOLDER: add odoo-pharmacy-erp.png to the repo root
        },
        {
            title: "Pharmacy Inventory & Sales Tracker",
            date: "October 2026",
            description: "A 6-table PostgreSQL schema with constraints and foreign-key indexes, plus 4 reports built from joins, a window function, views and stored functions, exposed through 7 FastAPI REST endpoints with parameterized queries. Includes a Chart.js dashboard and 12 pytest tests.",
            tags: ["PostgreSQL", "Python", "FastAPI", "JavaScript", "Chart.js", "pytest"],
            link: "https://github.com/JoaquinRodriguezph/pharmacy-inventory-tracker",
            category: "personal",
            image: "pharmacy-tracker.png" // PLACEHOLDER: add pharmacy-tracker.png to the repo root
        },
        {
            title: "JoyLife",
            date: "August 2025",
            description: "A wellness-focused Android app that encourages you to log one thing that made you smile every day. I handled the full development cycle, from concept to a working app.",
            tags: ["Jetpack Compose", "Kotlin"],
            link: "https://drive.google.com/file/d/19se5IyC3aOfETmz61hQiTYratjLDKjcc/view?usp=drive_link",
            category: "personal",
            image: "JoyLife.png"
        },
        {
            title: "Dream Journal",
            date: "May 2025",
            description: "An Android app for recording and organizing dream entries, built from the ground up with a clean, modern interface written entirely in Jetpack Compose.",
            tags: ["Jetpack Compose", "Kotlin"],
            link: "https://drive.google.com/file/d/1HhUmWgeQFuqK7vJzkbzsxwtkEETHVQUj/view?usp=drive_link",
            category: "personal",
            image: "DreamJournal.png"
        },
        {
            title: "Baby's First Platformer",
            date: "April 2025",
            description: "A complete 3D platformer I developed independently, handling character controls and physics, level design, and music.",
            tags: ["Unity", "C#"],
            link: "https://joaquinrodriguez.itch.io/babys-first-platformer",
            category: "personal",
            image: "BFP.png"
        },
        {
            title: "Just a Thought (Bubble)",
            date: "February 2025 (Global Game Jam)",
            description: "An educational detective game about how analogies can be used in investigation, made by a team during Global Game Jam. I created all the original 3D models and composed the background music.",
            tags: ["Unity", "Blender"],
            link: "https://daundeadguy.itch.io/just-a-thought-bubble",
            category: "personal",
            image: "JAT.jpg"
        },

        // ===== SCHOOL PROJECTS =====
        {
            title: "Kolektabot",
            date: "June 2025 – July 2025",
            description: "An Android application for tracking personal collectibles. I implemented the collectible components: the Data Access Objects (DAOs) for the database and the UI composables that display the data.",
            tags: ["Jetpack Compose", "Kotlin"],
            link: "https://github.com/ErylLadrido/Kolektabot",
            category: "school",
            image: "kolektabot.png"
        },
        {
            title: "Custom OpenGL Scene Editor & Engine",
            date: "2025",
            description: "A 3D engine with OBJ mesh loading, texture mapping, camera traversal, TRS transforms, a scene hierarchy with parenting, and 5-step undo/redo, optimized to render Intel's Sponza scene.",
            tags: ["C++", "OpenGL"],
            link: "https://drive.google.com/drive/folders/1Coaa-jU7Ydz_hRqZDTIB87X3S8iULQC8",
            category: "school",
            image: "opengl-engine.png" // PLACEHOLDER: add opengl-engine.png to the repo root
        },
        {
            title: "Disco Scene",
            date: "April 2025",
            description: "A 3D scene of a disco floor. I made all of the models except for the DJ table and the bathroom door.",
            tags: ["Blender"],
            link: "https://drive.google.com/drive/folders/1vXqDOuhGNsXpSBFp2hw7U29f0r_F0kn-?usp=sharing",
            category: "school",
            image: "disco.jpg"
        },
        {
            title: "Air to the Throne",
            date: "February 2025",
            description: "Run around and chase after the mischievous little prince who loves nothing more than causing chaos. I composed the original soundtrack and created the color palette and art assets.",
            tags: ["Unity"],
            link: "https://kanea-gs.itch.io/air-to-the-throne",
            category: "school",
            image: "ATTT.gif"
        },
        {
            title: "Lab Reservation System",
            date: "February 2024 – April 2024",
            description: "A Five Nights at Freddy’s themed website for lab reservations. I came up with the concept, contributed to the HTML/CSS, led the user pages (register, login, delete), and built the back-end User class.",
            tags: ["JavaScript", "HTML", "CSS", "MongoDB", "Node.js"],
            link: "https://github.com/pannkakkes/CCAPDEV",
            category: "school",
            image: ""
        },
        {
            title: "Employment Salary Calculator",
            date: "November 2023 – December 2023",
            description: "A desktop application developed entirely by me to calculate employment salaries based on various factors.",
            tags: ["GoLang"],
            link: "https://github.com/JoaquinRodriguezph/Employee-Salary-Calculator-using-GoLang",
            category: "school",
            image: ""
        },
        {
            title: "Vending Machine Simulator",
            date: "May 2023 – July 2023",
            description: "A GUI-based application simulating a vending machine. I was responsible for the GUI development and contributed to the UML design and class structure.",
            tags: ["Java", "JavaSwing"],
            link: "https://github.com/JoaquinRodriguezph/Vending-Machine-2.00",
            category: "school",
            image: ""
        },
        // --- EXAMPLE PERSONAL PROJECT ---
        // {
        //     title: "My Awesome Game",
        //     description: "This is a cool game I built in my spare time using Phaser.js. It features...',
        //     tags: ["JavaScript", "Phaser.js", "HTML5"],
        //     link: "#", // Link to your game or repo
        //     category: "personal", // This is a personal project
        //     image: "https://placehold.co/600x400/3b82f6/ffffff?text=Project+Preview" // IMPORTANT: Replace with your image path
        // }
    ];

    // --- SCRIPT TO RENDER PROJECTS ---
    const schoolContainer = document.getElementById('school-projects-container');
    const personalContainer = document.getElementById('personal-projects-container');
    const aiContainer = document.getElementById('ai-projects-container');
    const containers = { school: schoolContainer, personal: personalContainer, ai: aiContainer };

    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow transform hover:-translate-y-1 flex flex-col';

        let tagsHTML = '';
        project.tags.forEach(tag => {
            tagsHTML += `<span class="inline-block bg-indigo-100 text-indigo-800 text-xs font-medium mr-2 mb-2 px-2.5 py-0.5 rounded-full">${tag}</span>`;
        });
        
        // Check if there is an image for the project to create the image tag.
        // If the file is missing (e.g., a placeholder not yet added), show a neutral "Preview coming soon" image.
        const imageHTML = project.image
            ? `<img src="${project.image}" alt="Preview of ${project.title}" loading="lazy" decoding="async" class="rounded-t-xl project-image mb-4" onerror="this.onerror=null;this.src='https://placehold.co/600x400/E2E8F0/4A5568?text=Preview+coming+soon';">`
            : '';

        const dateHTML = project.date
            ? `<p class="text-sm text-gray-500 mb-3">${project.date}</p>`
            : '';

        projectCard.innerHTML = `
            ${imageHTML}
            <div class="p-6 flex flex-col flex-grow">
                <h3 class="text-xl font-bold mb-2">${project.title}</h3>
                ${dateHTML}
                <div class="flex flex-wrap mb-4">
                    ${tagsHTML}
                </div>
                <p class="text-gray-600 mb-4 flex-grow">${project.description}</p>
                <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="font-semibold text-indigo-600 hover:text-indigo-800 self-start" aria-label="View project: ${project.title} (opens in a new tab)">
                    View Project <span aria-hidden="true">&rarr;</span>
                </a>
            </div>
        `;

        // Append the card to the correct container based on its category
        const container = containers[project.category];
        if (container) {
            container.appendChild(projectCard);
        }
    });

    // --- SCRIPT FOR MOBILE MENU ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuButton && mobileMenu) {
        const setMenuOpen = (open) => {
            mobileMenu.classList.toggle('hidden', !open);
            mobileMenuButton.setAttribute('aria-expanded', String(open));
            mobileMenuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        };
        mobileMenuButton.addEventListener('click', () => {
            setMenuOpen(mobileMenu.classList.contains('hidden'));
        });
        // Close the menu after choosing a link, or when pressing Escape
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => setMenuOpen(false));
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
                setMenuOpen(false);
                mobileMenuButton.focus();
            }
        });
    }

    // --- SCRIPT FOR SCROLL ANIMATIONS ---
    // Skipped entirely for visitors who prefer reduced motion
    const sections = document.querySelectorAll('.section');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.classList.add('fade-in-up');
        observer.observe(section);
    });

});
