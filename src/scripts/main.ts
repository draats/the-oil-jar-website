/**
 * The Oil Jar — Client-Side Interactivity Island
 * Mobile nav, static catalog filtering/search, native <dialog> quick-view with
 * light-dismiss fallback, URL query pre-fill, :user-invalid ARIA sync,
 * contact form submit to /api/contact.php with WhatsApp fallback, and PNG logo export.
 */

// Phone number assembled on click to keep raw digits out of public HTML & scrapeable bundles
const WA_CODES = [50, 55, 56, 50, 53, 55, 51, 50, 53, 50, 55];

const waLink = (text: string) =>
  `https://wa.me/${String.fromCharCode(...WA_CODES)}?text=${encodeURIComponent(text)}`;

document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement | null;
  const trigger = target?.closest<HTMLElement>('[data-wa-text]');
  if (!trigger) return;
  e.preventDefault();
  const text = trigger.dataset.waText || 'Hi Nicolette! I would love to enquire about The Oil Jar.';
  window.open(waLink(text), '_blank', 'noopener,noreferrer');
});

const escapeHtml = (str: string) =>
  String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/* 1. Mobile Navigation Drawer */
const menuToggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
const siteNav = document.querySelector<HTMLElement>('.site-nav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && siteNav.classList.contains('is-open')) {
      siteNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.focus();
    }
  });
}

/* 2. Static-Rendered Catalog Filtering & Live Search (/catalog/) */
const catalogGrid = document.querySelector<HTMLElement>('#catalog-grid');
const catalogCount = document.querySelector<HTMLElement>('#catalog-count');
const catalogEmpty = document.querySelector<HTMLElement>('#catalog-empty');
const searchInput = document.querySelector<HTMLInputElement>('#catalog-search');
const filterButtons = document.querySelectorAll<HTMLButtonElement>('.filter-pill[data-category]');

if (catalogGrid && filterButtons.length > 0) {
  const cards = [...catalogGrid.querySelectorAll<HTMLElement>('[data-product-card]')];
  const validCategories = ['all', 'rollers', 'skincare', 'soaps', 'essential-oils'];
  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get('category') || 'all';
  if (!validCategories.includes(activeCategory)) activeCategory = 'all';

  const syncFilterButtons = () => {
    filterButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.category === activeCategory));
    });
  };

  const applyFilters = () => {
    const q = (searchInput?.value || '').trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
      const cat = card.dataset.category || '';
      const haystack = card.dataset.search || '';
      const show = (activeCategory === 'all' || cat === activeCategory) && (!q || haystack.includes(q));
      card.hidden = !show;
      if (show) visible++;
    });

    if (catalogCount) {
      catalogCount.textContent = `Showing ${visible} ${visible === 1 ? 'product' : 'products'}`;
    }

    if (catalogEmpty) {
      catalogEmpty.hidden = visible > 0;
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category || 'all';
      syncFilterButtons();
      applyFilters();
    });
  });

  searchInput?.addEventListener('input', applyFilters);

  document.querySelector('#reset-catalog')?.addEventListener('click', () => {
    activeCategory = 'all';
    if (searchInput) searchInput.value = '';
    syncFilterButtons();
    applyFilters();
  });

  syncFilterButtons();
  applyFilters();
}

/* 3. Native <dialog> Product Quick-View Modal */
const dialog = document.querySelector<HTMLDialogElement>('#product-dialog');

