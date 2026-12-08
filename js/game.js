/* =====================================================================
   GAME LOGIC  (owner: Dharmin)
   Reads the MESSAGES list from messages.js and runs the game:
   start screen -> 10 rounds -> results.
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- 1. The game's memory ---------- */
  const state = {
    name: 'Sam',        // the player's first name ("Sam" if they leave it empty)
    order: [],          // the messages in a shuffled order
    round: 0,           // which message we're on, starting at 0
    answers: [],        // one entry per answer
    gameStart: 0,       // when the game started
    roundStart: 0,      // when this message appeared
    checkedLink: false  // did the player look at where the button goes?
  };

  const $ = id => document.getElementById(id);

  /* ---------- 2. Small helpers ---------- */

  // Make text safe to put inside HTML (the player's name is typed by a person)
  function esc(text) {
    return String(text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // Swap {name} for the player's name, and make the text safe
  function fill(text) {
    return esc(text).replace(/\{name\}/g, esc(state.name));
  }

  // Shuffle a list (Fisher–Yates)
  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showScreen(id) {
    ['screenStart', 'screenGame', 'screenResults'].forEach(s => { $(s).hidden = s !== id; });
    window.scrollTo(0, 0);
  }

  function titleOf(m) {
    return m.type === 'email' ? m.subject : m.brand + ' sign-in page';
  }

  /* ---------- 3. Drawing a message ---------- */

  function emailHTML(m) {
    return '<article class="mail">' +
      '<div class="mail-bar"><span>Inbox</span><span class="mail-bar-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>' +
      '<h3 class="mail-subject part" data-part="subject">' + fill(m.subject) + '</h3>' +
      '<div class="mail-from">' +
        '<span class="avatar" style="background:' + esc(m.avatarColor) + '" aria-hidden="true">' + esc(m.avatar) + '</span>' +
        '<div class="mail-from-text">' +
          '<div class="part" data-part="from"><b>' + fill(m.fromName) + '</b> <span class="addr">&lt;' + esc(m.fromAddress) + '&gt;</span></div>' +
          '<div class="mail-to">to me</div>' +
        '</div>' +
        '<span class="mail-time">' + esc(m.time) + '</span>' +
      '</div>' +
      '<div class="mail-body">' +
        '<p class="part" data-part="greeting">' + fill(m.greeting) + '</p>' +
        '<div class="part" data-part="body">' + m.body.map(p => '<p>' + fill(p) + '</p>').join('') + '</div>' +
        (m.attachment
          ? '<div class="attachment part" data-part="attachment"><span class="file-icon" aria-hidden="true">DOC</span><span>' + esc(m.attachment) + '</span></div>'
          : '') +
        (m.button
          ? '<div class="link-wrap part" data-part="link">' +
              '<button class="mail-btn" type="button" aria-describedby="linkTip">' + fill(m.button) + '</button>' +
              '<span class="link-tip" id="linkTip" role="tooltip">Goes to: <b>' + esc(m.link) + '</b></span>' +
            '</div>'
          : '') +
        '<p class="signoff">' + fill(m.signoff) + '</p>' +
      '</div>' +
    '</article>';
  }

  function loginHTML(m) {
    return '<article class="browser">' +
      '<div class="browser-tabs"><span class="tab">' + esc(m.tabTitle) + '</span></div>' +
      '<div class="browser-bar">' +
        '<span class="nav-dots" aria-hidden="true"><i></i><i></i></span>' +
        '<div class="address part" data-part="url">' +
          (m.secure ? '<span class="lock" role="img" aria-label="Lock: secure connection"></span>' : '<span class="not-secure">Not secure</span>') +
          '<span class="url">' + esc(m.url) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="site" style="--brand:' + esc(m.brandColor) + '">' +
        '<div class="site-top"><span class="site-logo">' + esc(m.brand) + '</span></div>' +
        '<div class="site-card">' +
          '<div class="part" data-part="page"><h4>' + fill(m.heading) + '</h4><p>' + fill(m.text) + '</p></div>' +
          '<div class="part" data-part="fields">' +
            m.fields.map(f => '<label class="site-field">' + esc(f) + '<span class="site-input"></span></label>').join('') +
          '</div>' +
          '<span class="site-btn">' + esc(m.button) + '</span>' +
          (m.footer ? '<p class="site-foot-note">' + esc(m.footer) + '</p>' : '') +
        '</div>' +
      '</div>' +
    '</article>';
  }

  /* ---------- 4. Playing ---------- */

  function startGame() {
    const typed = $('playerName').value.trim();
    state.name = typed ? typed.charAt(0).toUpperCase() + typed.slice(1) : 'Sam';
    state.order = shuffle(MESSAGES);
    state.round = 0;
    state.answers = [];
    state.gameStart = performance.now();
    showScreen('screenGame');
    drawRound();
  }

  function drawProgress() {
    $('progress').innerHTML = state.order.map((m, i) => {
      const a = state.answers[i];
      const cls = a ? (a.correct ? 'right' : 'wrong') : (i === state.round ? 'now' : '');
      const label = a ? (a.correct ? 'right' : 'wrong') : (i === state.round ? 'current' : 'to do');
      return '<li class="' + cls + '"><span class="sr">Message ' + (i + 1) + ': ' + label + '</span></li>';
    }).join('');
    const right = state.answers.filter(a => a.correct).length;
    $('counter').textContent = 'Message ' + (state.round + 1) + ' of ' + state.order.length + (state.answers.length ? ' (' + right + ' right)' : '');
  }

  function drawRound() {
    const m = state.order[state.round];
    $('stage').innerHTML = m.type === 'email' ? emailHTML(m) : loginHTML(m);
    state.checkedLink = false;

    // Track whether the player looks at where the button goes (hover, focus or tap)
    const wrap = $('stage').querySelector('.link-wrap');
    if (wrap) {
      const looked = () => { state.checkedLink = true; };
      wrap.addEventListener('mouseenter', looked);
      wrap.addEventListener('focusin', looked);
      wrap.querySelector('.mail-btn').addEventListener('click', () => { wrap.classList.toggle('open'); looked(); });
    }

    $('ask').hidden = false;
    $('feedback').hidden = true;
    drawProgress();
    state.roundStart = performance.now();
  }

  function choose(saidPhishing) {
    if ($('ask').hidden) return;   // already answered this one
    const m = state.order[state.round];
    state.answers.push({
      message: m,
      saidPhishing: saidPhishing,
      correct: saidPhishing === m.phishing,
      seconds: Math.round((performance.now() - state.roundStart) / 100) / 10,
      hasLink: m.type === 'email' && Boolean(m.link),
      checkedLink: state.checkedLink
    });
    reveal(m, saidPhishing === m.phishing);
  }

  // Show the answer, and number the signs right on the message
  function reveal(m, correct) {
    // Number the clues from top to bottom, in the order they appear on the message
    const partEl = key => $('stage').querySelector('[data-part="' + key + '"]');
    const keys = Object.keys(m.clues).filter(partEl).sort((a, b) =>
      partEl(a).compareDocumentPosition(partEl(b)) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    keys.forEach((part, i) => {
      const el = partEl(part);
      if (el) {
        el.classList.add(m.phishing ? 'flag' : 'safe');
        el.dataset.n = i + 1;
        el.style.animationDelay = (i * 120) + 'ms';
      }
    });
    const wrap = $('stage').querySelector('.link-wrap');
    if (wrap) wrap.classList.add('revealed');   // keep the real destination visible

    $('verdict').className = 'verdict ' + (correct ? 'is-right' : 'is-wrong');
    $('verdictIcon').textContent = correct ? '✓' : '✗';
    $('verdictTitle').textContent = correct ? 'You got it!' : 'Not this time';
    $('verdictTruth').innerHTML = m.phishing
      ? 'This was <span class="tag bad">phishing</span>'
      : 'This was <span class="tag good">real</span>';
    $('lesson').textContent = m.lesson;
    $('clues').className = 'clues ' + (m.phishing ? 'bad' : 'good');
    $('clues').innerHTML = keys.map((k, i) =>
      '<li><span class="clue-num">' + (i + 1) + '</span><span>' + esc(m.clues[k]) + '</span></li>').join('');
    $('nextBtn').textContent = state.round === state.order.length - 1 ? 'See my results' : 'Next message';

    $('ask').hidden = true;
    $('feedback').hidden = false;
    drawProgress();

    // On phones the panel sits under the message, so bring it into view
    if (window.matchMedia('(max-width: 860px)').matches) {
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      $('panel').scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    }
    $('nextBtn').focus({ preventScroll: true });
  }

  function next() {
    state.round++;
    if (state.round < state.order.length) drawRound();
    else showResults();
  }

  /* ---------- 5. Results ---------- */

  function showResults() {
    const a = state.answers;
    const score = a.filter(x => x.correct).length;
    const phish = a.filter(x => x.message.phishing);
    const real = a.filter(x => !x.message.phishing);
    const withLink = a.filter(x => x.hasLink);
    const secs = Math.round((performance.now() - state.gameStart) / 1000);

    $('scoreNum').textContent = score;
    const circumference = 2 * Math.PI * 52;
    $('ringFill').style.strokeDasharray = circumference;
    $('ringFill').style.strokeDashoffset = circumference * (1 - score / a.length);

    const ranks = score >= 9
      ? ['Scam spotter', state.name + ', you are very hard to fool. Share this with someone who isn\'t.']
      : score >= 6
        ? ['Pretty sharp', 'Nice work, ' + state.name + '. A few tricks still got through. They\'re listed below.']
        : ['Keep practising', 'Scammers count on people rushing, ' + state.name + '. The tips below will help a lot.'];
    $('rankTitle').textContent = ranks[0];
    $('rankText').textContent = ranks[1];

    $('statCaught').textContent = phish.filter(x => x.correct).length + '/' + phish.length;
    $('statTrusted').textContent = real.filter(x => x.correct).length + '/' + real.length;
    $('statLinks').textContent = withLink.filter(x => x.checkedLink).length + '/' + withLink.length;
    $('statTime').textContent = Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');

    const wrong = a.filter(x => !x.correct);
    $('missed').innerHTML = wrong.length === 0
      ? '<li class="all-right"><b>You got every message right.</b> Keep using the 5 habits and you\'ll stay that way.</li>'
      : wrong.map(x =>
          '<li><b>' + fill(titleOf(x.message)) + '</b>' +
          '<span class="tag ' + (x.message.phishing ? 'bad' : 'good') + '">' + (x.message.phishing ? 'It was phishing' : 'It was real') + '</span>' +
          '<p>' + esc(x.message.lesson) + '</p></li>').join('');

    $('answers').innerHTML = a.map((x, i) =>
      '<tr><td>' + (i + 1) + '</td><td>' + fill(titleOf(x.message)) + '</td>' +
      '<td>' + (x.message.phishing ? 'Phishing' : 'Real') + '</td>' +
      '<td>' + (x.saidPhishing ? 'Phishing' : 'Real') + '</td>' +
      '<td class="' + (x.correct ? 'ok' : 'no') + '">' + (x.correct ? '✓ Right' : '✗ Wrong') + '</td>' +
      '<td>' + (x.hasLink ? (x.checkedLink ? 'Yes' : 'No') : '–') + '</td>' +
      '<td class="num">' + x.seconds + ' s</td></tr>').join('');

    $('copyBox').hidden = true;
    $('copyStatus').textContent = '';
    showScreen('screenResults');
  }

  // One row per message, for pasting into Google Sheets during user testing.
  // The player's name is NOT included, to keep testers anonymous.
  function resultsCSV() {
    const q = v => '"' + String(v).replace(/"/g, '""') + '"';
    const rows = state.answers.map((x, i) => [
      i + 1, x.message.id, x.message.type,
      x.message.phishing ? 'phishing' : 'real',
      x.saidPhishing ? 'phishing' : 'real',
      x.correct ? 'right' : 'wrong',
      x.seconds,
      x.hasLink ? (x.checkedLink ? 'yes' : 'no') : 'n/a'
    ].map(q).join(','));
    return ['order,message_id,type,truth,answer,result,seconds,checked_button'].concat(rows).join('\n');
  }

  function copyResults() {
    const csv = resultsCSV();
    const fallback = () => {
      $('copyBox').hidden = false;
      $('copyBox').value = csv;
      $('copyBox').select();
      $('copyStatus').textContent = 'Select the text below and copy it.';
    };
    try {
      navigator.clipboard.writeText(csv)
        .then(() => { $('copyStatus').textContent = 'Copied. Paste it into Google Sheets.'; })
        .catch(fallback);
    } catch (e) { fallback(); }
  }

  /* ---------- 6. Buttons and keys ---------- */
  $('startForm').addEventListener('submit', e => { e.preventDefault(); startGame(); });
  $('realBtn').addEventListener('click', () => choose(false));
  $('phishBtn').addEventListener('click', () => choose(true));
  $('nextBtn').addEventListener('click', next);
  $('againBtn').addEventListener('click', startGame);   // keeps the same name, new shuffle
  $('copyBtn').addEventListener('click', copyResults);
  $('homeBtn').addEventListener('click', () => showScreen('screenStart'));

  // Keyboard: R = looks real, P = phishing (only while a question is showing)
  document.addEventListener('keydown', e => {
    if ($('screenGame').hidden || $('ask').hidden || e.target.tagName === 'INPUT') return;
    const key = e.key.toLowerCase();
    if (key === 'r') choose(false);
    if (key === 'p') choose(true);
  });
})();
