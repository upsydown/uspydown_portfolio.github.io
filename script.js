const settingsBtn = document.getElementById('settings-toggle');
const settingsModal = document.getElementById('settings-modal');
const closeSettings = document.getElementById('close-settings');
const themeSwitch = document.getElementById('theme-switch');
const volumeRange = document.getElementById('volume-range');

// Ouvre le modal paramètres
settingsBtn.addEventListener('click', () => {
    settingsModal.classList.toggle('active');
});

// Ferme le modal paramètres
closeSettings.addEventListener('click', () => {
    settingsModal.classList.remove('active');
});

// Switch thème noir/blanc
themeSwitch.addEventListener('change', function() {
    document.body.classList.toggle('dark', this.checked);
});

// Volume (fictif)
volumeRange.addEventListener('input', function() {
    // Ici tu peux gérer le volume si tu ajoutes du son
});

// Animation et modale pour les langages
const skillElements = document.querySelectorAll('.skill');
const langModal = document.createElement('div');
langModal.className = 'lang-modal';
document.body.appendChild(langModal);

const langInfos = {
    HTML5: {
        desc: "HTML5 est le langage de base pour structurer les pages web.",
        demo: "<div style='color:#e34c26;'>&lt;h1&gt;Hello World!&lt;/h1&gt;</div>"
    },
    CSS3: {
        desc: "CSS3 permet de styliser et d’animer les pages web.",
        demo: "<div style='color:#2965f1;'>body { background: linear-gradient(#111, #fff); }</div>"
    },
    JavaScript: {
        desc: "JavaScript rend les pages web interactives et dynamiques.",
        demo: "<div style='color:#f7df1e;'>alert('Bienvenue !');</div>"
    },
    Java: {
        desc: "Java est utilisé pour les applications robustes et multiplateformes.",
        demo: "<div style='color:#b07219;'>System.out.println('Hello Java');</div>"
    },
    Python: {
        desc: "Python est un langage polyvalent, simple et puissant.",
        demo: "<div style='color:#3572A5;'>print('Hello Python')</div>"
    },
    Photoshop: {
        desc: "Photoshop est un logiciel de création et de retouche d’images.",
        demo: "<div style='color:#31A8FF;'>Effet de filtre et montage photo</div>"
    },
    "Gestion de projet": {
        desc: "La gestion de projet permet d’organiser et piloter les équipes.",
        demo: "<div style='color:#6c63ff;'>Diagramme de Gantt, Kanban, Scrum...</div>"
    },
    Communication: {
        desc: "La communication est essentielle pour travailler efficacement en équipe.",
        demo: "<div style='color:#ff9800;'>Pitch, présentation, feedback...</div>"
    }
};

skillElements.forEach(skill => {
    skill.addEventListener('click', () => {
        const lang = skill.getAttribute('data-lang');
        const info = langInfos[lang];
        langModal.innerHTML = `
            <h4>${lang}</h4>
            <div class="lang-desc">${info.desc}</div>
            <div class="lang-demo">${info.demo}</div>
            <button class="close-btn">Fermer</button>
        `;
        langModal.classList.add('active');
        document.querySelector('.lang-modal .close-btn').onclick = () => {
            langModal.classList.remove('active');
        };
    });
});

const cvPreview = document.getElementById('cv-preview');
const cvModal = document.getElementById('cv-modal');
const closeCvModal = document.getElementById('close-cv-modal');

cvPreview.addEventListener('click', () => {
    cvModal.classList.add('active');
});

closeCvModal.addEventListener('click', () => {
    cvModal.classList.remove('active');
});

// Option : fermer le modal en cliquant sur le fond
cvModal.addEventListener('click', (e) => {
    if (e.target === cvModal) {
        cvModal.classList.remove('active');
    }
});