if (dialog) {
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    });
  }

  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
  });

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    const trigger = target?.closest('[data-open-product]');
    if (!trigger) return;

    const card = trigger.closest<HTMLElement>('[data-product-card]');
    if (!card) return;

    const name = card.dataset.name || '';
    const subtitle = card.dataset.subtitle || '';
    const size = card.dataset.size || '';
    const label = `${name} ${subtitle} (${size})`;

    const imgEl = dialog.querySelector<HTMLImageElement>('#dialog-img');
    if (imgEl) {
      imgEl.src = card.dataset.image || '/assets/images/hero-apothecary.jpg';
      imgEl.alt = label;
    }

    const setText = (sel: string, val: string) => {
      const el = dialog.querySelector(sel);
      if (el) el.textContent = val;
    };

    setText('#dialog-cat', `${card.dataset.categoryLabel || ''} · ${size}`);
    setText('#dialog-title', name);
    setText('#dialog-subtitle', subtitle);
    setText('#dialog-latin', card.dataset.latin || '');
    setText('#dialog-desc', card.dataset.desc || '');
    setText('#dialog-price', card.dataset.price || '');
    setText('#dialog-ingredients', card.dataset.ingredients || '');
    setText('#dialog-directions', card.dataset.directions || '');
    setText('#dialog-safety', card.dataset.safety || '');

    const enquireLink = dialog.querySelector<HTMLAnchorElement>('#dialog-enquire');
    if (enquireLink) {
      enquireLink.href = `/contact/?type=Product+Order+Enquiry&item=${encodeURIComponent(label)}`;
    }

    const waAnchor = dialog.querySelector<HTMLAnchorElement>('#dialog-whatsapp');
    if (waAnchor) {
      waAnchor.dataset.waText = `Hi Nicolette! I would like to enquire about ${label} from The Oil Jar.`;
    }

    dialog.showModal();
  });
}

/* 4. Contact Form Pre-Fill, Accessible :user-invalid ARIA Sync & Submit */
const enquiryForm = document.querySelector<HTMLFormElement>('#enquiry-form');

