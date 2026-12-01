(() => {
  'use strict';

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const showToast = (() => {
    let timer = null;
    return (message) => {
      const toast = document.getElementById('toast');
      if (!toast) return;
      toast.textContent = message;
      toast.hidden = false;
      clearTimeout(timer);
      timer = setTimeout(() => {
        toast.hidden = true;
      }, 2400);
    };
  })();

  const copyText = async (text, successMsg) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      showToast(successMsg);
    }
  };

  /* ------------------------------------------------------------------------
     1. Hero Terminal Widget
     ------------------------------------------------------------------------ */
  const terminalOutputs = {
    health: {
      latency: '12ms',
      lines: [
        { type: 'cmd', text: '$ curl -i https://api.yassa.dev/v1/health' },
        { type: 'muted', text: 'HTTP/1.1 200 OK' },
        { type: 'muted', text: 'Content-Type: application/json; charset=utf-8' },
        { type: 'raw', text: '{' },
        { type: 'kv', key: 'status', value: '"healthy"' },
        { type: 'kv', key: 'developer', value: `"${data.profile.name}"` },
        { type: 'kv', key: 'focus', value: '"Scalable APIs & Efficient Databases"' },
        { type: 'kv', key: 'location', value: `"${data.profile.location}"` },
        { type: 'kv', key: 'openToWork', value: 'true', kind: 'num', last: true },
        { type: 'raw', text: '}' },
      ],
    },
    whoami: {
      latency: '8ms',
      lines: [
        { type: 'cmd', text: '$ whoami --verbose' },
        { type: 'raw', text: `Name      : ${data.profile.name}` },
        { type: 'raw', text: `Title     : ${data.profile.role}` },
        { type: 'raw', text: `Mission   : ${data.profile.tagline}` },
        { type: 'raw', text: `Location  : ${data.profile.location}` },
        { type: 'raw', text: `Status    : ${data.profile.availability}` },
        { type: 'raw', text: `GitHub    : ${data.profile.github}` },
      ],
    },
    stack: {
      latency: '15ms',
      lines: [
        { type: 'cmd', text: '$ cat stack.json' },
        { type: 'raw', text: '{' },
        { type: 'kv', key: 'backend', value: '["Node.js", "Express.js", "REST"]' },
        { type: 'kv', key: 'databases', value: '["PostgreSQL", "MongoDB"]' },
        { type: 'kv', key: 'cloud', value: '["AWS"]' },
        { type: 'kv', key: 'frontend', value: '["React", "Next.js"]' },
        { type: 'kv', key: 'architecture', value: '"MVC & Modular REST"', last: true },
        { type: 'raw', text: '}' },
      ],
    },
  };

  function renderTerminal(cmdKey) {
    const body = document.getElementById('hero-terminal-body');
    const latencyEl = document.getElementById('terminal-latency');
    const entry = terminalOutputs[cmdKey];
    if (!body || !entry) return;

    body.innerHTML = entry.lines
      .map((line) => {
        if (line.type === 'cmd') {
          const [prompt, ...rest] = line.text.split(' ');
          return `<div class="term-line"><span class="term-prompt">${escapeHtml(prompt)}</span> <span class="term-cmd">${escapeHtml(rest.join(' '))}</span></div>`;
        }
        if (line.type === 'muted') {
          return `<div class="term-line term-muted">${escapeHtml(line.text)}</div>`;
        }
        if (line.type === 'kv') {
          const valClass = line.kind === 'num' ? 'term-num' : 'term-str';
          const comma = line.last ? '' : ',';
          return `<div class="term-line">  <span class="term-key">"${escapeHtml(line.key)}"</span>: <span class="${valClass}">${escapeHtml(line.value)}</span>${comma}</div>`;
        }
        return `<div class="term-line">${escapeHtml(line.text)}</div>`;
      })
      .join('');

    if (latencyEl) {
      latencyEl.textContent = `latency: ${entry.latency}`;
    }
  }

  function initHeroTerminal() {
    const tabs = document.querySelectorAll('.term-tab');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        renderTerminal(tab.dataset.cmd);
      });
    });
    renderTerminal('health');
  }

  /* ------------------------------------------------------------------------
     2. Tech Stack Matrix
     ------------------------------------------------------------------------ */
  function renderStackMatrix() {
    const container = document.getElementById('stack-grid');
    if (!container) return;

    container.innerHTML = data.stackCategories
      .map(
        (cat) => `
        <article class="stack-card">
          <div class="stack-card-head">
            <span class="stack-tier mono">${escapeHtml(cat.tier)}</span>
            <span class="stack-layer-badge mono">${escapeHtml(cat.layer)}</span>
          </div>
          <h3>${escapeHtml(cat.title)}</h3>
          <p>${escapeHtml(cat.description)}</p>
          <div class="tech-pills">
            ${cat.skills
              .map(
                (s) =>
                  `<span class="tech-pill${s.primary ? ' primary-pill' : ''}">${escapeHtml(s.name)}</span>`
              )
              .join('')}
          </div>
        </article>
      `
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     3. Featured Projects
     ------------------------------------------------------------------------ */
  function renderProjects() {
    const container = document.getElementById('projects-grid');
    if (!container) return;

    const projectCards = data.projects
      .map(
        (proj) => `
        <article class="project-card${proj.featured ? ' featured' : ''}">
          <div>
            <div class="project-top">
              <span class="project-badge">${escapeHtml(proj.badge)}</span>
              <span class="project-arch">${escapeHtml(proj.architecture)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <p class="project-desc">${escapeHtml(proj.description)}</p>
            <ul class="project-highlights">
              ${proj.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
            </ul>
          </div>

          <div class="project-footer">
            <div class="tech-pills">
              ${proj.tech
                .map((t) => `<span class="tech-pill primary-pill">${escapeHtml(t)}</span>`)
                .join('')}
            </div>
            <a
              href="${escapeHtml(proj.githubUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary btn-sm"
            >
              View Source on GitHub -&gt;
            </a>
          </div>
        </article>
      `
      )
      .join('');

    const repoOverviewCard = `
      <aside class="project-card repo-card">
        <div>
          <div class="project-top">
            <span class="project-badge">GITHUB REPOSITORIES</span>
            <span class="project-arch">@yassaarahman</span>
          </div>
          <h3 class="project-title">More Backend &amp; Full-Stack Work</h3>
          <p class="project-desc">
            Explore ongoing experiments, API services, PostgreSQL &amp; MongoDB schemas, and full-stack builds directly on GitHub.
          </p>
          <ul class="project-highlights">
            <li>REST API design patterns with Node.js &amp; Express.js</li>
            <li>Database modeling across PostgreSQL &amp; MongoDB</li>
            <li>React &amp; Next.js client integrations</li>
          </ul>
        </div>
        <div class="project-footer">
          <span class="mono" style="font-size: 0.78rem; color: var(--text-muted);">
            git remote: origin/main
          </span>
          <a
            href="${escapeHtml(data.profile.github)}?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-secondary btn-sm"
          >
            Browse GitHub -&gt;
          </a>
        </div>
      </aside>
    `;

    container.innerHTML = projectCards + repoOverviewCard;
  }

  /* ------------------------------------------------------------------------
     4. Interactive API Explorer
     ------------------------------------------------------------------------ */
  const endpoints = [
    {
      id: 'profile',
      method: 'GET',
      path: '/api/v1/profile',
      summary: 'Developer identity & availability',
      latencyMs: 11,
      payload: () => ({
        status: 'success',
        data: data.profile,
      }),
    },
    {
      id: 'stack',
      method: 'GET',
      path: '/api/v1/stack',
      summary: 'Backend, DB, cloud & frontend skills',
      latencyMs: 14,
      payload: () => ({
        status: 'success',
        data: {
          backend: ['Node.js', 'Express.js', 'REST APIs'],
          databasesAndInfra: ['PostgreSQL', 'MongoDB', 'AWS'],
          frontend: ['React', 'Next.js'],
          patterns: ['MVC Architecture', 'Layered Routing'],
        },
      }),
    },
    {
      id: 'projects',
      method: 'GET',
      path: '/api/v1/projects',
      summary: 'Featured engineering projects',
      latencyMs: 18,
      payload: () => ({
        status: 'success',
        count: data.projects.length,
        data: data.projects,
      }),
    },
    {
      id: 'experience',
      method: 'GET',
      path: '/api/v1/timeline',
      summary: 'Experience & CS education records',
      latencyMs: 13,
      payload: () => ({
        status: 'success',
        data: {
          experience: data.experience,
          education: data.education,
        },
      }),
    },
  ];

  let activeEndpoint = endpoints[0];
  let currentRawJson = '';

  function highlightJson(obj) {
    const json = JSON.stringify(obj, null, 2);
    currentRawJson = json;
    return json.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      (match) => {
        const safe = escapeHtml(match);
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            return `<span class="json-key">${safe}</span>`;
          }
          return `<span class="json-string">${safe}</span>`;
        }
        if (/true|false|null/.test(match)) {
          return `<span class="json-bool">${safe}</span>`;
        }
        return `<span class="json-number">${safe}</span>`;
      }
    );
  }

  function executeEndpoint(endpoint, animateJitter = false) {
    activeEndpoint = endpoint;
    const pathEl = document.getElementById('api-active-path');
    const methodEl = document.getElementById('api-active-method');
    const timeEl = document.getElementById('api-response-time');
    const outputEl = document.getElementById('api-response-output');

    if (pathEl) pathEl.textContent = endpoint.path;
    if (methodEl) methodEl.textContent = endpoint.method;

    const jitter = animateJitter ? Math.floor(Math.random() * 6) - 2 : 0;
    if (timeEl) timeEl.textContent = `${Math.max(7, endpoint.latencyMs + jitter)} ms`;
    if (outputEl) outputEl.innerHTML = highlightJson(endpoint.payload());

    document.querySelectorAll('.endpoint-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.endpointId === endpoint.id);
    });
  }

  function initApiExplorer() {
    const listEl = document.getElementById('endpoint-list');
    const sendBtn = document.getElementById('send-api-btn');
    const copyBtn = document.getElementById('copy-json-btn');

    if (listEl) {
      listEl.innerHTML = endpoints
        .map(
          (ep) => `
          <button type="button" class="endpoint-btn" data-endpoint-id="${escapeHtml(ep.id)}">
            <div class="endpoint-row">
              <span class="method-badge method-get">${escapeHtml(ep.method)}</span>
              <span class="mono" style="font-size: 0.78rem;">${escapeHtml(ep.path.replace('/api/v1', ''))}</span>
            </div>
            <span class="endpoint-summary">${escapeHtml(ep.summary)}</span>
          </button>
        `
        )
        .join('');

      listEl.querySelectorAll('.endpoint-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const found = endpoints.find((e) => e.id === btn.dataset.endpointId);
          if (found) executeEndpoint(found, true);
        });
      });
    }

    if (sendBtn) {
      sendBtn.addEventListener('click', () => {
        executeEndpoint(activeEndpoint, true);
        showToast(`200 OK — ${activeEndpoint.path}`);
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        copyText(currentRawJson, 'Copied JSON response to clipboard');
      });
    }

    executeEndpoint(endpoints[0], false);
  }

  /* ------------------------------------------------------------------------
     5. Experience & Education Timeline
     ------------------------------------------------------------------------ */
  function renderTimeline() {
    const container = document.getElementById('timeline-container');
    if (!container) return;

    const expItems = data.experience
      .map(
        (item) => `
        <div class="timeline-item">
          <span class="timeline-date mono">${escapeHtml(item.period)}</span>
          <h4 class="timeline-role">${escapeHtml(item.role)}</h4>
          <p class="timeline-org">${escapeHtml(item.organization)}</p>
          <p class="timeline-summary">${escapeHtml(item.summary)}</p>
        </div>
      `
      )
      .join('');

    const eduItems = data.education
      .map(
        (item) => `
        <div class="timeline-item">
          <span class="timeline-date mono">${escapeHtml(item.period)}</span>
          <h4 class="timeline-role">${escapeHtml(item.degree)}</h4>
          <p class="timeline-org">${escapeHtml(item.institution)}</p>
          <p class="timeline-summary">${escapeHtml(item.summary)}</p>
        </div>
      `
      )
      .join('');

    container.innerHTML = `
      <div class="timeline-column">
        <div class="timeline-col-head">
          <h3 class="timeline-col-title">Experience</h3>
          <span class="mono text-accent" style="font-size: 0.75rem;">git log --work</span>
        </div>
        <div class="timeline-list">${expItems}</div>
      </div>

      <div class="timeline-column">
        <div class="timeline-col-head">
          <h3 class="timeline-col-title">Education</h3>
          <span class="mono text-accent" style="font-size: 0.75rem;">git log --edu</span>
        </div>
        <div class="timeline-list">${eduItems}</div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     6. Contact Actions & Form
     ------------------------------------------------------------------------ */
  function initContact() {
    const copyEmailBtn = document.getElementById('copy-email-btn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () => {
        copyText(data.profile.email, `Copied ${data.profile.email}`);
      });
    }

    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const message = form.elements.message.value.trim();

      if (!name || !email || !message) {
        if (feedback) feedback.textContent = '400 Bad Request: Please fill all fields.';
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;

      if (feedback) {
        feedback.textContent = '200 OK: Opening your email client...';
      }
      showToast('Opening email draft...');
    });
  }

  /* ------------------------------------------------------------------------
     7. Mobile Menu & Command Palette (Ctrl+K)
     ------------------------------------------------------------------------ */
  function initNavigationAndPalette() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');

    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', () => {
        const isOpen = !mobileNav.hidden;
        mobileNav.hidden = isOpen;
        menuBtn.setAttribute('aria-expanded', String(!isOpen));
      });

      mobileNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileNav.hidden = true;
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const palette = document.getElementById('command-palette');
    const openBtn = document.getElementById('open-palette-btn');
    const closeBtn = document.getElementById('close-palette-btn');
    const input = document.getElementById('palette-input');
    const results = document.getElementById('palette-results');

    const commands = [
      { label: 'Go to Stack & Architecture', hint: '#architecture', action: () => (location.hash = '#architecture') },
      { label: 'Go to Featured Projects', hint: '#projects', action: () => (location.hash = '#projects') },
      { label: 'Go to Interactive API Explorer', hint: '#api-explorer', action: () => (location.hash = '#api-explorer') },
      { label: 'Go to Experience & Education', hint: '#timeline', action: () => (location.hash = '#timeline') },
      { label: 'Go to Contact', hint: '#contact', action: () => (location.hash = '#contact') },
      { label: 'Copy Email Address', hint: data.profile.email, action: () => copyText(data.profile.email, `Copied ${data.profile.email}`) },
      { label: 'Open GitHub Profile', hint: 'github.com/yassaarahman', action: () => window.open(data.profile.github, '_blank', 'noopener,noreferrer') },
      { label: 'Open LinkedIn Profile', hint: 'linkedin.com/in/yassaarahman', action: () => window.open(data.profile.linkedin, '_blank', 'noopener,noreferrer') },
    ];

    function renderCommands(filter = '') {
      if (!results) return;
      const q = filter.trim().toLowerCase();
      const filtered = commands.filter(
        (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
      );

      results.innerHTML = filtered.length
        ? filtered
            .map(
              (c, idx) => `
            <li>
              <button type="button" class="palette-item" data-cmd-idx="${idx}">
                <span>${escapeHtml(c.label)}</span>
                <span class="palette-hint">${escapeHtml(c.hint)}</span>
              </button>
            </li>`
            )
            .join('')
        : `<li class="palette-item" style="color: var(--text-muted); cursor: default;">No matching commands</li>`;

      results.querySelectorAll('.palette-item[data-cmd-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cmd = filtered[Number(btn.dataset.cmdIdx)];
          if (cmd) {
            closePalette();
            cmd.action();
          }
        });
      });
    }

    function openPalette() {
      if (!palette) return;
      palette.hidden = false;
      if (input) {
        input.value = '';
        renderCommands('');
        input.focus();
      }
    }

    function closePalette() {
      if (!palette) return;
      palette.hidden = true;
    }

    if (openBtn) openBtn.addEventListener('click', openPalette);
    if (closeBtn) closeBtn.addEventListener('click', closePalette);
    if (palette) {
      palette.addEventListener('click', (e) => {
        if (e.target === palette) closePalette();
      });
    }
    if (input) {
      input.addEventListener('input', () => renderCommands(input.value));
    }

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (palette && palette.hidden) openPalette();
        else closePalette();
      } else if (e.key === 'Escape' && palette && !palette.hidden) {
        closePalette();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Initialize Application
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initHeroTerminal();
    renderStackMatrix();
    renderProjects();
    initApiExplorer();
    renderTimeline();
    initContact();
    initNavigationAndPalette();
  });
})();
