// DOM Elements
const header = document.getElementById('header');
const mainContent = document.getElementById('main-content');
const commitsBtn = document.getElementById('commits-btn');
const snakeBtn = document.getElementById('snake-btn');
const languageBtn = document.getElementById('language-btn');
const languageText = document.getElementById('language-text');
const commitsModal = document.getElementById('commits-modal');
const snakeModal = document.getElementById('snake-modal');
const languageModal = null;
const commitsContainer = document.getElementById('commits-container');
const snakeCanvas = document.getElementById('snake-canvas');
const startGameBtn = document.getElementById('start-game');
const closeBtns = document.querySelectorAll('.close-btn');

// State
let isScrolled = false;
let snakeGame = null;
let currentLanguage = 'en';

// Translations
const translations = {
    en: {
        title: 'Ashkan Yadollahi - Resume',
        name: 'Ashkan Yadollahi',
        mainTitle: 'Full-Stack Developer & IT Professional',
        aboutTitle: 'About Me',
        aboutText: 'Motivated Full-Stack Developer with strong problem-solving skills and hands-on experience building mobile applications, web applications, and desktop automation tools. Skilled in <span class="highlight">Flutter</span> development, with experience using modern state management techniques and UI/UX design principles. Proficient in <span class="highlight">Python</span> scripting for automation, file handling, and GUI application development using <span class="highlight">Tkinter</span>.\n\nExperienced in developing web applications and backend systems using <span class="highlight">Django</span>, <span class="highlight">React</span>, <span class="highlight">Next.js</span>, and <span class="highlight">PostgreSQL</span>, with a focus on creating practical, scalable, and maintainable solutions. Also experienced in working with <span class="highlight">WPF</span> as part of <span class="highlight">ASP.NET</span> projects, with a solid understanding of <span class="highlight">C#</span> syntax and the fundamentals required to develop and maintain WPF applications.\n\nPassionate about clean code, continuous learning, and solving real-world problems through technology. Comfortable working both independently and collaboratively within a team environment.',
        skillsTitle: 'Skills',
        technicalSkills: 'Technical Skills',
        softSkills: 'Soft Skills',
        toolsAndTechnologies: 'Tools & Technologies',
        teamworkCommunication: 'Teamwork & Communication',
        responsibilityTimeManagement: 'Responsibility & Time Management',
        gitAndGithub: 'Git & GitHub',
        linuxBash: 'Linux / Bash',
        sqlBasics: 'SQL Basics',
        restApis: 'REST APIs',
        jsonXml: 'JSON / XML',
        dockerLabel: 'Docker',
        vsCode: 'VS Code',
        androidStudio: 'Android Studio',
        claudeAndClaudeCode: 'Claude & Claude Code',
        aiAgentsAndWorkflows: 'AI Agents & Agent Workflows',
        mcp: 'MCP (Model Context Protocol)',
        skills: {
            technical: ['Flutter', 'Dart', 'Python', 'Linux', 'Django', 'React', 'Next.js', 'PostgreSQL', 'Docker', 'WPF'],
            soft: ['Teamwork & Communication', 'Responsibility & Time Management'],
            tools: ['Git & GitHub', 'Linux / Bash', 'SQL Basics', 'REST APIs', 'JSON / XML', 'Docker', 'VS Code', 'Android Studio', 'Claude & Claude Code', 'AI Agents & Agent Workflows', 'MCP (Model Context Protocol)']
        },
        projectsTitle: 'Projects',
        projects: [{
            title: 'Chandome?! Project',
            link: 'github.com/Chandome',
            description: [
                'A mobile app project designed to explore Flutter patterns, user-centric design, and practical product iteration.',
                'I started this project to learn Flutter, and it evolved into a functional app that reflects hands-on development, continuous learning, and portfolio growth.'
            ]
        }],
        experienceTitle: 'Experience',
        experiences: [
            {
                company: 'EEFA Post Production Studio',
                date: 'November 2022 - Present',
                role: 'IT Expert • Network System Administrator • Flutter Developer',
                description: [
                    'Support studio IT operations, maintain network infrastructure, and contribute to Flutter-based product work in a collaborative environment.',
                    'Provide system administration and Linux support to keep the team connected, efficient, and ready to adopt new tools and workflows.',
                    'Work across technical support, operational reliability, and app development to improve day-to-day productivity.'
                ]
            },
            {
                company: 'Corci',
                date: 'November 2025 - December 2025',
                role: 'Flutter Intern',
                description: [
                    'Built Flutter interfaces with widgets, forms, validation, theming, and responsive design patterns.',
                    'Practiced object-oriented design, navigation, state management, and dependency injection as part of application development work.',
                    'Worked with local data handling, asset management, and clean UI implementation.'
                ]
            },
            {
                company: 'Freelance',
                date: 'December 2025 - Present',
                role: 'Freelance Full-Stack Developer',
                description: [
                    'Developed web applications using React, Next.js, Django, and PostgreSQL for client-facing solutions.',
                    'Built desktop applications using WPF and C# in the .NET ecosystem to address practical business requirements.',
                    'Created and customized WordPress websites based on project-specific needs and branding requirements.',
                    'Worked independently with clients to deliver projects from planning through implementation and support.'
                ]
            },
            {
                company: 'DocByte',
                date: 'December 2025 - Present',
                role: 'Founder, Full-Stack Developer',
                description: [
                    'Founded DocByte and built a development-focused structure for client work and product execution.',
                    'Developed web applications with React, Next.js, Django, and PostgreSQL to support business goals.',
                    'Worked with the team to plan, build, and deliver software solutions aligned to client requirements.'
                ]
            }
        ],
        educationTitle: 'Education',
        education: [{
            school: 'Payam',
            date: '2017 - 2020',
            detail: 'Electronic Diploma'
        }],
        commitsNav: '[C] commits',
        snakeNav: '[S] snake',
        blogNav: '[B] blog',
        languageLabel: 'language',
        websiteFooter: '[w] website',
        recentCommits: 'Recent Commits',
        snakeGame: 'Snake Game',
        gameHint: 'Use arrow keys to control the snake',
        startGame: 'Start Game',
        loadingCommits: 'Loading commits...',
    },
    fa: {
        title: 'رزومه - اشکان یداللهی',
        name: 'اشکان یداللهی',
        mainTitle: 'توسعه‌دهنده فول‌استک و متخصص IT',
        aboutTitle: 'درباره من',
        aboutText: 'توسعه‌دهنده فول‌استک با انگیزه، با مهارت‌های قوی حل‌مسئله و تجربه عملی در ساخت برنامه‌های موبایلی، برنامه‌های وب، و ابزارهای خودکارسازی دسکتاپ. مهارت در توسعه <span class="highlight">Flutter</span> ، با تجربه در استفاده از تکنیک‌های مدیریت وضعیت نوین و اصول طراحی UI/UX. مهارت در نویسی اسکریپت‌های <span class="highlight">Python</span> برای خودکارسازی، مدیریت فایل، و توسعه برنامه‌های رابط کاربری با استفاده از <span class="highlight">Tkinter</span>.\n\nتجربه در توسعه برنامه‌های وب و سیستم‌های بک‌اند با استفاده از <span class="highlight">Django</span>، <span class="highlight">React</span>، <span class="highlight">Next.js</span>، و <span class="highlight">PostgreSQL</span>، با تمرکز بر ایجاد راه‌حل‌های عملی، مقیاس‌پذیر، و قابل‌نگهداری. همچنین تجربه در کار با <span class="highlight">WPF</span> به‌عنوان بخشی از پروژه‌های <span class="highlight">ASP.NET</span>، با درک محکم از نحو <span class="highlight">C#</span> و مبانی لازم برای توسعه و نگهداری برنامه‌های WPF.\n\nعلاقه‌مند به کد پاک، یادگیری مستمر، و حل‌مسئله‌های واقعی دنیا از طریق فناوری. راحت در کار مستقل و همکاری‌محور در محیط تیمی.',
        skillsTitle: 'مهارت‌ها',
        technicalSkills: 'مهارت‌های فنی',
        softSkills: 'مهارت‌های نرم',
        toolsAndTechnologies: 'ابزارها و فناوری‌ها',
        teamworkCommunication: 'کار تیمی و ارتباطات',
        responsibilityTimeManagement: 'مسئولیت‌پذیری و مدیریت زمان',
        gitAndGithub: 'Git و GitHub',
        linuxBash: 'Linux / Bash',
        sqlBasics: 'اصول SQL',
        restApis: 'REST APIs',
        jsonXml: 'JSON / XML',
        dockerLabel: 'Docker',
        vsCode: 'VS Code',
        androidStudio: 'Android Studio',
        claudeAndClaudeCode: 'Claude و Claude Code',
        aiAgentsAndWorkflows: 'AI Agents و Agent Workflows',
        mcp: 'MCP (Model Context Protocol)',
        skills: {
            technical: ['Flutter', 'Dart', 'Python', 'Linux', 'Django', 'React', 'Next.js', 'PostgreSQL', 'Docker', 'WPF'],
            soft: ['کار تیمی و ارتباطات', 'مسئولیت‌پذیری و مدیریت زمان'],
            tools: ['Git و GitHub', 'Linux / Bash', 'اصول SQL', 'REST APIs', 'JSON / XML', 'Docker', 'VS Code', 'Android Studio', 'Claude و Claude Code', 'AI Agents و Agent Workflows', 'MCP (Model Context Protocol)']
        },
        projectsTitle: 'پروژه‌ها',
        projects: [{
            title: 'پروژه چندومه؟!',
            link: 'github.com/Chandome',
            description: [
                'یک پروژه موبایلی برای بررسی الگوهای فلاتر، طراحی کاربرمحور و بهبود تدریجی محصول ساخته شد.',
                'من این پروژه را برای یادگیری فلاتر شروع کردم و با گذر زمان آن را به یک اپلیکیشن کاربردی تبدیل کردم که بازتابی از توسعه عملی، یادگیری مستمر و رشد رزومه است.'
            ]
        }],
        experienceTitle: 'تجربیات',
        experiences: [
            {
                company: 'استودیو EEFA Post Production',
                date: 'نوامبر ۲۰۲۲ - تاکنون',
                role: 'متخصص IT • مدیر سیستم شبکه • توسعه‌دهنده فلاتر',
                description: [
                    'از عملیات IT استودیو پشتیبانی می‌کنم، زیرساخت شبکه را حفظ می‌کنم و در کارهای مبتنی بر فلاتر در محیطی تیمی مشارکت دارم.',
                    'مدیریت سیستم و پشتیبانی لینوکس را فراهم می‌کنم تا تیم همیشه متصل، مؤثر و آماده پذیرش ابزارها و روندهای جدید بماند.',
                    'در حوزه پشتیبانی فنی، قابلیت اطمینان عملیاتی و توسعه اپلیکیشن‌ها کار می‌کنم تا بهره‌وری روزمره بهبود یابد.'
                ]
            },
            {
                company: 'Corci',
                date: 'نوامبر ۲۰۲۵ - دسامبر ۲۰۲۵',
                role: 'کارآموز فلاتر',
                description: [
                    'رابط‌های فلاتر را با ویجت‌ها، فرم‌ها، اعتبارسنجی، تم‌ها و الگوهای طراحی پاسخ‌گو توسعه دادم.',
                    'در طراحی شیء‌گرا، ناوبری، مدیریت وضعیت و تزریق وابستگی به‌عنوان بخشی از کار توسعه اپلیکیشن تمرین کردم.',
                    'با داده‌های محلی، مدیریت دارایی‌ها و پیاده‌سازی رابط کاربری تمیز کار کردم.'
                ]
            },
            {
                company: 'فریلنسری',
                date: 'دسامبر ۲۰۲۵ - تاکنون',
                role: 'توسعه‌دهنده فول‌استک فریلنسری',
                description: [
                    'برنامه‌های وب را با React، Next.js، Django و PostgreSQL برای راه‌حل‌های مشتری‌محور توسعه دادم.',
                    'اپلیکیشن‌های دسکتاپ را با WPF و C# و در اکوسیستم .NET برای رفع نیازهای عملی کسب‌وکار پیاده‌سازی کردم.',
                    'وب‌سایت‌های WordPress را بر اساس نیازهای پروژه و الزامات برندینگ ایجاد و شخصی‌سازی کردم.',
                    'به‌صورت مستقل با مشتریان کار کردم و پروژه‌ها را از برنامه‌ریزی تا اجرا و پشتیبانی تحویل دادم.'
                ]
            },
            {
                company: 'DocByte',
                date: 'دسامبر ۲۰۲۵ - تاکنون',
                role: 'بنیان‌گذار، توسعه‌دهنده فول‌استک',
                description: [
                    'DocByte را بنیان گذاشتم و ساختاری توسعه‌محور برای کارهای مشتری و اجرای محصول ایجاد کردم.',
                    'برنامه‌های وب را با React، Next.js، Django و PostgreSQL برای پشتیبانی از اهداف کسب‌وکار توسعه دادم.',
                    'با تیم همکاری کردم تا راه‌حل‌های نرم‌افزاری را بر اساس نیازهای مشتری برنامه‌ریزی، بسازیم و تحویل دهیم.'
                ]
            }
        ],
        educationTitle: 'تحصیلات',
        education: [{
            school: 'پیام',
            date: '۲۰۱۷ - ۲۰۲۰',
            detail: 'دیپلم الکترونیک'
        }],
        commitsNav: '[C] کامیت‌ها',
        snakeNav: '[S] بازی مار',
        blogNav: '[B] وبلاگ',
        languageLabel: 'زبان',
        websiteFooter: '[w] وب‌سایت',
        recentCommits: 'کامیت‌های اخیر',
        snakeGame: 'بازی مار',
        gameHint: 'از کلیدهای جهت‌دار برای کنترل مار استفاده کنید',
        startGame: 'شروع بازی',
        loadingCommits: 'در حال بارگذاری کامیت‌ها...',
    }
};

