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

// Navbar Brand Terminal Scramble Decode Effect
const navBrand = document.getElementById("nav-brand");
const brandNameEl = document.getElementById("brand-name");
if (navBrand && brandNameEl && !reduceMotion) {
  const targetText = brandNameEl.dataset.text || brandNameEl.textContent.trim();
  const brandChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@%*+";
  let brandAnimId = 0;

  const scrambleBrand = () => {
    cancelAnimationFrame(brandAnimId);
    const start = performance.now();
    const duration = 560;

    const frame = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const locked = Math.floor(progress * targetText.length);
      let out = "";
      for (let i = 0; i < targetText.length; i++) {
        const ch = targetText[i];
        if (ch === " " || i < locked) {
          out += ch;
        } else {
          out += brandChars[(i * 7 + Math.floor(now / 30)) % brandChars.length];
        }
      }
      brandNameEl.textContent = out;
      if (progress < 1) {
        brandAnimId = requestAnimationFrame(frame);
      } else {
        brandNameEl.textContent = targetText;
      }
    };
    brandAnimId = requestAnimationFrame(frame);
  };

  scrambleBrand();
  navBrand.addEventListener("pointerenter", scrambleBrand);
}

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

// Synthesized Web Audio API Terminal Sound Engine (muted by default)
let soundEnabled = false;
let audioCtx = null;
const soundToggleBtn = document.getElementById("sound-toggle-btn");

const updateSoundUI = () => {
  if (!soundToggleBtn) return;
  soundToggleBtn.textContent = soundEnabled ? "🔊" : "🔇";
  soundToggleBtn.setAttribute("aria-pressed", String(soundEnabled));
  soundToggleBtn.title = soundEnabled ? "Mute terminal audio (:sound)" : "Enable synthesized terminal audio (:sound)";
};

try {
  soundEnabled = localStorage.getItem("nvim-sound") === "1";
} catch (_) {}
updateSoundUI();

const playTermSound = (type = "click") => {
  if (!soundEnabled || reduceMotion) return;
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return;
  try {
    if (!audioCtx) audioCtx = new AudioCtor();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === "key") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520 + Math.random() * 90, now);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);
      osc.start(now);
      osc.stop(now + 0.03);
    } else if (type === "chime") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.setValueAtTime(880, now + 0.06);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.17);
    } else if (type === "eat") {
      osc.type = "square";
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.setValueAtTime(990, now + 0.05);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.start(now);
      osc.stop(now + 0.13);
    } else if (type === "gameover") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.25);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.start(now);
      osc.stop(now + 0.27);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(740, now);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.start(now);
      osc.stop(now + 0.045);
    }
  } catch (_) {}
};

const toggleSound = (force) => {
  soundEnabled = typeof force === "boolean" ? force : !soundEnabled;
  try {
    localStorage.setItem("nvim-sound", soundEnabled ? "1" : "0");
  } catch (_) {}
  updateSoundUI();
  if (soundEnabled) playTermSound("chime");
  return soundEnabled;
};

if (soundToggleBtn) {
  soundToggleBtn.addEventListener("click", () => toggleSound());
}

// Live GitHub Profile & Repository Integration + Language Breakdown Bar
let cachedGitHub = null;
const LANG_COLORS = {
  Python: "#7aa2f7",
  JavaScript: "#e0af68",
  HTML: "#f7768e",
  CSS: "#bb9af7",
  TypeScript: "#73daca",
  Shell: "#9ece6a",
  C: "#ff9e64",
  "C++": "#ff9e64",
  Java: "#f7768e"
};

const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const formatTimeAgo = (iso) => {
  if (!iso) return "";
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return "just now";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  if (diffSec < 2592000) return `${Math.floor(diffSec / 86400)}d ago`;
  return `${Math.floor(diffSec / 2592000)}mo ago`;
};

