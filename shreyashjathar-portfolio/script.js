// Mobile Navigation Toggle
const toggle = document.querySelector(".menu-toggle");
const links = document.getElementById("nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach((link) => {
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

// Navbar Elevation on Scroll + Scroll Progress + Lualine Position
const navWrap = document.querySelector(".nav-wrap");
const progressBar = document.getElementById("scroll-progress");
const vimPos = document.getElementById("vim-pos");

const updateScrollIndicators = () => {
  const scrollY = window.scrollY;
  if (navWrap) {
    navWrap.classList.toggle("scrolled", scrollY > 30);
  }
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const pct = scrollable > 0 ? Math.min(100, Math.max(0, (scrollY / scrollable) * 100)) : 0;
  if (progressBar) {
    progressBar.style.width = `${pct}%`;
  }
  if (vimPos) {
    if (scrollY <= 10) vimPos.textContent = "Top";
    else if (pct >= 98) vimPos.textContent = "Bot";
    else vimPos.textContent = `${Math.round(pct)}%`;
  }
};
window.addEventListener("scroll", updateScrollIndicators, { passive: true });
updateScrollIndicators();

// Active Buffer Tab + Statusline Filename Tracking
const sections = document.querySelectorAll("section[data-buffer]");
const bufferTabs = document.querySelectorAll(".buffer-tab[data-section]");
const vimFile = document.getElementById("vim-file");

if (sections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const bufName = entry.target.getAttribute("data-buffer");
          if (vimFile && bufName) vimFile.textContent = bufName;
          bufferTabs.forEach((tab) => {
            tab.classList.toggle("active", tab.getAttribute("data-section") === id);
          });
        }
      });
    },
    { threshold: 0.3, rootMargin: "-15% 0px -45% 0px" }
  );
  sections.forEach((sec) => sectionObserver.observe(sec));
}

// Dynamic Vim Mode Indicator
const vimModeEl = document.getElementById("vim-mode");
const setVimMode = (mode) => {
  if (!vimModeEl) return;
  vimModeEl.textContent = mode;
  vimModeEl.classList.remove("mode-insert", "mode-command");
  if (mode === "INSERT") vimModeEl.classList.add("mode-insert");
  if (mode === "COMMAND") vimModeEl.classList.add("mode-command");
};

document.querySelectorAll("#contact-form input, #contact-form textarea").forEach((field) => {
  field.addEventListener("focus", () => setVimMode("INSERT"));
  field.addEventListener("blur", () => setVimMode("NORMAL"));
});

// Neovim Colorscheme Switcher
const themes = ["tokyonight", "gruvbox", "catppuccin", "matrix"];
const themeNameEl = document.getElementById("theme-name");
const themeCycleBtn = document.getElementById("theme-cycle-btn");

const applyTheme = (theme) => {
  const valid = themes.includes(theme) ? theme : "tokyonight";
  document.documentElement.setAttribute("data-theme", valid);
  if (themeNameEl) themeNameEl.textContent = valid;
  try {
    localStorage.setItem("nvim-theme", valid);
  } catch (_) {}
  return valid;
};

try {
  const savedTheme = localStorage.getItem("nvim-theme");
  if (savedTheme && themes.includes(savedTheme)) applyTheme(savedTheme);
} catch (_) {}

const cycleTheme = () => {
  const current = document.documentElement.getAttribute("data-theme") || "tokyonight";
  const next = themes[(themes.indexOf(current) + 1) % themes.length];
  const applied = applyTheme(next);
  if (typeof replayVisibleDither === "function") replayVisibleDither();
  return applied;
};

if (themeCycleBtn) {
  themeCycleBtn.addEventListener("click", cycleTheme);
}

// Dynamic Hero Role Typewriter
const roleText = document.getElementById("role-text");
if (roleText && !reduceMotion) {
  const roles = [
    "B.SC. COMPUTER SCIENCE · SOFTWARE DEVELOPER",
    "FULL-STACK DEVELOPER IN TRAINING",
    "PYTHON & FLASK ENTHUSIAST",
    "BUILDING USEFUL WEB APPS",
    "PROBLEM SOLVER & LEARNER"
  ];
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let isDeleting = true;

  const runTypewriter = () => {
    const currentRole = roles[roleIdx];
    let typingSpeed = 65;

    if (isDeleting) {
      charIdx--;
      roleText.textContent = currentRole.substring(0, charIdx);
      typingSpeed = 28;
    } else {
      charIdx++;
      roleText.textContent = currentRole.substring(0, charIdx);
      typingSpeed = 65;
    }

    if (!isDeleting && charIdx === currentRole.length) {
      typingSpeed = 2400;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typingSpeed = 350;
    }

    setTimeout(runTypewriter, typingSpeed);
  };
  setTimeout(runTypewriter, 2500);
}

// Smooth Anchor Scrolling (supports both Normal Scroll & Spatial Infinite Canvas)
let isSpatialMode = false;
let focusSpatialSection = null;

const scrollToSection = (targetId) => {
  if (!targetId || targetId === "#") return;
  if (isSpatialMode && typeof focusSpatialSection === "function") {
    focusSpatialSection(targetId.replace(/^#/, ""));
    return;
  }
  if (targetId === "#home") {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    return;
  }
  const targetEl = document.querySelector(targetId);
  if (targetEl) {
    const offset = 68;
    const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: targetPos, behavior: reduceMotion ? "auto" : "smooth" });
  }
};

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const targetId = anchor.getAttribute("href");
    if (targetId && targetId.startsWith("#")) {
      e.preventDefault();
      scrollToSection(targetId);
    }
  });
});

// Neofetch Card 3D Tilt with Inertia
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
    targetTiltX = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    targetTiltY = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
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
    profileCard.style.setProperty("--tilt-rx", `${(-currentTiltY * 0.4).toFixed(2)}deg`);
    profileCard.style.setProperty("--tilt-ry", `${(currentTiltX * 0.45).toFixed(2)}deg`);

    requestAnimationFrame(renderVisualTilt);
  };
  requestAnimationFrame(renderVisualTilt);
}

