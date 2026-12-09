// element references
const statusMessage = document.getElementById("status-message");
const pageContent = document.getElementById("page-content");

const brand = document.getElementById("brand");
const menuToggle = document.getElementById("menu-toggle");
const navLinksUL = document.getElementById("nav-links");
const navLinks = document.querySelectorAll(".nav-link");

const heroName = document.getElementById("hero-name");
const heroTitle = document.getElementById("hero-title");
const heroTagline = document.getElementById("hero-tagline");
const heroCta = document.getElementById("hero-cta");
const heroImage = document.getElementById("hero-image");

const aboutIntro = document.getElementById("about-intro");
const aboutBackground = document.getElementById("about-background");
const aboutInterestsUL = document.getElementById("about-interests");
const aboutGoalsOL = document.getElementById("about-goals");

const skillsGrid = document.getElementById("skills-grid");
const filterButtons = document.getElementById("filter-buttons");
const projectsGrid = document.getElementById("projects-grid");
const educationList = document.getElementById("education-list");
const contactEmail = document.getElementById("contact-email");
const socialLinksUL = document.getElementById("social-links");
const footerText = document.getElementById("footer-text");
const backToTopButton = document.getElementById("back-to-top");

const DATA_URL = "data/portfolio.json";

// holds every project from the json so the filter can reuse it
let allProjects = [];

// ---------- load the json ----------
async function loadPortfolio(){
    try {
        statusMessage.textContent = "Loading portfolio...";
        statusMessage.className = "status-message loading";

        const response = await fetch(DATA_URL);

        if(!response.ok){
            throw new Error("Could not load " + DATA_URL + " (status " + response.status + ")");
        }

        const data = await response.json();

        renderHero(data.personalInfo);
        renderAbout(data.personalInfo.about);
        renderSkills(data.skills);
        allProjects = data.projects;
        renderFilterButtons(allProjects);
        renderProjects(allProjects);
        renderEducation(data.education);
        renderContact(data.personalInfo.email, data.socialLinks);
        renderFooter(data.personalInfo.name);

        statusMessage.textContent = "";
        statusMessage.className = "status-message";
        pageContent.hidden = false;
        watchSections();
    } catch(error){
        statusMessage.textContent = "Sorry, the portfolio could not be loaded right now. Please refresh the page or try again later.";
        statusMessage.className = "status-message error";
        console.error(error);
    }
}

// ---------- render functions ----------
function renderHero(info){
    document.title = info.name + " | " + info.title;
    brand.textContent = info.name;
    heroName.textContent = info.name;
    heroTitle.textContent = info.title;
    heroTagline.textContent = info.tagline;
    heroCta.textContent = info.cta.text;
    heroCta.href = info.cta.link;
    heroImage.src = info.image;
    heroImage.alt = info.imageAlt;
}

function renderAbout(about){
    aboutIntro.textContent = about.intro;
    aboutBackground.textContent = about.background;
    renderList(aboutInterestsUL, about.interests);
    renderList(aboutGoalsOL, about.goals);
}

function renderList(listElement, items){
    listElement.innerHTML = "";
    items.forEach((item)=>{
        const listItem = document.createElement("li");
        listItem.className = "li-style";
        listItem.textContent = item;
        listElement.append(listItem);
    })
}

function renderSkills(skills){
    skillsGrid.innerHTML = "";
    skills.forEach((skill)=>{
        const skillCard = document.createElement("article");
        skillCard.className = "skill-card";
        skillCard.innerHTML = `
            <h3>${skill.category}</h3>
            <ul class="skill-items">
                ${skill.items.map((item)=> `<li class="chip">${item}</li>`).join("")}
            </ul>
        `
        skillsGrid.append(skillCard);
    })
}

