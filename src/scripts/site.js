const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');
const header = document.querySelector('[data-header]');

if (menuButton && navigation) {
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    document.documentElement.classList.remove('menu-open');
  };

  menuButton.addEventListener('click', () => {
    const willOpen = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(willOpen));
    navigation.classList.toggle('is-open', willOpen);
    document.documentElement.classList.toggle('menu-open', willOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  window.addEventListener('keydown', (event) => event.key === 'Escape' && closeMenu());
}

if (header) {
  let maxOffset;
  let lastOffset;

  const updateHeader = () => {
    const offset = Math.min(maxOffset, Math.max(0, window.scrollY));
    if (offset === lastOffset) return;
    lastOffset = offset;
    header.style.setProperty('--header-offset', offset + 'px');
    header.classList.toggle('is-stuck', offset > 0);
  };

  const measureHeader = () => {
    const styles = getComputedStyle(header);
    maxOffset = parseFloat(styles.getPropertyValue('--header-height')) - parseFloat(styles.getPropertyValue('--header-compact'));
    updateHeader();
  };

  measureHeader();
  window.addEventListener('resize', measureHeader);
  window.addEventListener('pageshow', updateHeader);
  window.addEventListener('scroll', updateHeader, { passive: true });
}

document.querySelectorAll('[data-storefront-header-cart]').forEach((cartLink) => {
  cartLink.addEventListener('click', (event) => {
    event.preventDefault();
    window.dispatchEvent(new CustomEvent('masta-dan:cart-requested'));
  });
});

window.addEventListener('masta-dan:cart-updated', (event) => {
  const quantity = Number(event.detail?.quantity || 0);
  document.querySelectorAll('[data-storefront-cart-count]').forEach((target) => {
    target.textContent = String(quantity);
  });
});

document.querySelectorAll('[data-asset]').forEach((slot) => {
  const image = slot.querySelector('img');
  if (!image) return;

  const showImage = () => slot.classList.add('has-image');
  const showPlaceholder = () => slot.classList.remove('has-image');
  image.addEventListener('load', showImage);
  image.addEventListener('error', showPlaceholder);

  if (image.complete) {
    image.naturalWidth > 0 ? showImage() : showPlaceholder();
  }
});

document.querySelectorAll('[data-member-socials]').forEach((portrait) => {
  const toggle = portrait.querySelector('.member-toggle');
  const back = portrait.querySelector('.member-back');
  const preview = portrait.querySelector('.member-preview');
  const closeOutside = (event) => {
    if (!toggle.contains(event.target) && !back.contains(event.target)) setOpen(false);
  };

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    back.inert = !open;
    preview.inert = open;
    if (open) document.addEventListener('pointerdown', closeOutside);
    else document.removeEventListener('pointerdown', closeOutside);
  };

  toggle.addEventListener('click', () => setOpen(back.inert));
  portrait.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse') setOpen(false);
  });
  portrait.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !portrait.contains(event.relatedTarget)) setOpen(false);
  });
  portrait.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !back.inert) {
      toggle.focus({ preventScroll: true });
      setOpen(false);
    }
  });
});

