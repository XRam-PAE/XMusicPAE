/* XMusicPAE – shared front-end helpers (no dependencies) */
(function () {
  const S = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const F = (d) => `<svg viewBox="0 0 24 24" fill="currentColor">${d}</svg>`;

  const icons = {
    user: S('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>'),
    userplus: S('<circle cx="10" cy="8" r="4"/><path d="M2.5 21c0-4 3.4-6.5 7.5-6.5 1.3 0 2.5.2 3.5.7M19 14v6M16 17h6"/>'),
    mail: S('<rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m3 7 9 6.5L21 7"/>'),
    lock: S('<rect x="4.5" y="10.5" width="15" height="10.5" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="12" cy="15.8" r="1" fill="currentColor"/>'),
    eye: S('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'),
    eyeoff: S('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/>'),
    shield: S('<path d="M12 3 4.5 6v5.5c0 4.5 3.1 8 7.5 9.5 4.4-1.5 7.5-5 7.5-9.5V6L12 3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),
    refresh: S('<path d="M20 11a8 8 0 0 0-14.5-3.5L3 10M3 4v6h6M4 13a8 8 0 0 0 14.5 3.5L21 14M21 20v-6h-6"/>'),
    check: S('<circle cx="12" cy="12" r="9.5"/><path d="m7.5 12.5 3 3 6-7"/>'),
    back: S('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
    forward: S('<path d="m9 6 6 6-6 6"/>'),
    close: S('<path d="M6 6l12 12M18 6 6 18"/>'),
    support: S('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4.5" height="7" rx="2"/><rect x="16.5" y="13" width="4.5" height="7" rx="2"/><path d="M19 20c0 1.5-2 2-5 2"/>'),
    send: S('<path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z"/>'),
    logout: S('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'),
    laptop: S('<rect x="4.5" y="5" width="15" height="10.5" rx="1.8"/><path d="M2 19h20l-1.5-3.5h-17L2 19Z"/>'),
    phone: S('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
    windows: F('<path d="M3 5.5 10.5 4.4v7.1H3V5.5Zm8.6-1.2L21 3v8.5h-9.4V4.3ZM3 12.5h7.5v7.1L3 18.5v-6Zm8.6 0H21V21l-9.4-1.3v-7.2Z"/>'),
    linux: S('<rect x="3" y="4.5" width="18" height="15" rx="3"/><path d="m7 10 3 2-3 2M12.5 15h4.5"/>'),
    android: F('<path d="M6 9.5h12v8a1.5 1.5 0 0 1-1.5 1.5H15v2.2a1.3 1.3 0 0 1-2.6 0V19h-.8v2.2a1.3 1.3 0 0 1-2.6 0V19H7.5A1.5 1.5 0 0 1 6 17.5v-8Zm-3.2.7a1.3 1.3 0 0 1 2.6 0v5.6a1.3 1.3 0 0 1-2.6 0v-5.6Zm15.8 0a1.3 1.3 0 0 1 2.6 0v5.6a1.3 1.3 0 0 1-2.6 0v-5.6ZM6.2 8.5A5.9 5.9 0 0 1 12 3a5.9 5.9 0 0 1 5.8 5.5H6.2Zm4-2.2a.6.6 0 1 0 0 1.2.6.6 0 0 0 0-1.2Zm3.6 0a.6.6 0 1 0 0 1.2.6.6 0 0 0 0-1.2Z"/><path d="m7.6 3.2 1.1 1.7M16.4 3.2l-1.1 1.7" stroke="currentColor" stroke-width="1" stroke-linecap="round" fill="none"/>'),
    ios: F('<path d="M16.4 12.7c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.15-2.8.85-3.5.85-.75 0-1.85-.83-3.05-.8-1.55.02-3 .92-3.8 2.3-1.65 2.85-.42 7 1.15 9.3.8 1.1 1.7 2.35 2.9 2.3 1.2-.05 1.6-.75 3-.75s1.8.75 3.05.72c1.25-.02 2.05-1.1 2.8-2.25.9-1.3 1.25-2.55 1.28-2.6-.03-.02-2.45-.95-2.5-3.75ZM14.1 5.9c.63-.77 1.06-1.84.94-2.9-.9.04-2.03.6-2.68 1.38-.58.68-1.1 1.77-.96 2.8 1.02.08 2.07-.52 2.7-1.28Z"/>'),
    edit: S('<path d="M4 20h4L19 9l-4-4L4 16v4Z"/>'),
  };

  function mountIcons(root) {
    (root || document).querySelectorAll('i[data-icon]').forEach((el) => {
      if (!el.firstChild && icons[el.dataset.icon]) el.innerHTML = icons[el.dataset.icon];
    });
  }

  /* ---------- API ---------- */
  async function api(url, body, method) {
    const opt = { method: method || (body === undefined ? 'GET' : 'POST'), headers: {}, credentials: 'same-origin' };
    if (body !== undefined) { opt.headers['Content-Type'] = 'application/json'; opt.body = JSON.stringify(body); }
    let res;
    try { res = await fetch(url, opt); } catch { const e = new Error('Network error. Check your connection.'); throw e; }
    let data = {};
    try { data = await res.json(); } catch {}
    if (!res.ok) {
      const e = new Error(data.error || 'Something went wrong.');
      e.status = res.status; e.field = data.field;
      throw e;
    }
    return data;
  }

  /* ---------- toast ---------- */
  function toast(msg, type) {
    let box = document.querySelector('.toasts');
    if (!box) { box = document.createElement('div'); box.className = 'toasts'; document.body.appendChild(box); }
    const t = document.createElement('div');
    t.className = 'toast ' + (type || '');
    t.textContent = msg;
    box.appendChild(t);
    setTimeout(() => t.remove(), 4200);
  }

  /* ---------- forms ---------- */
  function showError(form, err) {
    form.querySelectorAll('.invalid').forEach((e) => e.classList.remove('invalid'));
    form.querySelectorAll('.err').forEach((e) => (e.textContent = ''));
    const msg = form.querySelector('.form-msg');
    const target = err.field && form.querySelector(`.err[data-for="${err.field}"]`);
    if (target) {
      target.textContent = err.message;
      const input = form.querySelector(`[name="${err.field}"]`);
      if (input) { const f = input.closest('.field'); if (f) f.classList.add('invalid'); input.focus(); }
    } else if (msg) {
      msg.textContent = err.message; msg.className = 'form-msg error show';
    } else toast(err.message, 'error');
  }
  function clearErrors(form) {
    form.querySelectorAll('.invalid').forEach((e) => e.classList.remove('invalid'));
    form.querySelectorAll('.err').forEach((e) => (e.textContent = ''));
    const msg = form.querySelector('.form-msg'); if (msg) msg.className = 'form-msg';
  }
  // handler(dataObject) -> promise. Disables the submit button while waiting.
  function bindForm(form, handler) {
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      clearErrors(form);
      const btn = form.querySelector('button[type="submit"]');
      const data = Object.fromEntries(new FormData(form).entries());
      if (btn) btn.disabled = true;
      try { await handler(data); } catch (err) { showError(form, err); }
      finally { if (btn) btn.disabled = false; }
    });
  }

  document.addEventListener('click', (e) => {
    const eye = e.target.closest('.eye');
    if (!eye) return;
    const input = eye.parentElement.querySelector('input');
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    eye.innerHTML = `<i data-icon="${show ? 'eyeoff' : 'eye'}"></i>`;
    mountIcons(eye);
  });

  /* ---------- 6 code boxes ---------- */
  function codeBoxes(container, length) {
    length = length || 6;
    container.classList.add('codes');
    container.innerHTML = '';
    const inputs = [];
    for (let i = 0; i < length; i++) {
      const el = document.createElement('input');
      el.className = 'cbox'; el.maxLength = 1; el.type = 'text';
      el.autocomplete = i === 0 ? 'one-time-code' : 'off';
      el.autocapitalize = 'characters'; el.spellcheck = false;
      el.setAttribute('aria-label', 'Code character ' + (i + 1));
      container.appendChild(el); inputs.push(el);
    }
    const clean = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    inputs.forEach((el, i) => {
      el.addEventListener('input', () => {
        el.value = clean(el.value).slice(-1);
        container.classList.remove('invalid');
        if (el.value && i < length - 1) inputs[i + 1].focus();
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !el.value && i > 0) { inputs[i - 1].value = ''; inputs[i - 1].focus(); e.preventDefault(); }
        else if (e.key === 'ArrowLeft' && i > 0) inputs[i - 1].focus();
        else if (e.key === 'ArrowRight' && i < length - 1) inputs[i + 1].focus();
        else if (e.key === 'Enter') container.dispatchEvent(new CustomEvent('enter', { bubbles: true }));
      });
      el.addEventListener('focus', () => el.select());
      el.addEventListener('paste', (e) => {
        e.preventDefault();
        const text = clean((e.clipboardData || window.clipboardData).getData('text')).slice(0, length);
        text.split('').forEach((ch, k) => { inputs[k].value = ch; });
        inputs[Math.min(text.length, length - 1)].focus();
      });
    });
    return {
      value: () => inputs.map((x) => x.value).join(''),
      clear: () => { inputs.forEach((x) => (x.value = '')); inputs[0].focus(); },
      focus: () => inputs[0].focus(),
      invalid: () => container.classList.add('invalid'),
    };
  }

  /* ---------- cooldown on a link/button ---------- */
  function cooldown(btn, seconds, label) {
    let left = seconds;
    btn.disabled = true;
    const tick = () => {
      if (left <= 0) { btn.disabled = false; btn.textContent = label; return; }
      btn.textContent = `${label} (${left}s)`; left--; setTimeout(tick, 1000);
    };
    tick();
  }

  /* ---------- modal ---------- */
  function modal(opts) {
    opts = opts || {};
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    const box = document.createElement('div');
    box.className = 'modal' + (opts.large ? ' lg' : '');
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    overlay.appendChild(box);
    document.body.appendChild(overlay);
    const close = () => { overlay.remove(); document.removeEventListener('keydown', onKey); if (opts.onClose) opts.onClose(); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) close(); });
    // render(html) replaces the content and adds the close button
    const render = (html) => {
      box.innerHTML = `<button class="x" aria-label="Close"><i data-icon="close"></i></button>` + html;
      box.querySelector('.x').onclick = close;
      mountIcons(box);
      return box;
    };
    return { box, close, render };
  }

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtTime = (ms) => new Date(ms).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  const maskEmail = (e) => { const [u, d] = e.split('@'); return (u.length <= 2 ? u[0] + '*' : u.slice(0, 2) + '***') + '@' + d; };

  // "Source: XRamPAE" – small but clear, bottom-left, on every page
  function footer() {
    if (document.querySelector('.source')) return;
    const f = document.createElement('div');
    f.className = 'source'; f.textContent = 'Source: XRamPAE';
    document.body.appendChild(f);
  }

  window.XM = { icons, mountIcons, api, toast, bindForm, showError, clearErrors, codeBoxes, cooldown, modal, esc, fmtTime, maskEmail };
  document.addEventListener('DOMContentLoaded', () => { mountIcons(); footer(); });
})();