function renderSkills() {
    const skillsList = document.getElementById('skills-list');
    const t = translations[currentLanguage];
    if (!skillsList) return;
    
    // Get skills from the new structure
    const skillsData = t.skills;
    if (!skillsData || typeof skillsData !== 'object' || !skillsData.technical) {
        // Fallback for backward compatibility
        const items = Array.isArray(t.skills) ? t.skills : [];
        skillsList.innerHTML = items.map(skill => `<span class="skill-tag">${skill}</span>`).join('');
        return;
    }
    
    let html = '';
    
    // Technical Skills section
    html += `<div class="skills-group">`;
    html += `<div class="skill-group-heading">${t.technicalSkills}</div>`;
    html += skillsData.technical.map(skill => `<span class="skill-tag">${skill}</span>`).join('');
    html += `</div>`;
    
    // Dashed divider
    html += `<div class="skills-divider"></div>`;
    
    // Soft Skills section
    html += `<div class="skills-group">`;
    html += `<div class="skill-group-heading">${t.softSkills}</div>`;
    html += skillsData.soft.map(skill => `<span class="skill-tag">${skill}</span>`).join('');
    html += `</div>`;
    
    // Dashed divider
    html += `<div class="skills-divider"></div>`;
    
    // Tools & Technologies section
    html += `<div class="skills-group">`;
    html += `<div class="skill-group-heading">${t.toolsAndTechnologies}</div>`;
    html += skillsData.tools.map(skill => `<span class="skill-tag">${skill}</span>`).join('');
    html += `</div>`;
    
    skillsList.innerHTML = html;
}

function renderProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;

    const items = translations[currentLanguage].projects;
    container.innerHTML = items.map((project, index) => `
        <article class="project-item${index === 0 ? ' first-item' : ''}">
            <h3 class="text-lg mb-2 flex-center">
                <span class="highlight-marker">*</span>
                ${project.title}
            </h3>
            <p class="text-gray-400 mb-2">
                <a href="https://${project.link}" class="highlight-link" target="_blank" rel="noreferrer">${project.link}</a>
            </p>
            ${project.description.map((paragraph, paragraphIndex) => `
                <p class="text-gray-300 ${paragraphIndex === 0 ? 'mb-4' : ''}">${paragraph}</p>
            `).join('')}
        </article>
    `).join('');
}

function renderExperiences() {
    const container = document.getElementById('experiences-container');
    if (!container) return;

    const items = translations[currentLanguage].experiences;
    container.innerHTML = items.map((job) => `
        <article class="experience-item">
            <div class="flex-between mb-2">
                <h3 class="text-lg flex-center align-side">
                    <span class="highlight-marker">*</span>
                    ${job.company}
                </h3>
                <span class="text-gray-400 text-sm date-side">${job.date}</span>
            </div>
            <p class="text-gray-400 mb-4">${job.role}</p>
            ${job.description.map((paragraph, index) => `
                <p class="text-gray-300 ${index === job.description.length - 1 ? '' : 'mb-4'}">${paragraph}</p>
            `).join('')}
        </article>
    `).join('');
}