// Pixelated Bayer 4x4 Ordered-Dither Reveal + Block-Glyph Scramble
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5]
];
const DITHER_GLYPHS = "░▒▓█▀▄▌▐";

const getThemeColors = () => {
  const styles = getComputedStyle(document.documentElement);
  return {
    bg: styles.getPropertyValue("--bg").trim() || "#0d1017",
    surface: styles.getPropertyValue("--surface").trim() || "#161b2a",
    accent: styles.getPropertyValue("--accent").trim() || "#7aa2f7",
    accent2: styles.getPropertyValue("--accent-2").trim() || "#73daca"
  };
};

const runDitherReveal = (el, duration = 640) => {
  if (!el || reduceMotion) return;
  const rect = el.getBoundingClientRect();
  if (rect.width < 40 || rect.height < 28) return;

  // Remove any stale dither canvas if retriggered
  el.querySelectorAll(":scope > .dither-canvas").forEach((c) => c.remove());

  const cellSize = rect.width > 520 ? 10 : 8;
  const cols = Math.max(8, Math.ceil(rect.width / cellSize));
  const rows = Math.max(6, Math.ceil(rect.height / cellSize));

  const canvas = document.createElement("canvas");
  canvas.className = "dither-canvas";
  canvas.width = cols;
  canvas.height = rows;
  canvas.setAttribute("aria-hidden", "true");
  el.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }

  const palette = getThemeColors();
  const start = performance.now();

  const drawFrame = (now) => {
    const t = Math.min(1, (now - start) / duration);
    // Ease out slightly so the final pixels snap cleanly
    const progress = 1 - Math.pow(1 - t, 1.8);

    ctx.clearRect(0, 0, cols, rows);

    for (let y = 0; y < rows; y++) {
      const rowBias = (y / rows) * 0.28;
      for (let x = 0; x < cols; x++) {
        const bayer = BAYER_4X4[y & 3][x & 3] / 16;
        const threshold = bayer * 0.72 + rowBias;

        if (progress < threshold) {
          // Solid mask block before dissolve
          ctx.fillStyle = ((x + y) & 1) === 0 ? palette.bg : palette.surface;
          ctx.fillRect(x, y, 1, 1);
        } else if (progress < threshold + 0.14) {
          // Highlighted pixel frontier flash
          ctx.fillStyle = ((x ^ y) & 1) === 0 ? palette.accent : palette.accent2;
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }

    if (t < 1) {
      requestAnimationFrame(drawFrame);
    } else {
      canvas.remove();
    }
  };

  requestAnimationFrame(drawFrame);
};

const scrambleDitherText = (el, duration = 460) => {
  if (!el || reduceMotion) return;
  const target = el.dataset.ditherOriginal || el.textContent;
  el.dataset.ditherOriginal = target;
  const start = performance.now();

  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const revealedCount = Math.floor(t * target.length);
    let out = "";

    for (let i = 0; i < target.length; i++) {
      const ch = target[i];
      if (ch === " " || i < revealedCount) {
        out += ch;
      } else if (i < revealedCount + 6) {
        out += DITHER_GLYPHS[(i + Math.floor(now / 35)) % DITHER_GLYPHS.length];
      } else {
        out += "░";
      }
    }

    el.textContent = out;
    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target;
    }
  };

  requestAnimationFrame(step);
};

// Staggered Pixelated / Dithered Scroll Reveal
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        runDitherReveal(entry.target);
        const kicker = entry.target.closest("section")?.querySelector(".section-kicker");
        if (kicker && !kicker.dataset.ditherPlayed) {
          kicker.dataset.ditherPlayed = "1";
          scrambleDitherText(kicker);
        }
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px -25px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Also decode section kickers when entering viewport independently
document.querySelectorAll(".section-kicker").forEach((kicker) => {
  const kickerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !kicker.dataset.ditherPlayed) {
          kicker.dataset.ditherPlayed = "1";
          scrambleDitherText(kicker);
          kickerObserver.unobserve(kicker);
        }
      });
    },
    { threshold: 0.4 }
  );
  kickerObserver.observe(kicker);
});

const replayVisibleDither = () => {
  document.querySelectorAll(".reveal.visible").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom > 0 && r.top < window.innerHeight) {
      runDitherReveal(el, 720);
    }
  });
  document.querySelectorAll(".section-kicker").forEach((kicker) => {
    const r = kicker.getBoundingClientRect();
    if (r.bottom > 0 && r.top < window.innerHeight) {
      scrambleDitherText(kicker, 520);
    }
  });
};

// Hero Cursor Glow + Card Border Spotlight Hover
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

  document.querySelectorAll(".nvim-card").forEach((card) => {
    let frame = 0;
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);

      const normX = x / rect.width - 0.5;
      const normY = y / rect.height - 0.5;
      if (!frame) {
        frame = requestAnimationFrame(() => {
          card.style.transform = `perspective(1000px) rotateX(${(-normY * 2.5).toFixed(2)}deg) rotateY(${(normX * 3).toFixed(2)}deg) translateY(-3px)`;
          frame = 0;
        });
      }
    });

    card.addEventListener("pointerleave", () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      card.style.transform = "";
    });
  });
}

// Copy Email Helper
const copyEmailBtn = document.getElementById("copy-email-btn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("shreyashjathar1@gmail.com");
      copyEmailBtn.textContent = "[copied!]";
      setTimeout(() => {
        copyEmailBtn.textContent = "[copy email]";
      }, 2000);
    } catch (_) {
      copyEmailBtn.textContent = "shreyashjathar1@gmail.com";
    }
  });
}

