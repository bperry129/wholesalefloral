/**
 * Bloom delivery-date selector (Phase 1)
 *
 * This is intentionally an isolated, front-end-only interface. It does NOT
 * connect to real inventory or availability data. It stores the merchant's
 * / shopper's chosen delivery date in localStorage so the selection persists
 * across pages, and it keeps every <bloom-delivery-selector> instance on the
 * page in sync with each other.
 *
 * Integration hooks for a future inventory application:
 *   - Elements are marked with [data-delivery-date-selector] and
 *     [data-availability-count].
 *   - A custom event `bloom:delivery-date-change` is dispatched on
 *     `document` with `{ date: 'YYYY-MM-DD' }` whenever the date changes.
 *   - A future app can listen for that event and update
 *     [data-availability-count] elements with real numbers.
 */
(() => {
  const STORAGE_KEY = 'bloom:selected-delivery-date';
  const EVENT_NAME = 'bloom:delivery-date-change';

  class BloomDeliverySelector extends HTMLElement {
    connectedCallback() {
      this.input = this.querySelector('[data-delivery-date-selector]');
      this.countEl = this.querySelector('[data-availability-count]');

      if (!this.input) return;

      const storedDate = this.getStoredDate();
      if (storedDate) {
        this.input.value = storedDate;
      } else if (this.input.value) {
        this.storeDate(this.input.value);
      }

      this.input.addEventListener('change', (event) => {
        this.storeDate(event.target.value);
        this.broadcast(event.target.value);
      });

      this._onExternalChange = (event) => {
        if (event.detail?.date && this.input.value !== event.detail.date) {
          this.input.value = event.detail.date;
        }
      };
      document.addEventListener(EVENT_NAME, this._onExternalChange);
    }

    disconnectedCallback() {
      if (this._onExternalChange) {
        document.removeEventListener(EVENT_NAME, this._onExternalChange);
      }
    }

    getStoredDate() {
      try {
        return window.localStorage.getItem(STORAGE_KEY) || '';
      } catch (error) {
        return '';
      }
    }

    storeDate(value) {
      try {
        window.localStorage.setItem(STORAGE_KEY, value);
      } catch (error) {
        /* localStorage unavailable (private mode, etc.) — fail silently */
      }
    }

    broadcast(date) {
      document.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { date } }));
    }
  }

  if (!customElements.get('bloom-delivery-selector')) {
    customElements.define('bloom-delivery-selector', BloomDeliverySelector);
  }
})();
