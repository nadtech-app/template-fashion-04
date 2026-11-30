/* NAD page scripts — contact form posts to /postcontact (Gold) */
if (typeof F1GENZ === 'undefined') {
  window.F1GENZ = {};
}

F1GENZ.page_contact = {
  init: function () {
    // Gold: .page-about-new form → /postcontact
    // GenZ contact: .f1genz-genz-contact__form-ajax (also class page-about-new)
    $('body').on(
      'submit',
      '.page-about-new form, .f1genz-genz-contact__form-ajax form, .f1genz-genz-contact__form-panel form',
      function (e) {
        e.preventDefault();
        var $form = $(this);
        var form = $form[0];
        if (!form || !form.checkValidity()) {
          if (form && form.reportValidity) form.reportValidity();
          return;
        }
        var $scope = $form.closest(
          '.page-about-new, .f1genz-genz-contact__form-ajax, .f1genz-genz-contact__form-panel',
        );
        if (!$scope.length) $scope = $form.parent();
        var endpoint =
          (window.F1GENZ_vars && window.F1GENZ_vars.shop && window.F1GENZ_vars.shop.url
            ? window.F1GENZ_vars.shop.url
            : '') + '/postcontact';
        if (window.F1GENZ && F1GENZ.Helper && typeof F1GENZ.Helper.postForm === 'function') {
          F1GENZ.Helper.postForm($scope, endpoint);
          if (typeof swal === 'function') {
            swal({
              title: 'Cảm ơn bạn!',
              text: 'Chúng tôi sẽ liên hệ lại trong thời gian sớm nhất',
              type: 'success',
            });
          }
        } else {
          form.submit();
        }
      },
    );
  },
};

F1GENZ.page_store = {
  init: function () {
    if (F1GENZ.Stores && typeof F1GENZ.Stores.init === 'function') {
      F1GENZ.Stores.init();
    }
  },
};

F1GENZ.page_faq = {
  init: function () {
    var root = document.querySelector('[data-f1genz-faq]');
    if (!root) return;

    var input = root.querySelector('[data-f1genz-faq-filter]');
    var items = root.querySelectorAll('[data-f1genz-faq-item]');
    var empty = root.querySelector('[data-f1genz-faq-empty]');
    var countEl = root.querySelector('[data-f1genz-faq-count]');
    var resetBtn = root.querySelector('[data-f1genz-faq-reset]');

    var apply = function () {
      var q = (input && input.value ? input.value : '').toString().trim().toLowerCase();
      var visible = 0;
      items.forEach(function (item) {
        var hay = (item.getAttribute('data-q') || '') + ' ' + (item.textContent || '');
        hay = hay.toLowerCase();
        var show = !q || hay.indexOf(q) !== -1;
        if (show) {
          item.removeAttribute('hidden');
          visible += 1;
        } else {
          item.setAttribute('hidden', 'hidden');
          item.removeAttribute('open');
        }
      });
      if (countEl) {
        countEl.textContent = visible + ' câu hỏi';
      }
      if (empty) {
        if (visible === 0) empty.removeAttribute('hidden');
        else empty.setAttribute('hidden', 'hidden');
      }
    };

    if (input) {
      input.addEventListener('input', apply);
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (input) input.value = '';
        apply();
        if (input) input.focus();
      });
    }
    apply();
  },
};

window.noPS && F1GENZ.page_contact.init();
window.noPS && F1GENZ.page_store.init();
window.noPS && F1GENZ.page_faq.init();