function renderEducation() {
    const container = document.getElementById('education-container');
    if (!container) return;

    const items = translations[currentLanguage].education;
    container.innerHTML = items.map((entry) => `
        <div class="mb-8">
            <div class="flex-between mb-2">
                <h3 class="text-lg flex-center align-side">
                    <span class="highlight-marker">*</span>
                    ${entry.school}
                </h3>
                <span class="text-gray-400 text-sm date-side">${entry.date}</span>
            </div>
            <p class="text-gray-400 mb-4">${entry.detail}</p>
        </div>
    `).join('');
}

function renderStaticStrings() {
    const t = translations[currentLanguage];
    document.title = t.title;

    document.querySelectorAll('[data-i18n]').forEach((element) => {
        const key = element.dataset.i18n;
        if (t[key] !== undefined) {
            // Handle multi-paragraph text (about-text)
            if (key === 'aboutText' && typeof t[key] === 'string' && t[key].includes('\n')) {
                element.innerHTML = t[key]
                    .split('\n')
                    .map(para => para.trim())
                    .filter(para => para.length > 0)
                    .map(para => `<p>${para}</p>`)
                    .join('');
            } else {
                element.textContent = t[key];
            }
        }
    });

    const languageBtn = document.getElementById('language-btn');
    if (languageBtn) {
        languageBtn.classList.toggle('active', currentLanguage === 'fa');
        languageBtn.style.backgroundColor = currentLanguage === 'fa' ? '#3eb489' : '';
        languageBtn.style.color = currentLanguage === 'fa' ? 'black' : '';
    }

    const mainContent = document.getElementById('main-content');
    if (mainContent) {
        mainContent.classList.toggle('rtl', currentLanguage === 'fa');
        mainContent.setAttribute('dir', currentLanguage === 'fa' ? 'rtl' : 'ltr');
    }

    document.querySelectorAll('.align-side').forEach((el) => {
        el.style.textAlign = currentLanguage === 'fa' ? 'right' : 'left';
        el.style.justifyContent = 'flex-start';
    });

    document.querySelectorAll('.date-side').forEach((el) => {
        if (currentLanguage === 'fa') {
            el.style.order = '-1';
            el.style.marginRight = 'auto';
            el.style.marginLeft = '0';
            el.style.textAlign = 'left';
        } else {
            el.style.order = '';
            el.style.marginRight = '';
            el.style.marginLeft = '';
            el.style.textAlign = '';
        }
    });
}

