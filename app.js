const screens = {
  discover: {
    eyebrow: "Park Selection",
    title: "Official park selection with downloadable data packs.",
    body:
      "One official app can provide distinct modules for multiple protected areas while maintaining consistent branding, data governance, accessibility, and update control.",
    tags: ["Citizen app", "Offline first", "Multilingual"],
    html: `
      <div class="app-screen">
        <div class="app-hero" style="background-image:url('https://www.tourism.rajasthan.gov.in/content/dam/rajasthan-tourism/english/city/explore/397.jpg')">
          <div class="app-status"><span>Rajasthan Wild</span><span>Official</span></div>
          <h3 class="app-title">Explore Rajasthan's protected areas</h3>
          <p class="app-subtitle">Select parks, download official guides, and receive verified updates.</p>
        </div>
        <div class="app-content">
          <div class="app-section-title">
            <h4>Available park packs</h4>
            <span class="small-link">All parks</span>
          </div>
          <div class="pack-list">
            <div class="pack-item">
              <div class="pack-thumb" style="background-image:url('https://www.tourism.rajasthan.gov.in/content/dam/rajasthan-tourism/english/city/explore/397.jpg')"></div>
              <div class="pack-copy"><strong>Ranthambore</strong><span>Safari zones, fort trail, biodiversity notes</span></div>
              <span class="download-pill">2.1 GB</span>
            </div>
            <div class="pack-item">
              <div class="pack-thumb" style="background-image:url('https://www.tourism.rajasthan.gov.in/content/dam/rajasthan-tourism/english/city/explore/247.jpg')"></div>
              <div class="pack-copy"><strong>Keoladeo</strong><span>Wetland birds, cycle routes, audio guide</span></div>
              <span class="download-pill">812 MB</span>
            </div>
            <div class="pack-item">
              <div class="pack-thumb" style="background-image:url('https://www.tourism.rajasthan.gov.in/content/dam/rajasthan-tourism/english/city/explore/355.jpg')"></div>
              <div class="pack-copy"><strong>Desert National Park</strong><span>Thar ecology, dunes, GIB conservation</span></div>
              <span class="download-pill">1.4 GB</span>
            </div>
          </div>
          <div class="quick-grid">
            <div class="quick-action"><i data-lucide="ticket-check"></i><span>Safari</span></div>
            <div class="quick-action"><i data-lucide="radio"></i><span>Updates</span></div>
            <div class="quick-action"><i data-lucide="headphones"></i><span>Audio</span></div>
          </div>
        </div>
        ${tabbar("discover")}
      </div>
    `
  },
  park: {
    eyebrow: "Park Dashboard",
    title: "A managed official page for every protected area.",
    body:
      "Each module combines visitor essentials with official communication: closures, events, galleries, advisories, conservation updates, workshops, and approved media.",
    tags: ["Field updates", "Official media", "Advisories"],
    html: `
      <div class="app-screen">
        <div class="app-hero" style="background-image:url('https://www.tourism.rajasthan.gov.in/content/dam/rajasthan-tourism/english/city/explore/303.jpg')">
          <div class="app-status"><span>Sariska</span><span>Synced today</span></div>
          <h3 class="app-title">Sariska Tiger Reserve</h3>
          <p class="app-subtitle">Landscape profile, tiger relocation history, advisories, and public notices.</p>
        </div>
        <div class="app-content">
          <div class="field-topline">
            <div class="mini-panel"><span>Morning safari</span><strong>Open</strong></div>
            <div class="mini-panel"><span>Advisory</span><strong>Gate 2 watch</strong></div>
          </div>
          <div class="app-section-title">
            <h4>Official field feed</h4>
            <span class="small-link">Verified</span>
          </div>
          <div class="feed-list">
            <div class="feed-item">
              <div class="feed-icon"><i data-lucide="video"></i></div>
              <div class="feed-copy"><strong>Monsoon meadow restoration</strong><span>Short film from the range team</span></div>
              <span class="status-pill blue">Video</span>
            </div>
            <div class="feed-item">
              <div class="feed-icon"><i data-lucide="calendar-days"></i></div>
              <div class="feed-copy"><strong>Guide workshop</strong><span>Interpretation training this Friday</span></div>
              <span class="status-pill orange">Event</span>
            </div>
            <div class="feed-item">
              <div class="feed-icon"><i data-lucide="camera"></i></div>
              <div class="feed-copy"><strong>Photographer gallery</strong><span>Approved images from Zone B</span></div>
              <span class="status-pill">Approved</span>
            </div>
          </div>
        </div>
        ${tabbar("park")}
      </div>
    `
  },
  booking: {
    eyebrow: "Safari Access",
    title: "Guided access to official booking and permit services.",
    body:
      "The app can guide users through zones, documents, timing, visitor rules, and official booking links, with deeper integration available when approved by the department.",
    tags: ["Official handoff", "Permit checklist", "Visitor flow"],
    html: `
      <div class="app-screen">
        <div class="app-hero" style="background-image:url('https://www.tourism.rajasthan.gov.in/content/dam/rajasthan-tourism/english/city/explore/397.jpg')">
          <div class="app-status"><span>Ranthambore</span><span>Safari access</span></div>
          <h3 class="app-title">Plan safari</h3>
          <p class="app-subtitle">Choose date, vehicle, zone preference, and official permit path.</p>
        </div>
        <div class="app-content">
          <div class="booking-panel">
            <div class="booking-row"><span>Park</span><strong>Ranthambore Tiger Reserve</strong></div>
            <div class="booking-row"><span>Date</span><strong>18 June 2026</strong></div>
            <div class="booking-row"><span>Vehicle</span><strong>Gypsy, 6 seats</strong></div>
            <div class="booking-row"><span>Window</span><strong>Morning safari</strong></div>
            <div class="booking-row"><span>Documents</span><strong>ID required for all guests</strong></div>
            <button class="booking-cta">Continue to official portal</button>
          </div>
          <div class="quick-grid">
            <div class="quick-action"><i data-lucide="map"></i><span>Zones</span></div>
            <div class="quick-action"><i data-lucide="cloud-sun"></i><span>Season</span></div>
            <div class="quick-action"><i data-lucide="receipt-text"></i><span>Permit</span></div>
          </div>
        </div>
        ${tabbar("booking")}
      </div>
    `
  },
  guide: {
    eyebrow: "Audio Trail",
    title: "Interpretation guides for visitors, students, and guided tours.",
    body:
      "Audio guides can cover wetlands, forts, dunes, grasslands, rescue centres, interpretation centres, and low-connectivity field routes.",
    tags: ["Geofenced", "Offline audio", "Schools"],
    html: `
      <div class="app-screen">
        <div class="app-hero" style="background-image:url('https://www.tourism.rajasthan.gov.in/content/dam/rajasthan-tourism/english/city/explore/247.jpg')">
          <div class="app-status"><span>Keoladeo</span><span>Audio trail</span></div>
          <h3 class="app-title">Wetland walk</h3>
          <p class="app-subtitle">Stops unlock as visitors move through the park.</p>
        </div>
        <div class="app-content">
          <div class="map-card">
            <div class="map-line"></div>
            <div class="map-dot dot-one"></div>
            <div class="map-dot dot-two"></div>
            <div class="map-dot dot-three"></div>
          </div>
          <div class="audio-card">
            <h4>Stop 04: The winter arrivals</h4>
            <p>Migratory birds, shallow water ecology, and why wetland management is delicate.</p>
            <div class="audio-controls">
              <button class="round-button"><i data-lucide="skip-back"></i></button>
              <div class="progress"><span></span></div>
              <button class="round-button"><i data-lucide="play"></i></button>
            </div>
          </div>
        </div>
        ${tabbar("guide")}
      </div>
    `
  },
  research: {
    eyebrow: "Research Desk",
    title: "Curated biodiversity resources for advanced users.",
    body:
      "A research mode can support ecologists, biologists, institutions, and advanced naturalists with curated species data, management-plan summaries, citations, habitat layers, and controlled data requests.",
    tags: ["Species index", "Habitat layers", "Data requests"],
    html: `
      <div class="app-screen">
        <div class="app-hero" style="background-image:url('https://www.tourism.rajasthan.gov.in/content/dam/rajasthan-tourism/english/city/explore/355.jpg')">
          <div class="app-status"><span>Research mode</span><span>Restricted layers</span></div>
          <h3 class="app-title">Biodiversity desk</h3>
          <p class="app-subtitle">Species, habitat, references, protocols, and request workflows.</p>
        </div>
        <div class="app-content">
          <div class="app-section-title">
            <h4>Research workspace</h4>
            <span class="small-link">Export</span>
          </div>
          <div class="research-list">
            <div class="research-item">
              <div class="research-icon"><i data-lucide="search"></i></div>
              <div class="research-copy"><strong>Species index</strong><span>Mammals, birds, reptiles, plants, status notes</span></div>
            </div>
            <div class="research-item">
              <div class="research-icon"><i data-lucide="map"></i></div>
              <div class="research-copy"><strong>Habitat layers</strong><span>Public map plus restricted scientific overlays</span></div>
            </div>
            <div class="research-item">
              <div class="research-icon"><i data-lucide="clipboard-check"></i></div>
              <div class="research-copy"><strong>Field protocols</strong><span>Transects, checklists, survey templates</span></div>
            </div>
            <div class="research-item">
              <div class="research-icon"><i data-lucide="file-text"></i></div>
              <div class="research-copy"><strong>Data request</strong><span>Institution details, purpose, approval status</span></div>
            </div>
          </div>
        </div>
        ${tabbar("research")}
      </div>
    `
  },
  updates: {
    eyebrow: "Field Updates",
    title: "Verified updates from park and state-level officials.",
    body:
      "The public app can carry department-approved field notes, advisories, events, workshops, galleries, newsletters, and conservation stories, with publishing controlled through the admin console.",
    tags: ["Verified updates", "Newsletters", "Events"],
    html: `
      <div class="app-screen">
        <div class="app-hero" style="background-image:url('https://www.tourism.rajasthan.gov.in/content/dam/rajasthan-tourism/english/city/explore/303.jpg')">
          <div class="app-status"><span>Official Updates</span><span>Verified</span></div>
          <h3 class="app-title">Field bulletin</h3>
          <p class="app-subtitle">Department-approved updates, advisories, media, and events.</p>
        </div>
        <div class="app-content">
          <div class="app-section-title">
            <h4>Latest official updates</h4>
            <span class="small-link">All parks</span>
          </div>
          <div class="feed-list">
            <div class="feed-item">
              <div class="feed-icon"><i data-lucide="megaphone"></i></div>
              <div class="feed-copy"><strong>Visitor advisory</strong><span>Sariska route update approved by park office</span></div>
              <span class="status-pill orange">Alert</span>
            </div>
            <div class="feed-item">
              <div class="feed-icon"><i data-lucide="image"></i></div>
              <div class="feed-copy"><strong>Photographer gallery</strong><span>New approved images from Ranthambore</span></div>
              <span class="status-pill blue">Gallery</span>
            </div>
            <div class="feed-item">
              <div class="feed-icon"><i data-lucide="calendar-days"></i></div>
              <div class="feed-copy"><strong>Nature education workshop</strong><span>Registration details for school groups</span></div>
              <span class="status-pill">Event</span>
            </div>
            <div class="feed-item">
              <div class="feed-icon"><i data-lucide="newspaper"></i></div>
              <div class="feed-copy"><strong>Monthly field newsletter</strong><span>Highlights from five protected areas</span></div>
              <span class="status-pill">News</span>
            </div>
          </div>
        </div>
        ${tabbar("updates")}
      </div>
    `
  }
};

