// --- Wait for the entire page to load before running scripts ---
document.addEventListener('DOMContentLoaded', () => {

    // --- DATA FOR YOUR PROJECTS ---
    // 'category' can be 'school' or 'personal'.
    // 'image' is for personal projects. Use a local path (e.g., 'images/project1.jpg') or a URL.
    const projects = [
        {
            title: "Lab Reservation System",
            description: "A Five Nights at Freddy’s themed website for lab reservations. I contributed to the HTML/CSS, user-related pages (register, login, delete), and the back-end User class.",
            tags: ["JavaScript", "HTML", "CSS", "MongoDB", "Node.js"],
            link: "https://github.com/pannkakkes/CCAPDEV",
            category: "school", // This is a school project
            image: "" // No image needed for school projects unless you want one
        },
        {
            title: "Employment Salary Calculator",
            description: "A desktop application developed entirely by me to calculate employment salaries based on various factors.",
            tags: ["GoLang"],
            link: "https://github.com/JoaquinRodriguezph/Employee-Salary-Calculator-using-GoLang",
            category: "school", // This is a school project
            image: ""
        },
        {
            title: "Vending Machine Simulator",
            description: "A GUI-based application simulating a vending machine. I was responsible for the GUI development and contributed to the UML design and class structure.",
            tags: ["Java", "JavaSwing"],
            link: "https://github.com/JoaquinRodriguezph/Vending-Machine-2.00",
            category: "school", // This is a school project
            image: ""
        },
        {
            title: "Kolektabot",
            description: "An Android application that serves as a tracker for your collectibles. I was responsible for the collectible components (both DAOs and composables).",
            tags: ["Jetpack Compose", "Kotlin"],
            link: "https://github.com/ErylLadrido/Kolektabot",
            category: "school", // This is a school project
            image: "kolektabot.png"
        },
        {
            title: "Dream Journal",
            description: "An Android application that serves as a journal for your dreams.",
            tags: ["Jetpack Compose", "Kotlin"],
            link: "https://drive.google.com/file/d/1HhUmWgeQFuqK7vJzkbzsxwtkEETHVQUj/view?usp=drive_link",
            category: "personal", 
            image: "DreamJournal.png"
        },
        {
            title: "Baby's First Platformer",
            description: "A 3d platformer game.",
            tags: ["Unity"],
            link: "https://joaquinrodriguez.itch.io/babys-first-platformer",
            category: "personal", 
            image: "BFP.png"
        },
        {
            title: "JoyLife",
            description: "An Android application that makes you log every day one thing that made you smile.",
            tags: ["Jetpack Compose", "Kotlin"],
            link: "https://drive.google.com/file/d/19se5IyC3aOfETmz61hQiTYratjLDKjcc/view?usp=drive_link",
            category: "personal", 
            image: "JoyLife.png"
        },
        {
            title: "Just a Thought (Bubble)",
            description: "An Edugame made in Unity about a detective in training learning how analogies can be used in the field of investigation. Made the 3d models and the music.",
            tags: ["Unity"],
            link: "https://daundeadguy.itch.io/just-a-thought-bubble",
            category: "school", 
            image: "JAT.jpg"
        },
        {
            title: "Disco Scene",
            description: "A 3d scene of a disco floor. Made all of the models except for the DJ table and the bathroom door.",
            tags: ["Blender"],
            link: "https://drive.google.com/drive/folders/1vXqDOuhGNsXpSBFp2hw7U29f0r_F0kn-?usp=sharing",
            category: "school", 
            image: "disco.png"
        },
        {
            title: "Air to the Throne",
            description: "Run around and chase after the mischievous little prince who loves nothing more than causing chaos. Made the music and the coloring.",
            tags: ["Unity"],
            link: "https://kanea-gs.itch.io/air-to-the-throne",
            category: "school", 
            image: "ATTT.gif"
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

    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow transform hover:-translate-y-1 flex flex-col';

        let tagsHTML = '';
        project.tags.forEach(tag => {
            tagsHTML += `<span class="inline-block bg-indigo-100 text-indigo-800 text-xs font-medium mr-2 mb-2 px-2.5 py-0.5 rounded-full">${tag}</span>`;
        });
        
        // Check if there is an image for the project to create the image tag
        const imageHTML = project.image 
            ? `<img src="${project.image}" alt="${project.title}" class="rounded-t-xl project-image mb-4" onerror="this.onerror=null;this.src='https://placehold.co/600x400/ef4444/ffffff?text=Image+Not+Found';">` 
            : '';

        projectCard.innerHTML = `
            ${imageHTML}
            <div class="p-6 flex flex-col flex-grow">
                <h3 class="text-xl font-bold mb-2">${project.title}</h3>
                <div class="flex flex-wrap mb-4">
                    ${tagsHTML}
                </div>
                <p class="text-gray-600 mb-4 flex-grow">${project.description}</p>
                <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="font-semibold text-indigo-600 hover:text-indigo-800 self-start">
                    View Project &rarr;
                </a>
            </div>
        `;

        // Append the card to the correct container based on its category
        if (project.category === 'school' && schoolContainer) {
            schoolContainer.appendChild(projectCard);
        } else if (project.category === 'personal' && personalContainer) {
            personalContainer.appendChild(projectCard);
        }
    });

    // --- SCRIPT FOR MOBILE MENU ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // --- SCRIPT FOR SCROLL ANIMATIONS ---
    const sections = document.querySelectorAll('.section');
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
