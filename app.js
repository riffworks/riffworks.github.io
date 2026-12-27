(function () {
  const PROJECTS = window.PORTFOLIO_PROJECTS || [];

const EMAIL = "riffalutamawibawa@gmail.com";
let currentFilter = "all";
let lastTriggerEl = null;

const featuredSlot = document.getElementById("featured-project-slot");
const projectsGrid = document.getElementById("projects-grid");
const dialog = document.getElementById("project-dialog");
const dialogClose = document.getElementById("dialog-close");
const srStatus = document.getElementById("sr-status");

function iconArrowUpRight() {
  return `<svg aria-hidden="true" width="13" height="13" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"><line x1="64" y1="192" x2="192" y2="64"/><polyline points="88 64 192 64 192 168"/></svg>`;
}

function renderProjects() {
  const filtered =
    currentFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.access === currentFilter);

  const featured =
    currentFilter === "all"
      ? filtered.find((p) => p.featured) || filtered[0]
      : null;

  const rest = featured
    ? filtered.filter((p) => p.id !== featured.id)
    : filtered;

  if (featured) {
    featuredSlot.hidden = false;
    featuredSlot.innerHTML = `
      <article class="project-card featured-card">
        <div>
          <div class="card-meta-row">
            <span class="meta-accent">${featured.org}</span>
            <span>·</span>
            <span>${featured.category}</span>
          </div>
          <h3 class="card-title">${featured.name}</h3>
          <p class="card-summary">${featured.summary}</p>
          <div class="card-tags">
            ${featured.stack.map((s) => `<span class="tech-tag">${s}</span>`).join("")}
          </div>
          <div class="card-actions">
            ${
              featured.url
                ? `<a href="${featured.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-compact">Buka Aplikasi ${iconArrowUpRight()}</a>`
                : ""
            }
            <button type="button" class="btn-link-inline" data-open-project="${featured.id}">
              Lihat Rincian Modul
            </button>
          </div>
        </div>

        <div class="preview-panel" aria-label="Ringkasan modul ${featured.name}">
          <div class="preview-bar">
            <span><span class="preview-dot" aria-hidden="true"></span>${featured.fullName}</span>
            <span>${featured.accessLabel}</span>
          </div>
          <ul class="preview-modules">
            ${featured.modules.map((m) => `<li>${m}</li>`).join("")}
          </ul>
        </div>
      </article>
    `;
  } else {
    featuredSlot.hidden = true;
    featuredSlot.innerHTML = "";
  }

  projectsGrid.innerHTML = rest
    .map(
      (p) => `
      <article class="project-card compact-card" style="background: radial-gradient(150px 150px at 100% 0%, ${p.tint}, transparent 75%), var(--surface-card);">
        <div>
          <div class="card-meta-row">
            <span class="meta-accent">${p.accessLabel}</span>
            <span>·</span>
            <span>${p.category}</span>
          </div>
          <h3 class="card-title">${p.name}</h3>
          <p class="card-summary">${p.summary}</p>
          <div class="card-tags">
            ${p.stack.map((s) => `<span class="tech-tag">${s}</span>`).join("")}
          </div>
        </div>
        <div class="card-footer-row">
          <button type="button" class="card-detail-btn" data-open-project="${p.id}">
            Rincian Modul ${iconArrowUpRight()}
          </button>
          ${
            p.url
              ? `<a href="${p.url}" target="_blank" rel="noopener noreferrer" class="card-ext-link">Buka ${iconArrowUpRight()}</a>`
              : `<span class="card-ext-link">${p.org}</span>`
          }
        </div>
      </article>
    `
    )
    .join("");

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectDialog(btn.dataset.openProject, btn));
  });
}

function openProjectDialog(id, triggerEl) {
  const project = PROJECTS.find((p) => p.id === id);
  if (!project || !dialog) return;

  lastTriggerEl = triggerEl;
  document.getElementById("dialog-meta").textContent = `${project.org} · ${project.category} · ${project.accessLabel}`;
  document.getElementById("dialog-title").textContent = `${project.name}: ${project.fullName}`;
  document.getElementById("dialog-summary").textContent = project.summary;
  document.getElementById("dialog-modules").innerHTML = project.modules
    .map((m) => `<li>${m}</li>`)
    .join("");
  document.getElementById("dialog-stack").textContent = project.stack.join(" · ");

  const actions = document.getElementById("dialog-actions");
  actions.innerHTML = `
    ${
      project.url
        ? `<a href="${project.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-compact">Buka Aplikasi ${iconArrowUpRight()}</a>`
        : ""
    }
    <a href="https://wa.me/6285157090185?text=${encodeURIComponent(
      `Halo Riffal, saya melihat ${project.name} di portofolio Anda dan ingin berdiskusi tentang pembuatan sistem serupa.`
    )}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-compact">
      Tanya Sistem Serupa
    </a>
  `;

  dialog.showModal();
  dialogClose.focus();
}