function renderFilterButtons(projects){
    // get each category once, in the order it first shows up
    const categories = ["All"];
    projects.forEach((project)=>{
        if(!categories.includes(project.category)){
            categories.push(project.category);
        }
    })

    filterButtons.innerHTML = "";
    categories.forEach((category)=>{
        const button = document.createElement("button");
        button.type = "button";
        button.className = "filter-button";
        button.textContent = category;
        button.setAttribute("aria-pressed", category === "All" ? "true" : "false");
        button.addEventListener("click", ()=>{
            filterProjects(category);
        })
        filterButtons.append(button);
    })
}

function renderProjects(projects){
    projectsGrid.innerHTML = "";

    if(projects.length === 0){
        projectsGrid.innerHTML = `<p class="empty-message">No projects found.</p>`;
        return;
    }

    projects.forEach((project)=>{
        const projectCard = document.createElement("article");
        projectCard.className = "project-card";
        projectCard.innerHTML = `
            <img src="${project.image}" alt="${project.imageAlt}" width="800" height="500" loading="lazy">
            <div class="project-body">
                <span class="project-category">${project.category}</span>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <ul class="tech-list" aria-label="Technologies used">
                    ${project.technologies.map((tech)=> `<li class="chip">${tech}</li>`).join("")}
                </ul>
                <a href="${project.link}" class="project-link" target="_blank" rel="noopener noreferrer">View on GitHub</a>
            </div>
        `
        projectsGrid.append(projectCard);
    })
}

function renderEducation(education){
    educationList.innerHTML = "";
    education.forEach((record)=>{
        const educationCard = document.createElement("article");
        educationCard.className = "education-card";
        educationCard.innerHTML = `
            <p class="education-years">${record.years}</p>
            <h3>${record.program}</h3>
            <p class="education-school">${record.institution}</p>
            <p>${record.description}</p>
        `
        educationList.append(educationCard);
    })
}

function renderContact(email, socialLinks){
    contactEmail.innerHTML = `Email me at <a href="mailto:${email}">${email}</a>`;

    socialLinksUL.innerHTML = "";
    socialLinks.forEach((social)=>{
        const socialItem = document.createElement("li");
        socialItem.innerHTML = `
            <a href="${social.url}" class="social-link" target="_blank" rel="noopener noreferrer">
                <span class="social-platform">${social.platform}</span>
                <span class="social-label">${social.label}</span>
            </a>
        `
        socialLinksUL.append(socialItem);
    })
}

function renderFooter(name){
    const year = new Date().getFullYear();
    footerText.textContent = "© " + year + " " + name + ". All rights reserved.";
}

// ---------- feature 1: mobile menu ----------
menuToggle.addEventListener("click", ()=>{
    const isOpen = navLinksUL.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
})

navLinks.forEach((link)=>{
    link.addEventListener("click", ()=>{
        navLinksUL.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
    })
})

// ---------- feature 2: project filter ----------
function filterProjects(category){
    const buttons = filterButtons.querySelectorAll(".filter-button");
    buttons.forEach((button)=>{
        button.setAttribute("aria-pressed", button.textContent === category ? "true" : "false");
    })

    if(category === "All"){
        renderProjects(allProjects);
    } else {
        const filteredProjects = allProjects.filter((project)=> project.category === category);
        renderProjects(filteredProjects);
    }
}

// ---------- feature 3: active nav link while scrolling ----------
function watchSections(){
    const sections = document.querySelectorAll("main section");

    const observer = new IntersectionObserver((entries)=>{
        entries.forEach((entry)=>{
            if(entry.isIntersecting){
                setActiveLink(entry.target.id);
            }
        })
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach((section)=>{
        observer.observe(section);
    })
}

function setActiveLink(sectionId){
    navLinks.forEach((link)=>{
        if(link.getAttribute("href") === "#" + sectionId){
            link.classList.add("active");
            link.setAttribute("aria-current", "true");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }
    })
}

// ---------- feature 4: back to top button ----------
window.addEventListener("scroll", ()=>{
    backToTopButton.hidden = window.scrollY < 400;
})

backToTopButton.addEventListener("click", ()=>{
    window.scrollTo({ top: 0, behavior: "smooth" });
})

// start
loadPortfolio();
