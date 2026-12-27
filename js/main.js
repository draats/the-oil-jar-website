/**
 * The Oil Jar — Main Interactive Script
 * Mobile nav, catalog rendering/filtering, native <dialog> quick-view with
 * light-dismiss fallback, URL query pre-fill, accessible :user-invalid ARIA sync,
 * contact form submission, and brand-kit PNG export.
 */
(() => {
  'use strict';

  const WHATSAPP_NUMBER = '27825732527';

  /* ------------------------------------------------------------------------
     Helper: Build WhatsApp deep link
     ------------------------------------------------------------------------ */
  const waLink = (text) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('.site-nav');

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && siteNav.classList.contains('is-open')) {
        siteNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Product Card Renderer
     ------------------------------------------------------------------------ */
  const escapeHtml = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const createProductCard = (product) => {
    const sizePillClass = product.category === 'skincare' ? 'pill--ink' : 'pill--emerald';
    return `
      <article class="product-card" data-product-id="${escapeHtml(product.id)}">
        <div class="product-card__media">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)} ${escapeHtml(product.subtitle)}" loading="lazy" width="600" height="450">
          ${product.badge ? `<span class="pill pill--gold product-card__badge">${escapeHtml(product.badge)}</span>` : ''}
          <span class="pill ${sizePillClass} product-card__size">${escapeHtml(product.size)}</span>
        </div>
        <div class="product-card__body">
          <div class="product-card__cat">${escapeHtml(product.categoryLabel)}</div>
          <h3 class="product-card__title">${escapeHtml(product.name)}</h3>
          <div class="product-card__subtitle">${escapeHtml(product.subtitle)}</div>
          <div class="product-card__latin">${escapeHtml(product.latinName)}</div>
          <p class="product-card__desc">${escapeHtml(product.shortDesc)}</p>
          <div class="product-card__footer">
            <span class="product-card__price">${escapeHtml(product.price)}</span>
            <button type="button" class="btn btn--primary btn--sm" data-open-product="${escapeHtml(product.id)}">Quick View</button>
          </div>
        </div>
      </article>
    `;
  };

  /* ------------------------------------------------------------------------
     3. Featured Products on Home Page
     ------------------------------------------------------------------------ */
  const featuredContainer = document.querySelector('#featured-products');
  if (featuredContainer && Array.isArray(window.OIL_JAR_PRODUCTS)) {
    const featured = window.OIL_JAR_PRODUCTS.filter((p) => p.featured).slice(0, 4);
    featuredContainer.innerHTML = featured.map(createProductCard).join('');
  }

  /* ------------------------------------------------------------------------
     4. Full Catalog Filtering & Search (catalog.html)
     ------------------------------------------------------------------------ */
  const catalogGrid = document.querySelector('#catalog-grid');
  const catalogCount = document.querySelector('#catalog-count');
  const searchInput = document.querySelector('#catalog-search');
  const filterButtons = document.querySelectorAll('.filter-pill[data-category]');

  if (catalogGrid && Array.isArray(window.OIL_JAR_PRODUCTS)) {
    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get('category') || 'all';
    const validCategories = ['all', 'rollers', 'skincare', 'soaps', 'essential-oils'];
    if (!validCategories.includes(activeCategory)) activeCategory = 'all';

    const syncFilterButtons = () => {
      filterButtons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.category === activeCategory));
      });
    };

    const renderCatalog = () => {
      const q = (searchInput?.value || '').trim().toLowerCase();
      const filtered = window.OIL_JAR_PRODUCTS.filter((p) => {
        const matchesCat = activeCategory === 'all' || p.category === activeCategory;
        if (!matchesCat) return false;
        if (!q) return true;
        const haystack = `${p.name} ${p.subtitle} ${p.latinName} ${p.shortDesc} ${p.ingredients} ${p.categoryLabel}`.toLowerCase();
        return haystack.includes(q);
      });

      if (catalogCount) {
        catalogCount.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'product' : 'products'}`;
      }

      if (filtered.length === 0) {
        catalogGrid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <h3>No matching botanicals found</h3>
            <p class="muted">Try clearing your search or choosing another category.</p>
            <button type="button" class="btn btn--secondary btn--sm" id="reset-catalog">Show all products</button>
          </div>
        `;
        document.querySelector('#reset-catalog')?.addEventListener('click', () => {
          activeCategory = 'all';
          if (searchInput) searchInput.value = '';
          syncFilterButtons();
          renderCatalog();
        });
        return;
      }

      catalogGrid.innerHTML = filtered.map(createProductCard).join('');
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.category;
        syncFilterButtons();
        renderCatalog();
      });
    });

    searchInput?.addEventListener('input', renderCatalog);

    syncFilterButtons();
    renderCatalog();
  }

  /* ------------------------------------------------------------------------
     5. Workshops Renderer (workshops.html)
     ------------------------------------------------------------------------ */
  const workshopsGrid = document.querySelector('#workshops-grid');
  if (workshopsGrid && Array.isArray(window.OIL_JAR_WORKSHOPS)) {
    workshopsGrid.innerHTML = window.OIL_JAR_WORKSHOPS.map((w) => {
      const enquiryUrl = `contact.html?type=Workshop+Booking&item=${encodeURIComponent(w.title)}`;
      const waUrl = waLink(`Hi Nicolette! I would love to enquire about the "${w.title}" workshop.`);
      return `
        <article class="card">
          <img class="card__img" src="${escapeHtml(w.image)}" alt="${escapeHtml(w.title)}" loading="lazy" width="600" height="450">
          <div class="card__body">
            <span class="eyebrow eyebrow--warm">${escapeHtml(w.category)}</span>
            <h3>${escapeHtml(w.title)}</h3>
            <p class="muted">${escapeHtml(w.summary)}</p>
            <p style="font-size:0.9rem; margin-bottom:0.4rem;"><strong>Investment:</strong> ${escapeHtml(w.price)}</p>
            <p style="font-size:0.88rem; margin-bottom:0.5rem;"><strong>Duration:</strong> ${escapeHtml(w.duration)} · <strong>Area:</strong> ${escapeHtml(w.location)}</p>
            <ul class="check-list">
              ${w.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
            </ul>
            <div class="card__footer btn-group">
              <a href="${enquiryUrl}" class="btn btn--primary btn--sm">${escapeHtml(w.ctaLabel)}</a>
              <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn--secondary btn--sm">WhatsApp</a>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     6. Native <dialog> Product Quick-View Modal
     Follows Modern Web Guidance: showModal(), closedby="any", fallback, returnValue reset
     ------------------------------------------------------------------------ */
  const dialog = document.querySelector('#product-dialog');

  if (dialog) {
    // Fallback light-dismiss for browsers without closedBy support (e.g., older Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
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

    // Reset returnValue on close to prevent stale state
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
    });

    const openProductModal = (productId) => {
      const product = (window.OIL_JAR_PRODUCTS || []).find((p) => p.id === productId);
      if (!product) return;

      const label = `${product.name} ${product.subtitle} (${product.size})`;
      const enquiryHref = `contact.html?type=Product+Order+Enquiry&item=${encodeURIComponent(label)}`;
      const waHref = waLink(`Hi Nicolette! I would like to enquire about ${label} from The Oil Jar.`);

      dialog.querySelector('#dialog-img').src = product.image;
      dialog.querySelector('#dialog-img').alt = label;
      dialog.querySelector('#dialog-cat').textContent = `${product.categoryLabel} · ${product.size}`;
      dialog.querySelector('#dialog-title').textContent = product.name;
      dialog.querySelector('#dialog-subtitle').textContent = product.subtitle;
      dialog.querySelector('#dialog-latin').textContent = product.latinName;
      dialog.querySelector('#dialog-desc').textContent = product.shortDesc;
      dialog.querySelector('#dialog-ingredients').textContent = product.ingredients;
      dialog.querySelector('#dialog-directions').textContent = product.directions;
      dialog.querySelector('#dialog-safety').textContent = product.safety;
      dialog.querySelector('#dialog-price').textContent = product.price;
      dialog.querySelector('#dialog-enquire').href = enquiryHref;
      dialog.querySelector('#dialog-whatsapp').href = waHref;

      dialog.showModal();
    };

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-product]');
      if (!trigger) return;
      openProductModal(trigger.dataset.openProduct);
    });
  }

  /* ------------------------------------------------------------------------
     7. Contact Form Pre-Fill, Accessible :user-invalid ARIA Sync & Submit
     ------------------------------------------------------------------------ */
  const enquiryForm = document.querySelector('#enquiry-form');

  if (enquiryForm) {
    // Pre-fill enquiry type and item from URL params (?type=...&item=...)
    const params = new URLSearchParams(window.location.search);
    const paramType = params.get('type');
    const paramItem = params.get('item') || params.get('workshop');

    const typeSelect = enquiryForm.querySelector('#enquiry-type');
    const itemInput = enquiryForm.querySelector('#enquiry-item');
    const messageInput = enquiryForm.querySelector('#enquiry-message');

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

    // Modern Web Guidance: Sync aria-invalid & aria-describedby with :user-invalid
    const linkError = (el, shown) => {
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
    let announceTimer;
    let announcedField;

    const spokenText = (node) => {
      const copy = node.cloneNode(true);
      copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
      copy.querySelectorAll('[role="img"][aria-label]').forEach((n) =>
        n.replaceWith(`${n.getAttribute('aria-label')}: `)
      );
      return copy.textContent.replace(/\s+/g, ' ').trim();
    };

    const announceError = (el) => {
      const error = document.getElementById(el.dataset.error);
      if (!error) return;
      const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
      clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = label + spokenText(error);
      }, 500);
    };

    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap();
    const flagged = new WeakSet();
    const announced = new WeakSet();

    const syncAria = (el, announce = false) => {
      if (!el.matches?.('input, select, textarea')) return;
      if (el.classList.contains('hp-field')) return;

      const invalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : (dirtyState.get(el)?.hasBlurred && !el.validity.valid);

      if (!supportsUserInvalid && dirtyState.get(el)?.hasBlurred) {
        el.classList.toggle('user-invalid-fallback', invalid);
        el.classList.toggle('user-valid-fallback', !invalid && el.value !== '');
      }

      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    enquiryForm.querySelectorAll('input, select, textarea').forEach((el) => {
      if (!el.classList.contains('hp-field')) syncAria(el);
    });

    enquiryForm.addEventListener('blur', (e) => {
      if (!supportsUserInvalid && e.target.checkValidity) {
        const s = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
        s.hasBlurred = true;
        dirtyState.set(e.target, s);
      }
      syncAria(e.target, true);
    }, true);

    enquiryForm.addEventListener('input', (e) => {
      if (!supportsUserInvalid && e.target.checkValidity) {
        const s = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
        s.hasInteracted = true;
        dirtyState.set(e.target, s);
      }
      if (e.target.hasAttribute('aria-invalid')) syncAria(e.target);
    });

    enquiryForm.addEventListener('change', (e) => syncAria(e.target, true), true);

    enquiryForm.addEventListener('invalid', (e) => {
      if (!supportsUserInvalid) {
        dirtyState.set(e.target, { hasInteracted: true, hasBlurred: true });
      }
      announced.add(e.target);
      syncAria(e.target);
    }, true);

    // Handle submission (live PHP handler on domains.co.za; graceful preview fallback locally)
    const statusBox = document.querySelector('#form-status');
    const submitBtn = enquiryForm.querySelector('button[type="submit"]');

    enquiryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!enquiryForm.checkValidity()) {
        const firstInvalid = enquiryForm.querySelector(':invalid');
        firstInvalid?.focus();
        return;
      }

      const originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
      if (statusBox) statusBox.hidden = true;

      const formData = new FormData(enquiryForm);
      const name = String(formData.get('name') || '').trim();
      const type = String(formData.get('enquiry_type') || 'Enquiry');
      const item = String(formData.get('item') || '').trim();
      const msg = String(formData.get('message') || '').trim();

      const waSummary = waLink(
        `Hi Nicolette! (${type}${item ? ' — ' + item : ''})\nFrom: ${name}\n\n${msg}`
      );

      try {
        const res = await fetch(enquiryForm.action, {
          method: 'POST',
          body: formData
        });
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('application/json')) {
          const data = await res.json();
          if (data.ok) {
            if (statusBox) {
              statusBox.className = 'form-status form-status--success';
              statusBox.innerHTML = `<strong>Enquiry sent!</strong> ${escapeHtml(data.message)} <br><br>Prefer an instant chat? <a href="${waSummary}" target="_blank" rel="noopener"><strong>Send via WhatsApp →</strong></a>`;
              statusBox.hidden = false;
            }
            enquiryForm.reset();
            return;
          }
        }
        throw new Error('Preview mode or server unavailable');
      } catch {
        // Friendly local preview & offline fallback
        if (statusBox) {
          statusBox.className = 'form-status form-status--success';
          statusBox.innerHTML = `
            <strong>Almost there!</strong> Once uploaded to <em>theoiljar.co.za</em> with your <code>info@theoiljar.co.za</code> mailbox active, this form emails Nicolette automatically.<br><br>
            Right now, you can send this exact message straight to Nicolette on WhatsApp:
            <div style="margin-top:0.75rem;">
              <a href="${waSummary}" target="_blank" rel="noopener" class="btn btn--whatsapp btn--sm">Send via WhatsApp (082 573 2527)</a>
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

  /* ------------------------------------------------------------------------
     8. Brand Kit: High-Res PNG Export from SVG Logos (brand-kit.html)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-export-png]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const svgPath = btn.dataset.exportPng;
      const fileName = btn.dataset.filename || 'the-oil-jar-logo.png';
      const scale = Number(btn.dataset.scale || 4);

      fetch(svgPath)
        .then((r) => r.text())
        .then((svgText) => {
          const parser = new DOMParser();
          const doc = parser.parseFromString(svgText, 'image/svg+xml');
          const svgEl = doc.documentElement;
          const vb = (svgEl.getAttribute('viewBox') || '0 0 540 160').split(/\s+/).map(Number);
          const w = vb[2] || 540;
          const h = vb[3] || 160;

          const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(w * scale);
            canvas.height = Math.round(h * scale);
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            URL.revokeObjectURL(url);
            const a = document.createElement('a');
            a.download = fileName;
            a.href = canvas.toDataURL('image/png');
            a.click();
          };
          img.src = url;
        })
        .catch(() => {
          alert('Tip: Download the SVG file directly, or open this page via a local web server to export high-res PNGs.');
        });
    });
  });
})();
