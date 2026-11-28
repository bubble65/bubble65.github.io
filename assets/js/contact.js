// Copy contact details without opening an external app or closing the profile menu.
(() => {
  const legacyCopy = (text) => {
    const previousFocus = document.activeElement;
    const field = document.createElement('textarea');
    field.value = text;
    field.readOnly = true;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    field.style.pointerEvents = 'none';
    document.body.appendChild(field);
    field.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (_) {
      copied = false;
    } finally {
      field.remove();
      if (previousFocus && previousFocus.focus) previousFocus.focus({ preventScroll: true });
    }
    return copied;
  };

  const copyText = async (text) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Older browsers or blocked clipboard permissions can use the fallback.
      }
    }
    return legacyCopy(text);
  };

  document.querySelectorAll('.author__copy[data-copy-text]').forEach((button) => {
    const status = button.parentElement.querySelector('.author__copy-status');
    const fallback = button.parentElement.querySelector('.author__wechat-value');
    const text = button.dataset.copyText;
    let resetTimer;
    let copying = false;

    button.addEventListener('click', async () => {
      if (copying) return;
      copying = true;
      clearTimeout(resetTimer);
      try {
        if (await copyText(text)) {
          fallback.hidden = true;
          status.textContent = 'Copied!';
          button.title = `Copied: ${text}`;
          resetTimer = setTimeout(() => {
            status.textContent = '';
            button.title = `Click to copy ${text}`;
          }, 4000);
        } else {
          status.textContent = 'Select and copy this ID:';
          fallback.hidden = false;
          fallback.focus();
          fallback.select();
        }
      } finally {
        copying = false;
      }
    });
  });
})();
