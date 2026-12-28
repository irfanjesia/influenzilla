// Shared utilities
function normalizeIndex(index, total) {
  return ((((index - 1) % total) + total) % total) + 1;
}

function setVisiblePanel(panels, activeIndex) {
  panels.forEach((panel, index) => {
    const isActive = index + 1 === activeIndex;

    panel.style.display = isActive ? 'block' : 'none';
    panel.hidden = !isActive;
  });
}

// Carousel
const slides = [...document.querySelectorAll('.slides')];
const slideIndicators = [...document.querySelectorAll('.tab-link')];

let slideIndex = 1;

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
    controls: [...document.querySelectorAll('#expertise [role="tab"]')],
  },
  {
    panels: [...document.querySelectorAll('.tabs2')],
    labels: [...document.querySelectorAll('.tabs-link2')],
    controls: [...document.querySelectorAll('#expertise-2 [role="tab"]')],
  },
];

function currentTab(index) {
  expertiseGroups.forEach(({ panels, labels, controls }) => {
    if (!panels.length) return;

    const activeIndex = normalizeIndex(index, panels.length);

    setVisiblePanel(panels, activeIndex);

    labels.forEach((label, index) => {
      const isActive = index + 1 === activeIndex;

      label.classList.toggle('font-gradient', isActive);
      label.classList.toggle('tab-opacity', !isActive);
    });

    controls.forEach((control, index) => {
      const isActive = index + 1 === activeIndex;

      control.setAttribute('aria-selected', String(isActive));
      control.tabIndex = isActive ? 0 : -1;
    });
  });
}

expertiseGroups.forEach(({ controls }) => {
  controls.forEach((control, index) => {
    control.addEventListener('click', () => {
      currentTab(index + 1);
    });

    control.addEventListener('keydown', (event) => {
      let nextIndex;

      switch (event.key) {
        case 'ArrowLeft':
          nextIndex = normalizeIndex(index, controls.length);
          break;
        case 'ArrowRight':
          nextIndex = normalizeIndex(index + 2, controls.length);
          break;
        case 'Home':
          nextIndex = 1;
          break;
        case 'End':
          nextIndex = controls.length;
          break;
        default:
          return;
      }

      event.preventDefault();
      currentTab(nextIndex);
      controls[nextIndex - 1].focus();
    });
  });
});

// Initialize interactive components
currentSlide(1);
currentTab(1);

// Expose remaining inline HTML handlers
Object.assign(window, {
  plusSlides,
  currentSlide,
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