// Live GitHub Profile & Repository Integration
let cachedGitHub = null;
(async function loadGitHubProfile() {
  const username = "ShreyashJathar";
  const profileUrl = `https://api.github.com/users/${username}`;
  const reposUrl = `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`;
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };
  const repoHost = document.getElementById("github-repos-list");
  try {
    const [profileResponse, reposResponse] = await Promise.all([fetch(profileUrl), fetch(reposUrl)]);
    if (!profileResponse.ok || !reposResponse.ok) throw new Error("GitHub API unavailable");
    const profile = await profileResponse.json();
    const repos = await reposResponse.json();
    cachedGitHub = { profile, repos };

    setText("github-bio", profile.bio || "Computer Science student building and learning through projects.");
    setText("github-repos", profile.public_repos ?? "—");
    setText("github-followers", profile.followers ?? "—");
    setText("github-following", profile.following ?? "—");

    const avatar = document.getElementById("github-avatar");
    if (avatar && profile.avatar_url) {
      avatar.innerHTML = "";
      const img = document.createElement("img");
      img.src = profile.avatar_url;
      img.alt = "GitHub profile avatar";
      img.loading = "lazy";
      avatar.appendChild(img);
    }

    if (repoHost) {
      const topRepos = repos.filter((r) => !r.fork).slice(0, 4);
      repoHost.innerHTML = topRepos.length
        ? topRepos
            .map(
              (repo) => `<article class="github-repo"><h4><a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">${repo.name}</a></h4><p>${repo.description || "Public project repository."}</p><div class="github-repo-meta"><span class="github-language"><i class="github-language-dot"></i>${repo.language || "Code"}</span><span>★ ${repo.stargazers_count}</span><span>⑂ ${repo.forks_count}</span></div></article>`
            )
            .join("")
        : `<div class="github-empty">No public repositories found yet. <a href="https://github.com/${username}">Visit GitHub</a></div>`;
    }
  } catch (error) {
    setText("github-bio", "Explore my public projects and code on GitHub.");
    if (repoHost) {
      repoHost.innerHTML = `<div class="github-empty">Live GitHub data couldn't load right now. <a href="https://github.com/${username}" target="_blank" rel="noopener noreferrer">Open GitHub profile ↗</a></div>`;
    }
  }
})();

// Interactive Neovim / Floating Terminal Modal
const modal = document.getElementById("nvim-modal");
const termOutput = document.getElementById("term-output");
const termForm = document.getElementById("term-form");
const termInput = document.getElementById("term-input");
const modalClose = document.getElementById("nvim-modal-close");
const cmdTriggers = [
  document.getElementById("cmd-trigger"),
  document.getElementById("cmd-trigger-mobile"),
  document.getElementById("hero-terminal-btn"),
  document.getElementById("status-cmd-btn")
];

const cmdHistory = [];
let historyIdx = -1;

const printTerm = (html) => {
  if (!termOutput) return;
  const div = document.createElement("div");
  div.className = "term-line";
  div.innerHTML = html;
  termOutput.appendChild(div);
  termOutput.scrollTop = termOutput.scrollHeight;
};

const initWelcomeBanner = () => {
  if (!termOutput || termOutput.children.length > 0) return;
  printTerm(`<span class="t-val">NVIM v0.10 — shreyashjathar.com interactive shell</span>`);
  printTerm(`Type <span class="t-cmd">help</span> or click a quick command above to explore.\n`);
};

const openTerminal = (initialCmd = "") => {
  if (!modal) return;
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  setVimMode("COMMAND");
  initWelcomeBanner();
  if (termInput) {
    termInput.focus();
    if (initialCmd) {
      termInput.value = initialCmd;
    }
  }
};

const closeTerminal = () => {
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  setVimMode("NORMAL");
};

cmdTriggers.forEach((btn) => {
  if (btn) btn.addEventListener("click", () => openTerminal());
});

if (modalClose) {
  modalClose.addEventListener("click", closeTerminal);
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeTerminal();
  });
}

