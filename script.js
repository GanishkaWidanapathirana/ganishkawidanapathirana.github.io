(function () {
  var root = document.documentElement;
  var toggleBtn = document.getElementById('theme-toggle');
  var copyBtn = document.getElementById('copy-email');
  var yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }

  if (copyBtn) {
    var resetTimer = null;

    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email');
      if (!email) return;

      var onSuccess = function () {
        copyBtn.textContent = 'Copied';
        copyBtn.setAttribute('data-copied', 'true');
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(function () {
          copyBtn.textContent = 'Copy email';
          copyBtn.removeAttribute('data-copied');
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(onSuccess).catch(function () {
          fallbackCopy(email, onSuccess);
        });
      } else {
        fallbackCopy(email, onSuccess);
      }
    });
  }

  function fallbackCopy(text, callback) {
    var input = document.createElement('textarea');
    input.value = text;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand('copy');
      callback();
    } catch (_) {
      // Ignore if clipboard access is blocked
    }
    document.body.removeChild(input);
  }
})();