function closeProjectDialog() {
  if (dialog && dialog.open) {
    dialog.close();
    if (lastTriggerEl) lastTriggerEl.focus();
  }
}

dialogClose?.addEventListener("click", closeProjectDialog);
dialog?.addEventListener("click", (e) => {
  if (e.target === dialog) closeProjectDialog();
});
dialog?.addEventListener("cancel", () => {
  if (lastTriggerEl) setTimeout(() => lastTriggerEl.focus(), 0);
});

/* Filter Pills */
document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((other) => {
      const active = other === btn;
      other.classList.toggle("is-active", active);
      other.setAttribute("aria-pressed", String(active));
    });
    renderProjects();
  });
});

/* Copy Email with Blur-Morph Feedback */
async function copyEmailText() {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(EMAIL);
    return;
  }
  const ta = document.createElement("textarea");
  ta.value = EMAIL;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  ta.remove();
}

document.querySelectorAll("[data-copy-email]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const label = btn.querySelector(".morph-text");
    if (!label) return;
    const original = label.dataset.original || label.textContent;
    label.dataset.original = original;

    try {
      await copyEmailText();
      srStatus.textContent = "Alamat email berhasil disalin ke clipboard.";
    } catch {
      srStatus.textContent = `Email: ${EMAIL}`;
    }

    label.classList.add("is-morphing");
    setTimeout(() => {
      label.textContent = "Email tersalin";
      label.classList.remove("is-morphing");
    }, 120);

    setTimeout(() => {
      label.classList.add("is-morphing");
      setTimeout(() => {
        label.textContent = original;
        label.classList.remove("is-morphing");
      }, 120);
    }, 1900);
  });
});

/* Mobile Drawer */
const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");

function setDrawer(open) {
  if (!menuToggle || !mobileDrawer) return;
  mobileDrawer.hidden = !open;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
}

menuToggle?.addEventListener("click", () => {
  setDrawer(mobileDrawer.hidden);
});

document.querySelectorAll("[data-drawer-link]").forEach((link) => {
  link.addEventListener("click", () => setDrawer(false));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && mobileDrawer && !mobileDrawer.hidden) {
    setDrawer(false);
    menuToggle?.focus();
  }
});

