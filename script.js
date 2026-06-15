// ── LANGUAGE ──
const LANG_KEY = 'clay-oven-lang';

function setLanguage(lang) {
  // Simple text nodes
  document.querySelectorAll('[data-en]').forEach(el => {
    el.textContent = el.dataset[lang] ?? el.dataset.en;
  });
  // Placeholders
  document.querySelectorAll('[data-en-placeholder]').forEach(el => {
    el.placeholder = (lang === 'de' ? el.dataset.dePlaceholder : el.dataset.enPlaceholder) ?? el.dataset.enPlaceholder;
  });
  // html[lang] attribute drives CSS .t-en / .t-de visibility
  document.documentElement.lang = lang;
  document.title = lang === 'de'
    ? 'Clay Oven by Sharma — Feuergeröstete indische Küche, Cottbus'
    : 'Clay Oven by Sharma — Fire-Roasted Indian Cuisine, Cottbus';
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  localStorage.setItem(LANG_KEY, lang);
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

setLanguage(localStorage.getItem(LANG_KEY) || 'de');


// ── NAV SCROLL ──
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });


// ── DRAWER ──
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('drawer').classList.add('open');
  document.body.style.overflow = 'hidden';
});
document.getElementById('drawerClose').addEventListener('click', () => {
  document.getElementById('drawer').classList.remove('open');
  document.body.style.overflow = '';
});


