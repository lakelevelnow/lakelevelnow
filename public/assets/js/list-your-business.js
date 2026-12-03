(function () {
  var form = document.getElementById('lyb-listing-form');
  if (!form) return;

  var endpoint = form.getAttribute('data-endpoint') || '';
  var siteDomain = form.getAttribute('data-site') || 'lakelevelnow.com';
  var supportEmail = form.getAttribute('data-support-email') || 'support@zovo.one';
  var tierLinks = {
    listing: form.getAttribute('data-link-listing') || ('mailto:' + supportEmail),
    featured: form.getAttribute('data-link-featured') || ('mailto:' + supportEmail),
    spotlight: form.getAttribute('data-link-spotlight') || ('mailto:' + supportEmail),
  };

  var submitBtn = document.getElementById('lyb-submit-btn');
  var errorEl = document.getElementById('lyb-form-error');
  var confirmBox = document.getElementById('lyb-confirm-box');
  var confirmDetails = document.getElementById('lyb-confirm-details');
  var confirmPayLink = document.getElementById('lyb-confirm-pay-link');
  var confirmPayNote = document.getElementById('lyb-confirm-pay-note');
  var resetBtn = document.getElementById('lyb-reset-btn');
  var tierSelect = document.getElementById('lyb-tier');

  var tierLabels = {
    listing: 'Standard listing ($15 once)',
    featured: 'Featured category slot ($49/mo)',
    spotlight: 'Spotlight hub placement ($149/mo)',
  };

  var pickBtns = document.querySelectorAll('[data-pick-tier]');
  for (var i = 0; i < pickBtns.length; i++) {
    pickBtns[i].addEventListener('click', function () {
      var picked = this.getAttribute('data-pick-tier');
      if (picked && tierSelect) {
        tierSelect.value = picked;
      }
      var target = document.getElementById('submit');
      if (target && target.scrollIntoView) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      var nameInput = document.getElementById('lyb-business-name');
      if (nameInput) nameInput.focus();
    });
  }

  function showError(msg) {
    if (!errorEl) return;
    errorEl.textContent = msg;
    errorEl.hidden = false;
  }

  function clearError() {
    if (!errorEl) return;
    errorEl.textContent = '';
    errorEl.hidden = true;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderConfirmation(payload) {
    if (confirmDetails) {
      confirmDetails.innerHTML =
        '<p><span>Business</span> ' + escapeHtml(payload.business_name) + '</p>' +
        '<p><span>Website</span> ' + escapeHtml(payload.url) + '</p>' +
        '<p><span>Category</span> ' + escapeHtml(payload.category) + '</p>' +
        '<p><span>Tier</span> ' + escapeHtml(tierLabels[payload.tier] || payload.tier) + '</p>' +
        '<p><span>Reply email</span> ' + escapeHtml(payload.email) + '</p>' +
        (payload.stripe_ref ? '<p><span>Stripe reference</span> ' + escapeHtml(payload.stripe_ref) + '</p>' : '');
    }
    if (confirmPayLink) {
      confirmPayLink.setAttribute('href', tierLinks[payload.tier] || tierLinks.listing);
      confirmPayLink.textContent = payload.stripe_ref
        ? 'Open tier payment link'
        : 'Complete payment (' + (tierLabels[payload.tier] || payload.tier) + ')';
    }
    if (confirmPayNote) {
      confirmPayNote.textContent = payload.stripe_ref
        ? 'We noted your Stripe reference and will verify it against your order.'
        : 'If you have not completed payment yet, use the button below so we can match your listing and publish it quickly.';
    }
    form.hidden = true;
    if (confirmBox) confirmBox.hidden = false;
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    clearError();

    var fd = new FormData(form);
    var payload = {
      site: siteDomain,
      business_name: String(fd.get('business_name') || '').trim(),
      url: String(fd.get('url') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      category: String(fd.get('category') || '').trim(),
      tier: String(fd.get('tier') || 'listing').trim(),
      stripe_ref: String(fd.get('stripe_ref') || '').trim(),
      summary: String(fd.get('summary') || '').trim(),
      description: String(fd.get('description') || '').trim(),
      hp: String(fd.get('hp') || '').trim(),
    };

    if (payload.hp) {
      renderConfirmation(payload);
      return;
    }
    if (!payload.business_name) {
      showError('Please enter your business name.');
      return;
    }
    if (!/^https:\/\/[^\s]+\.[^\s]+$/i.test(payload.url)) {
      showError('Please enter a valid live website URL starting with https://.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      showError('Please enter a valid email address.');
      return;
    }
    if (!payload.category) {
      showError('Please select a business category.');
      return;
    }
    if (!payload.summary || payload.summary.length > 200) {
      showError('Please add a one-line summary under 200 characters.');
      return;
    }
    if (!payload.description || payload.description.length > 1000) {
      showError('Please add a short overview under 1,000 characters.');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending submission...';
    }

    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          if (!res.ok || !data.ok) {
            throw new Error(data.error || 'Could not submit right now.');
          }
          renderConfirmation(payload);
        });
      })
      .catch(function () {
        showError('We could not reach the submission service. You can email your details directly to ' + supportEmail + '.');
      })
      .finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Submit listing for review';
        }
      });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      form.reset();
      clearError();
      form.hidden = false;
      if (confirmBox) confirmBox.hidden = true;
    });
  }
})();
