// Run `npm run dev` first. Browser tooling is development-only.
const { chromium } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const assert = require('node:assert/strict');
const { existsSync, readFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

(async () => {
  const executablePath = process.env.CHROMIUM_PATH || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const base = process.env.BASE_URL || 'http://127.0.0.1:8000';
    await page.goto(base);
    assert.equal(await page.title(), 'Ikjoo Oh');
    const profileLinks = page.locator('header #profile-links');
    assert.deepEqual(await profileLinks.getByRole('link').allInnerTexts(), ['Email', 'CV', 'GitHub', 'LinkedIn']);
    assert.doesNotMatch(await profileLinks.innerText(), /\bSOP\b/);
    assert.doesNotMatch(await page.locator('header').innerText(), /\bio\./i);
    const about = page.locator('#about');
    const name = about.getByRole('heading', { name: /Ikjoo Oh/, level: 1 });
    const degree = about.locator('#degree');
    assert.match(await degree.innerText(), /Undergraduate Student at (?:the )?University of Wisconsin[–-]Madison/i);
    const intro = (await about.innerText()).replace(/\s+/g, ' ');
    assert.match(intro, /Ikjoo Oh\.? Undergraduate Student at .*?Major: Computer Sciences and Data Science Certificate: Economic Analytics ioh22@wisc\.edu/i);
    const contact = about.getByRole('link', { name: 'ioh22@wisc.edu', exact: true });
    assert.equal(await contact.innerText(), 'ioh22@wisc.edu');
    assert.equal(await contact.getAttribute('href'), 'mailto:ioh22@wisc.edu');
    const biography = about.locator('#biography');
    const paragraphs = biography.locator('p');
    assert.equal(await paragraphs.count(), 4);
    const firstBio = paragraphs.first();
    assert.equal(await firstBio.innerText(), 'My research interests include computer vision, language models, vision-language models (VLMs), and foundation models.');
    const boldText = await biography.evaluate(section => {
      const text = document.createTreeWalker(section, NodeFilter.SHOW_TEXT);
      let bold = '';
      while (text.nextNode()) {
        if (Number(getComputedStyle(text.currentNode.parentElement).fontWeight) >= 600) bold += text.currentNode.textContent;
      }
      return bold;
    });
    assert.equal(boldText, 'research interests');
    const biographyLinks = await paragraphs.evaluateAll(elements => elements.map(paragraph =>
      Array.from(paragraph.querySelectorAll('a'), link => [link.textContent, link.href])
    ));
    assert.deepEqual(biographyLinks, [
      [],
      [
        ['Hantang Qin', 'https://scholar.google.com/citations?user=GJ1sXOUAAAAJ&hl=en'],
        ['Pengyu Zhang', 'https://scholar.google.com/citations?user=SIP-HDIAAAAJ&hl=en']
      ],
      [['Taehoon Ko', 'https://scholar.google.com/scholar?q=author%3A%22Taehoon+Ko%22+medical+informatics']],
      []
    ]);
    assert.match(await paragraphs.nth(1).innerText(), /Professor Hantang Qin\. I work closely with Pengyu Zhang/);
    assert.match(await paragraphs.nth(2).innerText(), /^Previously, I worked with Professor Taehoon Ko/);
    assert.match(await paragraphs.nth(3).innerText(), /^In industry, I’m currently an intern/);
    const news = page.locator('#news');
    const preprintUrl = 'https://arxiv.org/abs/2611.38633';
    const newsItems = news.getByRole('listitem');
    assert.equal(await newsItems.first().getByRole('link').getAttribute('href'), preprintUrl);
    assert.match(await newsItems.nth(1).innerText(), /AMIA 2026/);
    assert.deepEqual(await news.evaluate(section => [
      section.previousElementSibling?.id, section.nextElementSibling?.id
    ]), ['about', 'publications'], 'Latest News should follow the introduction and precede publications');
    const portrait = page.locator('.profile-photo');
    assert.ok(await portrait.getAttribute('alt'), 'The portrait needs alternative text');
    await portrait.evaluate(img => img.decode());
    const publications = page.locator('#publication-list .publication');
    assert.equal(await publications.count(), 4);
    const iise = publications.nth(1);
    assert.equal(await iise.getAttribute('id'), 'manufacturing-monitoring');
    assert.equal(await iise.locator('.authors').innerText(), 'P. Zhang, H. Ouidadi, Ikjoo Oh, J. Yun, H. Qin');
    assert.equal(await iise.locator('.authors strong').innerText(), 'Ikjoo Oh');
    assert.equal(await iise.locator('.venue').innerText(), 'IISE Annual Conference, 2027 (Abstract submitted)');
    assert.equal(await iise.locator('.research-image, img').count(), 0);
    assert.equal((await iise.locator('h3').boundingBox()).x, (await publications.first().locator('h3').boundingBox()).x);
    const authorLinks = publications.locator('.authors a[href^="https://"]');
    assert.ok((await authorLinks.allTextContents()).some(author => author !== 'Ikjoo Oh'), 'Link a collaborator profile');
    assert.equal(await publications.locator('.research-description').count(), 4);
    const solar = publications.nth(2);
    assert.equal(await solar.getAttribute('id'), 'solar-filament');
    assert.equal(await solar.locator('h3 a').getAttribute('href'), preprintUrl);
    assert.equal(await solar.getByRole('link', { name: /^Paper:/ }).getAttribute('href'), preprintUrl);
    assert.equal(await solar.getByRole('link', { name: /^Code:/ }).getAttribute('href'), 'https://github.com/ikjoo5/solar_filament');
    const figures = await publications.locator('img').all();
    assert.equal(figures.length, 3);
    for (const figure of figures) {
      await figure.scrollIntoViewIfNeeded();
      await figure.evaluate(img => img.decode());
      assert.ok(await figure.getAttribute('alt'));
    }
    const clinical = page.locator('#clinical-terminology');
    const clinicalLines = (await clinical.innerText()).split('\n').map(line => line.trim()).filter(Boolean);
    const conferenceLine = clinicalLines.indexOf('AMIA 2026 Oral Presentation');
    assert.ok(conferenceLine >= 0, 'Show the AMIA oral presentation on its own line');
    assert.equal(clinicalLines[conferenceLine + 1], 'JAMIA R&R', 'Show the journal status immediately below the conference');
    const slidesUrl = new URL(await clinical.getByRole('link', { name: /^Slides/ }).getAttribute('href'), base);
    assert.equal(slidesUrl.href, new URL('assets/AMIA-2026-S116.pdf', base).href);
    const figureUrl = new URL(await clinical.locator('a:has(img)').getAttribute('href'), base);
    assert.equal(figureUrl.href, slidesUrl.href + '#page=12');
    const slides = await page.request.get(slidesUrl.href);
    assert.equal(slides.status(), 200);
    assert.equal((await slides.body()).subarray(0, 5).toString(), '%PDF-');
    await page.evaluate(() => window.scrollTo(0, 0));
    const projects = page.locator('#project-list .project');
    const initialProjectCount = await projects.count();
    assert.ok(initialProjectCount > 0);
    const ovarianDescription = await page.locator('#ovarian-tumor .project-description').innerText();
    assert.match(ovarianDescription, /84% accuracy/);
    const staticContext = await browser.newContext({ javaScriptEnabled: false });
    const staticPage = await staticContext.newPage();
    await staticPage.goto(new URL('#ovarian-tumor', base).href);
    const staticProject = staticPage.locator('#ovarian-tumor:target');
    assert.equal(await staticProject.locator('.project-description').innerText(), ovarianDescription);
    await staticPage.waitForFunction(() => {
      const target = document.querySelector('#ovarian-tumor:target');
      const box = target.getBoundingClientRect();
      return box.top < innerHeight && box.bottom > 0;
    });
    assert.equal(await staticPage.getByRole('link', { name: 'Projects', exact: true }).getAttribute('href'), '#projects');
    await staticContext.close();
    assert.equal(await page.getByRole('link', { name: 'Email', exact: true }).getAttribute('href'), 'mailto:ioh22@wisc.edu');
    assert.equal(await page.locator('.unavailable[href]').count(), 0);
    const pdf = await page.request.get(await page.getByRole('link', { name: 'CV', exact: true }).getAttribute('href'));
    assert.equal(pdf.status(), 200);
    assert.equal((await pdf.body()).subarray(0, 5).toString(), '%PDF-');

    async function checkAccessibility(label) {
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      assert.deepEqual(violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) })), [], label);
    }
    await page.screenshot({ path: join(tmpdir(), 'portfolio-desktop.png'), fullPage: true });
    await checkAccessibility('Desktop accessibility');
    await page.locator('header nav a[href="#publications"]').click();
    assert.equal(new URL(page.url()).hash, '#publications');
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(base);
    await page.screenshot({ path: join(tmpdir(), 'portfolio-mobile.png'), fullPage: true });
    await checkAccessibility('Mobile accessibility');
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Overflow at ${width}px`);
      const [latest, previous] = await Promise.all([newsItems.first().boundingBox(), newsItems.nth(1).boundingBox()]);
      assert.ok(previous.y >= latest.y + latest.height - 1, `Stack news entries at ${width}px`);
      const [headingBox, degreeBox] = await Promise.all([name.boundingBox(), degree.boundingBox()]);
      assert.ok(headingBox && degreeBox && degreeBox.y >= headingBox.y + headingBox.height - 1, `Show undergraduate status beneath the name at ${width}px`);
    }

    // Exercise the editing workflow: local PDFs, external URLs, author highlighting,
    // an added project, and refusal to turn unsafe URLs into active links.
    const content = readFileSync(join(__dirname, '..', 'site-data.js'), 'utf8');
    await page.route(url => url.pathname === new URL('site-data.js', base).pathname, route => route.fulfill({
      contentType: 'text/javascript',
      body: `${content}\n
        window.SITE_DATA.linkedin = 'https://www.linkedin.com/in/configured-profile/';
        window.SITE_DATA.publications[0].links = { pdf: 'assets/CV_IkjooOh.pdf' };
        window.SITE_DATA.publications[0].venue = 'Test venue';
        window.SITE_DATA.projects.push({ id: 'configured-project', title: 'Configured project', description: 'A newly added project.', links: { demo: 'https://example.com/demo', code: 'javascript:alert(1)' } });
        window.SITE_DATA.projects.push({ id: 'new-project', title: '<New project>', description: 'Added in the data file.', links: { pdf: 'assets/CV_IkjooOh.pdf' } });`
    }));
    await page.reload();
    assert.equal(await profileLinks.getByRole('link', { name: 'LinkedIn' }).getAttribute('href'), 'https://www.linkedin.com/in/configured-profile/');
    assert.match(await publications.first().locator('a[href$="CV_IkjooOh.pdf"]').first().getAttribute('href'), /CV_IkjooOh\.pdf$/);
    assert.match(await publications.first().innerText(), /Test venue/);
    assert.equal(await page.locator('#configured-project .resource-links a').getAttribute('href'), 'https://example.com/demo');
    assert.equal(await page.locator('a[href^="javascript:"]').count(), 0);
    assert.equal(await page.locator('#new-project h3').innerText(), '<New project>');
    assert.equal(await projects.count(), initialProjectCount + 2);
    assert.equal(await page.locator('.empty-projects').count(), 0);
    assert.deepEqual(errors, []);
    console.log('PASS: news, portrait, publications, projects, author links, navigation, CV PDF, editable resources, safe URLs, responsive layouts, and accessibility checks.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