const describeGitHubEvent = (ev) => {
  const repoFull = ev.repo?.name || "ShreyashJathar";
  const repoShort = repoFull.replace(/^ShreyashJathar\//i, "");
  const repoUrl = `https://github.com/${repoFull}`;

  if (ev.type === "PushEvent") {
    const commits = ev.payload?.commits || [];
    const count = ev.payload?.size || commits.length || 1;
    const latestMsg = commits.length ? commits[commits.length - 1].message.split("\n")[0] : "";
    return {
      badge: "PUSH",
      cls: "push",
      html: `pushed ${count} commit${count > 1 ? "s" : ""} to <a href="${repoUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(repoShort)}</a>` +
        (latestMsg ? `<small>"${escapeHtml(latestMsg)}"</small>` : ""),
      summary: `pushed ${count} commit(s) to ${repoShort}`
    };
  }
  if (ev.type === "CreateEvent") {
    const refType = ev.payload?.ref_type || "repository";
    return {
      badge: "CREATE",
      cls: "create",
      html: `created ${escapeHtml(refType)} in <a href="${repoUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(repoShort)}</a>`,
      summary: `created ${refType} in ${repoShort}`
    };
  }
  if (ev.type === "WatchEvent") {
    return {
      badge: "STAR",
      cls: "watch",
      html: `starred <a href="${repoUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(repoFull)}</a>`,
      summary: `starred ${repoFull}`
    };
  }
  if (ev.type === "ForkEvent") {
    return {
      badge: "FORK",
      cls: "create",
      html: `forked <a href="${repoUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(repoFull)}</a>`,
      summary: `forked ${repoFull}`
    };
  }
  if (ev.type === "IssuesEvent" || ev.type === "PullRequestEvent") {
    const action = ev.payload?.action || "updated";
    const kind = ev.type === "IssuesEvent" ? "issue" : "PR";
    return {
      badge: kind.toUpperCase(),
      cls: "push",
      html: `${escapeHtml(action)} ${kind} in <a href="${repoUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(repoShort)}</a>`,
      summary: `${action} ${kind} in ${repoShort}`
    };
  }
  return {
    badge: "EVENT",
    cls: "",
    html: `activity on <a href="${repoUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(repoShort)}</a>`,
    summary: `activity on ${repoShort}`
  };
};

const loadGitHubProfile = async () => {
  const username = "ShreyashJathar";
  const profileUrl = `https://api.github.com/users/${username}`;
  const reposUrl = `https://api.github.com/users/${username}/repos?sort=pushed&per_page=30`;
  const eventsUrl = `https://api.github.com/users/${username}/events/public?per_page=15`;
  const contribUrl = `https://github-contributions-api.jogruber.de/v4/${username}?y=last`;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };
  const repoHost = document.getElementById("github-repos-list");
  const langBar = document.getElementById("github-langs-bar");
  const langLegend = document.getElementById("github-langs-legend");
  const activityHost = document.getElementById("github-activity-list");
  const heatmapHost = document.getElementById("github-heatmap");
  const refreshBtn = document.getElementById("github-refresh-btn");

  if (refreshBtn) refreshBtn.textContent = "[↻ syncing…]";

  try {
    const [profileRes, reposRes, eventsRes, contribRes] = await Promise.all([
      fetch(profileUrl),
      fetch(reposUrl),
      fetch(eventsUrl).catch(() => null),
      fetch(contribUrl).catch(() => null)
    ]);
    if (!profileRes.ok || !reposRes.ok) throw new Error("GitHub API unavailable");

    const profile = await profileRes.json();
    const repos = await reposRes.json();
    const events = eventsRes && eventsRes.ok ? await eventsRes.json() : [];
    const contribData = contribRes && contribRes.ok ? await contribRes.json().catch(() => null) : null;
    const ownRepos = repos.filter((r) => !r.fork);

    // Compute language breakdown weighted by repo size
    const langWeights = {};
    ownRepos.forEach((r) => {
      if (!r.language) return;
      langWeights[r.language] = (langWeights[r.language] || 0) + Math.max(1, r.size || 1);
    });
    const totalWeight = Object.values(langWeights).reduce((a, b) => a + b, 0);
    const topLangs = Object.entries(langWeights)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, w]) => ({
        name,
        pct: totalWeight ? Math.max(1, Math.round((w / totalWeight) * 100)) : 0,
        color: LANG_COLORS[name] || "#73daca"
      }));

    const latestEvent = Array.isArray(events) && events.length ? events[0] : null;
    cachedGitHub = { profile, repos, topLangs, events, latestEvent };

    setText("github-bio", profile.bio || "Computer Science student building and learning through projects.");
    setText("github-repos", profile.public_repos ?? "—");
    setText("github-followers", profile.followers ?? "—");
    setText("github-following", profile.following ?? "—");

    if (langBar && langLegend) {
      if (topLangs.length) {
        setText("github-langs-summary", `${ownRepos.length} repos analyzed`);
        langBar.innerHTML = topLangs
          .map((l) => `<span class="github-lang-seg" style="width:${l.pct}%;background:${l.color}" title="${escapeHtml(l.name)}: ${l.pct}%"></span>`)
          .join("");
        langLegend.innerHTML = topLangs
          .map((l) => `<span class="github-lang-item"><i style="background:${l.color}"></i>${escapeHtml(l.name)} <small>${l.pct}%</small></span>`)
          .join("");
      } else {
        setText("github-langs-summary", "Code");
      }
    }

    // Render 24-week contribution heatmap (168 days)
    if (heatmapHost) {
      const daysCount = 168;
      const dayMap = new Map();
      let totalContrib = 0;

      if (contribData && Array.isArray(contribData.contributions)) {
        contribData.contributions.slice(-daysCount).forEach((d) => {
          dayMap.set(d.date, d.count || 0);
          totalContrib += d.count || 0;
        });
      } else {
        // Fallback: aggregate from official GitHub public events + repo push dates
        (Array.isArray(events) ? events : []).forEach((ev) => {
          const day = (ev.created_at || "").slice(0, 10);
          if (!day) return;
          const weight = ev.type === "PushEvent" ? Math.max(1, ev.payload?.size || 1) : 1;
          dayMap.set(day, (dayMap.get(day) || 0) + weight);
        });
        repos.forEach((r) => {
          const day = (r.pushed_at || "").slice(0, 10);
          if (day) dayMap.set(day, (dayMap.get(day) || 0) + 1);
        });
        totalContrib = Array.from(dayMap.values()).reduce((a, b) => a + b, 0);
      }

      const cells = [];
      const today = new Date();
      for (let i = daysCount - 1; i >= 0; i--) {
        const dt = new Date(today);
        dt.setDate(today.getDate() - i);
        const key = dt.toISOString().slice(0, 10);
        const count = dayMap.get(key) || 0;
        const lvl = count === 0 ? 0 : count <= 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4;
        cells.push(`<span class="cell lvl-${lvl}" title="${key}: ${count} contribution${count === 1 ? "" : "s"}"></span>`);
      }
      heatmapHost.innerHTML = cells.join("");
      setText(
        "github-contrib-total",
        contribData?.total?.lastYear != null
          ? `${contribData.total.lastYear} contributions in the last year`
          : `${totalContrib} recent tracked activities`
      );
    }

    // Render Live Activity Feed
    if (activityHost) {
      if (Array.isArray(events) && events.length) {
        const lastAgo = formatTimeAgo(events[0].created_at);
        setText("github-last-active", `Active ${lastAgo}`);
        activityHost.innerHTML = events
          .slice(0, 6)
          .map((ev) => {
            const info = describeGitHubEvent(ev);
            return `<div class="github-event-item"><span class="event-badge ${info.cls}">${info.badge}</span><div class="event-desc">${info.html}</div><span class="event-time">${formatTimeAgo(ev.created_at)}</span></div>`;
          })
          .join("");
      } else {
        const latestRepo = ownRepos[0];
        setText("github-last-active", latestRepo ? `Last push ${formatTimeAgo(latestRepo.pushed_at)}` : "Synced");
        activityHost.innerHTML = latestRepo
          ? `<div class="github-event-item"><span class="event-badge push">PUSH</span><div class="event-desc">latest activity in <a href="${latestRepo.html_url}" target="_blank" rel="noopener noreferrer">${escapeHtml(latestRepo.name)}</a></div><span class="event-time">${formatTimeAgo(latestRepo.pushed_at)}</span></div>`
          : `<div class="github-empty">No recent public events found.</div>`;
      }
    }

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
      const topRepos = ownRepos.slice(0, 4);
      repoHost.innerHTML = topRepos.length
        ? topRepos
            .map(
              (repo) => `<article class="github-repo"><h4><a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">${escapeHtml(repo.name)}</a></h4><p>${escapeHtml(repo.description || "Public project repository.")}</p><div class="github-repo-meta"><span class="github-language"><i class="github-language-dot" style="background:${LANG_COLORS[repo.language] || "#73daca"}"></i>${escapeHtml(repo.language || "Code")}</span><span>★ ${repo.stargazers_count}</span><span>⑂ ${repo.forks_count}</span><span>↻ ${formatTimeAgo(repo.pushed_at)}</span></div></article>`
            )
            .join("")
        : `<div class="github-empty">No public repositories found yet. <a href="https://github.com/${username}">Visit GitHub</a></div>`;
    }
  } catch (error) {
    setText("github-bio", "Explore my public projects and code on GitHub.");
    setText("github-langs-summary", "Unavailable offline");
    setText("github-contrib-total", "Unavailable offline");
    setText("github-last-active", "Offline");
    if (repoHost) {
      repoHost.innerHTML = `<div class="github-empty">Live GitHub data couldn't load right now. <a href="https://github.com/${username}" target="_blank" rel="noopener noreferrer">Open GitHub profile ↗</a></div>`;
    }
    if (activityHost) {
      activityHost.innerHTML = `<div class="github-empty">Live activity feed unavailable right now.</div>`;
    }
  } finally {
    if (refreshBtn) refreshBtn.textContent = "[↻ sync]";
  }
};

loadGitHubProfile();
const githubRefreshBtn = document.getElementById("github-refresh-btn");
if (githubRefreshBtn) {
  githubRefreshBtn.addEventListener("click", () => {
    playTermSound("key");
    loadGitHubProfile();
  });
}
setInterval(() => {
  if (!document.hidden) loadGitHubProfile();
}, 90000);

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
  if (links && toggle) {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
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
  if (typeof stopSnakeGame === "function") stopSnakeGame(true);
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  setVimMode("NORMAL");
};

// Matrix Rain Fullscreen Easter Egg
let matrixActive = false;
let matrixRaf = 0;
const matrixCanvas = document.getElementById("matrix-rain-bg");