const adminViews = {
  overview: {
    kicker: "State Super User",
    title: "Rajasthan Wildlife Publishing Console",
    profile: "Two-step verified",
    stats: [
      ["18", "items awaiting approval"],
      ["7", "active field advisories"],
      ["34", "protected-area modules"],
      ["124k", "monthly public views"]
    ],
    cards: [
      {
        icon: "newspaper",
        title: "CMS Publishing Queue",
        rows: [
          ["Ranthambore cub update", "Media review"],
          ["Keoladeo winter bird guide", "Ready"],
          ["Desert NP interpretation video", "Draft"]
        ]
      },
      {
        icon: "shield-alert",
        title: "Moderation And Approvals",
        html: `
          <div class="approval-flow">
            <span>Park Editor</span>
            <i data-lucide="arrow-right" aria-hidden="true"></i>
            <span>Media Reviewer</span>
            <i data-lucide="arrow-right" aria-hidden="true"></i>
            <span>State Admin</span>
          </div>
          <p>Every public update carries reviewer identity, timestamp, version history, and rollback option.</p>
        `
      },
      {
        icon: "users-round",
        title: "Super-User Control",
        html: `
          <div class="role-grid">
            <span>State Admin</span>
            <span>Park Director</span>
            <span>Range Editor</span>
            <span>Media Reviewer</span>
            <span>Research Partner</span>
            <span>Read-only Auditor</span>
          </div>
        `
      },
      {
        icon: "bell-ring",
        title: "Advisories And Alerts",
        html: `
          <div class="alert-preview">
            <strong>Route closure: Sariska Gate 2</strong>
            <span>Send to Sariska followers, website banner, and app notification</span>
          </div>
          <button class="admin-action">Review Alert</button>
        `
      }
    ]
  },
  cms: {
    kicker: "Content Management",
    title: "CMS For Park Pages, Media, Events, And Newsletters",
    profile: "State approval required",
    stats: [
      ["42", "draft content items"],
      ["9", "scheduled posts"],
      ["6", "newsletter editions"],
      ["312", "approved media assets"]
    ],
    cards: [
      {
        icon: "file-pen-line",
        title: "Structured Content Types",
        rows: [
          ["Park profile", "Landscape, access, facilities"],
          ["Field update", "Text, gallery, video"],
          ["Newsletter", "Monthly statewide edition"]
        ]
      },
      {
        icon: "image-plus",
        title: "Media Library",
        rows: [
          ["Photographer credit", "Required"],
          ["Usage permission", "Tracked"],
          ["Sensitive location check", "Enabled"]
        ]
      },
      {
        icon: "calendar-clock",
        title: "Publishing Calendar",
        rows: [
          ["Keoladeo bird week", "Scheduled"],
          ["World Environment Day", "Campaign"],
          ["Monsoon advisory pack", "Pending"]
        ]
      },
      {
        icon: "languages",
        title: "Language And Accessibility",
        html: `
          <div class="role-grid">
            <span>English</span>
            <span>Hindi</span>
            <span>Screen reader text</span>
            <span>Image captions</span>
            <span>Audio transcripts</span>
            <span>Offline pack sync</span>
          </div>
        `
      }
    ]
  },
  moderation: {
    kicker: "Moderation Workflow",
    title: "Controlled Approval Before Public Release",
    profile: "Audit logging active",
    stats: [
      ["18", "awaiting decision"],
      ["5", "sensitive-location checks"],
      ["3", "returned for edits"],
      ["100%", "versioned changes"]
    ],
    cards: [
      {
        icon: "list-checks",
        title: "Approval Stages",
        html: `
          <div class="approval-flow">
            <span>Draft</span>
            <i data-lucide="arrow-right" aria-hidden="true"></i>
            <span>Park Review</span>
            <i data-lucide="arrow-right" aria-hidden="true"></i>
            <span>State Approval</span>
            <i data-lucide="arrow-right" aria-hidden="true"></i>
            <span>Publish</span>
          </div>
          <p>Each stage can require comments, media checks, and reviewer confirmation before public visibility.</p>
        `
      },
      {
        icon: "map-pin-off",
        title: "Sensitive Information Controls",
        rows: [
          ["Precise sighting location", "Restricted"],
          ["Camera trap metadata", "Hidden"],
          ["Research-only layer", "Permissioned"]
        ]
      },
      {
        icon: "history",
        title: "Version History",
        rows: [
          ["Previous public copy", "Restorable"],
          ["Reviewer comments", "Attached"],
          ["Rollback action", "Available"]
        ]
      },
      {
        icon: "shield-check",
        title: "Publication Standards",
        html: `
          <div class="role-grid">
            <span>Official source</span>
            <span>Caption checked</span>
            <span>Credit verified</span>
            <span>Location reviewed</span>
            <span>Legal note</span>
            <span>Archive ready</span>
          </div>
        `
      }
    ]
  },
  users: {
    kicker: "Super-User Administration",
    title: "Role-Based Access Across State And Park Teams",
    profile: "Privileged access",
    stats: [
      ["12", "state admins"],
      ["58", "park editors"],
      ["21", "media reviewers"],
      ["14", "research partners"]
    ],
    cards: [
      {
        icon: "crown",
        title: "State Super User",
        rows: [
          ["Create park modules", "Allowed"],
          ["Assign department roles", "Allowed"],
          ["Emergency rollback", "Allowed"]
        ]
      },
      {
        icon: "trees",
        title: "Park-Level Roles",
        rows: [
          ["Park Director", "Approve park updates"],
          ["Range Editor", "Create field posts"],
          ["Guide Coordinator", "Manage audio routes"]
        ]
      },
      {
        icon: "microscope",
        title: "Research Access",
        rows: [
          ["Institution profile", "Required"],
          ["Data request purpose", "Required"],
          ["Export permission", "Time-bound"]
        ]
      },
      {
        icon: "key-round",
        title: "Security Rules",
        html: `
          <div class="role-grid">
            <span>Two-step login</span>
            <span>Role expiry</span>
            <span>IP review</span>
            <span>Audit log</span>
            <span>Access revoke</span>
            <span>Read-only audit</span>
          </div>
        `
      }
    ]
  },
  alerts: {
    kicker: "Advisory Control",
    title: "Emergency Notices, Closures, And Visitor Alerts",
    profile: "Priority channel",
    stats: [
      ["7", "active alerts"],
      ["4", "park-specific"],
      ["2", "statewide banners"],
      ["31k", "users reached"]
    ],
    cards: [
      {
        icon: "triangle-alert",
        title: "Live Advisory",
        html: `
          <div class="alert-preview">
            <strong>Sariska Gate 2 route watch</strong>
            <span>Visible in app, park page banner, and notification feed for Sariska followers.</span>
          </div>
          <button class="admin-action">Update Advisory</button>
        `
      },
      {
        icon: "send",
        title: "Targeting Controls",
        rows: [
          ["Ranthambore followers", "12.4k users"],
          ["All safari bookings", "Official handoff"],
          ["Researchers only", "Restricted channel"]
        ]
      },
      {
        icon: "clock",
        title: "Scheduled Notices",
        rows: [
          ["Monsoon route guidance", "15 June"],
          ["Guide workshop reminder", "21 June"],
          ["Keoladeo school visit note", "Draft"]
        ]
      },
      {
        icon: "archive",
        title: "Revocation And Archive",
        rows: [
          ["Expired alerts", "Auto archive"],
          ["Incorrect notice", "Rollback"],
          ["Public change log", "Available"]
        ]
      }
    ]
  },
  analytics: {
    kicker: "Statewide Analytics",
    title: "Usage, Content Performance, And Service Insights",
    profile: "Monthly report ready",
    stats: [
      ["124k", "monthly views"],
      ["18k", "park pack downloads"],
      ["9.2k", "booking handoffs"],
      ["740", "research exports"]
    ],
    cards: [
      {
        icon: "bar-chart-3",
        title: "Top Park Modules",
        html: `
          <div class="metric-list">
            <div><span>Ranthambore</span><strong style="width: 92%"></strong></div>
            <div><span>Keoladeo</span><strong style="width: 74%"></strong></div>
            <div><span>Sariska</span><strong style="width: 66%"></strong></div>
          </div>
        `
      },
      {
        icon: "download",
        title: "Offline Pack Adoption",
        rows: [
          ["Audio guides", "8.4k downloads"],
          ["Species checklists", "5.1k downloads"],
          ["Visitor maps", "4.5k downloads"]
        ]
      },
      {
        icon: "mouse-pointer-click",
        title: "Service Handoff",
        rows: [
          ["Safari booking link", "9.2k visits"],
          ["Zoo ticket link", "1.1k visits"],
          ["Permit guidance", "3.7k views"]
        ]
      },
      {
        icon: "file-chart-column",
        title: "Department Reports",
        html: `
          <div class="role-grid">
            <span>Monthly PDF</span>
            <span>Park report</span>
            <span>Alert reach</span>
            <span>Media views</span>
            <span>Research requests</span>
            <span>Audit export</span>
          </div>
        `
      }
    ]
  }
};

