/* Sprint 13 S13-8 + Sprint 20 S20-8: Strict Bot Click-Gate, GA4 begin_checkout, optional email prefill, and async fleet-leads beacon.
   - Zero bare href="https://buy.stripe.com/..." in rendered HTML. Every checkout CTA uses
     href="#lake-checkout" + data-checkout="https://buy.stripe.com/...".
   - Only genuine user interactions (ev.isTrusted === true) open Stripe Checkout.
   - Preserves or attaches client_reference_id=s13_lln_<slug>.
   - Reports begin_checkout directly via window.gtag('event', 'begin_checkout', ...) with
     currency, value, item_name, and page_path so every click-gated checkout reaches GA4.
   - When data-s8-email-from="#input" is present and a valid email is typed, appends prefilled_email
     and fires a non-blocking keepalive POST beacon to fleet-leads. */
(function () {
  'use strict';
  if (window.__s8WInit) return;
  window.__s8WInit = 1;

  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var LEADS_URL = 'https://fleet-leads.lipmichal.workers.dev/lead';

  var PRODUCTS_BY_STRIPE = {
    'eVqeVe6Eq4Jy5NP2st43S0L': { item_id: 'llp', item_name: 'Lake Mead and Lake Powell Water Level Posters', value: 9 },
    '00w3cw2oafoc7VXgjj43S0q': { item_id: 'almanac_single', item_name: 'Lake Level Almanac single', value: 19 },
    '4gM5kE1k63Fugst0kl43S0B': { item_id: 'almanac_bundle', item_name: 'Lake Level Almanac bundle', value: 79 },
    '4gMfZi3se1xm3FHaYZ43S0M': { item_id: 'lld', item_name: 'Lake directory listing 12 months', value: 199 },
    '8x25kE3seek8fopebb43S3R': { item_id: 'lake_alerts', item_name: 'LakeLevelNow Lake Alerts 12 months', value: 19 },
    'bJeeVe5Am1xm7VX0kl43S40': { item_id: 'lln-history-export-lake', item_name: 'Lake history export, one lake', value: 9 },
    'cNi00k8My0ti7VX9UV43S41': { item_id: 'lln-history-export', item_name: 'Lake history export, all 16 lakes', value: 29 }
  };

  var PRODUCTS_BY_OFFER = {
    'llp': PRODUCTS_BY_STRIPE['eVqeVe6Eq4Jy5NP2st43S0L'],
    'almanac_single': PRODUCTS_BY_STRIPE['00w3cw2oafoc7VXgjj43S0q'],
    'almanac_bundle': PRODUCTS_BY_STRIPE['4gM5kE1k63Fugst0kl43S0B'],
    'lld': PRODUCTS_BY_STRIPE['4gMfZi3se1xm3FHaYZ43S0M'],
    'lake_alerts': PRODUCTS_BY_STRIPE['8x25kE3seek8fopebb43S3R'],
    'lln-history-export-lake': PRODUCTS_BY_STRIPE['bJeeVe5Am1xm7VX0kl43S40'],
    'lln-history-export': PRODUCTS_BY_STRIPE['cNi00k8My0ti7VX9UV43S41']
  };

  function resolveProduct(u, a) {
    var key = u && u.pathname ? u.pathname.replace(/^\/+|\/+$/g, '') : '';
    if (key && PRODUCTS_BY_STRIPE[key]) return PRODUCTS_BY_STRIPE[key];
    var offer = a.getAttribute('data-s8-offer') || '';
    if (offer && PRODUCTS_BY_OFFER[offer]) return PRODUCTS_BY_OFFER[offer];
    var priceAttr = Number(a.getAttribute('data-price'));
    return {
      item_id: offer || 'lln_checkout',
      item_name: (a.textContent || 'LakeLevelNow checkout').trim().slice(0, 80),
      value: priceAttr > 0 ? priceAttr : 9
    };
  }

  function sendLeadBeacon(email, offerId, lake) {
    try {
      var body = JSON.stringify({
        email: email,
        offer_id: offerId || 'lln-checkout-email',
        page: location.href,
        lake: lake || '',
        hp: ''
      });
      fetch(LEADS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: body,
        keepalive: true
      }).catch(function () {});
    } catch (_) {}
  }

  function parseCheckoutUrl(a) {
    var raw = a.getAttribute('data-checkout') || a.getAttribute('data-checkout-url');
    if (!raw) return null;
    try {
      var u = new URL(raw);
      if (u.hostname !== 'buy.stripe.com') return null;
      return u;
    } catch (_) {
      return null;
    }
  }

  function handleCheckout(ev, forceNewTab) {
    if (ev.isTrusted !== true) return;
    var a = ev.target && ev.target.closest && ev.target.closest('a[data-checkout], a[data-checkout-url]');
    if (!a) return;

    var u = parseCheckoutUrl(a);
    if (!u) return;

    ev.preventDefault();

    var lake = a.getAttribute('data-lake') || 'site';
    if (!u.searchParams.get('client_reference_id')) {
      u.searchParams.set('client_reference_id', 's13_lln_' + lake);
    }

    var emailSel = a.getAttribute('data-s8-email-from');
    if (emailSel) {
      var input = document.querySelector(emailSel);
      var e = input ? (input.value || '').trim() : '';
      var msg = a.parentNode && a.parentNode.querySelector('[data-s8-msg]');
      if (e) {
        if (!EMAIL.test(e)) {
          if (msg) msg.textContent = 'Please check the email, or leave it empty.';
          if (input) input.focus();
          return;
        }
        u.searchParams.set('prefilled_email', e);
        sendLeadBeacon(e, a.getAttribute('data-s8-offer') || 'lln_checkout', lake);
        try {
          if (typeof window.__siteGA4Event === 'function') {
            window.__siteGA4Event('generate_lead', {
              offer_id: a.getAttribute('data-s8-offer') || 'lln_checkout',
              site: 'lakelevelnow',
              placement: a.getAttribute('data-cro') || 's13-8',
              lake_slug: lake
            });
          }
        } catch (_) {}
      }
    }

    var prod = resolveProduct(u, a);
    var dest = u.toString();
    var openNewTab = !!(forceNewTab || ev.metaKey || ev.ctrlKey || ev.shiftKey);

    try {
      if (typeof window.__almHit === 'function') {
        var w = a.closest && a.closest('[data-alm-place]');
        window.__almHit('checkout_open', lake, w ? w.getAttribute('data-alm-place') : '', '');
      }
    } catch (_) {}

    var gone = false;
    function go() {
      if (gone) return;
      gone = true;
      window.location.assign(dest);
    }

    var gaFired = false;
    try {
      if (typeof window.gtag === 'function') {
        var gaPayload = {
          currency: 'USD',
          value: prod.value,
          item_name: prod.item_name,
          item_id: prod.item_id,
          page_path: location.pathname,
          lake_slug: lake,
          placement: a.getAttribute('data-cro') || 's13-8',
          transport_type: 'beacon',
          items: [{ item_id: prod.item_id, item_name: prod.item_name, price: prod.value, quantity: 1 }]
        };
        if (!openNewTab) {
          gaPayload.event_callback = go;
          gaPayload.event_timeout = 300;
        }
        window.gtag('event', 'begin_checkout', gaPayload);
        gaFired = true;
      }
    } catch (_) {}

    if (openNewTab) {
      window.open(dest, '_blank', 'noopener');
    } else if (gaFired) {
      setTimeout(go, 350);
    } else {
      go();
    }
  }

  document.addEventListener('click', function (ev) {
    handleCheckout(ev, false);
  }, true);

  document.addEventListener('auxclick', function (ev) {
    if (ev.button === 1) handleCheckout(ev, true);
  }, true);

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter' || ev.key === ' ') handleCheckout(ev, false);
  }, true);
})();