// ── OVERLAYS ──
function openOverlay(id) {
  document.getElementById('drawer').classList.remove('open');
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeOverlay(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

function openContact() { openOverlay('contactOverlay'); }
function openImprint() { openOverlay('imprintOverlay'); }
function openPrivacy() { openOverlay('privacyOverlay'); }

document.getElementById('coClose').addEventListener('click',      () => closeOverlay('contactOverlay'));
document.getElementById('imprintClose').addEventListener('click', () => closeOverlay('imprintOverlay'));
document.getElementById('privacyClose').addEventListener('click', () => closeOverlay('privacyOverlay'));


// ── SMOOTH SCROLL ──
function goTo(id) {
  document.getElementById('drawer').classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, 300);
}


// ── MENU TABS ──
function switchTab(btn, name) {
  document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
  document.getElementById('panel-' + name).classList.add('active');
  btn.classList.add('active');
}


// ── REVIEWS CAROUSEL ──
const track = document.getElementById('reviewsTrack');
document.getElementById('revNext').addEventListener('click', () => track.scrollBy({ left: 400, behavior: 'smooth' }));
document.getElementById('revPrev').addEventListener('click', () => track.scrollBy({ left: -400, behavior: 'smooth' }));


// ── STICKY BAR ──
const stickyBar = document.getElementById('stickyBar');
const footerEl  = document.getElementById('footer');
window.addEventListener('scroll', () => {
  const atFooter = footerEl && footerEl.getBoundingClientRect().top <= window.innerHeight;
  stickyBar.classList.toggle('hidden', atFooter);
}, { passive: true });


// ── REVEAL ON SCROLL ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(r => observer.observe(r));

// ── HERO ENTRANCE ANIMATION ──
(function(){
  const heroImg     = document.querySelector('.hero-img-float');
  const heroContent = document.querySelector('.hero-content');
  const heroActions = document.querySelector('.hero-actions');

  if(!heroImg || !heroContent || !heroActions) return;

  // Get the natural position of the image BEFORE any animation
  const naturalRect = heroImg.getBoundingClientRect();
  const naturalLeft = naturalRect.left;
  const naturalTop  = naturalRect.top;

  // Calculate how much to shift to reach screen center
  const screenCenterX = window.innerWidth / 2;
  const imgCenterX    = naturalLeft + naturalRect.width / 2;
  const shiftToCenter = screenCenterX - imgCenterX;

  // Hide everything instantly
  heroImg.style.transition     = 'none';
  heroContent.style.transition = 'none';
  heroActions.style.transition = 'none';
  heroImg.style.opacity        = '0';
  heroContent.style.opacity    = '0';
  heroActions.style.opacity    = '0';
  heroImg.style.transform      = `translateX(${shiftToCenter}px)`;

  void heroImg.offsetWidth;

  // Step 1: img fades in at center
  setTimeout(() => {
    heroImg.style.transition = 'opacity 0.6s ease';
    heroImg.style.opacity    = '1';
  }, 100);

  // Step 2: img slides right back to original position
  setTimeout(() => {
    heroImg.style.transition = 'transform 1s cubic-bezier(0.4,0,0.2,1)';
    heroImg.style.transform  = 'translateX(0)';
  }, 800);

  // Step 3: text slides in smoothly with blur fade
  heroContent.style.filter    = 'blur(8px)';
  heroContent.style.transform = 'translateY(24px)';
  setTimeout(() => {
    heroContent.style.transition = 'transform 1.1s cubic-bezier(0.25,0.46,0.45,0.94), opacity 1.1s ease, filter 1.1s ease';
    heroContent.style.transform  = 'translateY(0)';
    heroContent.style.opacity    = '1';
    heroContent.style.filter     = 'blur(0px)';
  }, 1400);

  // Step 4: button fades in
  setTimeout(() => {
    heroActions.style.transition = 'opacity 0.6s ease';
    heroActions.style.opacity    = '1';
  }, 2100);
})();

// ── EDITORIAL SECTION ANIMATIONS (Direction D) ──
(function () {
  // Wait for GSAP — load it if not already present
  function initEditorialAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    const leftCell  = document.querySelector('.editorial-cell-left');
    const rightCell = document.querySelector('.editorial-cell-right');
    if (!leftCell || !rightCell) return;

    const leftImg    = leftCell.querySelector('.editorial-img-wrap');
    const rightImg   = rightCell.querySelector('.editorial-img-wrap');
    const leftNum    = leftCell.querySelector('.editorial-ghost-num');
    const rightNum   = rightCell.querySelector('.editorial-ghost-num');
    const leftLabel  = leftCell.querySelector('.editorial-label');
    const rightLabel = rightCell.querySelector('.editorial-label');
    const leftName   = leftCell.querySelector('.editorial-name');
    const rightName  = rightCell.querySelector('.editorial-name');
    const leftDesc   = leftCell.querySelector('.editorial-desc');
    const rightDesc  = rightCell.querySelector('.editorial-desc');
    const leftCta    = leftCell.querySelector('.editorial-cta');
    const rightCta   = rightCell.querySelector('.editorial-cta');

    // Set initial states
    gsap.set(leftCell,  { x: -60, opacity: 0 });
    gsap.set(rightCell, { x:  60, opacity: 0 });
    gsap.set([leftImg, rightImg],   { scale: 0.85, opacity: 0 });
    gsap.set([leftNum, rightNum],   { scale: 0.8, opacity: 0 });
    gsap.set([leftLabel, rightLabel,
              leftName, rightName,
              leftDesc, rightDesc,
              leftCta, rightCta], { y: 20, opacity: 0 });

    // Main scroll trigger
    ScrollTrigger.create({
      trigger: '.editorial-sec',
      start: 'top 72%',
      once: true,
      onEnter: () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // 1. Cells slide in from sides
        tl.to(leftCell,  { x: 0, opacity: 1, duration: 0.8 }, 0)
          .to(rightCell, { x: 0, opacity: 1, duration: 0.8 }, 0.08)

        // 2. Ghost numbers fade + scale up
          .to([leftNum, rightNum], {
            scale: 1, opacity: 1, duration: 0.9, stagger: 0.1
          }, 0.15)

        // 3. Images scale in with bounce
          .to(leftImg,  { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.4)' }, 0.3)
          .to(rightImg, { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.4)' }, 0.42)

        // 4. Labels
          .to([leftLabel, rightLabel], {
            y: 0, opacity: 1, duration: 0.5, stagger: 0.1
          }, 0.6)

        // 5. Names
          .to([leftName, rightName], {
            y: 0, opacity: 1, duration: 0.55, stagger: 0.1
          }, 0.72)

        // 6. Descriptions
          .to([leftDesc, rightDesc], {
            y: 0, opacity: 1, duration: 0.5, stagger: 0.1
          }, 0.85)

        // 7. CTAs last
          .to([leftCta, rightCta], {
            y: 0, opacity: 1, duration: 0.45, stagger: 0.1
          }, 0.98);
      }
    });

    // Ghost number count-up on enter
    function countUp(el, target) {
      let current = 0;
      const step = () => {
        current++;
        el.textContent = String(current).padStart(2, '0');
        if (current < target) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    ScrollTrigger.create({
      trigger: '.editorial-sec',
      start: 'top 72%',
      once: true,
      onEnter: () => {
        setTimeout(() => {
          if (leftNum)  countUp(leftNum, 1);
          if (rightNum) setTimeout(() => countUp(rightNum, 2), 120);
        }, 150);
      }
    });
  }

  // Try immediately, then retry after a tick in case GSAP loads late
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(initEditorialAnimations, 100);
  } else {
    document.addEventListener('DOMContentLoaded', () => setTimeout(initEditorialAnimations, 100));
  }
})();