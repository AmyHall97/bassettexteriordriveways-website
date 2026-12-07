// Shared script for both pages (Page 1 index.html and Page 2 price-guide.html).
// Plain vanilla JS — no libraries.

// Keep the footer copyright year current.
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

// Page 2: remember which guide-price tier the visitor clicked.
// The calendar section (#calendar) is ALWAYS visible — the card buttons only scroll to it.
document.querySelectorAll('[data-tier-cta]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const card = btn.closest('[data-tier]');
    if (!card) return;
    const tier = card.getAttribute('data-tier');
    try {
      sessionStorage.setItem('selectedTier', tier);
    } catch (e) {
      /* storage unavailable — ignore */
    }
    // TODO: pass selected tier into the GHL calendar embed (hidden field / custom field)
    //       once a matching field exists in the GHL booking form.
  });
});
