// ============================================================
//  StyleBlog — script.js
//  All DOM interactions live here. No inline onclick="" used.
// ============================================================

// ── B. ENGAGEMENT SCORE ──────────────────────────────────────
let score = 0;
const scoreValue = document.querySelector('#score-value');

function updateScore() {
  score += 1;
  scoreValue.innerText = score;

  // Bump animation
  scoreValue.classList.add('bump');
  setTimeout(() => scoreValue.classList.remove('bump'), 200);

  // Turn gold at 10 likes
  if (score >= 10) {
    scoreValue.classList.add('gold');
  }
}

// ── A. LIKE BUTTONS ──────────────────────────────────────────
const likeButtons = document.querySelectorAll('.like-btn');

likeButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    if (!btn.classList.contains('liked')) {
      btn.classList.add('liked');
      btn.innerHTML = '<span class="heart">♥</span> Liked';
      updateScore();
    } else {
      btn.classList.remove('liked');
      btn.innerHTML = '<span class="heart">♡</span> Like';
      score -= 1;
      scoreValue.innerText = score;
      if (score < 10) scoreValue.classList.remove('gold');
    }
  });
});

// ── A. REAL-TIME SEARCH ──────────────────────────────────────
const searchInput = document.querySelector('#search-input');
const allArticles = document.querySelectorAll('article');
const noResults   = document.querySelector('#no-results');

searchInput.addEventListener('input', function () {
  const query = searchInput.value.toLowerCase().trim();
  let visibleCount = 0;

  allArticles.forEach(function (article) {
    const title   = article.querySelector('.post-title');
    const excerpt = article.querySelector('.post-excerpt');
    const badge   = article.querySelector('.post-tag-badge');

    const titleText   = title   ? title.innerText.toLowerCase()   : '';
    const excerptText = excerpt ? excerpt.innerText.toLowerCase() : '';
    const badgeText   = badge   ? badge.innerText.toLowerCase()   : '';

    const matches = titleText.includes(query) ||
                    excerptText.includes(query) ||
                    badgeText.includes(query);

    if (matches) {
      article.classList.remove('hidden');
      visibleCount++;
    } else {
      article.classList.add('hidden');
    }
  });

  noResults.classList.toggle('show', visibleCount === 0);
});

// ── A. NAVBAR SMOOTH SCROLL ───────────────────────────────────
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    const sectionId = link.getAttribute('data-section');
    const target    = document.querySelector('#' + sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    navLinks.forEach(function (l) { l.classList.remove('active'); });
    link.classList.add('active');
  });
});

// ── C. TAG CLOUD FILTERING ────────────────────────────────────
const tags      = document.querySelectorAll('.tag');
const pageTitle = document.querySelector('#page-title');

const tagTitles = {
  all:         'Latest Articles',
  hats:        'Hat Styles & Trends',
  jeans:       'Denim Deep Dives',
  sneakers:    'Sneaker Culture',
  accessories: 'Accessories Edit',
  outerwear:   'Outerwear Spotlight',
};

tags.forEach(function (tag) {
  tag.addEventListener('click', function () {
    const selected = tag.getAttribute('data-tag');

    tags.forEach(function (t) { t.classList.remove('active'); });
    tag.classList.add('active');

    // Change the page heading
    pageTitle.innerText = tagTitles[selected] || 'Articles';

    let visibleCount = 0;
    allArticles.forEach(function (article) {
      const articleTag = article.getAttribute('data-tag');
      const show       = selected === 'all' || articleTag === selected;

      if (show) {
        article.classList.remove('hidden');
        visibleCount++;
      } else {
        article.classList.add('hidden');
      }
    });

    noResults.classList.toggle('show', visibleCount === 0);
    searchInput.value = '';
    document.querySelector('#blog').scrollIntoView({ behavior: 'smooth' });
  });
});

// ── D. BACK TO TOP BUTTON ─────────────────────────────────────
const backToTopBtn = document.querySelector('#back-to-top');

window.addEventListener('scroll', function () {
  backToTopBtn.classList.toggle('hidden', window.scrollY <= 200);
});

backToTopBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── LOGO CLICK ────────────────────────────────────────────────
const logo = document.querySelector('.nav-logo');

logo.addEventListener('click', function (e) {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});