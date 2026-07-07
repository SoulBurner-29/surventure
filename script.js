function copyIP() {
    const ip = "play.surventure.in";
    const button = document.getElementById("copy-btn");
    const originalText = button.innerText;

    const markCopied = () => {
        button.innerText = "Copied!";
        button.style.background = "linear-gradient(135deg, #ff8fb7, #f3b447)";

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
    ".announcement-copy, .spawn-showcase, .about-card, .mode-card, .staff-card, .faq-item"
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
        description: "Founder of Surventure SMP 2.0. Leads the server vision, direction, and Season 1 comeback.",
        experience: "Founder",
        specialty: "Vision & Leadership"
    },
    HOGAMER_: {
        name: "HOGAMER_",
        role: "CEO",
        minecraft: "HOGAMER_",
        description: "CEO of Surventure. Handles growth, community reach, and the public face of the server.",
        experience: "CEO",
        specialty: "Growth & Community"
    },
    SB_29: {
        name: "SB_29",
        role: "Manager",
        minecraft: "SB_29",
        description: "Manager for Surventure SMP 2.0. Keeps staff coordination and server operations moving.",
        experience: "Manager",
        specialty: "Operations & Reports"
    },
    cryven: {
        name: "cryven",
        role: "Sr. Admin",
        minecraft: "cryven",
        description: "Senior admin for Season 1. Handles discipline, reports, and smooth day-to-day gameplay.",
        experience: "Sr. Admin",
        specialty: "Moderation & Discipline"
    },
    KING_FLIKII: {
        name: "KING_FLIKII",
        role: "Developer",
        minecraft: "qbedwars",
        description: "Developer for Surventure. Builds systems, fixes issues, and supports custom Season 1 features.",
        experience: "Developer",
        specialty: "Plugins & Systems"
    },
    Cutelier_: {
        name: "Cutelier_",
        role: "Moderator",
        minecraft: "Cutelier_",
        description: "Moderator for Surventure SMP 2.0. Helps players and keeps the Lifesteal chaos fair.",
        experience: "Moderator",
        specialty: "Player Support"
    },
    thechossssss: {
        name: "thechossssss",
        role: "Moderator",
        minecraft: "thechossssss",
        description: "Moderator for the Surventure Fam. Supports reports, rule enforcement, and player issues.",
        experience: "Moderator",
        specialty: "Reports & Support"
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