function updateLanguage() {
    renderStaticStrings();
    renderSkills();
    renderProjects();
    renderExperiences();
    renderEducation();
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    renderSkills();
    renderProjects();
    renderExperiences();
    renderEducation();
    updateLanguage();

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Only handle shortcuts on desktop
        if (window.innerWidth <= 768) return;

        if (e.key === 'c') {
            toggleModal(commitsModal);
            snakeModal.style.display = 'none';
            if (languageModal) {
                languageModal.style.display = 'none';
            }
            if (commitsModal.style.display === 'block') {
                loadCommits();
            }
        }
        if (e.key === 's') {
            toggleModal(snakeModal);
            commitsModal.style.display = 'none';
            if (languageModal) {
                languageModal.style.display = 'none';
            }
        }
        if (e.key === 'l') {
            toggleLanguage();
        }
        if (e.key === 'b') {
            window.location.href = 'https://ashkanwatson.github.io/blog/?post=ai-in-softwaredevelopment';
        }
        if (e.key === 'w') {
            window.location.href = 'https://ashkanwatson.github.io';
        }
        if (e.key === 'Escape') {
            commitsModal.style.display = 'none';
            snakeModal.style.display = 'none';
            if (languageModal) {
                languageModal.style.display = 'none';
            }
            if (snakeGame) {
                snakeGame.pause();
            }
        }
    });

    // Scroll event for sticky header
    window.addEventListener('scroll', () => {
        if (window.innerWidth > 768) {
            if (window.scrollY > 10) {
                header.classList.add('sticky');
                mainContent.classList.add('header-fixed');
            } else {
                header.classList.remove('sticky');
                mainContent.classList.remove('header-fixed');
            }
        } else {
            header.classList.remove('sticky');
            mainContent.classList.remove('header-fixed');
        }
    });

    // Handle mobile modal positioning and header sticky fix on resize
    const adjustModalForMobile = () => {
        const isMobile = window.innerWidth <= 768;
        const modals = [commitsModal, snakeModal];

        modals.forEach(modal => {
            if (isMobile) {
                modal.style.paddingBottom = '4rem';
            } else {
                modal.style.paddingBottom = '0';
            }
        });

        if (isMobile) {
            header.classList.remove('sticky');
            mainContent.classList.remove('header-fixed');
        }
    };

    window.addEventListener('resize', adjustModalForMobile);
    adjustModalForMobile();

    if (window.innerWidth <= 768) {
        header.classList.remove('sticky');
        mainContent.classList.remove('header-fixed');
    }

    // Button click events
    commitsBtn.addEventListener('click', () => {
        toggleModal(commitsModal);
        snakeModal.style.display = 'none';
        if (languageModal) {
            languageModal.style.display = 'none';
        }
        if (commitsModal.style.display === 'block') {
            loadCommits();
        }
    });

    snakeBtn.addEventListener('click', () => {
        toggleModal(snakeModal);
        commitsModal.style.display = 'none';
        if (languageModal) {
            languageModal.style.display = 'none';
        }
    });

    languageBtn.addEventListener('click', () => {
        toggleLanguage();
    });

    startGameBtn.addEventListener('click', () => {
        if (snakeGame) {
            snakeGame.reset();
        } else {
            snakeGame = new SnakeGame(snakeCanvas);
        }
        snakeGame.start();
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            modal.style.display = 'none';
            if (modal === snakeModal && snakeGame) {
                snakeGame.pause();
            }
        });
    });

    function toggleLanguage() {
        if (currentLanguage === 'en') {
            currentLanguage = 'fa';
        } else {
            currentLanguage = 'en';
        }
        updateLanguage();
    }
});