document.querySelectorAll('[data-hero-stage]').forEach((stage) => {
  const layerImages = Array.from(stage.querySelectorAll('[data-hero-layer]'));
  const characters = Array.from(stage.querySelectorAll('[data-repel]'));
  const canFloat = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let loadedCount = 0;
  let failedCount = 0;

  const markReady = () => {
    if (loadedCount > 0) stage.classList.add('has-ready-layers');
    if (failedCount === layerImages.length) stage.classList.add('is-unavailable');
  };

  layerImages.forEach((image) => {
    const onLoad = () => {
      loadedCount += 1;
      image.closest('[data-repel]')?.classList.add('has-image');
      markReady();
    };

    const onError = () => {
      failedCount += 1;
      const character = image.closest('[data-repel]');
      character?.classList.add('is-missing');
      markReady();
    };

    image.addEventListener('load', onLoad, { once: true });
    image.addEventListener('error', onError, { once: true });

    if (image.complete) {
      image.naturalWidth > 0 ? onLoad() : onError();
    }
  });

  if (characters.length === 0) return;

  characters.forEach((character) => {
    let isDragging = false;
    let pointerId = null;
    let startPointerX = 0;
    let startPointerY = 0;
    let dragMinX = 0;
    let dragMaxX = 0;
    let dragMinY = 0;
    let dragMaxY = 0;

    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

    const stopDrag = () => {
      if (isDragging) {
        character.classList.remove('is-dragging');
        character.classList.add('is-returning');
        character.style.setProperty('--drag-x', '0px');
        character.style.setProperty('--drag-y', '0px');
        stage.classList.remove('is-dragging-character');
        window.setTimeout(() => character.classList.remove('is-returning'), 360);
      }
      isDragging = false;
      pointerId = null;
    };

    character.addEventListener('pointerdown', (event) => {
      if (event.button !== undefined && event.button !== 0) return;
      if (character.classList.contains('is-missing')) return;

      pointerId = event.pointerId;
      startPointerX = event.clientX;
      startPointerY = event.clientY;
      character.style.setProperty('--repel-x', '0px');
      character.style.setProperty('--repel-y', '0px');
      character.classList.remove('is-returning');
      character.classList.add('is-dragging');
      stage.classList.add('is-dragging-character');
      isDragging = true;

      const stageRect = stage.getBoundingClientRect();
      const characterRect = character.getBoundingClientRect();
      const visibleMarginX = characterRect.width * 0.65;
      const visibleMarginY = characterRect.height * 0.65;
      dragMinX = stageRect.left - characterRect.left - visibleMarginX;
      dragMaxX = stageRect.right - characterRect.right + visibleMarginX;
      dragMinY = stageRect.top - characterRect.top - visibleMarginY;
      dragMaxY = stageRect.bottom - characterRect.bottom + visibleMarginY;

      character.setPointerCapture?.(event.pointerId);
    });

    character.addEventListener('pointermove', (event) => {
      if (pointerId !== event.pointerId) return;

      const deltaX = event.clientX - startPointerX;
      const deltaY = event.clientY - startPointerY;

      event.preventDefault();
      character.style.setProperty('--drag-x', `${clamp(deltaX, dragMinX, dragMaxX).toFixed(2)}px`);
      character.style.setProperty('--drag-y', `${clamp(deltaY, dragMinY, dragMaxY).toFixed(2)}px`);
    });

    character.addEventListener('pointerup', (event) => {
      if (pointerId !== event.pointerId) return;
      character.releasePointerCapture?.(event.pointerId);
      stopDrag();
    });

    character.addEventListener('pointercancel', stopDrag);
    character.addEventListener('lostpointercapture', stopDrag);
  });

  if (!canFloat || reduceMotion) return;

  let rafId = 0;
  let pointerX = 0;
  let pointerY = 0;

  const resetRepel = () => {
    characters.forEach((character) => {
      if (character.classList.contains('is-dragging')) return;
      character.style.setProperty('--repel-x', '0px');
      character.style.setProperty('--repel-y', '0px');
    });
  };

  const applyRepel = () => {
    rafId = 0;

    characters.forEach((character) => {
      if (character.classList.contains('is-missing')) return;
      if (character.classList.contains('is-dragging')) return;

      const rect = character.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = centerX - pointerX;
      const deltaY = centerY - pointerY;
      const distance = Math.hypot(deltaX, deltaY);
      const radius = Number(character.style.getPropertyValue('--hero-radius')) || 160;

      if (distance > radius || distance === 0) {
        character.style.setProperty('--repel-x', '0px');
        character.style.setProperty('--repel-y', '0px');
        return;
      }

      const force = (1 - distance / radius) ** 2;
      const maxOffset = 18;
      const offsetX = (deltaX / distance) * force * maxOffset;
      const offsetY = (deltaY / distance) * force * maxOffset;

      character.style.setProperty('--repel-x', `${offsetX.toFixed(2)}px`);
      character.style.setProperty('--repel-y', `${offsetY.toFixed(2)}px`);
    });
  };

  stage.addEventListener('pointermove', (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!rafId) rafId = window.requestAnimationFrame(applyRepel);
  });

  stage.addEventListener('pointerleave', resetRepel);
});

