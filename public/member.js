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
            <div class="detail-row"><span>Member ID</span><strong>${escapeHtml(member.memberId)}</strong></div>
            <div class="detail-row"><span>Community</span><strong>${escapeHtml(member.community)}</strong></div>
            <div class="detail-row"><span>Email</span><strong>${escapeHtml(member.email)}</strong></div>
            <div class="detail-row"><span>Phone</span><strong>${escapeHtml(member.phone)}</strong></div>
            <div class="detail-row"><span>Joined</span><strong>${escapeHtml(member.joinDate)}</strong></div>
          </div>
        </div>
      </aside>
      <section class="detail-card">
        <h2>Member Profile</h2>
        <p class="detail-copy">${escapeHtml(member.bio)}</p>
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

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
})();