/* Right-Edge Section Rail Active Observer */
const railItems = document.querySelectorAll("[data-rail]");
const trackedSections = ["karya", "tentang", "kontak"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

if ("IntersectionObserver" in window && trackedSections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          railItems.forEach((item) => {
            item.classList.toggle("is-active", item.dataset.rail === entry.target.id);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -45% 0px" }
  );
  trackedSections.forEach((sec) => observer.observe(sec));
}

/* Live Iridescent Swirl Orb Animation (Spring-Stirred & Reduced-Motion Safe) */
const heroOrbBtn = document.getElementById("hero-orb-btn");
const heroOrbCanvas = document.getElementById("hero-orb-canvas");
const contactOrbCanvas = document.getElementById("contact-orb-canvas");
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

let orbPaused = prefersReduced;
let phase = 0;
let targetX = 0;
let targetY = 0;
let springX = 0;
let springY = 0;
let velX = 0;
let velY = 0;
let stirBoost = 0;
let lastFrameTime = performance.now();

function drawSwirlFrame(canvas, t, offsetX, offsetY) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const cx = w * 0.5;
  const cy = h * 0.5;
  const r = w * 0.5;

  ctx.clearRect(0, 0, w, h);

  // Soft porcelain base
  const base = ctx.createRadialGradient(cx * 0.85, cy * 0.8, r * 0.08, cx, cy, r);
  base.addColorStop(0, "#FFFBFD");
  base.addColorStop(0.6, "#FCE2EE");
  base.addColorStop(1, "#F4C2DA");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Flowing iridescent pastel ribbons (Swirl measured palette)
  const blobs = [
    {
      color: "rgba(235, 66, 133, 0.85)",
      x: cx + Math.cos(t * 1.15) * r * 0.36 + offsetX * 0.22,
      y: cy + Math.sin(t * 0.92) * r * 0.34 + offsetY * 0.22,
      rad: r * 0.68
    },
    {
      color: "rgba(199, 163, 255, 0.82)",
      x: cx + Math.cos(t * 0.85 + 2.1) * r * 0.42 - offsetX * 0.18,
      y: cy + Math.sin(t * 1.25 + 1.4) * r * 0.38 - offsetY * 0.18,
      rad: r * 0.64
    },
    {
      color: "rgba(255, 209, 168, 0.78)",
      x: cx + Math.sin(t * 0.72 + 4.0) * r * 0.4 + offsetX * 0.15,
      y: cy + Math.cos(t * 1.05 + 3.2) * r * 0.36 + offsetY * 0.15,
      rad: r * 0.58
    },
    {
      color: "rgba(255, 184, 214, 0.75)",
      x: cx + Math.cos(t * 1.4 + 4.8) * r * 0.28,
      y: cy + Math.sin(t * 1.3 + 0.6) * r * 0.28,
      rad: r * 0.52
    }
  ];

  ctx.save();
  ctx.filter = "blur(10px)";
  blobs.forEach((b) => {
    const g = ctx.createRadialGradient(b.x, b.y, 2, b.x, b.y, b.rad);
    g.addColorStop(0, b.color);
    g.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.rad, 0, Math.PI * 2);
    ctx.fill();
  });

  // Rotating diagonal iridescent swirl band
  ctx.translate(cx, cy);
  ctx.rotate(t * 0.55 + offsetX * 0.015);
  const ribbon = ctx.createLinearGradient(-r, -r * 0.3, r, r * 0.3);
  ribbon.addColorStop(0, "rgba(255, 255, 255, 0)");
  ribbon.addColorStop(0.32, "rgba(255, 184, 214, 0.85)");
  ribbon.addColorStop(0.5, "rgba(235, 66, 133, 0.9)");
  ribbon.addColorStop(0.68, "rgba(199, 163, 255, 0.82)");
  ribbon.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = ribbon;
  ctx.fillRect(-r, -r * 0.28, w, r * 0.56);
  ctx.restore();
}

function animateOrbs(now) {
  const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
  lastFrameTime = now;

  if (!orbPaused) {
    // Spring interpolation for pointer tracking
    const stiffness = 68;
    const damping = 11;
    const ax = (targetX - springX) * stiffness - velX * damping;
    const ay = (targetY - springY) * stiffness - velY * damping;
    velX += ax * dt;
    velY += ay * dt;
    springX += velX * dt;
    springY += velY * dt;

    stirBoost *= Math.pow(0.08, dt);
    phase += dt * (1.05 + stirBoost);

    if (heroOrbBtn && finePointer) {
      heroOrbBtn.style.transform = `translate3d(${(springX * 0.35).toFixed(2)}px, ${(springY * 0.35).toFixed(2)}px, 0)`;
    }

    drawSwirlFrame(heroOrbCanvas, phase, springX, springY);
    drawSwirlFrame(contactOrbCanvas, phase * 0.8 + 1.6, springX * 0.4, springY * 0.4);
  }

  requestAnimationFrame(animateOrbs);
}

if (finePointer) {
  window.addEventListener(
    "pointermove",
    (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 28;
      const ny = (e.clientY / window.innerHeight - 0.5) * 24;
      const speed = Math.hypot(nx - targetX, ny - targetY);
      stirBoost = Math.min(2.6, stirBoost + speed * 0.06);
      targetX = nx;
      targetY = ny;
    },
    { passive: true }
  );
}

if (heroOrbBtn) {
  heroOrbBtn.addEventListener("click", () => {
    orbPaused = !orbPaused;
    heroOrbBtn.classList.toggle("is-paused", orbPaused);
    heroOrbBtn.setAttribute("aria-pressed", String(orbPaused));
    heroOrbBtn.setAttribute("aria-label", orbPaused ? "Lanjutkan animasi orb" : "Jeda animasi orb");
    srStatus.textContent = orbPaused ? "Animasi orb dijeda." : "Animasi orb dilanjutkan.";
  });
}

// Draw initial frame immediately and start loop
drawSwirlFrame(heroOrbCanvas, 0.8, 0, 0);
drawSwirlFrame(contactOrbCanvas, 2.4, 0, 0);
if (!prefersReduced) {
  requestAnimationFrame(animateOrbs);
}

  renderProjects();
})();