// Helper Functions
function toggleModal(modal) {
    if (modal.style.display === 'block') {
        modal.style.display = 'none';
        if (modal === snakeModal && snakeGame) {
            snakeGame.pause();
        }
    } else {
        modal.style.display = 'block';
    }
}

// GitHub Commits
async function loadCommits() {
    commitsContainer.innerHTML = '<div class="loading">Loading commits...</div>';
    
    try {
        // This would normally fetch from GitHub API
        // For demo purposes, we'll use mock data
        setTimeout(() => {
            const mockCommits = [
                {
                    title: 'Update README.md',
                    date: '2023-04-15',
                    message: 'Added installation instructions and updated documentation'
                },
                {
                    title: 'Fix responsive layout issues',
                    date: '2023-04-12',
                    message: 'Fixed header alignment on mobile devices and improved accessibility'
                },
                {
                    title: 'Implement snake game',
                    date: '2023-04-10',
                    message: 'Added snake game easter egg with keyboard controls'
                },
                {
                    title: 'Initial commit',
                    date: '2023-04-05',
                    message: 'Created project structure and basic layout'
                }
            ];
            
            displayCommits(mockCommits);
        }, 1000);
    } catch (error) {
        commitsContainer.innerHTML = '<div class="error">Error loading commits. Please try again later.</div>';
    }
}

