(() => {
  'use strict';
  const data = window.SITE_DATA;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));

  // Accept HTTPS/HTTP or same-site relative paths; reject script and data URLs.
  function safeUrl(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
      const url = new URL(value.trim(), location.href);
      if (location.protocol === 'file:' && /^[\w.-]+\//.test(value.trim()) && url.protocol === 'file:') return url.href;
      return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
    } catch { return ''; }
  }

  function link(label, value, options = {}) {
    const url = options.email ? value : safeUrl(value);
    if (!url) {
      return `<span class="unavailable" aria-disabled="true" title="${escape(label)} link coming soon">${escape(label)}</span>`;
    }
    const target = options.email ? '' : ' target="_blank" rel="noopener noreferrer"';
    const accessibleLabel = options.context ? ` aria-label="${escape(label)}: ${escape(options.context)}"` : '';
    return `<a href="${escape(url)}"${target}${accessibleLabel}>${escape(label)}</a>`;
  }

  const labels = { pdf: 'PDF', paper: 'Paper', code: 'Code', demo: 'Demo', pipeline: 'Pipeline', slides: 'Slides' };
  function resources(entry) {
    const links = Object.entries(entry.links || {}).filter(([, value]) => value);
    if (!links.length) return '';
    return `<div class="resource-links" role="group" aria-label="Resources for ${escape(entry.title)}">${links.map(([key, url]) => link(labels[key] || key, url, { context: entry.title })).join('')}</div>`;
  }

  document.title = data.name;
  document.querySelector('#name').innerHTML = `${escape(data.name)}<span class="name-period" aria-hidden="true">.</span>`;
  document.querySelector('#degree').textContent = data.degree;
  document.querySelector('#major').textContent = data.major;
  document.querySelector('#certificate').textContent = data.certificate;
  document.querySelector('#biography').innerHTML = data.bio.map((paragraph, i) => {
    const content = Array.isArray(paragraph)
      ? paragraph.map(part => typeof part === 'string' ? escape(part) : link(part.text, part.url)).join('')
      : escape(paragraph);
    const formatted = i === 0 ? content.replace('research interests', '<strong>$&</strong>') : content;
    return `<p>${formatted}</p>`;
  }).join('');
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ? `mailto:${data.email}` : '';
  document.querySelector('#contact-email').innerHTML = link(data.email, email, { email: true });
  document.querySelector('#profile-links').innerHTML = [
    link('Email', email, { email: true }),
    link('CV', data.cvUrl),
    link('GitHub', data.github),
    link('LinkedIn', data.linkedin)
  ].join('');

  document.querySelector('#publication-list').innerHTML = data.publications.map(publication => {
    const titleUrl = safeUrl(publication.links.paper) || safeUrl(publication.links.pdf);
    const title = titleUrl ? `<a href="${escape(titleUrl)}" target="_blank" rel="noopener noreferrer">${escape(publication.title)}</a>` : escape(publication.title);
    const authors = publication.authors.map(author => {
      const url = safeUrl(data.authorUrls?.[author]);
      const name = url ? link(author, url) : escape(author);
      return author === data.name ? `<strong>${name}</strong>` : name;
    }).join(', ');
    const imageUrl = safeUrl(publication.image);
    const figureUrl = safeUrl(publication.figureUrl) || imageUrl;
    const credit = publication.imageCredit ? ` title="${escape(publication.imageCredit)}"` : '';
    const thumbnail = imageUrl ? `<a class="research-image" href="${escape(figureUrl)}"${credit}><img src="${escape(imageUrl)}" alt="${escape(publication.imageAlt)}" loading="lazy"></a>` : '';
    const summary = publication.description ? `<p class="research-description">${escape(publication.description)}</p>` : '';
    const venues = [publication.presentation, publication.venue].filter(Boolean)
      .map(venue => `<p class="venue">${escape(venue)}</p>`).join('');
    return `<article class="entry publication" id="${escape(publication.id)}">${thumbnail}<div class="publication-copy"><h3>${title}</h3><p class="authors">${authors}</p>${venues}${summary}${resources(publication)}</div></article>`;
  }).join('');

  document.querySelector('#project-list').innerHTML = data.projects.length ? data.projects.map(project => {
    const titleUrl = safeUrl(project.links.demo) || safeUrl(project.links.code) || safeUrl(project.links.pdf);
    const title = titleUrl ? `<a href="${escape(titleUrl)}" target="_blank" rel="noopener noreferrer">${escape(project.title)}</a>` : escape(project.title);
    return `<article class="entry project" id="${escape(project.id)}"><h3>${title}</h3><p class="project-description">${escape(project.description)}</p>${resources(project)}</article>`;
  }).join('') : '<p class="empty-projects">Project materials will be added here.</p>';
})();
