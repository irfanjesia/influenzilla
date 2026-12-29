// Analytics
function trackInteraction(eventName, parameters = {}) {
  window.dataLayer = window.dataLayer || [];

  window.dataLayer.push({
    event: eventName,
    ...parameters,
  });
}

// Shared utilities
function normalizeIndex(index, total) {
  return ((((index - 1) % total) + total) % total) + 1;
}

function setVisiblePanel(panels, activeIndex) {
  panels.forEach((panel, index) => {
    const isActive = index + 1 === activeIndex;
    const wasHidden = panel.hidden;

    if (isActive) {
      panel.hidden = false;

      if (wasHidden) {
        panel.classList.add('is-entering');
      }
    } else {
      panel.classList.remove('is-entering');
      panel.hidden = true;
    }
  });
}

// Carousel
const slides = [...document.querySelectorAll('.slides')];
const slideIndicators = [...document.querySelectorAll('.tab-link')];
const carouselControls = [...document.querySelectorAll('[data-carousel-step]')];
const carouselStatus = document.getElementById('carousel-status');

let slideIndex = 1;

function currentSlide(index, method = null) {
  if (!slides.length) return;

  const previousIndex = slideIndex;

  slideIndex = normalizeIndex(index, slides.length);

  setVisiblePanel(slides, slideIndex);

  slideIndicators.forEach((indicator, index) => {
    const isActive = index + 1 === slideIndex;

    indicator.classList.toggle('current', isActive);
    indicator.setAttribute('aria-current', String(isActive));
  });

  if (carouselStatus) {
    carouselStatus.textContent = `Project slide ${slideIndex} of ${slides.length}`;
  }

  if (method && previousIndex !== slideIndex) {
    trackInteraction('project_slide_change', {
      slide_index: slideIndex,
      previous_slide_index: previousIndex,
      carousel_control: method,
    });
  }
}

function plusSlides(offset) {
  currentSlide(slideIndex + offset, offset > 0 ? 'next' : 'previous');
}

carouselControls.forEach((control) => {
  control.addEventListener('click', () => {
    plusSlides(Number(control.dataset.carouselStep));
  });
});

slideIndicators.forEach((indicator, index) => {
  indicator.addEventListener('click', () => {
    currentSlide(index + 1, 'pagination');
  });
});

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

function selectExpertiseTab(control, index, method) {
  const wasActive = control.getAttribute('aria-selected') === 'true';

  currentTab(index);

  if (wasActive) return;

  trackInteraction('expertise_tab_select', {
    tab_name: control.textContent.trim().toLowerCase(),
    tab_location: control.closest('#expertise-2') ? 'mobile' : 'desktop',
    selection_method: method,
  });
}

expertiseGroups.forEach(({ controls }) => {
  controls.forEach((control, index) => {
    control.addEventListener('click', () => {
      selectExpertiseTab(control, index + 1, 'click');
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
      selectExpertiseTab(controls[nextIndex - 1], nextIndex, 'keyboard');
      controls[nextIndex - 1].focus();
    });
  });
});

// Initialize interactive components
currentSlide(1);
currentTab(1);

// Mobile navigation
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuTriggers = [...document.querySelectorAll('[data-menu-open]')];
const mobileMenuClose = mobileMenu?.querySelector('[data-menu-close]');
const mobileMenuBreakpoint = window.matchMedia('(max-width: 767.98px)');

let menuTrigger = null;
let menuDestination = null;

function updateMobileMenuState(isOpen) {
  document.body.classList.toggle('mobile-menu-open', isOpen);

  mobileMenuTriggers.forEach((trigger) => {
    trigger.setAttribute('aria-expanded', String(isOpen));
  });
}

function closeMobileMenu() {
  if (!mobileMenu?.open) return;

  updateMobileMenuState(false);
  mobileMenu.close();
}

if (mobileMenu && mobileMenuClose) {
  mobileMenuTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (mobileMenu.open || !mobileMenuBreakpoint.matches) return;

      menuTrigger = trigger;
      menuDestination = null;

      mobileMenu.showModal();
      updateMobileMenuState(true);
      mobileMenuClose.focus();

      trackInteraction('mobile_menu_open', {
        menu_location: trigger.closest('footer') ? 'footer' : 'header',
      });
    });
  });

  mobileMenuClose.addEventListener('click', closeMobileMenu);

  mobileMenu.querySelectorAll('a[href]').forEach((link) => {
    link.addEventListener('click', () => {
      menuDestination = document.getElementById(link.hash.slice(1));
      closeMobileMenu();
    });
  });

  mobileMenu.addEventListener('close', () => {
    updateMobileMenuState(false);

    trackInteraction('mobile_menu_close', {
      menu_location: menuTrigger?.closest('footer') ? 'footer' : 'header',
      close_reason: menuDestination
        ? 'navigation'
        : mobileMenuBreakpoint.matches
          ? 'dismiss'
          : 'breakpoint',
    });

    if (menuDestination?.getClientRects().length) {
      menuDestination.focus({ preventScroll: true });
    } else if (menuTrigger?.getClientRects().length) {
      menuTrigger.focus({ preventScroll: true });
    } else {
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }

    menuTrigger = null;
    menuDestination = null;
  });

  mobileMenuBreakpoint.addEventListener('change', (event) => {
    if (!event.matches && mobileMenu.open) {
      closeMobileMenu();
    }
  });
}

// Navigation tracking
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    let location = 'header';

    if (link.closest('#mobile-menu')) {
      location = 'mobile_menu';
    } else if (link.closest('footer')) {
      location = 'footer';
    } else if (link.classList.contains('hero-link')) {
      location = 'section_navigation';
    }

    trackInteraction('navigation_click', {
      link_text: link.textContent.trim().replace(/\s+/g, ' '),
      link_target: link.getAttribute('href'),
      navigation_location: location,
    });
  });
});
