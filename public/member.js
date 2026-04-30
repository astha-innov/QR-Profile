(function bootstrapMemberPage() {
  const root = document.getElementById("profile-root");
  const canvas = document.getElementById("constellation-canvas");
  const glow = document.getElementById("cursor-glow");
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  const memberId = pathParts[pathParts.length - 1];

  setupCursorGlow(glow);
  setupConstellation(canvas);

  if (!memberId) {
    renderNotFound("This QR code is missing a member reference.");
    return;
  }

  loadMember(memberId);

  async function loadMember(id) {
    try {
      const response = await fetch(`/api/members/${encodeURIComponent(id)}`);

      if (!response.ok) {
        renderNotFound("The requested member profile could not be found.");
        return;
      }

      const member = await response.json();
      renderProfile(member);
    } catch (error) {
      renderNotFound("The profile could not be loaded right now. Please try again.");
    }
  }

  function renderProfile(member) {
    const showTick = member.status === "active" && member.isVerified;
    const detailRows = [renderDetailRow("Email", member.email)].filter(Boolean).join("");
    const socialLinks = renderSocialLinks(member);
    const initials = member.fullName
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    const roleMarkup = member.role
      ? `<p class="subline subline-role">${escapeHtml(member.role)}</p>`
      : "";
    const domainMarkup = member.domain
      ? `<p class="subline subline-domain">${escapeHtml(member.domain)}</p>`
      : "";
    const profileMedia = member.imageUrl
      ? `<img class="avatar-photo" src="${escapeAttribute(member.imageUrl)}" alt="${escapeAttribute(member.fullName)}" />`
      : `<div class="avatar">${initials}</div>`;

    document.title = `${member.fullName} Profile`;
    root.innerHTML = `
      <article class="profile-card">
        <div class="member-card-label">Verified Member Access</div>
        <div class="profile-top">
          ${profileMedia}
          <div class="profile-heading">
            <h1>${escapeHtml(member.fullName)}</h1>
            ${roleMarkup}
            ${domainMarkup}
          </div>
        </div>
        <div class="profile-stack">
          ${
            showTick
              ? '<div class="tick-badge"><span class="tick-icon">✓</span> Active Nexus Member</div>'
              : ""
          }
          ${detailRows ? `<div class="detail-list">${detailRows}</div>` : ""}
          ${socialLinks}
        </div>
      </article>
    `;
  }

  function renderNotFound(message) {
    document.title = "Member Not Found";
    root.innerHTML = `
      <section class="not-found-card">
        <span class="eyebrow">Profile Lookup</span>
        <h1>Member not found</h1>
        <p class="not-found-copy">${escapeHtml(message)}</p>
      </section>
    `;
  }

  function renderDetailRow(label, value) {
    if (!value) {
      return "";
    }

    return `<div class="detail-row"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`;
  }

  function renderSocialLinks(member) {
    const links = [];

    if (member.github) {
      links.push(`
        <a class="social-link" href="${escapeAttribute(member.github)}" target="_blank" rel="noreferrer">
          <span class="social-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img" focusable="false">
              <path d="M12 2C6.48 2 2 6.59 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.22-3.37-1.22-.45-1.18-1.11-1.49-1.11-1.49-.9-.63.07-.62.07-.62 1 .07 1.52 1.05 1.52 1.05.88 1.56 2.32 1.11 2.89.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.9c.85 0 1.71.12 2.51.37 1.9-1.33 2.74-1.05 2.74-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.95-2.35 4.82-4.58 5.07.36.32.68.95.68 1.92 0 1.39-.01 2.5-.01 2.84 0 .27.18.6.69.49A10.28 10.28 0 0 0 22 12.26C22 6.59 17.52 2 12 2Z"></path>
            </svg>
          </span>
          <span>GitHub</span>
        </a>
      `);
    }

    if (member.linkedin) {
      links.push(`
        <a class="social-link" href="${escapeAttribute(member.linkedin)}" target="_blank" rel="noreferrer">
          <span class="social-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img" focusable="false">
              <path d="M6.94 8.5A1.56 1.56 0 1 1 6.93 5.4a1.56 1.56 0 0 1 .01 3.11ZM5.5 9.75h2.88V19H5.5V9.75Zm4.69 0h2.76v1.26h.04c.38-.73 1.32-1.5 2.71-1.5 2.9 0 3.43 1.96 3.43 4.5V19h-2.88v-4.43c0-1.06-.02-2.43-1.44-2.43-1.45 0-1.67 1.17-1.67 2.35V19H10.2V9.75Z"></path>
            </svg>
          </span>
          <span>LinkedIn</span>
        </a>
      `);
    }

    if (member.instagram) {
      links.push(`
        <a class="social-link" href="${escapeAttribute(member.instagram)}" target="_blank" rel="noreferrer">
          <span class="social-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img" focusable="false">
              <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm8.95 1.35a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM12 6.85A5.15 5.15 0 1 1 6.85 12 5.16 5.16 0 0 1 12 6.85Zm0 1.8A3.35 3.35 0 1 0 15.35 12 3.35 3.35 0 0 0 12 8.65Z"></path>
            </svg>
          </span>
          <span>Instagram</span>
        </a>
      `);
    }

    if (!links.length) {
      return "";
    }

    return `
      <section class="social-card">
        <div class="social-label">Connect</div>
        <div class="social-links">${links.join("")}</div>
      </section>
    `;
  }

  function setupCursorGlow(element) {
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;
    const position = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    window.addEventListener("pointermove", (event) => {
      position.x = event.clientX;
      position.y = event.clientY;
      element.style.opacity = "1";

      if (rafId) {
        return;
      }

      rafId = window.requestAnimationFrame(() => {
        element.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
        rafId = 0;
      });
    });

    window.addEventListener("pointerleave", () => {
      element.style.opacity = "0";
    });
  }

  function setupConstellation(canvasElement) {
    if (!canvasElement) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = canvasElement.getContext("2d");
    const stars = [];
    let width = 0;
    let height = 0;
    let animationId = 0;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvasElement.width = Math.floor(width * ratio);
      canvasElement.height = Math.floor(height * ratio);
      canvasElement.style.width = `${width}px`;
      canvasElement.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      buildStars();
    }

    function buildStars() {
      stars.length = 0;
      const count = Math.max(48, Math.floor((width * height) / 18000));

      for (let index = 0; index < count; index += 1) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.16,
          radius: Math.random() * 1.7 + 0.4
        });
      }
    }

    function draw() {
      context.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (!reducedMotion) {
          star.x += star.vx;
          star.y += star.vy;

          if (star.x < 0 || star.x > width) {
            star.vx *= -1;
          }

          if (star.y < 0 || star.y > height) {
            star.vy *= -1;
          }
        }

        context.beginPath();
        context.fillStyle = "rgba(255, 248, 229, 0.76)";
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context.fill();
      }

      for (let first = 0; first < stars.length; first += 1) {
        const starA = stars[first];

        for (let second = first + 1; second < stars.length; second += 1) {
          const starB = stars[second];
          const dx = starA.x - starB.x;
          const dy = starA.y - starB.y;
          const distance = Math.hypot(dx, dy);

          if (distance > 128) {
            continue;
          }

          const opacity = 1 - distance / 128;
          context.beginPath();
          context.strokeStyle = `rgba(255, 210, 70, ${opacity * 0.1})`;
          context.lineWidth = 1;
          context.moveTo(starA.x, starA.y);
          context.lineTo(starB.x, starB.y);
          context.stroke();
        }
      }

      animationId = window.requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);

    window.addEventListener("beforeunload", () => {
      if (animationId) {
        window.cancelAnimationFrame(animationId);
      }
    });
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttribute(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
})();
