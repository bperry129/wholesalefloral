(() => {
  const STORAGE_KEY = 'bloom_requested_delivery_date';

  function formatDate(value) {
    if (!value) return '';
    const date = new Date(`${value}T12:00:00`);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat(document.documentElement.lang || 'en', {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    }).format(date);
  }

  function syncDeliveryDate(value, source) {
    if (!value) return;
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (error) {
      console.warn('Bloom: unable to store delivery date.', error);
    }

    document.querySelectorAll('[data-bloom-delivery-input]').forEach((input) => {
      if (input !== source) input.value = value;
    });

    document.querySelectorAll('[data-bloom-delivery-display]').forEach((node) => {
      node.textContent = formatDate(value);
    });

    document.querySelectorAll('[data-bloom-line-property-date]').forEach((input) => {
      input.value = value;
    });

    document.dispatchEvent(new CustomEvent('bloom:delivery-date-change', {
      detail: { value, formatted: formatDate(value) }
    }));
  }

  function initializeDeliveryDates(root = document) {
    let saved = '';
    try {
      saved = localStorage.getItem(STORAGE_KEY) || '';
    } catch (error) {
      console.warn('Bloom: unable to read saved delivery date.', error);
    }

    root.querySelectorAll('[data-bloom-delivery-input]').forEach((input) => {
      if (!input.dataset.bloomBound) {
        input.dataset.bloomBound = 'true';
        input.addEventListener('change', () => syncDeliveryDate(input.value, input));
      }
      if (saved && !input.value) input.value = saved;
      if (input.value) syncDeliveryDate(input.value, input);
    });

    if (saved) syncDeliveryDate(saved);
  }

  function initializeQuantityControls(root = document) {
    root.querySelectorAll('[data-bloom-quantity]').forEach((wrapper) => {
      if (wrapper.dataset.bloomBound) return;
      wrapper.dataset.bloomBound = 'true';
      const input = wrapper.querySelector('input[type="number"]');
      const minus = wrapper.querySelector('[data-bloom-quantity-minus]');
      const plus = wrapper.querySelector('[data-bloom-quantity-plus]');
      if (!input) return;

      const step = Number(input.step || 1);
      const min = Number(input.min || 1);
      const max = input.max ? Number(input.max) : Number.POSITIVE_INFINITY;

      minus?.addEventListener('click', () => {
        const next = Math.max(min, Number(input.value || min) - step);
        input.value = String(next);
        input.dispatchEvent(new Event('change', { bubbles: true }));
      });

      plus?.addEventListener('click', () => {
        const next = Math.min(max, Number(input.value || min) + step);
        input.value = String(next);
        input.dispatchEvent(new Event('change', { bubbles: true }));
      });
    });
  }

  function initializeProductGallery(root = document) {
    root.querySelectorAll('[data-bloom-product-gallery]').forEach((gallery) => {
      if (gallery.dataset.bloomBound) return;
      gallery.dataset.bloomBound = 'true';
      const main = gallery.querySelector('[data-bloom-gallery-main]');
      if (!main) return;

      gallery.querySelectorAll('[data-bloom-gallery-thumb]').forEach((button) => {
        button.addEventListener('click', () => {
          const mediaType = button.dataset.mediaType || 'image';
          const src = button.dataset.mediaSrc;
          const alt = button.dataset.mediaAlt || '';
          if (!src) return;

          gallery.querySelectorAll('[data-bloom-gallery-thumb]').forEach((item) => {
            item.classList.remove('is-active');
            item.setAttribute('aria-current', 'false');
          });
          button.classList.add('is-active');
          button.setAttribute('aria-current', 'true');

          if (mediaType === 'image') {
            main.innerHTML = `<img src="${src}" alt="${alt.replace(/"/g, '&quot;')}" loading="eager" width="1400" height="1400">`;
          }
        });
      });
    });
  }

  function initializeVariantSelectors(root = document) {
    root.querySelectorAll('.bloom-product-form').forEach((form) => {
      if (form.dataset.bloomBound) return;
      form.dataset.bloomBound = 'true';

      const variantInput = form.querySelector('input[name="id"]');
      const selector = form.querySelector('[data-bloom-variant-select]');
      const priceNode = form.closest('[data-bloom-product-root]')?.querySelector('[data-bloom-product-price]');
      const button = form.querySelector('button[type="submit"]');
      if (!selector || !variantInput) return;

      selector.addEventListener('change', () => {
        const option = selector.options[selector.selectedIndex];
        variantInput.value = selector.value;
        if (priceNode && option.dataset.price) priceNode.textContent = option.dataset.price;
        if (button) {
          const available = option.dataset.available === 'true';
          button.disabled = !available;
          button.querySelector('[data-bloom-submit-label]')?.replaceChildren(document.createTextNode(available ? 'Add to cart' : 'Sold out'));
        }
      });
    });
  }

  function initializeAutoSubmitFilters(root = document) {
    root.querySelectorAll('[data-bloom-filter-form]').forEach((form) => {
      if (form.dataset.bloomBound) return;
      form.dataset.bloomBound = 'true';
      form.querySelectorAll('input, select').forEach((field) => {
        field.addEventListener('change', () => form.submit());
      });
    });

    root.querySelectorAll('[data-bloom-sort-select]').forEach((select) => {
      if (select.dataset.bloomBound) return;
      select.dataset.bloomBound = 'true';
      select.addEventListener('change', () => {
        if (select.form) {
          select.form.submit();
          return;
        }
        const url = new URL(window.location.href);
        url.searchParams.set('sort_by', select.value);
        window.location.assign(url.toString());
      });
    });
  }

  function initialize(root = document) {
    initializeDeliveryDates(root);
    initializeQuantityControls(root);
    initializeProductGallery(root);
    initializeVariantSelectors(root);
    initializeAutoSubmitFilters(root);
  }

  document.addEventListener('DOMContentLoaded', () => initialize());
  document.addEventListener('shopify:section:load', (event) => initialize(event.target));
})();