const executeCommand = (raw) => {
  const input = raw.trim();
  if (!input) return;

  cmdHistory.unshift(input);
  historyIdx = -1;
  printTerm(`<span class="t-cmd">shreyash@portfolio:~$</span> ${input.replace(/</g, "&lt;")}`);

  const clean = input.replace(/^:/, "").trim();
  const [cmd, ...rest] = clean.toLowerCase().split(/\s+/);
  const arg = rest.join(" ");

  switch (cmd) {
    case "help":
    case "?":
      printTerm(
        `<span class="t-key">Available commands:</span>\n` +
          `  <span class="t-cmd">whoami</span>          Show bio &amp; education\n` +
          `  <span class="t-cmd">skills</span>          List technical toolkit\n` +
          `  <span class="t-cmd">projects</span>        View featured projects &amp; links\n` +
          `  <span class="t-cmd">github</span>          Show live GitHub stats\n` +
          `  <span class="t-cmd">contact</span>         Show email &amp; social links\n` +
          `  <span class="t-cmd">open &lt;sec&gt;</span>      Jump to home|about|skills|projects|github|journey|contact\n` +
          `  <span class="t-cmd">theme [name]</span>    Cycle or set theme (tokyonight|gruvbox|catppuccin|matrix)\n` +
          `  <span class="t-cmd">dither</span>          Replay Bayer 4x4 pixel dither reveal\n` +
          `  <span class="t-cmd">morph</span>           Morph Hero ASCII particle shape\n` +
          `  <span class="t-cmd">canvas</span>          Toggle Spatial / Infinite Canvas navigation\n` +
          `  <span class="t-cmd">clear</span>           Clear terminal screen\n` +
          `  <span class="t-cmd">q</span> / <span class="t-cmd">exit</span>        Close terminal`
      );
      break;

    case "whoami":
      printTerm(
        `<span class="t-key">Name:</span>     Shreyash Jathar\n` +
          `<span class="t-key">Degree:</span>   S.Y. B.Sc. Computer Science (Late K. G. Kataria College, SPPU)\n` +
          `<span class="t-key">Location:</span> Daund, Pune, Maharashtra, India\n` +
          `<span class="t-key">Goal:</span>     Growing into a full-stack developer by building practical web apps.`
      );
      break;

    case "skills":
      printTerm(
        `<span class="t-key">Frontend:</span>  HTML · CSS · JavaScript\n` +
          `<span class="t-key">Backend:</span>   Python · Flask · REST APIs\n` +
          `<span class="t-key">Database:</span>  SQLite · MySQL\n` +
          `<span class="t-key">Workflow:</span>  Git · GitHub · Netlify · Render\n` +
          `<span class="t-key">Quality:</span>   Manual Testing · Test Cases · Bug Reports`
      );
      break;

    case "projects":
      printTerm(
        `<span class="t-val">01. Safar — Tour Management System</span> (Python, Flask, SQLite)\n` +
          `    Live: <a href="https://safar-by-sh.netlify.app/" target="_blank" rel="noopener noreferrer">safar-by-sh.netlify.app</a> | ` +
          `<a href="https://github.com/ShreyashJathar/Safar-Tour-Management-System" target="_blank" rel="noopener noreferrer">GitHub</a>\n` +
          `<span class="t-val">02. MovieWorld — Telegram Bot</span> (Python, Telegram API)\n` +
          `    Bot:  <a href="https://web.telegram.org/k/#@Movieworld_by_ShreyashJatharbot" target="_blank" rel="noopener noreferrer">@Movieworld_by_ShreyashJatharbot</a>`
      );
      break;

    case "github":
      if (cachedGitHub?.profile) {
        const p = cachedGitHub.profile;
        printTerm(
          `<span class="t-key">GitHub:</span>   <a href="${p.html_url}" target="_blank" rel="noopener noreferrer">@${p.login}</a>\n` +
            `<span class="t-key">Repos:</span>    ${p.public_repos} public\n` +
            `<span class="t-key">Followers:</span> ${p.followers} · <span class="t-key">Following:</span> ${p.following}`
        );
      } else {
        printTerm(
          `GitHub: <a href="https://github.com/ShreyashJathar" target="_blank" rel="noopener noreferrer">github.com/ShreyashJathar</a>`
        );
      }
      break;

    case "contact":
      printTerm(
        `<span class="t-key">Email:</span>     <a href="mailto:shreyashjathar1@gmail.com">shreyashjathar1@gmail.com</a>\n` +
          `<span class="t-key">WhatsApp:</span>  <a href="https://wa.me/919822053589" target="_blank" rel="noopener noreferrer">+91 98220 53589</a>\n` +
          `<span class="t-key">GitHub:</span>    <a href="https://github.com/ShreyashJathar" target="_blank" rel="noopener noreferrer">github.com/ShreyashJathar</a>\n` +
          `<span class="t-key">LinkedIn:</span>  <a href="https://www.linkedin.com/in/shreyash-jathar-0607652bb/" target="_blank" rel="noopener noreferrer">shreyash-jathar</a>\n` +
          `<span class="t-key">Instagram:</span> <a href="https://www.instagram.com/shreyashjathar96" target="_blank" rel="noopener noreferrer">@shreyashjathar96</a>`
      );
      break;

    case "theme": {
      const chosen = arg && themes.includes(arg) ? applyTheme(arg) : cycleTheme();
      printTerm(`<span class="t-val">colorscheme</span> set to <span class="t-cmd">${chosen}</span>`);
      break;
    }

    case "dither":
      closeTerminal();
      replayVisibleDither();
      break;

    case "morph":
      if (typeof morphAsciiNext === "function") {
        const nextShape = morphAsciiNext();
        printTerm(`<span class="t-val">ascii-morph</span> -> <span class="t-cmd">${nextShape}</span>`);
      }
      break;

    case "canvas":
    case "spatial":
      closeTerminal();
      if (typeof toggleSpatialMode === "function") toggleSpatialMode();
      break;

    case "open":
    case "cd": {
      const validSections = ["home", "about", "skills", "projects", "github", "journey", "contact"];
      const target = arg.replace(/^#/, "");
      if (validSections.includes(target)) {
        closeTerminal();
        scrollToSection(`#${target}`);
      } else {
        printTerm(`<span class="t-err">Unknown buffer:</span> '${arg}'. Try: ${validSections.join(", ")}`);
      }
      break;
    }

    case "clear":
    case "cls":
      if (termOutput) termOutput.innerHTML = "";
      break;

    case "q":
    case "q!":
    case "wq":
    case "exit":
    case "quit":
      closeTerminal();
      break;

    default:
      printTerm(`<span class="t-err">zsh: command not found:</span> ${cmd}. Type <span class="t-cmd">help</span>.`);
  }
};

document.querySelectorAll(".term-quick-bar button[data-cmd]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const cmd = btn.getAttribute("data-cmd");
    if (cmd) executeCommand(cmd);
    if (termInput) termInput.focus();
  });
});

if (termForm && termInput) {
  termForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = termInput.value;
    termInput.value = "";
    executeCommand(val);
  });

  termInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIdx < cmdHistory.length - 1) {
        historyIdx++;
        termInput.value = cmdHistory[historyIdx];
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx > 0) {
        historyIdx--;
        termInput.value = cmdHistory[historyIdx];
      } else {
        historyIdx = -1;
        termInput.value = "";
      }
    }
  });
}

// Global Neovim Keyboard Shortcuts (Ctrl+K, ':', 'Escape')
window.addEventListener("keydown", (e) => {
  const tag = (document.activeElement?.tagName || "").toLowerCase();
  const typingInForm = tag === "input" || tag === "textarea";

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (modal && modal.hidden) openTerminal();
    else closeTerminal();
    return;
  }

  if (e.key === "Escape") {
    if (modal && !modal.hidden) {
      e.preventDefault();
      closeTerminal();
      return;
    }
    if (isSpatialMode && typeof toggleSpatialMode === "function") {
      e.preventDefault();
      toggleSpatialMode(false);
      return;
    }
  }

  if (!typingInForm && e.key === ":" && modal && modal.hidden) {
    e.preventDefault();
    openTerminal();
  }
});

// Contact Form: prepares a mailto draft (no backend service required).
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