function displayCommits(commits) {
    if (!commits || commits.length === 0) {
        commitsContainer.innerHTML = '<div class="no-data">No commits found</div>';
        return;
    }
    
    let html = '';
    commits.forEach(commit => {
        html += `
            <div class="commit">
                <div class="commit-header">
                    <div class="commit-title">${commit.title}</div>
                    <div class="commit-date">${commit.date}</div>
                </div>
                <div class="commit-message">${commit.message}</div>
            </div>
        `;
    });
    
    commitsContainer.innerHTML = html;
}

// Snake Game
class SnakeGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.gridSize = 20;
        this.tileCount = canvas.width / this.gridSize;
        this.snake = [
            { x: 10, y: 10 },
            { x: 9, y: 10 },
            { x: 8, y: 10 }
        ];
        this.food = { x: 15, y: 15 };
        this.direction = { x: 1, y: 0 };
        this.speed = 7;
        this.score = 0;
        this.gameOver = false;
        this.paused = false;
        this.gameLoop = null;
        
        // Event listeners for arrow keys
        document.addEventListener('keydown', this.handleKeyPress.bind(this));
    }
    
    handleKeyPress(e) {
        // Only handle keys if game is active
        if (this.gameOver || this.paused) return;
        
        // Prevent default behavior for arrow keys
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault();
        }
        
        // Change direction based on key press
        switch (e.key) {
            case 'ArrowUp':
                if (this.direction.y !== 1) {
                    this.direction = { x: 0, y: -1 };
                }
                break;
            case 'ArrowDown':
                if (this.direction.y !== -1) {
                    this.direction = { x: 0, y: 1 };
                }
                break;
            case 'ArrowLeft':
                if (this.direction.x !== 1) {
                    this.direction = { x: -1, y: 0 };
                }
                break;
            case 'ArrowRight':
                if (this.direction.x !== -1) {
                    this.direction = { x: 1, y: 0 };
                }
                break;
        }
    }
    
    start() {
        this.paused = false;
        this.gameOver = false;
        if (!this.gameLoop) {
            this.gameLoop = setInterval(() => {
                this.update();
                this.draw();
            }, 1000 / this.speed);
        }
    }
    
    pause() {
        this.paused = true;
        if (this.gameLoop) {
            clearInterval(this.gameLoop);
            this.gameLoop = null;
        }
    }
    
    reset() {
        this.snake = [
            { x: 10, y: 10 },
            { x: 9, y: 10 },
            { x: 8, y: 10 }
        ];
        this.food = { x: 15, y: 15 };
        this.direction = { x: 1, y: 0 };
        this.score = 0;
        this.gameOver = false;
        this.paused = false;
        if (this.gameLoop) {
            clearInterval(this.gameLoop);
            this.gameLoop = null;
        }
    }
    
    update() {
        if (this.gameOver || this.paused) return;
        
        // Move snake
        const head = { 
            x: this.snake[0].x + this.direction.x, 
            y: this.snake[0].y + this.direction.y 
        };
        
        // Check for wall collision
        if (head.x < 0 || head.x >= this.tileCount || 
            head.y < 0 || head.y >= this.tileCount) {
            this.gameOver = true;
            return;
        }
        
        // Check for self collision
        for (let i = 0; i < this.snake.length; i++) {
            if (head.x === this.snake[i].x && head.y === this.snake[i].y) {
                this.gameOver = true;
                return;
            }
        }
        
        // Add new head
        this.snake.unshift(head);
        
        // Check for food collision
        if (head.x === this.food.x && head.y === this.food.y) {
            this.score++;
            // Generate new food
            this.food = {
                x: Math.floor(Math.random() * this.tileCount),
                y: Math.floor(Math.random() * this.tileCount)
            };
        } else {
            // Remove tail if no food was eaten
            this.snake.pop();
        }
    }
    
    draw() {
        // Clear canvas
        this.ctx.fillStyle = '#000000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw snake
        this.ctx.fillStyle = '#3eb489';
        this.snake.forEach((segment, index) => {
            this.ctx.fillRect(
                segment.x * this.gridSize,
                segment.y * this.gridSize,
                this.gridSize - 2,
                this.gridSize - 2
            );
            
            // Draw eyes on head
            if (index === 0) {
                this.ctx.fillStyle = '#000000';
                
                // Position eyes based on direction
                if (this.direction.x === 1) {
                    this.ctx.fillRect(
                        segment.x * this.gridSize + this.gridSize - 6,
                        segment.y * this.gridSize + 4,
                        3, 3
                    );
                    this.ctx.fillRect(
                        segment.x * this.gridSize + this.gridSize - 6,
                        segment.y * this.gridSize + this.gridSize - 7,
                        3, 3
                    );
                } else if (this.direction.x === -1) {
                    this.ctx.fillRect(
                        segment.x * this.gridSize + 3,
                        segment.y * this.gridSize + 4,
                        3, 3
                    );
                    this.ctx.fillRect(
                        segment.x * this.gridSize + 3,
                        segment.y * this.gridSize + this.gridSize - 7,
                        3, 3
                    );
                } else if (this.direction.y === -1) {
                    this.ctx.fillRect(
                        segment.x * this.gridSize + 4,
                        segment.y * this.gridSize + 3,
                        3, 3
                    );
                    this.ctx.fillRect(
                        segment.x * this.gridSize + this.gridSize - 7,
                        segment.y * this.gridSize + 3,
                        3, 3
                    );
                } else if (this.direction.y === 1) {
                    this.ctx.fillRect(
                        segment.x * this.gridSize + 4,
                        segment.y * this.gridSize + this.gridSize - 6,
                        3, 3
                    );
                    this.ctx.fillRect(
                        segment.x * this.gridSize + this.gridSize - 7,
                        segment.y * this.gridSize + this.gridSize - 6,
                        3, 3
                    );
                }
                
                this.ctx.fillStyle = '#3eb489';
            }
        });
        
        // Draw food
        this.ctx.fillStyle = '#ff0000';
        this.ctx.fillRect(
            this.food.x * this.gridSize,
            this.food.y * this.gridSize,
            this.gridSize - 2,
            this.gridSize - 2
        );
        
        // Draw score
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = '20px Space Mono';
        this.ctx.fillText(`Score: ${this.score}`, 10, 25);
        
        // Draw game over message
        if (this.gameOver) {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = '30px Space Mono';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('Game Over', this.canvas.width / 2, this.canvas.height / 2 - 20);
            
            this.ctx.font = '20px Space Mono';
            this.ctx.fillText(`Score: ${this.score}`, this.canvas.width / 2, this.canvas.height / 2 + 20);
            this.ctx.fillText('Press Start to play again', this.canvas.width / 2, this.canvas.height / 2 + 50);
            
            this.pause();
        }
    }
}
