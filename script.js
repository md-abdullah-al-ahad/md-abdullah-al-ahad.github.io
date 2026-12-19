(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const {
    personalInfo,
    stats,
    leadResearch,
    projects,
    experience,
    honors,
    coreTools,
    contactLinks,
  } = data;

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  // Topbar & Masthead
  const formattedDate = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  document.getElementById('topbar-motto').textContent = `\u201C${personalInfo.mastheadMotto}\u201D`;
  document.getElementById('topbar-date').textContent = `\u2726 ${formattedDate} \u2726`;
  document.getElementById('topbar-edition').textContent = personalInfo.edition;

  document.getElementById('masthead-name').textContent = personalInfo.name;
  document.getElementById('tagline-left').textContent = personalInfo.taglineLeft;
  document.getElementById('tagline-center').textContent = `\u2014 ${personalInfo.taglineCenter} \u2014`;
  document.getElementById('tagline-right').textContent = personalInfo.taglineRight;

  // Bulletin modal controller
  const backdrop = document.getElementById('bulletin-backdrop');
  const sheet = document.getElementById('bulletin-sheet');
  const closeBtn = document.getElementById('bulletin-close');

  function openBulletin(item) {
    document.getElementById('bulletin-kicker').textContent = item.kicker || '';
    document.getElementById('bulletin-title').textContent = item.title || '';

    const sub = document.getElementById('bulletin-subtitle');
    sub.textContent = item.subtitle || '';
    sub.hidden = !item.subtitle;

    document.getElementById('bulletin-summary').textContent = item.summary || '';

    const hlWrap = document.getElementById('bulletin-highlights-wrap');
    const hlList = document.getElementById('bulletin-highlights');
    hlList.replaceChildren();
    if (item.highlights && item.highlights.length) {
      item.highlights.forEach((pt) => hlList.appendChild(el('li', null, pt)));
      hlWrap.hidden = false;
    } else {
      hlWrap.hidden = true;
    }

    const techWrap = document.getElementById('bulletin-tech-wrap');
    const tags = document.getElementById('bulletin-tags');
    tags.replaceChildren();
    if (item.tech && item.tech.length) {
      item.tech.forEach((t) => tags.appendChild(el('span', 'tool-chip', t)));
      techWrap.hidden = false;
    } else {
      techWrap.hidden = true;
    }

    const note = document.getElementById('bulletin-note');
    note.textContent = item.statusNote || '';
    note.hidden = !item.statusNote;

    const actions = document.getElementById('bulletin-actions');
    actions.replaceChildren();
    if (item.links && item.links.length) {
      item.links.forEach((link) => {
        const a = el('a', 'gazette-btn btn-primary', `${link.label} \u2192`);
        a.href = link.url;
        a.target = '_blank';
        a.rel = 'noreferrer';
        actions.appendChild(a);
      });
      actions.hidden = false;
    } else {
      actions.hidden = true;
    }

    backdrop.hidden = false;
    closeBtn.focus();
  }

  function closeBulletin() {
    backdrop.hidden = true;
  }

  closeBtn.addEventListener('click', closeBulletin);
  backdrop.addEventListener('click', closeBulletin);
  sheet.addEventListener('click', (e) => e.stopPropagation());
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !backdrop.hidden) closeBulletin();
  });

  // Lead Research Story
  document.getElementById('lead-kicker').textContent = leadResearch.kicker;
  const leadBtn = document.getElementById('lead-headline-btn');
  leadBtn.textContent = leadResearch.headline;
  document.getElementById('lead-summary').textContent = leadResearch.summary;
  document.getElementById('lead-repo-link').href = leadResearch.links[0].url;

  const openLead = () =>
    openBulletin({
      kicker: leadResearch.kicker,
      title: leadResearch.headline,
      subtitle: leadResearch.venue,
      summary: leadResearch.summary,
      highlights: leadResearch.highlights,
      tech: leadResearch.tech,
      links: leadResearch.links,
    });

  leadBtn.addEventListener('click', openLead);
  document.getElementById('lead-bulletin-btn').addEventListener('click', openLead);

  // Selected Works
  const projectsList = document.getElementById('projects-list');
  projects.forEach((project) => {
    const card = el('button', 'dispatch-card');
    card.type = 'button';

    const head = el('div', 'dispatch-card-head');
    head.appendChild(el('span', 'dispatch-card-title', project.title));
    head.appendChild(el('span', 'dispatch-card-tag', project.tag));

    const summary = el('p', 'dispatch-card-summary', project.summary);

    const foot = el('div', 'dispatch-card-foot');
    foot.appendChild(el('span', 'dispatch-card-tech', project.tech.slice(0, 4).join(' \u00B7 ')));
    foot.appendChild(el('span', 'dispatch-card-more', 'Bulletin \u2192'));

    card.append(head, summary, foot);
    card.addEventListener('click', () =>
      openBulletin({
        kicker: `Selected Dispatch \u00B7 ${project.tag} \u00B7 ${project.date}`,
        title: project.title,
        subtitle: project.summary,
        summary: project.summary,
        highlights: project.highlights,
        tech: project.tech,
        links: project.links,
        statusNote: project.statusNote,
      })
    );
    projectsList.appendChild(card);
  });

  // Center Column: Portrait, Stats, Ledger, Quote, Tools
  const portraitImg = document.getElementById('portrait-img');
  portraitImg.src = personalInfo.avatar;
  portraitImg.alt = personalInfo.name;
  document.getElementById('portrait-caption').textContent = personalInfo.avatarCaption;
  document.getElementById('power-line').textContent = personalInfo.powerLine;

  const statsStrip = document.getElementById('stats-strip');
  stats.forEach((item) => {
    const cell = el('div', 'stat-cell');
    cell.appendChild(el('span', 'stat-value', item.value));
    cell.appendChild(el('span', 'stat-label', item.label));
    statsStrip.appendChild(cell);
  });

  const ledgerBox = document.getElementById('ledger-box');
  [
    ['Role', personalInfo.currentRole],
    ['Education', personalInfo.institution],
    ['Focus', personalInfo.researchFocus],
    ['Base', personalInfo.location],
  ].forEach(([key, val]) => {
    const row = el('div', 'ledger-row');
    row.appendChild(el('span', 'ledger-key', key));
    row.appendChild(el('span', 'ledger-val', val));
    ledgerBox.appendChild(row);
  });

  document.getElementById('research-quote').textContent = `\u201C${personalInfo.researchQuote}\u201D`;
  document.getElementById('research-quote-cite').textContent = `\u2014 ${personalInfo.researchQuoteCite}`;

  const toolsGrid = document.getElementById('tools-grid');
  coreTools.forEach((tool) => toolsGrid.appendChild(el('span', 'tool-chip', tool)));

  // Right Column: Chronology, Honors, Classifieds, CV
  const expList = document.getElementById('experience-list');
  experience.forEach((item) => {
    const card = el('button', 'timeline-card');
    card.type = 'button';

    const head = el('div', 'timeline-head');
    head.appendChild(el('span', 'timeline-org', item.org));
    head.appendChild(el('span', 'timeline-period', item.period));

    card.append(
      head,
      el('p', 'timeline-role', item.role),
      el('p', 'timeline-summary', item.summary),
      el('span', 'timeline-more', 'Inspect Record \u2192')
    );

    card.addEventListener('click', () =>
      openBulletin({
        kicker: `Chronology \u00B7 ${item.period}`,
        title: `${item.role} \u2014 ${item.org}`,
        subtitle: item.summary,
        summary: item.summary,
        highlights: item.highlights,
        tech: item.tech,
        links: item.links,
      })
    );
    expList.appendChild(card);
  });

  const honorsList = document.getElementById('honors-list');
  honors.forEach((honor) => {
    const li = el('li', 'honor-item');
    li.appendChild(el('span', 'honor-title', `${honor.title}: `));
    li.appendChild(el('span', 'honor-detail', honor.detail));
    honorsList.appendChild(li);
  });

  const classifiedsGrid = document.getElementById('classifieds-grid');
  contactLinks.forEach((link) => {
    const a = el('a', 'classified-card');
    a.href = link.url;
    a.target = '_blank';
    a.rel = 'noreferrer';
    a.appendChild(el('span', 'classified-code', link.code));
    a.appendChild(el('span', 'classified-label', link.label));
    classifiedsGrid.appendChild(a);
  });

  document.getElementById('cv-download-btn').href = personalInfo.cvUrl;
})();
