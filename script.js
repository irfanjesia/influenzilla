// Carousel
const slides = [...document.querySelectorAll('.slides')];
const slideIndicators = [...document.querySelectorAll('.tab-link')];

let slideIndex = 1;

function normalizeIndex(index, total) {
  return ((((index - 1) % total) + total) % total) + 1;
}

function setVisiblePanel(panels, activeIndex) {
  panels.forEach((panel, index) => {
    panel.style.display = index + 1 === activeIndex ? 'block' : 'none';
  });
}

function currentSlide(index) {
  if (!slides.length) return;

  slideIndex = normalizeIndex(index, slides.length);

  setVisiblePanel(slides, slideIndex);

  slideIndicators.forEach((indicator, index) => {
    indicator.classList.toggle('current', index + 1 === slideIndex);
  });
}

function plusSlides(offset) {
  currentSlide(slideIndex + offset);
}

// Expertise tabs
const expertiseGroups = [
  {
    panels: [...document.querySelectorAll('.tabs')],
    labels: [...document.querySelectorAll('.tabs-link')],
  },
  {
    panels: [...document.querySelectorAll('.tabs2')],
    labels: [...document.querySelectorAll('.tabs-link2')],
  },
];

function currentTab(index) {
  expertiseGroups.forEach(({ panels, labels }) => {
    if (!panels.length) return;

    const activeIndex = normalizeIndex(index, panels.length);

    setVisiblePanel(panels, activeIndex);

    labels.forEach((label, index) => {
      const isActive = index + 1 === activeIndex;

      label.classList.toggle('font-gradient', isActive);
      label.classList.toggle('tab-opacity', !isActive);
    });
  });
}

// Preserve the existing mobile HTML handler.
function currentTab2(index) {
  currentTab(index);
}

// Initialize interactive components.
currentSlide(1);
currentTab(1);

// Expose handlers used by inline HTML event attributes.
Object.assign(window, {
  plusSlides,
  currentSlide,
  currentTab,
  currentTab2,
});

// Mobile navigation
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuBreakpoint = window.matchMedia('(max-width: 767.98px)');

document.querySelectorAll('[data-menu-open]').forEach((button) => {
  button.addEventListener('click', () => {
    mobileMenu.showModal();
    document.body.classList.add('mobile-menu-open');
  });
});

mobileMenu.querySelector('[data-menu-close]').addEventListener('click', () => {
  mobileMenu.close();
});

mobileMenu.querySelectorAll('a[href]').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.close();
  });
});

mobileMenu.addEventListener('close', () => {
  document.body.classList.remove('mobile-menu-open');
});

mobileMenuBreakpoint.addEventListener('change', (event) => {
  if (!event.matches && mobileMenu.open) {
    mobileMenu.close();
  }
});