const toggleMatrixRain = (force) => {
  if (!matrixCanvas) return false;
  const next = typeof force === "boolean" ? force : !matrixActive;
  matrixActive = next;
  matrixCanvas.hidden = !matrixActive;

  if (matrixActive) {
    const mctx = matrixCanvas.getContext("2d");
    const chars = "01アイウエオカキクケコサシスセソタチツテトSHREYASH<>/{}[]";
    let cols = 0;
    let drops = [];
    const fontSize = 14;

    const setup = () => {
      matrixCanvas.width = window.innerWidth;
      matrixCanvas.height = window.innerHeight;
      cols = Math.ceil(matrixCanvas.width / fontSize);
      drops = Array.from({ length: cols }, () => Math.floor(Math.random() * -30));
    };
    setup();
    window.addEventListener("resize", setup);

    let lastStep = 0;
    const drawMatrix = (now) => {
      if (!matrixActive) return;
      if (now - lastStep > 45) {
        lastStep = now;
        const colors = getThemeColors();
        mctx.fillStyle = "rgba(8, 11, 18, 0.14)";
        mctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
        mctx.font = `${fontSize}px "JetBrains Mono", monospace`;

        for (let i = 0; i < drops.length; i++) {
          const ch = chars[Math.floor(Math.random() * chars.length)];
          mctx.fillStyle = i % 5 === 0 ? colors.accent2 : "#4ade80";
          mctx.fillText(ch, i * fontSize, drops[i] * fontSize);
          if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      }
      matrixRaf = requestAnimationFrame(drawMatrix);
    };
    matrixRaf = requestAnimationFrame(drawMatrix);
  } else if (matrixRaf) {
    cancelAnimationFrame(matrixRaf);
  }
  return matrixActive;
};

// Playable Retro ASCII Snake Game inside :terminal
const snakeStage = document.getElementById("snake-stage");
const snakeBoard = document.getElementById("snake-board");
const snakeScoreEl = document.getElementById("snake-score");
const snakeBestEl = document.getElementById("snake-best");
const snakeExitBtn = document.getElementById("snake-exit-btn");

let snakeRunning = false;
let snakeTimer = 0;
let snakeDir = { x: 1, y: 0 };
let snakeNextDir = { x: 1, y: 0 };
let snakeCells = [];
let snakeFood = { x: 10, y: 5 };
let snakeScore = 0;
let snakeBest = 0;
try {
  snakeBest = Number(localStorage.getItem("nvim-snake-best") || 0);
} catch (_) {}

const SW = 22;
const SH = 11;

const renderSnakeBoard = (gameOver = false) => {
  if (!snakeBoard) return;
  let out = "┌" + "─".repeat(SW) + "┐\n";
  for (let y = 0; y < SH; y++) {
    let row = "│";
    for (let x = 0; x < SW; x++) {
      const isHead = snakeCells[0] && snakeCells[0].x === x && snakeCells[0].y === y;
      const isBody = !isHead && snakeCells.some((c) => c.x === x && c.y === y);
      const isFood = snakeFood.x === x && snakeFood.y === y;
      row += isHead ? "@" : isBody ? "o" : isFood ? "*" : " ";
    }
    out += row + "│\n";
  }
  out += "└" + "─".repeat(SW) + "┘";
  if (gameOver) out += "\nGAME OVER — press any arrow/WASD or tap ▲▼◀▶ to restart";
  snakeBoard.textContent = out;
  if (snakeScoreEl) snakeScoreEl.textContent = String(snakeScore);
  if (snakeBestEl) snakeBestEl.textContent = String(snakeBest);
};

const spawnSnakeFood = () => {
  let fx = 0;
  let fy = 0;
  do {
    fx = Math.floor(Math.random() * SW);
    fy = Math.floor(Math.random() * SH);
  } while (snakeCells.some((c) => c.x === fx && c.y === fy));
  snakeFood = { x: fx, y: fy };
};

const stepSnake = () => {
  if (!snakeRunning) return;
  snakeDir = snakeNextDir;
  const head = { x: snakeCells[0].x + snakeDir.x, y: snakeCells[0].y + snakeDir.y };

  if (
    head.x < 0 ||
    head.x >= SW ||
    head.y < 0 ||
    head.y >= SH ||
    snakeCells.some((c) => c.x === head.x && c.y === head.y)
  ) {
    snakeRunning = false;
    clearInterval(snakeTimer);
    playTermSound("gameover");
    renderSnakeBoard(true);
    return;
  }

  snakeCells.unshift(head);
  if (head.x === snakeFood.x && head.y === snakeFood.y) {
    snakeScore += 10;
    if (snakeScore > snakeBest) {
      snakeBest = snakeScore;
      try {
        localStorage.setItem("nvim-snake-best", String(snakeBest));
      } catch (_) {}
    }
    playTermSound("eat");
    spawnSnakeFood();
  } else {
    snakeCells.pop();
  }
  renderSnakeBoard(false);
};

const startSnakeGame = () => {
  if (!snakeStage || !termOutput) return;
  clearInterval(snakeTimer);
  snakeCells = [
    { x: 6, y: 5 },
    { x: 5, y: 5 },
    { x: 4, y: 5 }
  ];
  snakeDir = { x: 1, y: 0 };
  snakeNextDir = { x: 1, y: 0 };
  snakeScore = 0;
  spawnSnakeFood();
  snakeRunning = true;
  termOutput.hidden = true;
  snakeStage.hidden = false;
  renderSnakeBoard(false);
  snakeTimer = setInterval(stepSnake, 135);
};

const stopSnakeGame = (silent = false) => {
  clearInterval(snakeTimer);
  const wasVisible = snakeStage && !snakeStage.hidden;
  snakeRunning = false;
  if (snakeStage) snakeStage.hidden = true;
  if (termOutput) termOutput.hidden = false;
  if (!silent && wasVisible) {
    printTerm(`<span class="t-val">snake.sh</span> exited (score: <span class="t-cmd">${snakeScore}</span>, best: ${snakeBest})`);
  }
};

const setSnakeDirection = (dir) => {
  if (!snakeStage || snakeStage.hidden) return;
  if (!snakeRunning) {
    startSnakeGame();
    return;
  }
  if (dir === "up" && snakeDir.y !== 1) snakeNextDir = { x: 0, y: -1 };
  else if (dir === "down" && snakeDir.y !== -1) snakeNextDir = { x: 0, y: 1 };
  else if (dir === "left" && snakeDir.x !== 1) snakeNextDir = { x: -1, y: 0 };
  else if (dir === "right" && snakeDir.x !== -1) snakeNextDir = { x: 1, y: 0 };
  playTermSound("key");
};

if (snakeExitBtn) {
  snakeExitBtn.addEventListener("click", () => {
    stopSnakeGame(false);
    if (termInput) termInput.focus();
  });
}

document.querySelectorAll(".snake-dpad button[data-dir]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const dir = btn.getAttribute("data-dir");
    if (dir) setSnakeDirection(dir);
  });
});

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

  if (snakeStage && !snakeStage.hidden) stopSnakeGame(true);
  playTermSound("key");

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
          `  <span class="t-cmd">github</span>          Show live GitHub stats &amp; languages\n` +
          `  <span class="t-cmd">contact</span>         Show email &amp; social links\n` +
          `  <span class="t-cmd">open &lt;sec&gt;</span>      Jump to home|about|skills|projects|github|journey|contact\n` +
          `  <span class="t-cmd">theme [name]</span>    Cycle or set theme (tokyonight|gruvbox|catppuccin|matrix)\n` +
          `  <span class="t-cmd">dither</span>          Replay Bayer 4x4 pixel dither reveal\n` +
          `  <span class="t-cmd">morph</span>           Morph Hero ASCII particle shape\n` +
          `  <span class="t-cmd">canvas</span>          Toggle Spatial / Infinite Canvas navigation\n` +
          `  <span class="t-cmd">snake</span>           Play retro ASCII Snake inside terminal\n` +
          `  <span class="t-cmd">matrix</span>          Toggle fullscreen Matrix digital rain\n` +
          `  <span class="t-cmd">sound [on|off]</span>  Toggle synthesized terminal audio\n` +
          `  <span class="t-cmd">banner</span>          Print ASCII identity banner\n` +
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
        const langsStr = (cachedGitHub.topLangs || []).map((l) => `${l.name} (${l.pct}%)`).join(" · ");
        const latestStr = cachedGitHub.latestEvent
          ? `${describeGitHubEvent(cachedGitHub.latestEvent).summary} (${formatTimeAgo(cachedGitHub.latestEvent.created_at)})`
          : "";
        printTerm(
          `<span class="t-key">GitHub:</span>    <a href="${p.html_url}" target="_blank" rel="noopener noreferrer">@${p.login}</a>\n` +
            `<span class="t-key">Repos:</span>     ${p.public_repos} public\n` +
            `<span class="t-key">Followers:</span> ${p.followers} · <span class="t-key">Following:</span> ${p.following}` +
            (langsStr ? `\n<span class="t-key">Languages:</span> ${langsStr}` : "") +
            (latestStr ? `\n<span class="t-key">Latest:</span>    ${escapeHtml(latestStr)}` : "")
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
        playTermSound("chime");
        printTerm(`<span class="t-val">ascii-morph</span> -> <span class="t-cmd">${nextShape}</span>`);
      }
      break;

    case "canvas":
    case "spatial":
      closeTerminal();
      if (typeof toggleSpatialMode === "function") toggleSpatialMode();
      break;

    case "snake":
      startSnakeGame();
      break;

    case "matrix": {
      const state = arg === "on" ? toggleMatrixRain(true) : arg === "off" ? toggleMatrixRain(false) : toggleMatrixRain();
      playTermSound("chime");
      printTerm(`<span class="t-val">matrix-rain</span> ${state ? "<span class='t-cmd'>ENABLED</span>" : "disabled"}`);
      break;
    }

    case "sound": {
      const s = arg === "on" ? toggleSound(true) : arg === "off" ? toggleSound(false) : toggleSound();
      printTerm(`<span class="t-val">audio</span> ${s ? "<span class='t-cmd'>ON 🔊</span>" : "MUTED 🔇"}`);
      break;
    }

    case "banner":
      printTerm(
        `<span class="t-val">╔══════════════════════════════════════╗\n` +
          `║  SHREYASH JATHAR · shreyashjathar.com ║\n` +
          `║  B.Sc. CS · Full-Stack &amp; Automation   ║\n` +
          `╚══════════════════════════════════════╝</span>`
      );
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
    if (snakeStage && !snakeStage.hidden) {
      e.preventDefault();
      stopSnakeGame(false);
      if (termInput) termInput.focus();
      return;
    }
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

  if (modal && !modal.hidden && snakeStage && !snakeStage.hidden) {
    const k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") { e.preventDefault(); setSnakeDirection("up"); return; }
    if (k === "arrowdown" || k === "s") { e.preventDefault(); setSnakeDirection("down"); return; }
    if (k === "arrowleft" || k === "a") { e.preventDefault(); setSnakeDirection("left"); return; }
    if (k === "arrowright" || k === "d") { e.preventDefault(); setSnakeDirection("right"); return; }
    if (k === "q") { e.preventDefault(); stopSnakeGame(false); if (termInput) termInput.focus(); return; }
  }

  if (!typingInForm && e.key === ":" && modal && modal.hidden) {
    e.preventDefault();
    openTerminal();
  }
});