// ============================================================================
// 1. GLOBAL INTERACTIVE NODE & GRAPH CONNECTIONS BACKGROUND
// ============================================================================
(function initAmbientNodeGraph() {
  const canvas = document.getElementById("node-graph-bg");
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pointer = { x: -9999, y: -9999, active: false };
  const nodes = [];

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(48, Math.max(18, Math.floor((width * height) / 30000)));
    while (nodes.length < targetCount) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.6 + 1.2
      });
    }
    if (nodes.length > targetCount) nodes.length = targetCount;
  };

  resize();
  window.addEventListener("resize", resize);

  if (finePointer) {
    window.addEventListener(
      "pointermove",
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      },
      { passive: true }
    );
    document.addEventListener("pointerleave", () => {
      pointer.active = false;
    });
  }

  const maxDist = 145;
  const pointerDist = 185;

  const tick = () => {
    const colors = getThemeColors();
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;

      if (pointer.active) {
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < pointerDist) {
          const pull = (1 - dist / pointerDist) * 0.015;
          n.x += dx * pull;
          n.y += dy * pull;
        }
      }
    }

    // Draw node-to-node edges
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < maxDist) {
          ctx.strokeStyle = colors.accent;
          ctx.globalAlpha = (1 - dist / maxDist) * 0.22;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Draw cursor-to-node edges
      if (pointer.active) {
        const pDist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (pDist < pointerDist) {
          ctx.strokeStyle = colors.accent2;
          ctx.globalAlpha = (1 - pDist / pointerDist) * 0.48;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      // Draw node
      ctx.fillStyle = i % 3 === 0 ? colors.accent2 : colors.accent;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
})();

// ============================================================================
// 2. INTERACTIVE SKILL & PROJECT KNOWLEDGE GRAPH (#knowledge-graph-canvas)
// ============================================================================
(function initKnowledgeGraph() {
  const canvas = document.getElementById("knowledge-graph-canvas");
  const statusEl = document.getElementById("graph-active-node");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const rawNodes = [
    { id: "shreyash", label: "Shreyash.dev", group: "hub", rx: 0.5, ry: 0.5, r: 16, href: "#about" },
    { id: "python", label: "Python", group: "lang", rx: 0.34, ry: 0.28, r: 12 },
    { id: "flask", label: "Flask", group: "tech", rx: 0.22, ry: 0.45, r: 11 },
    { id: "js", label: "JavaScript", group: "lang", rx: 0.68, ry: 0.28, r: 12 },
    { id: "htmlcss", label: "HTML / CSS", group: "tech", rx: 0.78, ry: 0.48, r: 11 },
    { id: "sqlite", label: "SQLite / MySQL", group: "data", rx: 0.3, ry: 0.76, r: 11 },
    { id: "apis", label: "REST APIs", group: "tech", rx: 0.54, ry: 0.2, r: 10 },
    { id: "safar", label: "Safar App", group: "project", rx: 0.14, ry: 0.65, r: 14, href: "#projects" },
    { id: "movieworld", label: "MovieWorld Bot", group: "project", rx: 0.5, ry: 0.82, r: 14, href: "#projects" },
    { id: "git", label: "Git & GitHub", group: "ops", rx: 0.86, ry: 0.25, r: 11, href: "#github" },
    { id: "qa", label: "QA Testing", group: "ops", rx: 0.78, ry: 0.78, r: 11 }
  ];

  const edges = [
    ["shreyash", "python"],
    ["shreyash", "js"],
    ["shreyash", "git"],
    ["shreyash", "qa"],
    ["shreyash", "safar"],
    ["shreyash", "movieworld"],
    ["python", "flask"],
    ["python", "movieworld"],
    ["python", "apis"],
    ["flask", "safar"],
    ["flask", "sqlite"],
    ["sqlite", "safar"],
    ["htmlcss", "safar"],
    ["htmlcss", "js"],
    ["js", "apis"],
    ["apis", "movieworld"],
    ["git", "htmlcss"],
    ["qa", "safar"]
  ];

  let w = 600;
  let h = 330;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let hovered = null;
  let dragged = null;
  let dragStartPos = null;

  const nodes = rawNodes.map((n) => ({
    ...n,
    x: n.rx * w,
    y: n.ry * h,
    ax: n.rx * w,
    ay: n.ry * h,
    vx: 0,
    vy: 0
  }));

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    w = rect.width;
    h = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    nodes.forEach((n) => {
      n.ax = n.rx * w;
      n.ay = n.ry * h;
      if (!dragged) {
        n.x = n.ax;
        n.y = n.ay;
      }
    });
  };

  resize();
  window.addEventListener("resize", resize);

  const getNeighbors = (id) => {
    const set = new Set([id]);
    edges.forEach(([a, b]) => {
      if (a === id) set.add(b);
      if (b === id) set.add(a);
    });
    return set;
  };

  const getPointerPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const findNodeAt = (x, y) => {
    for (let i = nodes.length - 1; i >= 0; i--) {
      const n = nodes[i];
      if (Math.hypot(x - n.x, y - n.y) <= n.r + 10) return n;
    }
    return null;
  };

  canvas.addEventListener("pointermove", (e) => {
    const pos = getPointerPos(e);
    if (dragged) {
      dragged.x = Math.max(24, Math.min(w - 24, pos.x));
      dragged.y = Math.max(24, Math.min(h - 24, pos.y));
      dragged.vx = 0;
      dragged.vy = 0;
      return;
    }
    hovered = findNodeAt(pos.x, pos.y);
    canvas.style.cursor = hovered ? "pointer" : "grab";
    if (statusEl) {
      if (hovered) {
        const deg = getNeighbors(hovered.id).size - 1;
        statusEl.textContent = `${hovered.label} · ${deg} links`;
      } else {
        statusEl.textContent = "hover / drag node";
      }
    }
  });

  canvas.addEventListener("pointerdown", (e) => {
    const pos = getPointerPos(e);
    const hit = findNodeAt(pos.x, pos.y);
    if (hit) {
      dragged = hit;
      dragStartPos = pos;
      canvas.classList.add("dragging");
      canvas.setPointerCapture(e.pointerId);
    }
  });

  canvas.addEventListener("pointerup", (e) => {
    if (dragged) {
      const pos = getPointerPos(e);
      const moved = dragStartPos ? Math.hypot(pos.x - dragStartPos.x, pos.y - dragStartPos.y) : 99;
      if (moved < 5 && dragged.href) {
        scrollToSection(dragged.href);
      }
      dragged = null;
      dragStartPos = null;
      canvas.classList.remove("dragging");
    }
  });

  canvas.addEventListener("pointerleave", () => {
    if (!dragged) {
      hovered = null;
      if (statusEl) statusEl.textContent = "hover / drag node";
    }
  });

  const render = (now) => {
    const colors = getThemeColors();
    const styles = getComputedStyle(document.documentElement);
    const purple = styles.getPropertyValue("--purple").trim() || "#bb9af7";
    const green = styles.getPropertyValue("--green").trim() || "#9ece6a";
    const yellow = styles.getPropertyValue("--yellow").trim() || "#e0af68";
    const borderCol = styles.getPropertyValue("--border").trim() || "#262e45";
    const textCol = styles.getPropertyValue("--text-strong").trim() || "#eaefff";

    // Gentle spring physics back toward anchor
    nodes.forEach((n, idx) => {
      if (n === dragged) return;
      const driftX = reduceMotion ? 0 : Math.sin(now * 0.001 + idx) * 6;
      const driftY = reduceMotion ? 0 : Math.cos(now * 0.0012 + idx * 1.3) * 5;
      const fx = (n.ax + driftX - n.x) * 0.04;
      const fy = (n.ay + driftY - n.y) * 0.04;
      n.vx = (n.vx + fx) * 0.82;
      n.vy = (n.vy + fy) * 0.82;
      n.x += n.vx;
      n.y += n.vy;
    });

    ctx.clearRect(0, 0, w, h);
    const activeSet = hovered ? getNeighbors(hovered.id) : null;

    // Edges
    edges.forEach(([aId, bId]) => {
      const a = nodeMap.get(aId);
      const b = nodeMap.get(bId);
      if (!a || !b) return;
      const isLit = hovered && (a.id === hovered.id || b.id === hovered.id);
      ctx.strokeStyle = isLit ? colors.accent2 : borderCol;
      ctx.globalAlpha = hovered ? (isLit ? 0.95 : 0.25) : 0.72;
      ctx.lineWidth = isLit ? 2 : 1.2;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    });

    // Nodes
    nodes.forEach((n) => {
      const isLit = !activeSet || activeSet.has(n.id);
      const isCenter = hovered && hovered.id === n.id;
      const fill =
        n.group === "hub"
          ? colors.accent
          : n.group === "project"
          ? green
          : n.group === "lang"
          ? purple
          : n.group === "data"
          ? yellow
          : colors.accent2;

      ctx.globalAlpha = isLit ? 1 : 0.28;
      if (isCenter || n.group === "hub") {
        ctx.shadowColor = fill;
        ctx.shadowBlur = isCenter ? 16 : 10;
      } else {
        ctx.shadowBlur = 0;
      }

      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(n.x, n.y, isCenter ? n.r + 2 : n.r, 0, Math.PI * 2);
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.fillStyle = colors.bg;
      ctx.beginPath();
      ctx.arc(n.x, n.y, Math.max(3, n.r * 0.42), 0, Math.PI * 2);
      ctx.fill();

      // Label
      ctx.font = `${isCenter || n.group === "hub" ? "700" : "500"} 11px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.fillStyle = isLit ? textCol : colors.accent;
      ctx.fillText(n.label, n.x, n.y + n.r + 14);
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(render);
  };

  requestAnimationFrame(render);
})();

// ============================================================================
// 3. ASCII ART & PARTICLE MORPHING (#ascii-morph-canvas)
// ============================================================================
let morphAsciiNext = null;

(function initAsciiMorph() {
  const canvas = document.getElementById("ascii-morph-canvas");
  const morphBtn = document.getElementById("ascii-morph-btn");
  const shapeLabel = document.getElementById("ascii-shape-name");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const W = 210;
  const H = 175;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const GLYPHS = ["@", "#", "%", "*", "+", ":", "░", "▒", "▓", "1", "0"];
  const shapes = [
    { name: "SJ", text: "SJ", font: "900 108px 'JetBrains Mono', monospace" },
    { name: ">_", text: ">_", font: "900 94px 'JetBrains Mono', monospace" },
    { name: "</>", text: "</>", font: "900 72px 'JetBrains Mono', monospace" },
    { name: "★", text: "★", font: "900 118px sans-serif" }
  ];

  // Sample coordinates from offscreen bitmap
  const sampleShapePoints = (shape) => {
    const off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    const octx = off.getContext("2d");
    octx.fillStyle = "#fff";
    octx.font = shape.font;
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillText(shape.text, W / 2, H / 2 + 4);

    const data = octx.getImageData(0, 0, W, H).data;
    const pts = [];
    const step = 8;
    for (let y = 6; y < H - 6; y += step) {
      for (let x = 6; x < W - 6; x += step) {
        const alpha = data[(y * W + x) * 4 + 3];
        if (alpha > 110) {
          pts.push({ x, y });
        }
      }
    }
    return pts;
  };

  const shapeTargets = shapes.map((s) => sampleShapePoints(s));
  const maxParticles = Math.max(...shapeTargets.map((pts) => pts.length));
  const particles = Array.from({ length: maxParticles }, (_, i) => {
    const first = shapeTargets[0][i % shapeTargets[0].length];
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      tx: first.x,
      ty: first.y,
      vx: 0,
      vy: 0,
      char: GLYPHS[i % GLYPHS.length],
      active: i < shapeTargets[0].length,
      role: i % 3
    };
  });

  let shapeIdx = 0;
  let morphBlast = 0;
  const pointer = { x: -999, y: -999, active: false };

  const setShape = (idx) => {
    shapeIdx = idx % shapes.length;
    const targets = shapeTargets[shapeIdx];
    if (shapeLabel) shapeLabel.textContent = shapes[shapeIdx].name;
    morphBlast = 1;

    particles.forEach((p, i) => {
      if (i < targets.length) {
        p.tx = targets[i].x;
        p.ty = targets[i].y;
        p.active = true;
      } else {
        const fallback = targets[i % targets.length];
        p.tx = fallback.x;
        p.ty = fallback.y;
        p.active = false;
      }
      if (!reduceMotion) {
        const angle = Math.random() * Math.PI * 2;
        const kick = 2 + Math.random() * 4;
        p.vx += Math.cos(angle) * kick;
        p.vy += Math.sin(angle) * kick;
      } else {
        p.x = p.tx;
        p.y = p.ty;
      }
    });
  };

  morphAsciiNext = () => {
    setShape((shapeIdx + 1) % shapes.length);
    return shapes[shapeIdx].name;
  };

  canvas.addEventListener("click", () => morphAsciiNext());
  if (morphBtn) morphBtn.addEventListener("click", () => morphAsciiNext());

  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * W;
    pointer.y = ((e.clientY - r.top) / r.height) * H;
    pointer.active = true;
  });
  canvas.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  if (!reduceMotion) {
    setInterval(() => {
      if (!document.hidden) morphAsciiNext();
    }, 4500);
  }

  const draw = (now) => {
    const colors = getThemeColors();
    const styles = getComputedStyle(document.documentElement);
    const purple = styles.getPropertyValue("--purple").trim() || "#bb9af7";

    ctx.clearRect(0, 0, W, H);
    ctx.font = '700 9px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (morphBlast > 0) morphBlast = Math.max(0, morphBlast - 0.03);

    particles.forEach((p, i) => {
      if (!reduceMotion) {
        const dx = p.tx - p.x;
        const dy = p.ty - p.y;
        p.vx = (p.vx + dx * 0.09) * 0.78;
        p.vy = (p.vy + dy * 0.09) * 0.78;

        if (pointer.active) {
          const pdx = p.x - pointer.x;
          const pdy = p.y - pointer.y;
          const dist = Math.hypot(pdx, pdy);
          if (dist > 0.5 && dist < 44) {
            const push = (1 - dist / 44) * 3.8;
            p.vx += (pdx / dist) * push;
            p.vy += (pdy / dist) * push;
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        if (morphBlast > 0.15 && Math.random() < 0.28) {
          p.char = GLYPHS[(i + Math.floor(now / 45)) % GLYPHS.length];
        }
      } else {
        p.x = p.tx;
        p.y = p.ty;
      }

      if (!p.active && morphBlast < 0.05) return;

      ctx.fillStyle = p.role === 0 ? colors.accent : p.role === 1 ? colors.accent2 : purple;
      ctx.globalAlpha = p.active ? 0.94 : morphBlast * 0.7;
      ctx.fillText(p.char, p.x, p.y);
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  };

  setShape(0);
  requestAnimationFrame(draw);
})();

// ============================================================================
// 4. SPATIAL / INFINITE CANVAS NAVIGATION MODE
// ============================================================================
let toggleSpatialMode = null;

(function initSpatialCanvas() {
  const viewport = document.getElementById("spatial-viewport");
  const world = document.getElementById("spatial-world");
  const edgesSvg = document.getElementById("spatial-edges");
  const hud = document.getElementById("spatial-hud");
  const zoomLabel = document.getElementById("spatial-zoom-label");
  const minimap = document.getElementById("spatial-minimap");
  const toggleBtns = [
    document.getElementById("spatial-toggle-btn"),
    document.getElementById("status-canvas-btn")
  ];
  const exitBtn = document.getElementById("spatial-exit-btn");
  const zoomInBtn = document.getElementById("spatial-zoom-in");
  const zoomOutBtn = document.getElementById("spatial-zoom-out");
  const fitBtn = document.getElementById("spatial-fit-btn");

  if (!viewport || !world || !hud) return;

  const WORLD_W = 3650;
  const WORLD_H = 2450;

  let cam = { x: 0, y: 0, zoom: 0.65 };
  let targetCam = { x: 0, y: 0, zoom: 0.65 };
  let isPanning = false;
  let panStart = { x: 0, y: 0, camX: 0, camY: 0 };
  let rafId = 0;

  const spatialLinks = [
    ["home", "about"],
    ["home", "projects"],
    ["about", "skills"],
    ["skills", "projects"],
    ["skills", "github"],
    ["projects", "github"],
    ["about", "journey"],
    ["journey", "contact"],
    ["github", "contact"]
  ];

  const drawSpatialEdges = () => {
    if (!edgesSvg) return;
    edgesSvg.innerHTML = "";
    spatialLinks.forEach(([fromId, toId], idx) => {
      const a = document.getElementById(fromId);
      const b = document.getElementById(toId);
      if (!a || !b) return;
      const ax = a.offsetLeft + a.offsetWidth / 2;
      const ay = a.offsetTop + a.offsetHeight / 2;
      const bx = b.offsetLeft + b.offsetWidth / 2;
      const by = b.offsetTop + b.offsetHeight / 2;
      const cx1 = ax + (bx - ax) * 0.45;
      const cy1 = ay;
      const cx2 = ax + (bx - ax) * 0.55;
      const cy2 = by;

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", `M ${ax} ${ay} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${bx} ${by}`);
      path.setAttribute("class", `spatial-edge-path${idx % 2 === 1 ? " alt" : ""}`);
      edgesSvg.appendChild(path);
    });
  };

  const drawMinimap = () => {
    if (!minimap || !isSpatialMode) return;
    const mctx = minimap.getContext("2d");
    if (!mctx) return;
    const mw = minimap.width;
    const mh = minimap.height;
    const sx = mw / WORLD_W;
    const sy = mh / WORLD_H;
    const colors = getThemeColors();

    mctx.clearRect(0, 0, mw, mh);

    document.querySelectorAll("section[data-buffer]").forEach((sec) => {
      const x = sec.offsetLeft * sx;
      const y = sec.offsetTop * sy;
      const w = sec.offsetWidth * sx;
      const h = sec.offsetHeight * sy;
      mctx.fillStyle = colors.surface;
      mctx.strokeStyle = colors.accent;
      mctx.lineWidth = 1;
      mctx.fillRect(x, y, w, h);
      mctx.strokeRect(x, y, w, h);
    });

    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    const vx = (-cam.x / cam.zoom) * sx;
    const vy = (-cam.y / cam.zoom) * sy;
    const vrw = (vw / cam.zoom) * sx;
    const vrh = (vh / cam.zoom) * sy;

    mctx.strokeStyle = colors.accent2;
    mctx.lineWidth = 1.5;
    mctx.strokeRect(vx, vy, vrw, vrh);
  };

  const clampZoom = (z) => Math.max(0.26, Math.min(1.35, z));

  const fitWorkspace = () => {
    const vw = viewport.clientWidth || window.innerWidth;
    const vh = viewport.clientHeight || window.innerHeight - 88;
    const z = clampZoom(Math.min(vw / WORLD_W, vh / WORLD_H) * 0.92);
    targetCam.zoom = z;
    targetCam.x = (vw - WORLD_W * z) / 2;
    targetCam.y = (vh - WORLD_H * z) / 2;
  };

  focusSpatialSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const vw = viewport.clientWidth || window.innerWidth;
    const vh = viewport.clientHeight || window.innerHeight - 88;
    const targetZoom = Math.min(0.82, Math.max(0.45, Math.min((vw * 0.86) / el.offsetWidth, (vh * 0.84) / el.offsetHeight)));
    targetCam.zoom = targetZoom;
    targetCam.x = vw / 2 - (el.offsetLeft + el.offsetWidth / 2) * targetZoom;
    targetCam.y = vh / 2 - (el.offsetTop + el.offsetHeight / 2) * targetZoom;
  };

  const renderCamera = () => {
    if (!isSpatialMode) return;
    cam.x += (targetCam.x - cam.x) * 0.16;
    cam.y += (targetCam.y - cam.y) * 0.16;
    cam.zoom += (targetCam.zoom - cam.zoom) * 0.16;

    world.style.transform = `translate3d(${cam.x.toFixed(2)}px, ${cam.y.toFixed(2)}px, 0) scale(${cam.zoom.toFixed(4)})`;
    if (zoomLabel) zoomLabel.textContent = `${Math.round(cam.zoom * 100)}%`;

    drawMinimap();
    rafId = requestAnimationFrame(renderCamera);
  };

  const zoomAt = (factor, cx, cy) => {
    const newZoom = clampZoom(targetCam.zoom * factor);
    const scaleRatio = newZoom / targetCam.zoom;
    targetCam.x = cx - (cx - targetCam.x) * scaleRatio;
    targetCam.y = cy - (cy - targetCam.y) * scaleRatio;
    targetCam.zoom = newZoom;
  };

  toggleSpatialMode = (forceState) => {
    const next = typeof forceState === "boolean" ? forceState : !isSpatialMode;
    isSpatialMode = next;
    document.body.classList.toggle("spatial-mode", isSpatialMode);
    hud.hidden = !isSpatialMode;
    hud.setAttribute("aria-hidden", String(!isSpatialMode));

    if (isSpatialMode) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
      setVimMode("SPATIAL");
      requestAnimationFrame(() => {
        drawSpatialEdges();
        focusSpatialSection("home");
        cam = { ...targetCam };
        rafId = requestAnimationFrame(renderCamera);
      });
    } else {
      setVimMode("NORMAL");
      if (rafId) cancelAnimationFrame(rafId);
      world.style.transform = "";
    }
  };

  toggleBtns.forEach((btn) => {
    if (btn) btn.addEventListener("click", () => toggleSpatialMode());
  });
  if (exitBtn) exitBtn.addEventListener("click", () => toggleSpatialMode(false));
  if (fitBtn) fitBtn.addEventListener("click", fitWorkspace);
  if (zoomInBtn) {
    zoomInBtn.addEventListener("click", () => zoomAt(1.2, viewport.clientWidth / 2, viewport.clientHeight / 2));
  }
  if (zoomOutBtn) {
    zoomOutBtn.addEventListener("click", () => zoomAt(0.82, viewport.clientWidth / 2, viewport.clientHeight / 2));
  }

  // Pan on canvas drag (without blocking clicks on buttons/links/inputs/canvas)
  viewport.addEventListener("pointerdown", (e) => {
    if (!isSpatialMode) return;
    if (e.target.closest("a, button, input, textarea, summary, details, .knowledge-graph-panel, .ascii-morph-stage")) {
      return;
    }
    isPanning = true;
    viewport.classList.add("panning");
    panStart = { x: e.clientX, y: e.clientY, camX: targetCam.x, camY: targetCam.y };
  });

  window.addEventListener("pointermove", (e) => {
    if (!isPanning || !isSpatialMode) return;
    targetCam.x = panStart.camX + (e.clientX - panStart.x);
    targetCam.y = panStart.camY + (e.clientY - panStart.y);
  });

  window.addEventListener("pointerup", () => {
    if (!isPanning) return;
    isPanning = false;
    viewport.classList.remove("panning");
  });

  // Wheel zoom around cursor
  viewport.addEventListener(
    "wheel",
    (e) => {
      if (!isSpatialMode) return;
      e.preventDefault();
      const rect = viewport.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      zoomAt(factor, cx, cy);
    },
    { passive: false }
  );

  // Minimap click-to-jump
  if (minimap) {
    const jumpFromMinimap = (e) => {
      const rect = minimap.getBoundingClientRect();
      const wx = ((e.clientX - rect.left) / rect.width) * WORLD_W;
      const wy = ((e.clientY - rect.top) / rect.height) * WORLD_H;
      const vw = viewport.clientWidth;
      const vh = viewport.clientHeight;
      targetCam.x = vw / 2 - wx * targetCam.zoom;
      targetCam.y = vh / 2 - wy * targetCam.zoom;
    };
    let mapDrag = false;
    minimap.addEventListener("pointerdown", (e) => {
      mapDrag = true;
      jumpFromMinimap(e);
    });
    window.addEventListener("pointermove", (e) => {
      if (mapDrag && isSpatialMode) jumpFromMinimap(e);
    });
    window.addEventListener("pointerup", () => {
      mapDrag = false;
    });
  }

  window.addEventListener("resize", () => {
    if (isSpatialMode) drawSpatialEdges();
  });
})();
