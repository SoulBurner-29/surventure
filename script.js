function copyIP() {
    const ip = "play.surventure.in";
    const button = document.getElementById("copy-btn");
    const originalText = button.innerText;

    const markCopied = () => {
        button.innerText = "Copied!";
        button.style.background = "linear-gradient(135deg, #7ee128, #e49a28)";

        setTimeout(() => {
            button.innerText = originalText;
            button.style.background = "";
        }, 2000);
    };

    if (navigator.clipboard) {
        navigator.clipboard.writeText(ip).then(markCopied);
        return;
    }

    const field = document.createElement("textarea");
    field.value = ip;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    document.execCommand("copy");
    document.body.removeChild(field);
    markCopied();
}

const particlesContainer = document.getElementById("particles");
const particleTypes = ["spark", "dust", "shard"];

for (let i = 0; i < 76; i++) {
    const particle = document.createElement("span");
    const type = particleTypes[Math.floor(Math.random() * particleTypes.length)];
    const size = type === "shard" ? Math.random() * 16 + 12 : Math.random() * 5 + 2;
    const drift = `${Math.random() * 180 - 90}px`;

    particle.classList.add("particle", type);
    particle.style.width = `${size}px`;
    particle.style.height = type === "shard" ? `${Math.random() * 2 + 8}px` : `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.setProperty("--drift", drift);
    particle.style.animationDuration = `${Math.random() * 12 + 9}s`;
    particle.style.animationDelay = `${Math.random() * -16}s`;

    particlesContainer.appendChild(particle);
}

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.2
    }
);

const hiddenElements = document.querySelectorAll(
    ".about-card, .mode-card, .staff-card, .faq-item"
);

hiddenElements.forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
});

window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 18px 44px rgba(0,0,0,.38)";
        navbar.style.background = "rgba(5,10,15,.86)";
    } else {
        navbar.style.boxShadow = "none";
        navbar.style.background = "rgba(5,10,15,.72)";
    }
});

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    document.querySelectorAll("section[id]").forEach(section => {
        const sectionTop = section.offsetTop;

        if (scrollY >= sectionTop - 220) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

const staffProfiles = {
    CADD: {
        name: "CADD",
        role: "Founder",
        minecraft: "CADD",
        description: "Founder of Surventure. Handles server management, updates, and long-term vision.",
        experience: "3+ years",
        specialty: "Management & Vision"
    },
    HOGAMER_: {
        name: "HOGAMER_",
        role: "CEO",
        minecraft: "HOGAMER_",
        description: "Handles server promotion, growth, and community reach.",
        experience: "2+ years",
        specialty: "Promotion & Growth"
    },
    SB_29: {
        name: "SB_29",
        role: "Sr. Admin",
        minecraft: "SB_29",
        description: "Handles moderation, player reports, server management.",
        experience: "2+ years",
        specialty: "PvP & Admin"
    },
    MR_YENNIFER: {
        name: "MR_YENNIFER",
        role: "Admin",
        minecraft: "MR_YENNIFER",
        description: "Helps moderate players and maintain server discipline.",
        experience: "1+ year",
        specialty: "Discipline & Reports"
    },
    CRYVEN: {
        name: "CRYVEN",
        role: "Developer",
        minecraft: "CRYVEN",
        description: "Develops server systems, plugins, and technical features.",
        experience: "2+ years",
        specialty: "Plugins & Systems"
    },
    AARAV: {
        name: "AARAV",
        role: "Mod",
        minecraft: "AARAV",
        description: "Moderates gameplay and assists players.",
        experience: "1+ year",
        specialty: "Gameplay Support"
    },
    OPARYAMAAN: {
        name: "OPARYAMAAN",
        role: "Mod",
        minecraft: "OPARYAMAAN",
        description: "Community moderator and player support.",
        experience: "1+ year",
        specialty: "Community Support"
    },
    MEHAK_PARI: {
        name: "MEHAK PARI",
        role: "Helper",
        minecraft: "MEHAK_PARI",
        description: "Helps new players and answers questions.",
        experience: "6+ months",
        specialty: "New Player Help"
    }
};

const staffModal = document.getElementById("staff-modal");
const skinCanvas = document.getElementById("skin-viewer");
const modalName = document.getElementById("modal-staff-name");
const modalRole = document.getElementById("modal-staff-role");
const modalDescription = document.getElementById("modal-staff-description");
const modalDetailRole = document.getElementById("modal-detail-role");
const modalExperience = document.getElementById("modal-experience");
const modalSpecialty = document.getElementById("modal-specialty");
const staffCards = document.querySelectorAll(".staff-card[data-staff]");
let skinViewer;

function ensureSkinViewer() {
    if (!window.skinview3d || !skinCanvas) {
        return null;
    }

    if (!skinViewer) {
        skinViewer = new window.skinview3d.SkinViewer({
            canvas: skinCanvas,
            width: 250,
            height: 250,
            skin: "https://minotar.net/skin/Steve"
        });

        skinViewer.camera.position.z = 56;
        skinViewer.autoRotate = true;
        skinViewer.autoRotateSpeed = 0.9;

        if (skinViewer.controls) {
            skinViewer.controls.enableZoom = false;
            skinViewer.controls.enablePan = false;
            skinViewer.controls.enableRotate = true;
        }

        if (window.skinview3d.WalkingAnimation) {
            skinViewer.animation = new window.skinview3d.WalkingAnimation();
            skinViewer.animation.speed = 0.75;
        }
    }

    return skinViewer;
}

function resizeSkinViewer() {
    const viewer = ensureSkinViewer();

    if (!viewer) {
        return;
    }

    const isSmall = window.matchMedia("(max-width: 560px)").matches;
    const isMedium = window.matchMedia("(max-width: 950px)").matches;

    viewer.width = isSmall ? 190 : isMedium ? 224 : 250;
    viewer.height = isSmall ? 190 : isMedium ? 224 : 250;
}

function loadStaffSkin(username) {
    const viewer = ensureSkinViewer();

    if (!viewer) {
        return;
    }

    resizeSkinViewer();
    viewer.loadSkin(`https://minotar.net/skin/${encodeURIComponent(username)}`);
}

function openStaffModal(profile) {
    modalName.textContent = profile.name;
    modalRole.textContent = profile.role;
    modalDescription.textContent = profile.description;
    modalDetailRole.textContent = profile.role;
    modalExperience.textContent = profile.experience;
    modalSpecialty.textContent = profile.specialty;

    loadStaffSkin(profile.minecraft);
    staffModal.classList.add("is-open");
    staffModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
}

function closeStaffModal() {
    staffModal.classList.remove("is-open");
    staffModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
}

staffCards.forEach(card => {
    const openFromCard = () => {
        const profile = staffProfiles[card.dataset.staff];

        if (profile) {
            openStaffModal(profile);
        }
    };

    card.addEventListener("click", openFromCard);
    card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openFromCard();
        }
    });
});

document.querySelectorAll("[data-close-modal]").forEach(button => {
    button.addEventListener("click", closeStaffModal);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && staffModal.classList.contains("is-open")) {
        closeStaffModal();
    }
});

window.addEventListener("resize", resizeSkinViewer);