// Direct-Send Contact Form via FormSubmit AJAX (no mailto redirect)
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = document.getElementById("contact-name")?.value.trim() || "";
    const email = document.getElementById("contact-email")?.value.trim() || "";
    const subject = document.getElementById("contact-subject")?.value.trim() || "Portfolio contact";
    const message = document.getElementById("contact-message")?.value.trim() || "";
    const honey = contactForm.querySelector('input[name="_honey"]')?.value || "";
    const submitBtn = document.getElementById("contact-submit-btn");
    const note = document.getElementById("contact-form-note");

    if (honey) return; // Honeypot spam trap

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = "[..] transmitting <span>...</span>";
    }
    if (note) {
      note.className = "form-note";
      note.textContent = "Sending message directly to shreyashjathar1@gmail.com…";
    }

    try {
      const response = await fetch("https://formsubmit.co/ajax/shreyashjathar1@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          _subject: `[shreyashjathar.com] ${subject}`,
          message,
          _template: "table"
        })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === "false") {
        throw new Error(data.message || "Delivery failed");
      }

      playTermSound("chime");
      if (note) {
        note.className = "form-note is-success";
        note.textContent = "[✓] 200 OK — Message sent! Thank you for reaching out.";
      }
      contactForm.reset();
    } catch (err) {
      const mailtoFallback = `mailto:shreyashjathar1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
      if (note) {
        note.className = "form-note is-error";
        note.innerHTML = `[!] Could not send directly right now. <a href="${mailtoFallback}">Click here to send via your email app ↗</a>`;
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = "./send-message.sh <span>↗</span>";
      }
    }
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

  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    },
    { passive: true }
  );
  window.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches && e.touches[0]) {
        pointer.x = e.touches[0].clientX;
        pointer.y = e.touches[0].clientY;
        pointer.active = true;
      }
    },
    { passive: true }
  );
  window.addEventListener("touchend", () => {
    setTimeout(() => {
      pointer.active = false;
    }, 600);
  });
  document.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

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
      const padX = w < 460 ? 38 : 24;
      const padY = 26;
      n.ax = Math.max(padX, Math.min(w - padX, n.rx * w));
      n.ay = Math.max(padY, Math.min(h - padY - 12, n.ry * h));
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
      hovered = hit;
      dragged = hit;
      dragStartPos = pos;
      canvas.classList.add("dragging");
      if (statusEl) {
        const deg = getNeighbors(hit.id).size - 1;
        statusEl.textContent = `${hit.label} · ${deg} links`;
      }
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch (_) {}
    } else {
      hovered = null;
      if (statusEl) statusEl.textContent = "hover / drag node";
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
      const fontSize = w < 460 ? 9.5 : 11;
      ctx.font = `${isCenter || n.group === "hub" ? "700" : "500"} ${fontSize}px "JetBrains Mono", monospace`;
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

  const W = 220;
  const H = 190;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const GLYPHS = ["@", "#", "%", "*", "+", ":", "1", "0", "=", "-", "."];
  const PORTRAIT_POINTS = [[98, 2, 8, 0], [102, 2, 4, 0], [106, 2, 3, 1], [110, 2, 1, 0], [114, 2, 0, 0], [118, 2, 1, 0], [122, 2, 0, 0], [126, 2, 1, 2], [130, 2, 4, 1], [134, 2, 4, 0], [90, 6, 4, 0], [94, 6, 3, 1], [98, 6, 1, 0], [102, 6, 0, 0], [106, 6, 1, 0], [110, 6, 0, 0], [114, 6, 1, 0], [118, 6, 0, 0], [122, 6, 1, 0], [126, 6, 0, 0], [130, 6, 1, 0], [134, 6, 0, 0], [138, 6, 2, 2], [142, 6, 8, 0], [86, 10, 4, 0], [90, 10, 2, 2], [94, 10, 1, 0], [98, 10, 0, 0], [102, 10, 1, 2], [106, 10, 0, 0], [110, 10, 1, 0], [114, 10, 0, 0], [118, 10, 1, 0], [122, 10, 0, 0], [126, 10, 1, 0], [130, 10, 0, 0], [134, 10, 1, 0], [138, 10, 0, 0], [142, 10, 1, 0], [146, 10, 8, 0], [86, 14, 0, 0], [90, 14, 1, 0], [94, 14, 1, 2], [98, 14, 6, 1], [102, 14, 1, 2], [106, 14, 1, 0], [110, 14, 0, 0], [114, 14, 1, 0], [118, 14, 0, 0], [122, 14, 1, 0], [126, 14, 0, 0], [130, 14, 1, 0], [134, 14, 0, 0], [138, 14, 1, 0], [142, 14, 0, 0], [146, 14, 1, 0], [82, 18, 4, 1], [86, 18, 1, 0], [90, 18, 0, 0], [94, 18, 6, 1], [98, 18, 1, 2], [102, 18, 1, 0], [106, 18, 0, 0], [110, 18, 1, 0], [114, 18, 0, 0], [118, 18, 1, 0], [122, 18, 0, 0], [126, 18, 1, 0], [130, 18, 0, 0], [134, 18, 1, 0], [138, 18, 0, 0], [142, 18, 1, 0], [146, 18, 0, 0], [150, 18, 4, 0], [78, 22, 8, 0], [82, 22, 1, 0], [86, 22, 0, 0], [90, 22, 1, 0], [94, 22, 1, 2], [98, 22, 1, 0], [102, 22, 0, 0], [106, 22, 1, 0], [110, 22, 0, 0], [114, 22, 1, 0], [118, 22, 0, 0], [122, 22, 1, 0], [126, 22, 0, 0], [130, 22, 1, 0], [134, 22, 0, 0], [138, 22, 1, 0], [142, 22, 0, 0], [146, 22, 1, 0], [150, 22, 0, 0], [154, 22, 4, 0], [78, 26, 5, 1], [82, 26, 0, 0], [86, 26, 1, 0], [90, 26, 0, 0], [94, 26, 1, 0], [98, 26, 2, 2], [102, 26, 1, 0], [106, 26, 0, 0], [110, 26, 1, 0], [114, 26, 0, 0], [118, 26, 6, 1], [122, 26, 3, 1], [126, 26, 6, 1], [130, 26, 3, 1], [134, 26, 6, 1], [138, 26, 1, 2], [142, 26, 1, 0], [146, 26, 0, 0], [150, 26, 1, 0], [154, 26, 0, 0], [78, 30, 2, 2], [82, 30, 1, 0], [86, 30, 2, 2], [90, 30, 6, 1], [94, 30, 8, 0], [98, 30, 4, 0], [102, 30, 8, 0], [106, 30, 4, 0], [110, 30, 8, 0], [114, 30, 4, 0], [118, 30, 8, 0], [122, 30, 5, 1], [126, 30, 4, 1], [130, 30, 5, 1], [134, 30, 4, 1], [138, 30, 5, 1], [142, 30, 4, 1], [146, 30, 1, 0], [150, 30, 0, 0], [154, 30, 1, 0], [158, 30, 8, 0], [74, 34, 8, 0], [78, 34, 1, 0], [82, 34, 0, 0], [86, 34, 5, 1], [90, 34, 8, 0], [94, 34, 4, 0], [98, 34, 8, 0], [102, 34, 5, 1], [106, 34, 8, 0], [110, 34, 5, 1], [114, 34, 3, 1], [118, 34, 6, 1], [122, 34, 3, 1], [126, 34, 6, 1], [130, 34, 3, 1], [134, 34, 6, 1], [138, 34, 4, 1], [142, 34, 4, 0], [146, 34, 4, 1], [150, 34, 1, 0], [154, 34, 0, 0], [74, 38, 4, 0], [78, 38, 0, 0], [82, 38, 1, 0], [86, 38, 8, 0], [90, 38, 4, 0], [98, 38, 4, 0], [102, 38, 8, 0], [106, 38, 4, 0], [110, 38, 4, 1], [114, 38, 6, 1], [118, 38, 3, 1], [122, 38, 6, 1], [126, 38, 3, 1], [130, 38, 6, 1], [134, 38, 3, 1], [138, 38, 6, 1], [142, 38, 4, 1], [146, 38, 5, 1], [150, 38, 0, 0], [154, 38, 1, 0], [74, 42, 8, 0], [78, 42, 1, 0], [82, 42, 2, 2], [86, 42, 4, 0], [90, 42, 8, 0], [94, 42, 4, 0], [98, 42, 8, 0], [102, 42, 4, 0], [106, 42, 8, 0], [110, 42, 4, 0], [114, 42, 4, 1], [118, 42, 5, 1], [122, 42, 4, 1], [126, 42, 4, 0], [130, 42, 8, 0], [134, 42, 5, 1], [138, 42, 4, 1], [142, 42, 5, 1], [146, 42, 8, 0], [150, 42, 1, 0], [154, 42, 0, 0], [74, 46, 4, 0], [78, 46, 0, 0], [82, 46, 6, 1], [86, 46, 8, 0], [90, 46, 5, 1], [94, 46, 3, 1], [98, 46, 2, 2], [102, 46, 0, 0], [106, 46, 6, 1], [110, 46, 4, 1], [114, 46, 5, 1], [118, 46, 4, 1], [122, 46, 4, 0], [126, 46, 4, 1], [130, 46, 6, 1], [134, 46, 2, 2], [138, 46, 2, 2], [142, 46, 3, 1], [146, 46, 4, 0], [150, 46, 0, 0], [154, 46, 1, 0], [74, 50, 8, 0], [78, 50, 1, 0], [82, 50, 3, 1], [86, 50, 4, 0], [90, 50, 4, 1], [94, 50, 4, 0], [98, 50, 4, 1], [102, 50, 2, 2], [106, 50, 2, 2], [110, 50, 5, 1], [114, 50, 8, 0], [118, 50, 4, 0], [122, 50, 4, 1], [126, 50, 6, 1], [130, 50, 0, 0], [134, 50, 2, 2], [138, 50, 2, 2], [142, 50, 2, 2], [146, 50, 4, 1], [150, 50, 1, 0], [154, 50, 0, 0], [78, 54, 0, 0], [82, 54, 2, 2], [86, 54, 8, 0], [90, 54, 5, 1], [94, 54, 3, 1], [98, 54, 1, 0], [102, 54, 0, 0], [106, 54, 1, 0], [110, 54, 3, 1], [114, 54, 4, 0], [118, 54, 3, 1], [122, 54, 5, 1], [126, 54, 0, 0], [130, 54, 1, 0], [134, 54, 0, 0], [138, 54, 5, 1], [142, 54, 8, 0], [146, 54, 5, 1], [150, 54, 0, 0], [154, 54, 6, 1], [74, 58, 8, 0], [78, 58, 1, 0], [82, 58, 2, 2], [86, 58, 4, 0], [90, 58, 10, 1], [94, 58, 5, 1], [98, 58, 3, 1], [102, 58, 1, 0], [106, 58, 0, 0], [110, 58, 6, 1], [114, 58, 8, 0], [118, 58, 6, 1], [122, 58, 2, 2], [126, 58, 1, 0], [130, 58, 0, 0], [134, 58, 1, 0], [138, 58, 2, 2], [142, 58, 6, 1], [146, 58, 8, 0], [150, 58, 1, 0], [154, 58, 8, 0], [70, 62, 8, 2], [74, 62, 6, 1], [78, 62, 4, 1], [82, 62, 6, 1], [86, 62, 8, 0], [90, 62, 4, 0], [94, 62, 8, 0], [98, 62, 4, 0], [102, 62, 3, 1], [106, 62, 6, 1], [110, 62, 8, 0], [114, 62, 4, 0], [118, 62, 3, 1], [122, 62, 6, 1], [126, 62, 0, 0], [130, 62, 1, 0], [134, 62, 3, 1], [138, 62, 5, 1], [142, 62, 4, 1], [146, 62, 5, 1], [150, 62, 0, 0], [154, 62, 5, 1], [158, 62, 8, 0], [70, 66, 5, 1], [74, 66, 4, 1], [78, 66, 4, 0], [82, 66, 4, 1], [86, 66, 4, 0], [90, 66, 8, 0], [94, 66, 4, 2], [98, 66, 8, 0], [102, 66, 4, 0], [106, 66, 8, 0], [110, 66, 4, 0], [114, 66, 8, 0], [118, 66, 2, 2], [122, 66, 3, 1], [126, 66, 5, 1], [130, 66, 3, 1], [134, 66, 6, 1], [138, 66, 3, 1], [142, 66, 5, 1], [146, 66, 3, 1], [150, 66, 6, 1], [154, 66, 2, 2], [158, 66, 6, 1], [70, 70, 4, 1], [74, 70, 6, 1], [78, 70, 0, 0], [82, 70, 4, 0], [86, 70, 8, 0], [90, 70, 4, 0], [94, 70, 8, 2], [98, 70, 4, 0], [102, 70, 4, 1], [106, 70, 5, 1], [110, 70, 8, 0], [114, 70, 4, 0], [118, 70, 3, 1], [122, 70, 6, 1], [126, 70, 3, 1], [130, 70, 6, 1], [134, 70, 3, 1], [138, 70, 5, 1], [142, 70, 8, 0], [146, 70, 5, 1], [150, 70, 3, 1], [154, 70, 6, 1], [158, 70, 4, 1], [70, 74, 4, 0], [74, 74, 3, 1], [78, 74, 1, 0], [82, 74, 4, 1], [86, 74, 4, 0], [90, 74, 10, 1], [94, 74, 4, 0], [98, 74, 8, 0], [102, 74, 6, 1], [106, 74, 4, 1], [110, 74, 5, 1], [114, 74, 8, 0], [118, 74, 5, 1], [122, 74, 4, 1], [126, 74, 5, 1], [130, 74, 3, 1], [134, 74, 6, 1], [138, 74, 4, 1], [142, 74, 4, 0], [146, 74, 3, 1], [150, 74, 1, 0], [154, 74, 2, 2], [158, 74, 4, 0], [74, 78, 5, 1], [78, 78, 2, 2], [82, 78, 6, 1], [86, 78, 8, 0], [90, 78, 5, 1], [94, 78, 8, 0], [98, 78, 4, 2], [102, 78, 8, 0], [106, 78, 4, 0], [110, 78, 4, 1], [114, 78, 5, 1], [118, 78, 3, 1], [122, 78, 6, 1], [126, 78, 3, 1], [130, 78, 6, 1], [134, 78, 4, 1], [138, 78, 5, 1], [142, 78, 4, 1], [146, 78, 6, 1], [150, 78, 0, 0], [154, 78, 2, 2], [158, 78, 8, 0], [74, 82, 8, 0], [78, 82, 6, 1], [82, 82, 4, 1], [86, 82, 4, 2], [90, 82, 10, 1], [94, 82, 4, 0], [98, 82, 8, 0], [102, 82, 5, 1], [106, 82, 4, 1], [110, 82, 6, 1], [114, 82, 0, 0], [118, 82, 2, 2], [122, 82, 0, 0], [126, 82, 2, 2], [130, 82, 3, 1], [134, 82, 5, 1], [138, 82, 4, 1], [142, 82, 5, 1], [146, 82, 2, 2], [150, 82, 2, 2], [154, 82, 4, 1], [78, 86, 8, 2], [82, 86, 5, 1], [86, 86, 4, 1], [90, 86, 5, 1], [94, 86, 8, 0], [98, 86, 6, 1], [102, 86, 0, 0], [106, 86, 6, 1], [110, 86, 4, 1], [114, 86, 6, 1], [118, 86, 3, 1], [122, 86, 6, 1], [126, 86, 2, 2], [130, 86, 2, 2], [134, 86, 4, 1], [138, 86, 5, 1], [142, 86, 3, 1], [146, 86, 2, 2], [150, 86, 3, 1], [154, 86, 4, 0], [86, 90, 4, 2], [90, 90, 4, 1], [94, 90, 4, 0], [98, 90, 3, 1], [102, 90, 1, 0], [106, 90, 3, 1], [110, 90, 6, 1], [114, 90, 3, 1], [118, 90, 2, 2], [122, 90, 2, 2], [126, 90, 1, 0], [130, 90, 0, 0], [134, 90, 6, 1], [138, 90, 3, 1], [142, 90, 6, 1], [146, 90, 8, 2], [150, 90, 4, 0], [86, 94, 8, 2], [90, 94, 5, 1], [94, 94, 4, 1], [98, 94, 5, 1], [102, 94, 8, 0], [106, 94, 4, 0], [110, 94, 8, 0], [114, 94, 5, 1], [118, 94, 4, 1], [122, 94, 5, 1], [126, 94, 3, 1], [130, 94, 6, 1], [134, 94, 3, 1], [138, 94, 2, 2], [142, 94, 8, 0], [86, 98, 4, 0], [90, 98, 4, 1], [94, 98, 5, 1], [98, 98, 4, 1], [102, 98, 5, 1], [106, 98, 4, 1], [110, 98, 5, 1], [114, 98, 3, 1], [118, 98, 6, 1], [122, 98, 4, 1], [126, 98, 5, 1], [130, 98, 3, 1], [134, 98, 6, 1], [138, 98, 3, 1], [86, 102, 8, 0], [90, 102, 6, 1], [94, 102, 4, 1], [98, 102, 4, 0], [102, 102, 8, 0], [106, 102, 4, 0], [110, 102, 4, 1], [114, 102, 6, 1], [118, 102, 3, 1], [122, 102, 6, 1], [126, 102, 3, 1], [130, 102, 6, 1], [134, 102, 2, 2], [138, 102, 4, 0], [86, 106, 4, 0], [90, 106, 4, 1], [94, 106, 5, 1], [98, 106, 4, 1], [102, 106, 4, 0], [106, 106, 8, 0], [110, 106, 4, 0], [114, 106, 4, 1], [118, 106, 6, 1], [122, 106, 3, 1], [126, 106, 5, 1], [130, 106, 3, 1], [134, 106, 6, 1], [82, 110, 4, 2], [86, 110, 3, 1], [90, 110, 4, 0], [94, 110, 4, 1], [98, 110, 6, 1], [102, 110, 3, 1], [106, 110, 6, 1], [110, 110, 3, 1], [114, 110, 5, 1], [118, 110, 4, 1], [122, 110, 6, 1], [126, 110, 3, 1], [130, 110, 6, 1], [134, 110, 2, 2], [138, 110, 4, 0], [82, 114, 2, 2], [86, 114, 6, 1], [90, 114, 8, 0], [94, 114, 4, 0], [98, 114, 8, 0], [102, 114, 5, 1], [106, 114, 3, 1], [110, 114, 6, 1], [114, 114, 2, 2], [118, 114, 6, 1], [122, 114, 3, 1], [126, 114, 6, 1], [130, 114, 4, 1], [134, 114, 6, 1], [138, 114, 0, 0], [142, 114, 4, 0], [78, 118, 8, 0], [82, 118, 1, 0], [86, 118, 3, 1], [90, 118, 4, 0], [94, 118, 10, 1], [98, 118, 4, 2], [102, 118, 8, 0], [106, 118, 4, 0], [110, 118, 4, 1], [114, 118, 6, 1], [118, 118, 3, 1], [122, 118, 5, 1], [126, 118, 4, 1], [130, 118, 4, 0], [134, 118, 3, 1], [138, 118, 1, 0], [142, 118, 8, 0], [78, 122, 4, 0], [82, 122, 0, 0], [86, 122, 2, 2], [90, 122, 8, 0], [94, 122, 5, 1], [98, 122, 10, 1], [102, 122, 5, 1], [106, 122, 8, 0], [110, 122, 5, 1], [114, 122, 3, 1], [118, 122, 5, 1], [122, 122, 4, 1], [126, 122, 5, 1], [130, 122, 8, 0], [134, 122, 2, 2], [138, 122, 0, 0], [142, 122, 4, 0], [78, 126, 4, 1], [82, 126, 1, 0], [86, 126, 0, 0], [90, 126, 4, 0], [94, 126, 8, 0], [98, 126, 4, 2], [102, 126, 8, 0], [106, 126, 4, 0], [110, 126, 3, 1], [114, 126, 6, 1], [118, 126, 4, 1], [122, 126, 5, 1], [126, 126, 3, 1], [130, 126, 6, 1], [134, 126, 1, 2], [138, 126, 1, 0], [142, 126, 8, 0], [150, 126, 8, 2], [78, 130, 4, 0], [82, 130, 0, 0], [86, 130, 1, 0], [90, 130, 4, 1], [94, 130, 4, 0], [98, 130, 8, 0], [102, 130, 4, 0], [106, 130, 8, 0], [110, 130, 5, 1], [114, 130, 3, 1], [118, 130, 6, 1], [122, 130, 3, 1], [126, 130, 6, 1], [130, 130, 3, 1], [134, 130, 1, 2], [138, 130, 0, 0], [142, 130, 4, 0], [150, 130, 4, 2], [154, 130, 8, 2], [158, 130, 4, 2], [162, 130, 8, 2], [74, 134, 4, 0], [78, 134, 8, 0], [82, 134, 1, 0], [86, 134, 0, 0], [90, 134, 2, 2], [94, 134, 4, 1], [98, 134, 4, 0], [102, 134, 10, 1], [106, 134, 5, 1], [110, 134, 4, 1], [114, 134, 6, 1], [118, 134, 3, 1], [122, 134, 6, 1], [126, 134, 3, 1], [130, 134, 6, 1], [134, 134, 2, 2], [138, 134, 1, 0], [142, 134, 8, 0], [150, 134, 8, 2], [154, 134, 5, 1], [158, 134, 10, 1], [162, 134, 5, 1], [166, 134, 8, 2], [170, 134, 4, 2], [54, 138, 4, 2], [70, 138, 4, 2], [74, 138, 8, 0], [78, 138, 4, 0], [82, 138, 0, 0], [86, 138, 2, 2], [90, 138, 2, 2], [94, 138, 6, 1], [98, 138, 4, 1], [102, 138, 5, 1], [106, 138, 4, 1], [110, 138, 5, 1], [114, 138, 4, 1], [118, 138, 6, 1], [122, 138, 3, 1], [126, 138, 6, 1], [130, 138, 3, 1], [134, 138, 2, 2], [138, 138, 2, 2], [150, 138, 4, 2], [154, 138, 8, 0], [158, 138, 5, 1], [162, 138, 10, 1], [166, 138, 5, 1], [170, 138, 10, 1], [174, 138, 4, 2], [178, 138, 8, 2], [46, 142, 8, 2], [70, 142, 8, 2], [74, 142, 4, 2], [78, 142, 8, 0], [82, 142, 2, 2], [86, 142, 0, 0], [90, 142, 2, 2], [94, 142, 3, 1], [98, 142, 5, 1], [102, 142, 4, 1], [106, 142, 5, 1], [110, 142, 4, 1], [114, 142, 5, 1], [118, 142, 3, 1], [122, 142, 2, 2], [126, 142, 2, 2], [130, 142, 2, 2], [134, 142, 0, 0], [138, 142, 5, 1], [150, 142, 8, 2], [154, 142, 4, 0], [158, 142, 10, 1], [162, 142, 5, 1], [166, 142, 8, 0], [170, 142, 5, 1], [174, 142, 10, 1], [178, 142, 4, 2], [42, 146, 8, 2], [46, 146, 4, 2], [62, 146, 4, 2], [74, 146, 8, 2], [78, 146, 4, 0], [82, 146, 8, 0], [86, 146, 2, 2], [90, 146, 2, 2], [94, 146, 6, 1], [98, 146, 4, 1], [102, 146, 6, 1], [106, 146, 4, 1], [110, 146, 5, 1], [114, 146, 8, 0], [118, 146, 5, 1], [122, 146, 3, 1], [126, 146, 2, 2], [130, 146, 2, 2], [134, 146, 5, 1], [150, 146, 4, 2], [154, 146, 8, 0], [158, 146, 4, 0], [162, 146, 8, 0], [166, 146, 5, 1], [170, 146, 10, 1], [174, 146, 4, 0], [178, 146, 8, 2], [42, 150, 4, 2], [46, 150, 8, 2], [62, 150, 8, 2], [74, 150, 4, 2], [82, 150, 4, 0], [86, 150, 8, 0], [90, 150, 2, 2], [94, 150, 3, 1], [98, 150, 6, 1], [102, 150, 3, 1], [106, 150, 5, 1], [110, 150, 4, 1], [114, 150, 4, 0], [118, 150, 8, 0], [122, 150, 6, 1], [126, 150, 3, 1], [130, 150, 6, 1], [146, 150, 4, 2], [150, 150, 10, 1], [154, 150, 5, 1], [158, 150, 8, 0], [162, 150, 5, 1], [166, 150, 4, 1], [170, 150, 4, 0], [174, 150, 8, 0], [178, 150, 4, 2], [42, 154, 8, 2], [46, 154, 4, 2], [78, 154, 4, 2], [82, 154, 8, 2], [86, 154, 4, 0], [90, 154, 3, 1], [94, 154, 2, 2], [98, 154, 3, 1], [102, 154, 5, 1], [106, 154, 4, 1], [110, 154, 5, 1], [114, 154, 4, 1], [118, 154, 5, 1], [122, 154, 3, 1], [126, 154, 6, 1], [130, 154, 8, 0], [146, 154, 8, 2], [150, 154, 5, 1], [158, 154, 4, 0], [162, 154, 10, 1], [166, 154, 5, 1], [170, 154, 8, 0], [174, 154, 5, 1], [178, 154, 8, 2], [46, 158, 8, 2], [66, 158, 4, 2], [82, 158, 4, 2], [90, 158, 5, 1], [94, 158, 2, 2], [98, 158, 6, 1], [102, 158, 4, 1], [106, 158, 5, 1], [110, 158, 4, 1], [114, 158, 5, 1], [118, 158, 4, 1], [122, 158, 6, 1], [126, 158, 8, 0], [142, 158, 8, 2], [146, 158, 5, 1], [150, 158, 10, 1], [154, 158, 4, 0], [158, 158, 8, 0], [162, 158, 5, 1], [170, 158, 5, 1], [174, 158, 10, 1], [178, 158, 4, 2], [46, 162, 4, 2], [50, 162, 8, 2], [70, 162, 4, 2], [90, 162, 8, 0], [94, 162, 2, 2], [98, 162, 3, 1], [102, 162, 6, 1], [106, 162, 4, 1], [110, 162, 5, 1], [114, 162, 4, 1], [118, 162, 6, 1], [122, 162, 4, 1], [142, 162, 4, 2], [146, 162, 10, 1], [154, 162, 8, 0], [158, 162, 5, 1], [166, 162, 4, 0], [170, 162, 10, 1], [174, 162, 4, 2], [50, 166, 4, 2], [90, 166, 4, 0], [94, 166, 3, 1], [98, 166, 6, 1], [102, 166, 3, 1], [106, 166, 5, 1], [110, 166, 4, 1], [114, 166, 5, 1], [118, 166, 3, 1], [122, 166, 4, 0], [138, 166, 4, 2], [142, 166, 10, 1], [146, 166, 5, 1], [150, 166, 8, 0], [158, 166, 8, 2], [162, 166, 4, 0], [166, 166, 8, 2], [170, 166, 4, 2], [50, 170, 8, 2], [94, 170, 5, 1], [98, 170, 2, 2], [102, 170, 6, 1], [106, 170, 4, 1], [110, 170, 4, 0], [114, 170, 4, 1], [118, 170, 5, 1], [134, 170, 4, 2], [138, 170, 10, 1], [142, 170, 5, 1], [150, 170, 4, 2], [154, 170, 8, 2], [166, 170, 4, 2], [170, 170, 8, 2], [54, 174, 8, 2], [78, 174, 8, 2], [94, 174, 8, 0], [98, 174, 2, 2], [102, 174, 3, 1], [106, 174, 5, 1], [110, 174, 4, 1], [114, 174, 5, 1], [118, 174, 8, 0], [130, 174, 4, 2], [134, 174, 10, 1], [138, 174, 5, 1], [146, 174, 4, 2], [154, 174, 4, 2], [162, 174, 4, 2], [166, 174, 8, 2], [178, 174, 4, 2], [82, 178, 8, 2], [98, 178, 3, 1], [102, 178, 2, 2], [106, 178, 3, 1], [110, 178, 5, 1], [114, 178, 8, 2], [126, 178, 4, 2], [130, 178, 10, 1], [134, 178, 5, 1], [142, 178, 4, 2], [150, 178, 4, 2], [162, 178, 8, 2], [166, 178, 4, 2], [178, 178, 8, 2], [82, 182, 4, 2], [98, 182, 4, 2], [102, 182, 2, 2], [106, 182, 2, 2], [110, 182, 3, 1], [114, 182, 4, 0], [122, 182, 4, 2], [126, 182, 8, 2], [130, 182, 4, 2], [134, 182, 8, 2], [138, 182, 4, 2], [142, 182, 8, 2], [146, 182, 4, 2], [162, 182, 4, 2], [174, 182, 8, 2], [178, 182, 4, 2]];

  const shapes = [
    { name: "SHREYASH", kind: "portrait", fontSize: 6.5 },
    { name: "SJ", text: "SJ", font: "900 110px 'JetBrains Mono', monospace", fontSize: 9 },
    { name: ">_", text: ">_", font: "900 96px 'JetBrains Mono', monospace", fontSize: 9 },
    { name: "</>", text: "</>", font: "900 72px 'JetBrains Mono', monospace", fontSize: 9 },
    { name: "★", text: "★", font: "900 120px sans-serif", fontSize: 9 }
  ];

  const sampleShapePoints = (shape) => {
    if (shape.kind === "portrait") {
      return PORTRAIT_POINTS.map(([x, y, gi, role]) => ({
        x,
        y,
        char: GLYPHS[gi] || "@",
        role
      }));
    }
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
          pts.push({
            x,
            y,
            char: GLYPHS[(x + y) % GLYPHS.length],
            role: ((x >> 3) + (y >> 3)) % 3
          });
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
      char: first.char,
      baseChar: first.char,
      active: i < shapeTargets[0].length,
      role: first.role,
      baseRole: first.role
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
        const t = targets[i];
        p.tx = t.x;
        p.ty = t.y;
        p.baseChar = t.char;
        p.baseRole = t.role;
        p.active = true;
      } else {
        const fallback = targets[i % targets.length];
        p.tx = fallback.x;
        p.ty = fallback.y;
        p.baseChar = fallback.char;
        p.baseRole = fallback.role;
        p.active = false;
      }
      if (!reduceMotion) {
        const angle = Math.random() * Math.PI * 2;
        const kick = 1.8 + Math.random() * 3.5;
        p.vx += Math.cos(angle) * kick;
        p.vy += Math.sin(angle) * kick;
      } else {
        p.x = p.tx;
        p.y = p.ty;
        p.char = p.baseChar;
        p.role = p.baseRole;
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
    }, 5200);
  }

  const draw = (now) => {
    const colors = getThemeColors();
    const styles = getComputedStyle(document.documentElement);
    const purple = styles.getPropertyValue("--purple").trim() || "#bb9af7";
    const activeShape = shapes[shapeIdx];

    ctx.clearRect(0, 0, W, H);
    ctx.font = `700 ${activeShape.fontSize}px "JetBrains Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (morphBlast > 0) morphBlast = Math.max(0, morphBlast - 0.032);

    particles.forEach((p, i) => {
      if (!reduceMotion) {
        const dx = p.tx - p.x;
        const dy = p.ty - p.y;
        p.vx = (p.vx + dx * 0.11) * 0.78;
        p.vy = (p.vy + dy * 0.11) * 0.78;

        if (pointer.active) {
          const pdx = p.x - pointer.x;
          const pdy = p.y - pointer.y;
          const dist = Math.hypot(pdx, pdy);
          if (dist > 0.5 && dist < 40) {
            const push = (1 - dist / 40) * 3.4;
            p.vx += (pdx / dist) * push;
            p.vy += (pdy / dist) * push;
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        if (morphBlast > 0.14) {
          if (Math.random() < 0.28) {
            p.char = GLYPHS[(i + Math.floor(now / 45)) % GLYPHS.length];
          }
        } else {
          p.char = p.baseChar;
          p.role = p.baseRole;
        }
      } else {
        p.x = p.tx;
        p.y = p.ty;
        p.char = p.baseChar;
        p.role = p.baseRole;
      }

      if (!p.active && morphBlast < 0.05) return;

      ctx.fillStyle = p.role === 0 ? colors.accent : p.role === 1 ? colors.accent2 : purple;
      ctx.globalAlpha = p.active ? 0.95 : morphBlast * 0.7;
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
    document.getElementById("spatial-toggle-mobile"),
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
    const targetZoom = Math.min(0.82, Math.max(0.28, Math.min((vw * 0.9) / el.offsetWidth, (vh * 0.84) / el.offsetHeight)));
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
      if (links && toggle) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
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

  const stopPan = () => {
    if (!isPanning) return;
    isPanning = false;
    viewport.classList.remove("panning");
  };
  window.addEventListener("pointerup", stopPan);
  window.addEventListener("pointercancel", stopPan);

  // Two-finger pinch-to-zoom for mobile touchscreens
  let lastPinchDist = 0;
  viewport.addEventListener(
    "touchstart",
    (e) => {
      if (!isSpatialMode || e.touches.length !== 2) return;
      isPanning = false;
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      lastPinchDist = Math.hypot(dx, dy);
    },
    { passive: true }
  );
  viewport.addEventListener(
    "touchmove",
    (e) => {
      if (!isSpatialMode || e.touches.length !== 2) return;
      e.preventDefault();
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      if (lastPinchDist > 0) {
        const rect = viewport.getBoundingClientRect();
        const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
        const cy = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;
        zoomAt(dist / lastPinchDist, cx, cy);
      }
      lastPinchDist = dist;
    },
    { passive: false }
  );
  viewport.addEventListener("touchend", () => {
    lastPinchDist = 0;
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
