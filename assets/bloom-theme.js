/**
 * Bloom Wholesale Floral — small shared UI behaviors (Phase 1)
 *
 * Keeps interactive bits (quantity stepper, wishlist placeholder button)
 * isolated from Dawn's core cart/product JavaScript so nothing here can
 * interfere with real cart/checkout logic.
 */
(() => {
  /**
   * Local wishlist store.
   *
   * Phase 1 is intentionally front-end only: saved product ids live in
   * localStorage so the header count reflects a REAL number of locally
   * saved items rather than a hardcoded placeholder. Swapping this for a
   * real wishlist app later only requires reimplementing read/write.
   */
  const WISHLIST_STORAGE_KEY = 'bloom:wishlist';

  const BloomWishlist = {
    read() {
      try {
        const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed.map(String) : [];
      } catch (error) {
        return [];
      }
    },

    write(ids) {
      try {
        window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
      } catch (error) {
        // Storage unavailable (private mode / quota) — fail silently.
      }
      this.render();
    },

    has(id) {
      return this.read().includes(String(id));
    },

    toggle(id) {
      if (!id) return false;
      const ids = this.read();
      const key = String(id);
      const index = ids.indexOf(key);
      const active = index === -1;

      if (active) {
        ids.push(key);
      } else {
        ids.splice(index, 1);
      }

      this.write(ids);
      return active;
    },

    /** Updates every header count badge to the current saved total. */
    render() {
      const count = this.read().length;
      document.querySelectorAll('[data-bloom-wishlist-count]').forEach((element) => {
        element.textContent = count > 0 ? String(count) : '';
        element.hidden = count === 0;
      });
    },
  };

  document.addEventListener('DOMContentLoaded', () => BloomWishlist.render());
  BloomWishlist.render();

  class BloomQuantityStepper extends HTMLElement {
    connectedCallback() {
      this.input = this.querySelector('input[type="number"]');
      if (!this.input) return;

      this.addEventListener('click', (event) => {
        const button = event.target.closest('[data-bloom-qty-step]');
        if (!button) return;
        event.preventDefault();
        const step = Number(button.getAttribute('data-bloom-qty-step')) || 1;
        const min = Number(this.input.min) || 1;
        const max = this.input.max ? Number(this.input.max) : Infinity;
        const current = Number(this.input.value) || min;
        const next = Math.min(max, Math.max(min, current + step));
        if (next !== current) {
          this.input.value = next;
          this.input.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
    }
  }

  class BloomWishlistButton extends HTMLElement {
    connectedCallback() {
      this.button = this.querySelector('button');
      if (!this.button) return;

      // Reflect any previously saved state on load.
      if (this.dataset.productId && BloomWishlist.has(this.dataset.productId)) {
        this.button.setAttribute('aria-pressed', 'true');
      }

      this.button.addEventListener('click', (event) => {
        event.preventDefault();
        const active = BloomWishlist.toggle(this.dataset.productId);
        this.button.setAttribute('aria-pressed', String(active));
        this.dispatchEvent(
          new CustomEvent('bloom:wishlist-toggle', {
            bubbles: true,
            detail: { productId: this.dataset.productId, active: active },
          })
        );
      });
    }
  }

  if (!customElements.get('bloom-quantity-stepper')) {
    customElements.define('bloom-quantity-stepper', BloomQuantityStepper);
  }
  if (!customElements.get('bloom-wishlist-button')) {
    customElements.define('bloom-wishlist-button', BloomWishlistButton);
  }
})();
