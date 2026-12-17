/* =========================================================
   Assistant Microsoft Surface — fnac.com (prototype cliquable)
   Pas de dépendances. Fonctionne en ouvrant index.html.
   Liens directs utiles pour la revue :
     #q1 … #q6   → écran de question
     #resultats  → résultats avec des réponses de démonstration
   ========================================================= */
(() => {
  'use strict';

  /* ---------- Icônes ---------- */
  const I = {
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5.5-6.5 6.5 6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 5.5 6.5 6.5-6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    restart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.7-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M19.5 3.5v4.8h-4.8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chevDown: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    pdf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.5 6 .8-4.4 4.1 1.1 5.9L12 16.9l-5.3 2.9 1.1-5.9L3.4 9.8l6-.8L12 3.5Z" fill="currentColor"/></svg>'
  };

  /* ---------- Questions (FR, identiques à l’assistant fnac.com) ---------- */
  const Q = [
    { id: 'usage', label: 'Usage', multi: false, ar: '4 / 3',
      title: 'Comment utiliserez-vous votre Surface la plupart du temps ?', hint: 'Veuillez en choisir un',
      options: [
        { id: 'maison', t: 'Pour la maison', chip: 'Pour la maison', img: 'q/q1-maison.jpg' },
        { id: 'ecole', t: 'Pour l’école', chip: 'Pour l’école', img: 'q/q1-ecole.jpg' },
        { id: 'travail', t: 'Pour le travail', chip: 'Pour le travail', img: 'q/q1-travail.jpg' }
      ] },
    { id: 'activites', label: 'Activités', multi: true, ar: '1 / 1',
      title: 'Dites-nous ce que vous allez faire sur votre Surface ?', hint: 'Choisissez-en autant que vous voulez',
      // Les réponses de cette question dépendent de la réponse à la question 1 (comme sur fnac.com)
      get options() { return this.byUsage[S.answers.usage] || this.byUsage.ecole; },
      byUsage: {
        ecole: [
          { id: 'docs', t: 'Création de documents, présentations et prise de notes', s: 'documents et notes', info: 'Navigation sur le Web, courriel, achats, médias sociaux, musique en streaming et émissions', img: 'q/q2-docs.jpg' },
          { id: 'media', t: 'Création, édition ou stockage de fichiers multimédias', s: 'fichiers multimédias', info: 'Sélectionnez cette option si vous prévoyez de travailler avec de la musique, des photos ou des vidéos.', img: 'q/q2-media.jpg' },
          { id: 'visio', t: 'Diffusion en continu de conférences vidéo en ligne et accès aux cours', s: 'conférences vidéo et cours', info: 'Sélectionnez cette réponse si vous prévoyez de diffuser régulièrement des vidéos en ligne.', img: 'q/q2-visio.jpg' },
          { id: 'code', t: 'Apprentissage des applications de conception ou de programmation', s: 'conception ou programmation', info: 'Ceux-ci incluent un large éventail de programmes comme Adobe Creative Suite, Visual Studio Code, etc.', img: 'q/q2-code.jpg' }
        ],
        maison: [
          { id: 'videos', t: 'Regarder des vidéos', tags: ['visio'], img: 'q/q2-visio.jpg' },
          { id: 'chat', t: 'Chats et médias sociaux', tags: [], img: 'q/q2m-chat.jpg' },
          { id: 'web', t: 'Navigation et achats en ligne', s: 'navigation et achats', tags: [], img: 'q/q2m-web.jpg' },
          { id: 'creatif', t: 'Être créatif', info: 'Édition de contenu audio et vidéo. Écrire des blogs etc...', tags: ['media'], img: 'q/q2-code.jpg' },
          { id: 'productif', t: 'Être productif', info: 'Rédaction de courriels, gestion des finances personnelles, etc.', tags: ['docs'], img: 'q/q2m-prod.jpg' }
        ],
        travail: [
          { id: 'prog', t: 'Programmation', tags: ['code'], img: 'q/q2t-prog.jpg' },
          { id: 'concevoir', t: 'Concevoir', tags: ['media'], img: 'q/q2t-design.jpg' },
          { id: 'edition', t: 'Édition de photos, de musique et de vidéos', s: 'photo, musique et vidéo', tags: ['media'], img: 'q/q2-code.jpg' },
          { id: 'data', t: 'Utilisation de fichiers de données', s: 'fichiers de données', tags: ['docs'], img: 'q/q2m-web.jpg' },
          { id: 'business', t: 'Activités commerciales régulières', s: 'activités commerciales', tags: ['docs'], img: 'q/q2m-prod.jpg' }
        ]
      } },
    { id: 'format', label: 'Format', multi: false, ar: '16 / 9', center: true,
      title: 'Quel type de Surface recherchez-vous ?', hint: 'Veuillez en choisir un',
      options: [
        { id: 'portable', t: 'Ordinateur portable', d: 'Design traditionnel avec clavier attaché', chip: 'Ordinateur portable', img: 'q/q3-portable.jpg' },
        { id: '2en1', t: '2-en-1', d: 'Ordinateur portable avec clavier amovible', chip: '2-en-1', img: 'q/q3-2en1.jpg' }
      ] },
    { id: 'mobilite', label: 'Mobilité', multi: false, ar: '3 / 2',
      title: 'À quelle fréquence devez-vous débrancher et emporter votre Surface avec vous ?', hint: 'Veuillez en choisir un',
      options: [
        { id: 'jamais', t: 'Jamais', chip: 'Je ne la déplace jamais', img: 'q/q4-jamais.jpg' },
        { id: 'parfois', t: 'De temps en temps', chip: 'De temps en temps', img: 'q/q4-parfois.jpg' },
        { id: 'semaine', t: 'Quelques jours par semaine', chip: 'Quelques jours par semaine', img: 'q/q4-semaine.jpg' },
        { id: 'jour', t: 'Quotidiennement', chip: 'Tous les jours', img: 'q/q4-jour.jpg' }
      ] },
    { id: 'ecran', label: 'Écran', multi: false, ar: '1 / 1', icon: true, center: true,
      title: 'Quelle taille d’écran préférez-vous?', hint: 'Veuillez en choisir un',
      options: [
        { id: 'petit', t: 'Petit', d: 'Entre 10 - 13 »', chip: 'Petit écran (10–13")', img: 'q/q5-petit.png' },
        { id: 'moyen', t: 'Moyen', d: 'Entre 13 - 15 »', chip: 'Écran moyen (13–15")', img: 'q/q5-moyen.png' },
        { id: 'grand', t: 'Grand', d: '15 » ou plus', chip: 'Grand écran (15"+)', img: 'q/q5-grand.png' }
      ] },
    { id: 'stockage', label: 'Stockage', multi: false, ar: '4 / 3',
      title: 'Comment allez-vous stocker les fichiers et les données ?', hint: 'Veuillez en choisir un',
      options: [
        { id: 'appareil', t: 'Sur mon appareil', chip: 'Sur mon appareil', img: 'q/q6-appareil.jpg' },
        { id: 'externe', t: 'J’utilise un disque dur externe', s: 'disque dur externe', chip: 'Disque dur externe', img: 'q/q6-externe.png' },
        { id: 'cloud', t: 'Je télécharge mes fichiers dans le cloud', s: 'fichiers dans le cloud', chip: 'Stockage dans le cloud', img: 'q/q6-cloud.jpg' }
      ] }
  ];
  const RESULTS = Q.length;                         // index de l’étape « Résultats »
  const STEP_LABELS = [...Q.map((q, i) => String(i + 1)), 'Résultats'];

  /* ---------- Catalogue (produits réels fnac.com — Surface) ---------- */
  const P = [
    { id: 'pro11-256', name: 'PC Hybride 2 en 1 Microsoft Surface Pro 11e édition 13" Ecran tactile Copilot+ PC Qualcomm® Snapdragon® X Plus 16 Go RAM 256 SSD Platine', price: 1199.99, type: '2en1', screen: 13, ram: 16, ssd: 256, cpu: 'Snapdragon X Plus', tier: .5, img: 'p/pro11-256.jpg' },
    { id: 'laptop5-15', name: 'PC Portable Microsoft Surface Laptop 5 15\'\' Ecran tactile Intel Core i7 8 Go RAM 256 Go SSD Platine', price: 1219.99, type: 'portable', screen: 15, ram: 8, ssd: 256, cpu: 'Intel Core i7', tier: .6, img: 'p/laptop5-15.jpg' },
    { id: 'pro11-512', name: 'PC Hybride 2 en 1 Microsoft Surface Pro 11e édition 13" Ecran tactile Copilot+ PC Qualcomm® Snapdragon® X Plus 16 Go RAM 512 Go SSD Noir', price: 1449.99, type: '2en1', screen: 13, ram: 16, ssd: 512, cpu: 'Snapdragon X Plus', tier: .5, img: 'p/pro11-512.jpg' },
    { id: 'laptop7-15', name: 'PC Portable Microsoft Surface Laptop 7e édition 15" Ecran tactile Copilot+ PC Qualcomm® Snapdragon® X Elite 16 Go RAM 256 Go SSD Platine', price: 1549.99, type: 'portable', screen: 15, ram: 16, ssd: 256, cpu: 'Snapdragon X Elite', tier: 1, img: 'p/laptop7-15.jpg' },
    { id: 'laptop7-138', name: 'PC Portable Microsoft Surface Laptop 7e édition 13,8" Ecran tactile Copilot+ PC Qualcomm® Snapdragon® X Elite 16 Go RAM 512 Go SSD Noir', price: 1649.99, type: 'portable', screen: 13.8, ram: 16, ssd: 512, cpu: 'Snapdragon X Elite', tier: 1, img: 'p/laptop7-138.jpg' },
    { id: 'pro9-512', name: 'PC Hybride Microsoft Surface Pro 9 13" Ecran tactile Intel Core i7 16 Go RAM 512 Go SSD Platine', price: 1699.99, type: '2en1', screen: 13, ram: 16, ssd: 512, cpu: 'Intel Core i7', tier: .6, img: 'p/pro9-512.jpg' }
  ];

  /* ---------- Utilitaires ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const eur = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
  const money = n => eur.format(n).replace(/ /g, ' ');
  const diff = n => (n > 0 ? '+ ' : '− ') + money(Math.abs(n));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const inch = n => String(n).replace('.', ',') + '"';

  /* ---------- État ---------- */
  const DEMO = { usage: 'ecole', activites: ['docs', 'visio'], format: '2en1', mobilite: 'jour', ecran: 'petit', stockage: 'cloud' };
  const fresh = () => ({ usage: null, activites: [], format: null, mobilite: null, ecran: null, stockage: null });
  const S = { step: 0, answers: fresh(), compare: [], top: null, alts: [], override: null, excluded: [] };

  const stage = $('#stage'), nav = $('#nav');

  /* =========================================================
     Moteur de recommandation (simple, lisible)
     ========================================================= */
  function score(p, a) {
    let s = 0;
    s += p.type === a.format ? 5 : 0;
    const sizeMap = { petit: { 13: 3, 13.8: 1, 15: 0 }, moyen: { 13: 2, 13.8: 3, 15: 2 }, grand: { 13: 0, 13.8: 1, 15: 3 } };
    s += (sizeMap[a.ecran] || {})[p.screen] ?? 0;
    const portable = p.screen <= 13.8;
    if (a.mobilite === 'jour') s += portable ? 2.5 : 0;
    if (a.mobilite === 'semaine') s += portable ? 1.5 : 0;
    if (a.mobilite === 'jamais') s += portable ? 0 : 1;
    const tags = new Set(Q[1].options.filter(o => a.activites.includes(o.id)).flatMap(o => o.tags || [o.id]));
    const perfNeed = (tags.has('media') ? 1 : 0) + (tags.has('code') ? 1 : 0) + (tags.has('visio') ? .5 : 0) + (a.usage === 'travail' ? .5 : 0);
    s += perfNeed * ((p.ram >= 16 ? 1 : 0) + p.tier);
    if (a.stockage === 'appareil') s += p.ssd >= 512 ? 2.5 : 0;
    if (a.stockage === 'externe') s += p.ssd >= 512 ? 1 : 0;
    if (a.stockage === 'cloud') s += p.ssd <= 256 ? 1 : 0;
    const priceWeight = { ecole: 1.4, maison: 1, travail: .5 }[a.usage] ?? 1;
    s -= (p.price - 1000) / 1000 * 2.2 * priceWeight;
    return s;
  }
  function recommend() {
    const ranked = P.filter(p => !S.excluded.includes(p.id)).map(p => ({ p, s: score(p, S.answers) })).sort((x, y) => y.s - x.s).map(x => x.p);
    const forced = S.override && P.find(p => p.id === S.override);
    S.top = forced || ranked[0]; S.alts = ranked.filter(p => p !== S.top).slice(0, 2);
  }

  /* =========================================================
     Rendu — navigation (stepper)
     ========================================================= */
  function renderNav() {
    const cur = S.step;
    const slides = STEP_LABELS.map((l, i) => {
      const visited = i < cur, active = i === cur;
      return `<li class="nav-bar__slide${visited ? ' nav-bar__slide--visited' : ''}">
        <button type="button" class="nav-bar__step${active ? ' nav-bar__step--active' : ''}${visited ? ' nav-bar__step--visited' : ''}" data-step="${i}" ${visited ? '' : 'tabindex="-1"'} ${active ? 'aria-current="step"' : ''} ${visited ? `aria-label="Question ${esc(l)}"` : ''}>
          <span class="nav-bar__bullet">${I.check}</span>
          <span class="nav-bar__label">${esc(l)}</span>
        </button></li>`;
    }).join('');
    const pills = STEP_LABELS.map((_, i) => `<span class="nav-bar-mobile__pill${i < cur ? ' nav-bar-mobile__pill--done' : ''}${i === cur ? ' nav-bar-mobile__pill--active' : ''}"></span>`).join('');
    nav.innerHTML = `
      <p class="nav-eyebrow">Aide au choix Microsoft Surface</p>
      <div class="nav-bar-wrapper">
        <div class="nav-bar-wrapper__side"><button type="button" class="btn btn--outline btn--small" data-act="back" ${cur === 0 ? 'disabled' : ''}>${I.left}Précédent</button></div>
        <nav class="nav-bar" aria-label="Progression"><div class="nav-bar__viewport"><ol class="nav-bar__track">${slides}</ol></div></nav>
        <div class="nav-bar-wrapper__side nav-bar-wrapper__side--end"><button type="button" class="btn btn--outline btn--small" data-act="restart">${I.restart}Redémarrer</button></div>
      </div>
      <div class="nav-bar-mobile">
        <div class="nav-bar-mobile__top">
          <button type="button" class="link-btn" data-act="back" ${cur === 0 ? 'disabled style="visibility:hidden"' : ''}>${I.left}Précédent</button>
          <span class="nav-bar-mobile__step"></span>
          <button type="button" class="link-btn" data-act="restart">${I.restart}Redémarrer</button>
        </div>
        <div class="nav-bar-mobile__progress" aria-hidden="true">${pills}</div>
      </div>`;
    centerStepper();
  }
  function centerStepper() {
    const vp = $('.nav-bar__viewport', nav), track = $('.nav-bar__track', nav); if (!vp || !track) return;
    const vw = vp.clientWidth, tw = track.scrollWidth; if (!vw) return;
    const act = $('.nav-bar__step--active', nav)?.parentElement;
    let x = 0;
    if (tw > vw && act) { x = vw / 2 - (act.offsetLeft + 48); x = Math.max(vw - tw, Math.min(0, x)); }
    vp.classList.toggle('no-fade', tw <= vw);
    track.style.transform = `translateX(${x}px)`;
  }

  /* =========================================================
     Rendu — écran question
     ========================================================= */
  function questionHTML(i) {
    const q = Q[i], cur = S.answers[q.id];
    const sel = id => q.multi ? cur.includes(id) : cur === id;
    const tiles = q.options.map((o, k) => `
      <label class="tile${q.icon ? ' tile--icon' : ''}" style="--i:${k}">
        <input class="sr-only" type="${q.multi ? 'checkbox' : 'radio'}" name="${q.id}" value="${o.id}" ${sel(o.id) ? 'checked' : ''}>
        <span class="tile__media" style="--ar:${q.ar}"><img src="assets/${o.img}" alt="" loading="eager" draggable="false"><span class="tile__mark${q.multi ? ' tile__mark--box' : ''}">${I.check}</span></span>
        <span class="tile__body"><span class="tile__title">${esc(o.t)}${o.info ? ` <button type="button" class="info-btn" data-info="${esc(o.info)}" aria-label="Plus d’informations : ${esc(o.t)}">i</button>` : ''}</span>${o.d ? `<span class="tile__desc">${esc(o.d)}</span>` : ''}</span>
      </label>`).join('');
    return `
      <div class="question-layout">
        <div class="question-layout__header">
          <h1 class="question-layout__title" tabindex="-1">${esc(q.title)}</h1>
          <p class="question-layout__info">${esc(q.hint)}</p>
        </div>
        <fieldset class="answers" style="border:0;margin-inline:auto;min-inline-size:0" data-count="${q.options.length}" ${q.center ? 'data-center="1"' : ''} ${q.icon ? 'data-icon="1"' : ''}>
          <legend class="sr-only">${esc(q.title)}</legend>${tiles}
        </fieldset>
        ${q.multi ? `<div class="q-actions"><button type="button" class="btn btn--primary" data-act="next" aria-disabled="${hasAnswer(i) ? 'false' : 'true'}">Suivant${I.right}</button></div>` : ''}
      </div>`;
  }
  const hasAnswer = i => { const q = Q[i], a = S.answers[q.id]; return q.multi ? a.length > 0 : !!a; };

  /* =========================================================
     Rendu — écran résultats
     ========================================================= */
  // Réponses affichées dans la barre « profil » : 4 mots maximum par réponse (une pastille par réponse choisie)
  const clip = t => { const w = t.split(/\s+/); return w.length > 4 ? w.slice(0, 4).join(' ') + '…' : t; };
  const chipsFor = () => Q.flatMap((q, qi) => {
    const a = S.answers[q.id], ids = (q.multi ? a : [a]).filter(Boolean);
    return ids.map(id => { const o = q.options.find(x => x.id === id); return { qi, text: clip((o.s || o.t).toLowerCase()), full: o.t }; });
  });
  const specLine = (k, v) => `<li class="top-pick__spec">${I.check}<span>${k}: ${v}</span></li>`;
  const typeLabel = t => t === '2en1' ? '2-en-1 (clavier amovible)' : 'Ordinateur portable';
  const specs = p => [['Mémoire', p.ram + ' GB'], ['Taille de l’écran', String(p.screen).replace('.', ',') + ' "'], ['Stockage', p.ssd + ' GB'], ['Processeur', p.cpu]];
  const SPARK = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M5.8 9.04a1.7 1.7 0 0 0-1.2-1.2L1.4 7a.2.2 0 0 1 0-.4l3.2-.84a1.7 1.7 0 0 0 1.2-1.2L6.7 1.4a.2.2 0 0 1 .4 0l.9 3.58a1.7 1.7 0 0 0 1.2 1.2l3.4.9a.2.2 0 0 1 0 .4l-3.4.88a1.7 1.7 0 0 0-1.2 1.2l-.9 3.6a.2.2 0 0 1-.4 0L5.8 9.04Z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M11.7 1v2.3M12.85 2.15h-2.3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>';
  const askLink = p => `<button type="button" class="ask-zoe" data-ask="${p.id}">${SPARK}Poser une question sur cette Surface</button>`;
  const compareToggle = p => `
    <div class="compare-toggle">
      <input id="cmp-${p.id}" class="compare-toggle__input" type="checkbox" data-compare="${p.id}" ${S.compare.includes(p.id) ? 'checked' : ''}>
      <label for="cmp-${p.id}" class="compare-toggle__label"><span class="compare-toggle__box">${I.check}</span>Comparer</label>
    </div>`;

  let animateResults = true;
  const dismissBtn = () => '';  // wyłączone: brak ikon zamknięcia przy produktach
  function resultsHTML() {
    recommend();
    const rv = animateResults ? ' reveal' : '';
    const t = S.top, chips = chipsFor();
    const chipsHTML = chips.map(c => `<li><button type="button" class="answer-bar__chip" data-goto="${c.qi}" title="${esc(c.full)}">${esc(c.text)}</button></li>`).join('');
    const alts = S.alts.map((p, k) => {
      const d = p.price - t.price;
      return `
      <li class="alt-card${rv}" style="--r:${k + 2}">${dismissBtn(p)}
        <div class="alt-card__media"><img src="assets/${p.img}" alt=""></div>
        <div class="alt-card__info">
          <a class="alt-card__name" href="#" data-open="${p.id}">${esc(p.name)}</a>
          <ul class="alt-card__specs">${specs(p).map(([k, v]) => `<li>${k}: ${esc(v)}</li>`).join('')}</ul>
          <p class="alt-card__price">${money(p.price)}</p>
          <p class="alt-card__difference">${diff(d)}</p>
          <div class="alt-card__actions">${compareToggle(p)}${askLink(p)}</div>
          <a class="btn btn--outline alt-card__choose" href="#" data-open="${p.id}">Aller au produit</a>
        </div>
      </li>`;
    }).join('');
    return `
      <div class="results-page${S.compare.length ? ' results-page--comparing' : ''}" id="results">
        <div class="answer-bar answer-bar--stacked">
          <button type="button" class="btn btn--outline btn--small answer-bar__action" data-act="back">${I.left}Précédent</button>
          <div class="answer-bar__mobile-nav">
            <button type="button" class="link-btn" data-act="back">${I.left}Précédent</button>
            <button type="button" class="link-btn" data-act="restart">${I.restart}Redémarrer</button>
          </div>
          <div class="answer-bar__answers">
            <button type="button" class="answer-bar__toggle" aria-expanded="false" aria-controls="abChips">Profil ${I.chevDown}</button>
            <ul class="answer-bar__chips answer-bar__chips--collapsed" id="abChips" aria-label="Profil">${chipsHTML}</ul>
          </div>
          <button type="button" class="btn btn--outline btn--small answer-bar__action answer-bar__action--end" data-act="restart">${I.restart}Redémarrer</button>
        </div>

        <div class="results-page__content">
          <div class="best-match-title">
            <div class="best-match-title__text">
              <h2 class="best-match-title__heading" tabindex="-1">Voyons quels produits correspondent totalement à vos besoins:</h2>
            </div>
          </div>

          <div class="results-page__main">
            <article class="top-pick${rv}" style="--r:0">${dismissBtn(t)}
              <div class="top-pick__row">
                <a href="#" class="top-pick__media" data-open="${t.id}" tabindex="-1" aria-hidden="true"><img class="top-pick__image" src="assets/${t.img}" alt=""></a>
                <div class="top-pick__info">
                  <h3 class="top-pick__name"><a href="#" class="top-pick__name-link" data-open="${t.id}">${esc(t.name)}</a></h3>
                  <p class="top-pick__price">${money(t.price)}</p>
                  <div class="top-pick__specs">
                    <ul class="top-pick__spec-list">${specs(t).map(([k, v]) => specLine(k, esc(v))).join('')}</ul>
                  </div>
                  <div class="top-pick__actions">${compareToggle(t)}${askLink(t)}</div>
                </div>
              </div>
              <div class="top-pick-footer">
                <div class="top-pick-footer__bar" id="footerBar">
                  <div class="top-pick-footer__summary"><p class="top-pick-footer__total">${money(t.price)}</p></div>
                  <div class="top-pick-footer__cta"><a class="btn btn--primary top-pick-footer__add" href="#" data-open="${t.id}">Aller au produit</a></div>
                </div>
              </div>
            </article>

            <section class="alternatives${rv}" style="--r:1" aria-labelledby="altTitle">
              <h3 class="alternatives__title" id="altTitle">Voici quelques alternatives pour vous:</h3>
              <ul class="alternatives__list">${alts}</ul>
              ${S.excluded.length ? `<button type="button" class="link-btn alternatives__restore" data-restore>Réafficher les produits retirés (${S.excluded.length})</button>` : ''}
            </section>
          </div>
        </div>
      </div>`;
  }

  /* =========================================================
     Transitions entre écrans
     ========================================================= */
  function buildPage(step) {
    const el = document.createElement('section');
    el.className = 'page';
    el.dataset.step = step;
    el.innerHTML = step === RESULTS ? resultsHTML() : questionHTML(step);
    return el;
  }

  function markTiles(root) {
    $$('.tile', root).forEach(t => t.addEventListener('animationend', e => {
      if (e.animationName === 'answer-in') t.classList.add('in');
      if (e.animationName === 'answer-select') t.classList.remove('is-pulse');
    }));
    if (reduce) $$('.tile', root).forEach(t => t.classList.add('in'));
  }

  function go(next, dir, opts = {}) {
    if (next < 0) return;
    const dirn = dir || (next >= S.step ? 'forward' : 'back');
    const old = stage.querySelector('.page:not(.page-leave-active)');
    S.step = next;
    stage.classList.remove('nav-forward', 'nav-back');
    stage.classList.add(dirn === 'back' ? 'nav-back' : 'nav-forward');

    const neu = buildPage(next);
    if (old) {
      if (reduce || opts.instant) old.remove();
      else {
        old.classList.add('page-leave-active');
        old.setAttribute('aria-hidden', 'true');
        old.addEventListener('animationend', e => { if (e.target === old) old.remove(); });
        setTimeout(() => old.remove(), 600);
      }
    }
    if (!opts.instant && !reduce) {
      neu.classList.add('page-enter-active');
      neu.addEventListener('animationend', e => { if (e.target === neu) neu.classList.remove('page-enter-active'); });
    }
    stage.appendChild(neu);
    markTiles(neu);

    nav.classList.toggle('is-hidden', next === RESULTS);
    renderNav();
    updateCompareUI();
    if (history.replaceState) history.replaceState(null, '', next === RESULTS ? '#resultats' : '#q' + (next + 1));

    // focus + défilement
    const h = $('h1, .best-match-title__heading', neu);
    if (h) h.focus({ preventScroll: true });
    if (!opts.instant) {
      const top = $('#advisor').getBoundingClientRect().top;
      if (top < 0) window.scrollTo({ top: window.scrollY + top - 8, behavior: reduce ? 'auto' : 'smooth' });
    }
    if (next === RESULTS) watchFooter();
  }

  /* =========================================================
     Interactions
     ========================================================= */
  document.addEventListener('click', e => {
    const act = e.target.closest('[data-act]');
    if (act) {
      const a = act.dataset.act;
      if (a === 'next') return onNext(act);
      if (a === 'back') { if (S.step > 0) go(S.step - 1, 'back'); return; }
      if (a === 'restart') { clearTimeout(autoT); S.answers = fresh(); S.compare = []; S.override = null; S.excluded = []; go(0, 'back'); return; }
      if (a === 'pdf') { window.print(); return; }
    }
    const step = e.target.closest('.nav-bar__step--visited');
    if (step) return go(+step.dataset.step, 'back');
    const g = e.target.closest('[data-goto]');
    if (g) return go(+g.dataset.goto, 'back');
    const dis = e.target.closest('[data-dismiss]');
    if (dis) {
      const id = dis.dataset.dismiss;
      if (!S.excluded.includes(id)) S.excluded.push(id);
      S.compare = S.compare.filter(x => x !== id); if (S.override === id) S.override = null;
      rerenderResults(); return;
    }
    if (e.target.closest('[data-restore]')) { S.excluded = []; rerenderResults(); return; }
    const ask = e.target.closest('[data-ask]');
    if (ask) { toast('Prototype : ici s’ouvre le chatbot (« Poser une question sur cette Surface »)'); return; }
    const open = e.target.closest('[data-open]');
    if (open) {
      e.preventDefault();
      const p = P.find(x => x.id === open.dataset.open);
      toast('Prototype — aller au produit : ' + shortName(p));
      return;
    }
    const tg = e.target.closest('.answer-bar__toggle');
    if (tg) {
      const open2 = tg.getAttribute('aria-expanded') === 'true';
      tg.setAttribute('aria-expanded', String(!open2));
      $('#abChips').classList.toggle('answer-bar__chips--collapsed', open2);
      return;
    }
    if (e.target.closest('.f-header a[href="#"], .f-menu')) e.preventDefault();
  });

  const shortName = p => p.name.replace(/^PC (Hybride 2 en 1|Hybride|Portable) /, '').split(' Ecran')[0];

  document.addEventListener('change', e => {
    const inp = e.target;
    if (inp.matches('.tile input')) {
      const q = Q[S.step], tile = inp.closest('.tile');
      if (q.multi) {
        const set = new Set(S.answers[q.id]); inp.checked ? set.add(inp.value) : set.delete(inp.value);
        S.answers[q.id] = q.options.map(o => o.id).filter(id => set.has(id));
      } else {
        S.override = null; S.excluded = [];
        if (q.id === 'usage' && S.answers.usage !== inp.value) S.answers.activites = [];
        S.answers[q.id] = inp.value;
      }
      if (inp.checked && !reduce) { tile.classList.remove('is-pulse'); void tile.offsetWidth; tile.classList.add('is-pulse'); }
      const page = inp.closest('.page');
      const nb = $('[data-act="next"]', page);
      if (nb) nb.setAttribute('aria-disabled', hasAnswer(S.step) ? 'false' : 'true');
      if (!q.multi) { const step = S.step; clearTimeout(autoT); autoT = setTimeout(() => { if (S.step === step) go(step + 1, 'forward'); }, reduce ? 120 : 380); }
    }
    if (inp.matches('[data-compare]')) {
      const id = inp.dataset.compare, i = S.compare.indexOf(id);
      if (inp.checked) {
        if (S.compare.length >= 3) { inp.checked = false; toast('Vous pouvez comparer 3 produits au maximum.'); return; }
        if (i < 0) S.compare.push(id);
      } else if (i >= 0) S.compare.splice(i, 1);
      $$('[data-compare="' + id + '"]').forEach(x => x.checked = S.compare.includes(id));
      updateCompareUI();
    }
  });

  let autoT;
  function onNext(btn) {
    if (!hasAnswer(S.step)) { btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake'); return; }
    go(S.step + 1, 'forward');
  }

  /* ---------- Comparaison ---------- */
  const cBar = $('#compareBar'), cModal = $('#compareModal');
  let diffOn = true, specsOpen = true;
  function updateCompareUI() {
    const n = S.compare.length, onRes = S.step === RESULTS;
    cBar.hidden = !(onRes && n >= 1);
    $('#cbThumbs').innerHTML = [0, 1, 2].map(i => { const p = P.find(x => x.id === S.compare[i]); return p ? `<li class="compare-bar__thumb"><img src="assets/${p.img}" alt=""></li>` : '<li class="compare-bar__thumb compare-bar__thumb--empty"></li>'; }).join('');
    $('#cbCount').textContent = `${n} sur 3 sélectionnés`;
    $('#compareOpen').disabled = n < 2;
    $('#results')?.classList.toggle('results-page--comparing', n >= 1);
    document.documentElement.style.setProperty('--bar-offset', n >= 1 && onRes ? cBar.offsetHeight + 'px' : '0px');
  }
  function renderCompare() {
    const items = S.compare.map(id => P.find(p => p.id === id)), n = items.length;
    const vals = items.map(specs);
    const rows = vals[0].map(([k], r) => {
      const cells = vals.map(v => v[r][1]); const differs = new Set(cells).size > 1;
      return `<div class="cmp__row${differs && diffOn ? ' is-diff' : ''}" role="row"><div class="cmp__label" role="rowheader">${k}</div>${cells.map(c => `<div class="cmp__value" role="cell">${esc(c)}</div>`).join('')}</div>`;
    }).join('');
    const prods = items.map(p => {
      const isTop = p === S.top, d = p.price - S.top.price;
      return `<div class="cmp__prod" role="columnheader">
        <div class="cmp__prod-top">${isTop ? '<span class="cmp__tag">Meilleur choix</span>' : '<span></span>'}
          <button type="button" class="cmp__remove" data-cmp-remove="${p.id}" aria-label="Retirer de la comparaison : ${esc(shortName(p))}">${'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>'}</button></div>
        <div class="cmp__media"><img src="assets/${p.img}" alt=""></div>
        <p class="cmp__name">${esc(p.name)}</p>
        <p class="cmp__price">${money(p.price)}</p>
        <div class="cmp__action">${isTop
          ? `<p class="cmp__sub"><span class="cmp__pill">Votre sélection</span></p><p class="cmp__selected">${I.check} Dans votre sélection</p>`
          : `<p class="cmp__sub">${diff(d)} par rapport au meilleur choix</p><button type="button" class="btn btn--outline cmp__choose" data-cmp-choose="${p.id}">Choisir celui-ci</button>`}</div>
      </div>`;
    }).join('');
    $('#compareBody').innerHTML = `<div class="cmp" style="--n:${n}" role="table">
      <div class="cmp__head" role="row">
        <div class="cmp__corner" role="cell"><p class="cmp__count">${n} produits issus de vos résultats</p>
          <button type="button" role="switch" class="cmp__switch" aria-checked="${diffOn}" data-cmp-switch><span class="cmp__track" aria-hidden="true"><span class="cmp__knob"></span></span>Surligner les différences</button></div>
        ${prods}
      </div>
      <div class="cmp__group" role="rowgroup">
        <button type="button" class="cmp__group-head" aria-expanded="${specsOpen}" data-cmp-group>Caractéristiques ${I.chevDown}</button>
        ${specsOpen ? rows : ''}
      </div></div>`;
  }
  function rerenderResults() {
    const pg = $('.page:not(.page-leave-active)'); if (!pg || S.step !== RESULTS) return;
    animateResults = false; pg.innerHTML = resultsHTML(); animateResults = true; updateCompareUI(); watchFooter();
    $('.best-match-title__heading', pg)?.focus({ preventScroll: true });
  }
  $('#compareOpen').addEventListener('click', () => { if (S.compare.length < 2) return; diffOn = true; renderCompare(); cModal.showModal(); });
  $('#compareClose').addEventListener('click', () => cModal.close());
  // Fermer la barre sans ouvrir la comparaison : vide la sélection
  $('#compareDismiss').addEventListener('click', () => {
    S.compare = []; $$('[data-compare]').forEach(x => x.checked = false); updateCompareUI();
  });
  cModal.addEventListener('click', e => {
    if (e.target === cModal) return cModal.close();
    const rm = e.target.closest('[data-cmp-remove]');
    if (rm) {
      const id = rm.dataset.cmpRemove; S.compare = S.compare.filter(x => x !== id);
      $$('[data-compare="' + id + '"]').forEach(x => x.checked = false); updateCompareUI();
      if (S.compare.length < 2) cModal.close(); else renderCompare();
      return;
    }
    if (e.target.closest('[data-cmp-switch]')) { diffOn = !diffOn; renderCompare(); return; }
    if (e.target.closest('[data-cmp-group]')) { specsOpen = !specsOpen; renderCompare(); return; }
    const ch = e.target.closest('[data-cmp-choose]');
    if (ch) { S.override = ch.dataset.cmpChoose; cModal.close(); rerenderResults(); }
  });

  /* ---------- Info-texts : hover (souris), clic / tap (mobile), focus (clavier) ---------- */
  const tip = document.createElement('div');
  tip.className = 'info-tip'; tip.setAttribute('role', 'tooltip'); tip.id = 'infoTip';
  document.body.appendChild(tip);
  let tipBtn = null, tipPinned = false;
  function showTip(btn) {
    tipBtn = btn; tip.textContent = btn.dataset.info; tip.classList.add('is-on'); tip.style.left = '0px'; tip.style.top = '0px';
    btn.setAttribute('aria-describedby', 'infoTip');
    const r = btn.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight, m = 10;
    let x = r.left + r.width / 2 - tw / 2; x = Math.max(m, Math.min(innerWidth - tw - m, x));
    let y = r.top - th - 10, below = false; if (y < m) { y = r.bottom + 10; below = true; }
    tip.classList.toggle('is-below', below);
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
    tip.style.setProperty('--arrow-x', Math.max(14, Math.min(tw - 14, r.left + r.width / 2 - x)) + 'px');
  }
  function hideTip() { tip.classList.remove('is-on'); tipBtn?.removeAttribute('aria-describedby'); tipBtn = null; tipPinned = false; }
  document.addEventListener('pointerover', e => { const b = e.target.closest?.('.info-btn'); if (b && e.pointerType === 'mouse' && !tipPinned) showTip(b); });
  document.addEventListener('pointerout', e => { const b = e.target.closest?.('.info-btn'); if (b && e.pointerType === 'mouse' && !tipPinned && !b.matches(':focus-visible')) hideTip(); });
  document.addEventListener('focusin', e => { const b = e.target.closest?.('.info-btn'); if (b && b.matches(':focus-visible')) { tipPinned = false; showTip(b); } });
  document.addEventListener('focusout', e => { if (e.target.closest?.('.info-btn')) hideTip(); });
  document.addEventListener('click', e => {
    const b = e.target.closest('.info-btn');
    if (b) {
      e.preventDefault(); e.stopPropagation();
      if (tipBtn === b && tipPinned) hideTip();
      else { showTip(b); tipPinned = true; }
      return;
    }
    if (tipBtn) hideTip();
  }, true);
  addEventListener('keydown', e => { if (e.key === 'Escape' && tipBtn) hideTip(); });
  addEventListener('scroll', () => { if (tipBtn) hideTip(); }, { passive: true });

  /* ---------- Toast ---------- */
  let tt; const toastEl = $('#toast');
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('is-on'), 2800); }

  /* ---------- Barre CTA : ombre quand elle est « collée » ---------- */
  let ticking = false;
  function updateFooterShadow() {
    ticking = false;
    const bar = $('#footerBar'); if (!bar) return;
    const wrap = bar.closest('.top-pick').getBoundingClientRect();
    const offset = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar-offset')) || 0;
    bar.classList.toggle('is-pinned', wrap.bottom > window.innerHeight - offset + 1);
  }
  const watchFooter = () => requestAnimationFrame(updateFooterShadow);
  addEventListener('scroll', updateFooterShadow, { passive: true });
  addEventListener('resize', () => { centerStepper(); watchFooter(); updateCompareUI(); });

  /* ---------- Démarrage ---------- */
  function start() {
    const h = location.hash;
    let step = 0;
    if (h === '#resultats') { S.answers = JSON.parse(JSON.stringify(DEMO)); step = RESULTS; }
    else if (/^#q[1-6]$/.test(h)) {
      step = +h.slice(2) - 1;
      // réponses de démonstration pour les étapes précédentes
      Q.slice(0, step).forEach(q => { S.answers[q.id] = JSON.parse(JSON.stringify(DEMO[q.id])); });
    }
    stage.classList.add('nav-forward');
    S.step = step;
    nav.classList.toggle('is-hidden', step === RESULTS);
    const page = buildPage(step);
    if (!reduce) { page.classList.add('page-enter-active'); page.addEventListener('animationend', e => { if (e.target === page) page.classList.remove('page-enter-active'); }); }
    stage.appendChild(page);
    markTiles(page);
    renderNav();
    updateCompareUI();
    if (step === RESULTS) watchFooter();
  }
  addEventListener('hashchange', () => {
    const h = location.hash;
    const want = h === '#resultats' ? RESULTS : /^#q[1-6]$/.test(h) ? +h.slice(2) - 1 : null;
    if (want !== null && want !== S.step) {
      if (want === RESULTS && !Q.every((q, i) => hasAnswer(i))) S.answers = JSON.parse(JSON.stringify(DEMO));
      Q.slice(0, Math.min(want, Q.length)).forEach((q, i) => { if (!hasAnswer(i)) S.answers[q.id] = JSON.parse(JSON.stringify(DEMO[q.id])); });
      go(want);
    }
  });
  document.fonts?.ready.then(centerStepper);
  start();
})();