function renderRows(rows) {
  return rows
    .map(
      ([label, value]) => `
        <div class="admin-row">
          <span>${label}</span>
          <strong>${value}</strong>
        </div>
      `
    )
    .join("");
}

function renderAdminCard(card) {
  return `
    <article class="admin-card">
      <div class="admin-card-title">
        <i data-lucide="${card.icon}" aria-hidden="true"></i>
        <h4>${card.title}</h4>
      </div>
      ${card.rows ? renderRows(card.rows) : card.html}
    </article>
  `;
}

function renderAdminView(key) {
  const adminMain = document.querySelector("#admin-main");
  const adminButtons = Array.from(document.querySelectorAll("[data-admin-view]"));
  if (!adminMain) return;

  const view = adminViews[key] || adminViews.overview;
  adminMain.innerHTML = `
    <div class="admin-top">
      <div>
        <span class="admin-kicker">${view.kicker}</span>
        <h3>${view.title}</h3>
      </div>
      <div class="admin-profile">
        <i data-lucide="shield-check" aria-hidden="true"></i>
        <span>${view.profile}</span>
      </div>
    </div>

    <div class="admin-stats">
      ${view.stats
        .map(
          ([value, label]) => `
            <div><strong>${value}</strong><span>${label}</span></div>
          `
        )
        .join("")}
    </div>

    <div class="admin-workgrid">
      ${view.cards.map(renderAdminCard).join("")}
    </div>
  `;

  adminButtons.forEach((button) => {
    const isActive = button.dataset.adminView === key;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function tabbar(active) {
  const tabs = [
    ["discover", "compass", "Home"],
    ["park", "trees", "Park"],
    ["booking", "ticket-check", "Book"],
    ["research", "database", "Data"]
  ];

  return `
    <div class="tabbar">
      ${tabs
        .map(
          ([key, icon, label]) => `
            <span class="${active === key ? "selected" : ""}">
              <i data-lucide="${icon}"></i>
              ${label}
            </span>
          `
        )
        .join("")}
    </div>
  `;
}

const phoneScreen = document.querySelector("#phone-screen");
const screenNotes = document.querySelector("#screen-notes");
const buttons = Array.from(document.querySelectorAll(".screen-button"));

function renderScreen(key) {
  const screen = screens[key] || screens.discover;
  phoneScreen.innerHTML = screen.html;
  screenNotes.innerHTML = `
    <p class="eyebrow">${screen.eyebrow}</p>
    <h3>${screen.title}</h3>
    <p>${screen.body}</p>
    <div class="note-tags">
      ${screen.tags.map((tag) => `<span>${tag}</span>`).join("")}
    </div>
  `;
  buttons.forEach((button) => {
    button.classList.toggle("active", button.dataset.screen === key);
  });
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

buttons.forEach((button) => {
  button.addEventListener("click", () => renderScreen(button.dataset.screen));
});

document.querySelectorAll("[data-admin-view]").forEach((button) => {
  button.addEventListener("click", () => renderAdminView(button.dataset.adminView));
});

renderScreen("discover");
renderAdminView("overview");