if (enquiryForm) {
  const params = new URLSearchParams(window.location.search);
  const paramType = params.get('type');
  const paramItem = params.get('item') || params.get('workshop');

  const typeSelect = enquiryForm.querySelector<HTMLSelectElement>('#enquiry-type');
  const itemInput = enquiryForm.querySelector<HTMLInputElement>('#enquiry-item');
  const messageInput = enquiryForm.querySelector<HTMLTextAreaElement>('#enquiry-message');

  if (paramType && typeSelect) {
    const match = [...typeSelect.options].find(
      (opt) => opt.value.toLowerCase() === paramType.toLowerCase()
    );
    if (match) typeSelect.value = match.value;
  }

  if (paramItem && itemInput) {
    itemInput.value = paramItem;
    if (messageInput && !messageInput.value) {
      messageInput.value = `Hi Nicolette, I would love to find out more about: ${paramItem}.`;
    }
  }

  const linkError = (el: HTMLElement, shown: boolean) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);
  let announceTimer: number | undefined;
  let announcedField: Element | undefined;

  const spokenText = (node: Element) => {
    const copy = node.cloneNode(true) as Element;
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) =>
      n.replaceWith(`${n.getAttribute('aria-label')}: `)
    );
    return (copy.textContent || '').replace(/\s+/g, ' ').trim();
  };

  const announceError = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const error = document.getElementById(errorId);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    window.clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = window.setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirtyState = new WeakMap<Element, { hasInteracted: boolean; hasBlurred: boolean }>();
  const flagged = new WeakSet<Element>();
  const announced = new WeakSet<Element>();

  const syncAria = (target: EventTarget | null, announce = false) => {
    if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) {
      return;
    }
    if (target.classList.contains('hp-field')) return;

    const invalid = supportsUserInvalid
      ? target.matches(':user-invalid')
      : Boolean(dirtyState.get(target)?.hasBlurred && !target.validity.valid);

    if (!supportsUserInvalid && dirtyState.get(target)?.hasBlurred) {
      target.classList.toggle('user-invalid-fallback', invalid);
      target.classList.toggle('user-valid-fallback', !invalid && target.value !== '');
    }

    if (invalid) {
      if (announce && !announced.has(target)) {
        announceError(target);
        announced.add(target);
      }
      target.setAttribute('aria-invalid', 'true');
      linkError(target, true);
      flagged.add(target);
    } else if (flagged.has(target) || target.getAttribute('aria-invalid') !== 'true') {
      target.setAttribute('aria-invalid', 'false');
      linkError(target, false);
      flagged.delete(target);
      announced.delete(target);
      if (announcedField === target) {
        window.clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  enquiryForm.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

  enquiryForm.addEventListener('blur', (e) => {
    if (!supportsUserInvalid && e.target instanceof Element) {
      const s = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
      s.hasBlurred = true;
      dirtyState.set(e.target, s);
    }
    syncAria(e.target, true);
  }, true);

  enquiryForm.addEventListener('input', (e) => {
    if (!supportsUserInvalid && e.target instanceof Element) {
      const s = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
      s.hasInteracted = true;
      dirtyState.set(e.target, s);
    }
    if (e.target instanceof Element && e.target.hasAttribute('aria-invalid')) {
      syncAria(e.target);
    }
  });

  enquiryForm.addEventListener('change', (e) => syncAria(e.target, true), true);

  enquiryForm.addEventListener('invalid', (e) => {
    if (e.target instanceof Element) {
      if (!supportsUserInvalid) {
        dirtyState.set(e.target, { hasInteracted: true, hasBlurred: true });
      }
      announced.add(e.target);
    }
    syncAria(e.target);
  }, true);

  const statusBox = document.querySelector<HTMLElement>('#form-status');
  const submitBtn = enquiryForm.querySelector<HTMLButtonElement>('button[type="submit"]');

  enquiryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!enquiryForm.checkValidity()) {
      const invalidFields = [...enquiryForm.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea')]
        .filter((el) => !el.classList.contains('hp-field') && !el.validity.valid);
      invalidFields.forEach((el) => {
        el.classList.add('user-invalid-fallback');
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      });
      invalidFields[0]?.focus();
      return;
    }

    if (!submitBtn) return;
    const originalLabel = submitBtn.textContent || 'Send Enquiry';
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    if (statusBox) statusBox.hidden = true;

    const formData = new FormData(enquiryForm);
    const name = String(formData.get('name') || '').trim();
    const type = String(formData.get('enquiry_type') || 'Enquiry');
    const item = String(formData.get('item') || '').trim();
    const msg = String(formData.get('message') || '').trim();

    const waMessageText = `Hi Nicolette! (${type}${item ? ': ' + item : ''})\nFrom: ${name}\n\n${msg}`;

    try {
      const res = await fetch(enquiryForm.action, { method: 'POST', body: formData });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        if (data.ok && statusBox) {
          statusBox.className = 'form-status form-status--success';
          statusBox.innerHTML = `<strong>Enquiry sent!</strong> ${escapeHtml(data.message)}<br><br>Prefer an instant chat? <a href="/contact/" data-wa-text="${escapeHtml(waMessageText)}"><strong>Send via WhatsApp</strong></a>`;
          statusBox.hidden = false;
          enquiryForm.reset();
          return;
        }
      }
      throw new Error('Preview mode or server unavailable');
    } catch {
      if (statusBox) {
        statusBox.className = 'form-status form-status--success';
        statusBox.innerHTML = `
          <strong>Preview mode:</strong> Once deployed to <em>theoiljar.co.za</em> with your <code>info@theoiljar.co.za</code> mailbox active, this form emails Nicolette automatically.<br><br>
          Right now, you can send this message straight to Nicolette on WhatsApp:
          <div style="margin-top:0.75rem;">
            <a href="/contact/" data-wa-text="${escapeHtml(waMessageText)}" class="btn btn--whatsapp btn--sm">Send via WhatsApp</a>
          </div>
        `;
        statusBox.hidden = false;
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  });
}

/* 5. Brand Kit High-Res PNG Export from SVG Logos (/brand-kit/) */
document.querySelectorAll<HTMLButtonElement>('[data-export-png]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const svgPath = btn.dataset.exportPng;
    const fileName = btn.dataset.filename || 'the-oil-jar-logo.png';
    const scale = Number(btn.dataset.scale || 4);
    if (!svgPath) return;

    fetch(svgPath)
      .then((r) => r.text())
      .then((svgText) => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(svgText, 'image/svg+xml');
        const vb = (doc.documentElement.getAttribute('viewBox') || '0 0 540 164')
          .split(/\s+/)
          .map(Number);
        const w = vb[2] || 540;
        const h = vb[3] || 164;

        const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(w * scale);
          canvas.height = Math.round(h * scale);
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
          URL.revokeObjectURL(url);
          const a = document.createElement('a');
          a.download = fileName;
          a.href = canvas.toDataURL('image/png');
          a.click();
        };
        img.src = url;
      })
      .catch(() => {
        alert('Tip: Download the SVG file directly, or run this site via a web server to export high-res PNGs.');
      });
  });
});