document.querySelectorAll('[data-event-timeline]').forEach((timeline) => {
  const defaultI18n = {
    dateTba: '日期待定',
    statusLive: '進行中',
    statusPrevious: '上個場次',
    statusPast: '過去場次',
    statusNext: '下個場次',
    statusUpcoming: '未來場次',
    unitToday: '今天',
    unitDate: '日期',
    unitDaySingular: '天',
    unitDayPlural: '天',
    unitLive: '進行中',
    kickerNext: '下一站',
    kickerLive: '現正舉行',
    fallbackEventName: '下一個場次',
    srLive: '{name} 現正舉行',
    srToday: '{name} 今天開始',
    srDays: '距離 {name} 尚餘 {days} 天',
    srTba: '{name} 日期待定',
  };
  let i18n = defaultI18n;
  if (timeline.dataset.countdownI18n) {
    try {
      i18n = { ...defaultI18n, ...JSON.parse(timeline.dataset.countdownI18n) };
    } catch {
      i18n = defaultI18n;
    }
  }

  const cards = Array.from(timeline.querySelectorAll('[data-event-card]'));
  const countdown = timeline.querySelector('[data-event-countdown]');
  const countdownPrefix = countdown?.querySelector('[data-countdown-prefix]');
  const countdownValue = countdown?.querySelector('[data-countdown-value]');
  const countdownUnit = countdown?.querySelector('[data-countdown-unit]');
  const countdownKicker = countdown?.querySelector('[data-countdown-kicker]');
  const countdownName = countdown?.querySelector('[data-countdown-name]');
  const countdownDetails = countdown?.querySelector('[data-countdown-details]');
  const countdownCode = countdown?.querySelector('[data-countdown-code]');
  const countdownAccessible = countdown?.querySelector('[data-countdown-accessible]');
  const countdownOverseas = countdown?.querySelector('[data-countdown-overseas]');
  const now = new Date();
  const entries = cards.map((card) => ({
    card,
    start: card.dataset.eventStart ? new Date(card.dataset.eventStart) : null,
    end: card.dataset.eventEnd ? new Date(card.dataset.eventEnd) : null,
  }));
  const pastEntries = entries.filter((entry) => entry.end && now > entry.end);
  const liveEntry = entries.find((entry) => entry.start && entry.end && now >= entry.start && now <= entry.end);
  const futureEntries = entries.filter((entry) => entry.start && now < entry.start);
  const previousEntry = pastEntries[pastEntries.length - 1];
  const nextEntry = futureEntries[0];
  const tbaEntry = entries.find((entry) => !entry.start);

  entries.forEach((entry) => {
    const { card, start, end } = entry;
    const status = card.querySelector('[data-event-status]');
    let state = 'tba';
    let statusLabel = i18n.dateTba;

    if (start && end && now > end) {
      state = 'past';
      statusLabel = entry === previousEntry ? i18n.statusPrevious : i18n.statusPast;
    } else if (start && end && now >= start && now <= end) {
      state = 'live';
      statusLabel = i18n.statusLive;
    } else if (start) {
      state = 'upcoming';
      statusLabel = entry === nextEntry ? i18n.statusNext : i18n.statusUpcoming;
    }

    card.classList.remove('is-past', 'is-live', 'is-upcoming', 'is-tba', 'is-previous', 'is-next');
    card.classList.add(`is-${state}`);
    if (entry === previousEntry) card.classList.add('is-previous');
    if (entry === nextEntry) card.classList.add('is-next');
    if (status) status.textContent = statusLabel;
  });

  const selectedEntry = liveEntry ?? nextEntry ?? tbaEntry;
  if (selectedEntry && countdownValue && countdownUnit && countdownName && countdownDetails) {
    const selectedEvent = selectedEntry.card;
    const eventName = selectedEvent.dataset.eventName ?? i18n.fallbackEventName;
    const eventDate = selectedEvent.dataset.eventDate ?? i18n.dateTba;
    const eventLocation = selectedEvent.dataset.eventLocation ?? '';
    const eventBooth = selectedEvent.dataset.eventBooth ?? '';
    const eventNote = selectedEvent.dataset.eventNote ?? '';
    const start = selectedEntry.start;

    countdownName.textContent = eventName;
    countdownDetails.textContent = [eventDate, eventLocation, eventBooth, eventNote].filter(Boolean).join(' · ');
    countdownOverseas?.classList.toggle('is-hidden', selectedEvent.dataset.eventOverseas !== 'true');
    countdownCode?.classList.toggle('is-hidden', selectedEvent.dataset.eventId !== 'nice2');

    if (liveEntry) {
      countdownPrefix?.classList.add('is-hidden');
      countdownValue.textContent = 'NOW';
      countdownUnit.textContent = i18n.unitLive;
      if (countdownKicker) countdownKicker.textContent = i18n.kickerLive;
      if (countdownAccessible) countdownAccessible.textContent = i18n.srLive.replace('{name}', eventName);
    } else if (start) {
      const daysRemaining = Math.max(0, Math.ceil((start.getTime() - now.getTime()) / 86_400_000));
      countdownPrefix?.classList.toggle('is-hidden', daysRemaining === 0);
      countdownValue.textContent = String(daysRemaining);
      countdownUnit.textContent =
        daysRemaining === 0
          ? i18n.unitToday
          : daysRemaining === 1
            ? i18n.unitDaySingular
            : i18n.unitDayPlural;
      if (countdownKicker) countdownKicker.textContent = i18n.kickerNext;
      if (countdownAccessible) {
        countdownAccessible.textContent =
          daysRemaining === 0
            ? i18n.srToday.replace('{name}', eventName)
            : i18n.srDays.replace('{name}', eventName).replace('{days}', String(daysRemaining));
      }
    } else {
      countdownPrefix?.classList.add('is-hidden');
      countdownValue.textContent = 'TBA';
      countdownUnit.textContent = i18n.unitDate;
      if (countdownKicker) countdownKicker.textContent = i18n.kickerNext;
      if (countdownAccessible) countdownAccessible.textContent = i18n.srTba.replace('{name}', eventName);
    }
  }

  const interactiveChekis = Array.from(timeline.querySelectorAll('[data-interactive-cheki]'));
  const chekiViewer = timeline.querySelector('[data-cheki-viewer]');
  const chekiViewerCard = chekiViewer?.querySelector('[data-cheki-viewer-card]');
  const chekiViewerImage = chekiViewer?.querySelector('[data-cheki-viewer-image]');
  const chekiViewerName = chekiViewer?.querySelector('[data-cheki-viewer-name]');
  const chekiViewerDate = chekiViewer?.querySelector('[data-cheki-viewer-date]');
  const chekiViewerClose = chekiViewer?.querySelector('[data-cheki-viewer-close]');
  let activeSourceCheki = null;
  let chekiFrame = 0;
  let chekiPointerX = 0;
  let chekiPointerY = 0;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const resetChekiPose = (cheki) => {
    cheki.style.removeProperty('--cheki-tilt-x');
    cheki.style.removeProperty('--cheki-tilt-y');
    cheki.style.removeProperty('--cheki-glare-x');
    cheki.style.removeProperty('--cheki-glare-y');
  };

  const finishChekiViewerClose = () => {
    if (activeSourceCheki) {
      activeSourceCheki.setAttribute('aria-pressed', 'false');
      activeSourceCheki.focus({ preventScroll: true });
    }
    if (chekiViewerCard) resetChekiPose(chekiViewerCard);
    activeSourceCheki = null;
    document.body.classList.remove('has-cheki-viewer');
    document.documentElement.classList.remove('has-cheki-viewer');
  };

  const closeChekiViewer = () => {
    if (!chekiViewer?.open) return;
    chekiViewer.close();
  };

  const openChekiViewer = (cheki) => {
    if (!chekiViewer || !chekiViewerCard || !chekiViewerImage || chekiViewer.open) return;
    const sourceImage = cheki.querySelector('img');
    if (!sourceImage) return;
    activeSourceCheki = cheki;
    cheki.setAttribute('aria-pressed', 'true');
    chekiViewerImage.src = sourceImage.currentSrc || sourceImage.src;
    chekiViewerImage.alt = sourceImage.alt;
    if (chekiViewerName) chekiViewerName.textContent = cheki.dataset.chekiName ?? '';
    if (chekiViewerDate) chekiViewerDate.textContent = cheki.dataset.chekiDate ?? '';
    chekiViewerCard.style.setProperty('--cheki-rotation', '0deg');
    chekiPointerX = window.innerWidth / 2;
    chekiPointerY = window.innerHeight / 2;
    resetChekiPose(chekiViewerCard);
    document.body.classList.add('has-cheki-viewer');
    document.documentElement.classList.add('has-cheki-viewer');
    chekiViewer.showModal();
    chekiViewerClose?.focus({ preventScroll: true });
  };

  const applyChekiPose = () => {
    chekiFrame = 0;
    if (!chekiViewer?.open || !chekiViewerCard || prefersReducedMotion.matches) return;
    const bounds = chekiViewerCard.getBoundingClientRect();
    const normalX = Math.max(-1, Math.min(1, (chekiPointerX - (bounds.left + bounds.width / 2)) / (bounds.width / 2)));
    const normalY = Math.max(-1, Math.min(1, (chekiPointerY - (bounds.top + bounds.height / 2)) / (bounds.height / 2)));
    chekiViewerCard.style.setProperty('--cheki-tilt-x', `${(-normalY * 5.5).toFixed(2)}deg`);
    chekiViewerCard.style.setProperty('--cheki-tilt-y', `${(normalX * 6).toFixed(2)}deg`);
    chekiViewerCard.style.setProperty('--cheki-glare-x', `${((normalX + 1) * 50).toFixed(1)}%`);
    chekiViewerCard.style.setProperty('--cheki-glare-y', `${((normalY + 1) * 50).toFixed(1)}%`);
  };

  interactiveChekis.forEach((cheki) => {
    cheki.addEventListener('pointerdown', (event) => event.stopPropagation());
    cheki.addEventListener('click', () => openChekiViewer(cheki));
    cheki.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      openChekiViewer(cheki);
    });
  });

  window.addEventListener('pointermove', (event) => {
    if (!chekiViewer?.open || event.pointerType === 'touch') return;
    chekiPointerX = event.clientX;
    chekiPointerY = event.clientY;
    if (!chekiFrame) chekiFrame = window.requestAnimationFrame(applyChekiPose);
  }, { passive: true });

  chekiViewerClose?.addEventListener('click', closeChekiViewer);
  chekiViewer?.addEventListener('pointerdown', (event) => {
    if (event.target === chekiViewer) closeChekiViewer();
  });
  chekiViewer?.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeChekiViewer();
  });
  chekiViewer?.addEventListener('close', finishChekiViewerClose);
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !chekiViewer?.open) return;
    event.preventDefault();
    closeChekiViewer();
  });

  const scrollViewport = timeline.querySelector('[data-event-scroll]');
  const scrollPrevious = timeline.querySelector('[data-event-scroll-prev]');
  const scrollNext = timeline.querySelector('[data-event-scroll-next]');
  const scrollThumb = timeline.querySelector('[data-event-scroll-thumb]');
  if (!scrollViewport || !scrollPrevious || !scrollNext || !scrollThumb) return;

  const updateScrollControls = () => {
    const maximumScroll = Math.max(0, scrollViewport.scrollWidth - scrollViewport.clientWidth);
    const progress = maximumScroll === 0 ? 0 : scrollViewport.scrollLeft / maximumScroll;
    const thumbWidth = Math.min(100, Math.max(18, (scrollViewport.clientWidth / scrollViewport.scrollWidth) * 100));
    scrollThumb.style.width = `${thumbWidth}%`;
    scrollThumb.style.left = `${progress * (100 - thumbWidth)}%`;
    scrollPrevious.disabled = scrollViewport.scrollLeft <= 2;
    scrollNext.disabled = scrollViewport.scrollLeft >= maximumScroll - 2;
  };

  const scrollTimeline = (direction) => {
    const distance = Math.min(390, scrollViewport.clientWidth * 0.82);
    scrollViewport.scrollBy({ left: distance * direction, behavior: 'smooth' });
  };

  scrollPrevious.addEventListener('click', () => scrollTimeline(-1));
  scrollNext.addEventListener('click', () => scrollTimeline(1));
  scrollViewport.addEventListener('scroll', updateScrollControls, { passive: true });

  let isDragging = false;
  let dragStartX = 0;
  let dragStartScroll = 0;

  scrollViewport.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    isDragging = true;
    dragStartX = event.clientX;
    dragStartScroll = scrollViewport.scrollLeft;
    scrollViewport.classList.add('is-dragging');
    scrollViewport.setPointerCapture?.(event.pointerId);
  });

  scrollViewport.addEventListener('pointermove', (event) => {
    if (!isDragging) return;
    event.preventDefault();
    scrollViewport.scrollLeft = dragStartScroll - (event.clientX - dragStartX);
  });

  const stopTimelineDrag = (event) => {
    if (!isDragging) return;
    isDragging = false;
    scrollViewport.classList.remove('is-dragging');
    scrollViewport.releasePointerCapture?.(event.pointerId);
  };

  scrollViewport.addEventListener('pointerup', stopTimelineDrag);
  scrollViewport.addEventListener('pointercancel', stopTimelineDrag);
  scrollViewport.addEventListener('lostpointercapture', () => {
    isDragging = false;
    scrollViewport.classList.remove('is-dragging');
  });

  const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(updateScrollControls) : null;
  resizeObserver?.observe(scrollViewport);
  window.requestAnimationFrame(() => {
    if (nextEntry) {
      scrollViewport.scrollLeft = Math.max(0, nextEntry.card.offsetLeft - scrollViewport.clientWidth * 0.28);
    }
    updateScrollControls();
  });
});

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      activeObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

document.querySelectorAll('[data-year]').forEach((target) => {
  target.textContent = new Date().getFullYear();
});

document.querySelectorAll('.back-to-top').forEach((button) => {
  button.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  });
});
