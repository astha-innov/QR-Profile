(async function loadMemberProfile() {
  const root = document.getElementById("profile-root");
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  const memberId = pathParts[pathParts.length - 1];

  if (!memberId) {
    renderNotFound("This QR code is missing a member reference.");
    return;
  }

  try {
    const response = await fetch(`/api/members/${encodeURIComponent(memberId)}`);

    if (!response.ok) {
      renderNotFound("The requested member profile could not be found.");
      return;
    }

    const member = await response.json();
    renderProfile(member);
  } catch (error) {
    renderNotFound("The profile could not be loaded right now. Please try again.");
  }

  function renderProfile(member) {
    const isActive = member.status === "active";
    const showTick = isActive && member.isVerified;
    const detailRows = [
      renderDetailRow("Member ID", member.memberId),
      renderDetailRow("Community", member.community),
      renderDetailRow("Email", member.email),
      renderDetailRow("Joined", member.joinDate)
    ]
      .filter(Boolean)
      .join("");
    const socialLinks = renderSocialLinks(member);
    const initials = member.fullName
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    document.title = `${member.fullName} Profile`;
    root.innerHTML = `
      <aside class="profile-card">
        <div class="avatar">${initials}</div>
        <h1>${escapeHtml(member.fullName)}</h1>
        <p class="subline">${escapeHtml(member.role)} • ${escapeHtml(member.domain)}</p>
        <div class="profile-stack">
          ${
            showTick
              ? '<div class="tick-badge"><span class="tick-icon">✓</span> Verified active member</div>'
              : ""
          }
          <div class="status-badge ${isActive ? "status-active" : "status-inactive"}">
            ${isActive ? "Currently active" : "Currently inactive"}
          </div>
          <div class="detail-list">
            ${detailRows}
          </div>
          ${socialLinks}
        </div>
      </aside>
      <section class="detail-card">
        <h2>Member Profile</h2>
        <p class="detail-copy">${escapeHtml(member.bio || "Verified community member profile accessible through the personalized QR code.")}</p>
        <div class="detail-list">
          <div class="detail-row"><span>Verification</span><strong>${showTick ? "Blue tick visible" : "Blue tick hidden"}</strong></div>
          <div class="detail-row"><span>Status rule</span><strong>Tick shows only for active verified members</strong></div>
          <div class="detail-row"><span>Profile route</span><strong>/member/${escapeHtml(member.memberId)}</strong></div>
          <div class="detail-row"><span>Hosted access</span><strong>Open this profile only through its QR code</strong></div>
        </div>
      </section>
    `;
  }

  function renderNotFound(message) {
    document.title = "Member Not Found";
    root.outerHTML = `
      <section class="not-found-card">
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

    if (!links.length) {
      return "";
    }

    return `
      <section class="social-card">
        <h3>Connect</h3>
        <div class="social-links">${links.join("")}</div>
      </section>
    `;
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
