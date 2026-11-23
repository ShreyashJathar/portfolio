// Mobile Navigation Toggle
const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Dynamic Copyright Year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// User preferences
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

// Navbar Dynamic Elevation on Scroll
const navWrap = document.querySelector(".nav-wrap");
const handleNavScroll = () => {
  if (!navWrap) return;
  if (window.scrollY > 40) {
    navWrap.classList.add("scrolled");
  } else {
    navWrap.classList.remove("scrolled");
  }
};
window.addEventListener("scroll", handleNavScroll, { passive: true });
handleNavScroll();

// Dynamic Hero Role Typewriter
const roleText = document.getElementById("role-text");
if (roleText && !reduceMotion) {
  const roles = [
    "COMPUTER SCIENCE STUDENT · DEVELOPER",
    "FULL-STACK DEVELOPER IN TRAINING",
    "PYTHON & FLASK ENTHUSIAST",
    "BUILDING USEFUL WEB APPS",
    "PROBLEM SOLVER & LEARNER"
  ];
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let isDeleting = true;
  let typingSpeed = 70;

  const runTypewriter = () => {
    const currentRole = roles[roleIdx];
    if (isDeleting) {
      charIdx--;
      roleText.textContent = currentRole.substring(0, charIdx);
      typingSpeed = 30;
    } else {
      charIdx++;
      roleText.textContent = currentRole.substring(0, charIdx);
      typingSpeed = 70;
    }

    if (!isDeleting && charIdx === currentRole.length) {
      typingSpeed = 2400; // Pause at end of text
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typingSpeed = 400; // Pause before typing next word
    }

    setTimeout(runTypewriter, typingSpeed);
  };
  // Start cycling after an initial delay
  setTimeout(runTypewriter, 2600);
}

// Universal Smooth Anchor Scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const targetId = anchor.getAttribute("href");
    if (!targetId || targetId === "#") return;

    if (targetId === "#home") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      const offset = 80;
      const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: targetPos, behavior: "smooth" });
    }
  });
});

// Hero Visual 3D Physics Tilt with Spring Inertia
const heroVisual = document.querySelector(".hero-visual");
const profileCard = document.querySelector(".profile-card");
if (heroVisual && profileCard && !reduceMotion && finePointer) {
  let targetTiltX = 0;
  let targetTiltY = 0;
  let currentTiltX = 0;
  let currentTiltY = 0;
  let isHoveringVisual = false;

  heroVisual.addEventListener("pointermove", (e) => {
    isHoveringVisual = true;
    const rect = heroVisual.getBoundingClientRect();
    targetTiltX = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    targetTiltY = ((e.clientY - rect.top) / rect.height - 0.5) * 16;
  });

  heroVisual.addEventListener("pointerleave", () => {
    isHoveringVisual = false;
    targetTiltX = 0;
    targetTiltY = 0;
  });

  const renderVisualTilt = () => {
    const ease = isHoveringVisual ? 0.08 : 0.05;
    currentTiltX += (targetTiltX - currentTiltX) * ease;
    currentTiltY += (targetTiltY - currentTiltY) * ease;

    profileCard.style.setProperty("--tilt-x", `${currentTiltX.toFixed(2)}px`);
    profileCard.style.setProperty("--tilt-y", `${currentTiltY.toFixed(2)}px`);
    profileCard.style.setProperty("--tilt-rx", `${(-currentTiltY * 0.45).toFixed(2)}deg`);
    profileCard.style.setProperty("--tilt-ry", `${(currentTiltX * 0.5).toFixed(2)}deg`);

    requestAnimationFrame(renderVisualTilt);
  };
  requestAnimationFrame(renderVisualTilt);
}

// Scroll Progress Indicator with Smooth Gradient Fill
const progressBar = document.getElementById("scroll-progress");
const updateProgress = () => {
  if (!progressBar) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
};
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// Staggered Scroll Reveal with IntersectionObserver
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Interactive Spotlight Hover & Smooth 3D Card Tilt
const hero = document.querySelector(".hero");
const glow = document.querySelector(".cursor-glow");

