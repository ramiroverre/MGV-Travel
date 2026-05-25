document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toast');

  const fields = {
    name: { el: document.getElementById('name'), error: document.getElementById('nameError'), validate: (v) => v.trim().length > 0, errKey: 'errRequired' },
    email: { el: document.getElementById('email'), error: document.getElementById('emailError'), validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), errKey: 'errEmail' },
    destination: { el: document.getElementById('destination'), error: document.getElementById('destinationError'), validate: (v) => v !== '', errKey: 'errRequired' },
    message: { el: document.getElementById('message'), error: document.getElementById('messageError'), validate: (v) => v.trim().length >= 20, errKey: 'errMessage' },
    privacy: { el: document.getElementById('privacy'), error: document.getElementById('privacyError'), validate: (v) => v === true || v === 'on', errKey: 'errPrivacy', isCheckbox: true },
  };

  function showError(field, show) {
    const { el, error, errKey } = field;
    if (show) {
      el.classList.add('is-invalid');
      error.textContent = window.getTranslation ? window.getTranslation(errKey) : '';
    } else {
      el.classList.remove('is-invalid');
      error.textContent = '';
    }
    return !show;
  }

  function validateField(key) {
    const field = fields[key];
    if (!field) return true;
    let value;
    if (field.isCheckbox) {
      value = field.el.checked;
    } else {
      value = field.el.value;
    }
    const valid = field.validate(value);
    return showError(field, !valid);
  }

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    const event = field.isCheckbox ? 'change' : 'input';
    field.el.addEventListener(event, () => validateField(key));
    field.el.addEventListener('blur', () => validateField(key));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;
    Object.keys(fields).forEach((key) => {
      if (!validateField(key)) isValid = false;
    });
    if (!isValid) return;

    form.reset();
    Object.values(fields).forEach((f) => {
      f.el.classList.remove('is-invalid');
      f.error.textContent = '';
    });

    toast.hidden = false;
    toast.classList.add('is-visible');
    setTimeout(() => {
      toast.classList.remove('is-visible');
      setTimeout(() => { toast.hidden = true; }, 300);
    }, 4000);
  });
});