if (!reduceMotion && finePointer) {
  if (hero && glow) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      glow.style.left = `${e.clientX - r.left}px`;
      glow.style.top = `${e.clientY - r.top}px`;
    });
  }

  // Spotlight Coordinates and Smooth 3D Tilt for cards
  const interactiveCards = document.querySelectorAll(".skill-card, .project-card, .contact-panel");
  interactiveCards.forEach((card) => {
    let frame = 0;

    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Set CSS variables for spotlight radial glow
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);

      const normX = (x / rect.width) - 0.5;
      const normY = (y / rect.height) - 0.5;

      if (!frame) {
        frame = requestAnimationFrame(() => {
          card.style.transition = "transform 0.12s ease-out, border-color 0.35s ease, box-shadow 0.45s ease";
          card.style.transform = `perspective(1000px) rotateX(${(-normY * 4).toFixed(2)}deg) rotateY(${(normX * 5).toFixed(2)}deg) translateY(-4px)`;
          frame = 0;
        });
      }
    });

    card.addEventListener("pointerleave", () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      card.style.transition = "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease, box-shadow 0.45s ease";
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    });
  });

  // Modern Smooth Custom Cursor Follower with Multi-rate Lerp
  const cursorDot = document.createElement("div");
  cursorDot.className = "custom-cursor-dot";
  const cursorRing = document.createElement("div");
  cursorRing.className = "custom-cursor-ring";
  document.body.appendChild(cursorDot);
  document.body.appendChild(cursorRing);

  let mouseX = -100, mouseY = -100;
  let dotX = -100, dotY = -100;
  let ringX = -100, ringY = -100;
  let isHovered = false;

  window.addEventListener("pointermove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive: true });

  const renderCursor = () => {
    dotX += (mouseX - dotX) * 0.85;
    dotY += (mouseY - dotY) * 0.85;
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorDot.style.transform = `translate3d(${dotX.toFixed(1)}px, ${dotY.toFixed(1)}px, 0)`;
    cursorRing.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) scale(${isHovered ? 1.55 : 1})`;
    requestAnimationFrame(renderCursor);
  };
  requestAnimationFrame(renderCursor);

  document.addEventListener("pointerleave", () => {
    cursorDot.style.opacity = "0";
    cursorRing.style.opacity = "0";
  });
  document.addEventListener("pointerenter", () => {
    cursorDot.style.opacity = "1";
    cursorRing.style.opacity = "1";
  });

  // Scale ring when hovering over interactive items
  const hoverSelectors = "a, button, .button, .skill-card, .project-card, .stat, .timeline-item, .menu-toggle, .floating-chip";
  document.querySelectorAll(hoverSelectors).forEach((el) => {
    el.addEventListener("pointerenter", () => {
      isHovered = true;
      cursorRing.classList.add("cursor-hover");
    });
    el.addEventListener("pointerleave", () => {
      isHovered = false;
      cursorRing.classList.remove("cursor-hover");
    });
  });
}

// Live GitHub profile and repository integration (public API, no token required)
(async function loadGitHubProfile(){
  const username = "ShreyashJathar";
  const profileUrl = `https://api.github.com/users/${username}`;
  const reposUrl = `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`;
  const setText = (id, value) => { const el = document.getElementById(id); if(el) el.textContent = value; };
  const repoHost = document.getElementById("github-repos-list");
  try {
    const [profileResponse, reposResponse] = await Promise.all([fetch(profileUrl), fetch(reposUrl)]);
    if(!profileResponse.ok || !reposResponse.ok) throw new Error("GitHub API unavailable");
    const profile = await profileResponse.json();
    const repos = await reposResponse.json();
    setText("github-bio", profile.bio || "Computer Science student building and learning through projects.");
    setText("github-repos", profile.public_repos ?? "—");
    setText("github-followers", profile.followers ?? "—");
    setText("github-following", profile.following ?? "—");
    const avatar = document.getElementById("github-avatar");
    if(avatar && profile.avatar_url){ avatar.innerHTML = ""; const img=document.createElement("img"); img.src=profile.avatar_url; img.alt="GitHub profile avatar"; img.loading="lazy"; avatar.appendChild(img); }
    if(repoHost){
      const topRepos = repos.filter(r => !r.fork).slice(0,4);
      repoHost.innerHTML = topRepos.length ? topRepos.map(repo => `<article class="github-repo"><h4><a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">${repo.name}</a></h4><p>${repo.description || "Public project repository."}</p><div class="github-repo-meta"><span class="github-language"><i class="github-language-dot"></i>${repo.language || "Code"}</span><span>★ ${repo.stargazers_count}</span><span>⑂ ${repo.forks_count}</span></div></article>`).join("") : `<div class="github-empty">No public repositories found yet. <a href="https://github.com/${username}">Visit GitHub</a></div>`;
    }
  } catch(error) {
    setText("github-bio", "Explore my public projects and code on GitHub.");
    if(repoHost) repoHost.innerHTML = `<div class="github-empty">Live GitHub data couldn't load right now. <a href="https://github.com/${username}" target="_blank" rel="noopener noreferrer">Open GitHub profile ↗</a></div>`;
  }
})();

// Contact form: prepares a mailto draft (no backend service required).
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("contact-name")?.value.trim() || "";
    const email = document.getElementById("contact-email")?.value.trim() || "";
    const subject = document.getElementById("contact-subject")?.value.trim() || "Portfolio contact";
    const message = document.getElementById("contact-message")?.value.trim() || "";
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const url = `mailto:shreyashjathar1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const note = document.getElementById("contact-form-note");
    if (note) note.textContent = "Opening your email app with the message prepared…";
    window.location.href = url;
  });
}
