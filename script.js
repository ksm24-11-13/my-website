// ПР 9: натискання кнопки перемикає CSS-клас show.
const button = document.getElementById('infoButton');
const info = document.getElementById('info');
if (button && info) {
  button.addEventListener('click', function () {
    const expanded = info.classList.toggle('show');
    button.textContent = expanded ? 'Приховати інформацію' : 'Дізнатися більше';
    button.setAttribute('aria-expanded', String(expanded));
    info.inert = !expanded;
  });
}

// ПР 10: перемикання теми оформлення (варіант 2).
const themeButton = document.querySelector('#themeButton');
if (themeButton) {
  themeButton.addEventListener('click', () => {
    const dark = document.body.classList.toggle('dark-theme');
    document.documentElement.classList.toggle('dark-theme', dark);
    themeButton.textContent = dark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему';
    themeButton.setAttribute('aria-pressed', String(dark));
  });
}

// ПР 10: перевірка демонстраційної форми (варіант 3).
const form = document.querySelector('#feedbackForm');
if (form) {
  const nameField = document.querySelector('#userName');
  const emailField = document.querySelector('#userEmail');
  const questionField = document.querySelector('#userQuestion');
  const status = document.querySelector('#formStatus');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const errors = [];
    for (const field of [nameField, emailField, questionField]) field.removeAttribute('aria-invalid');
    if (!nameField.value.trim()) errors.push([nameField, 'Введіть ім’я.']);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value.trim())) errors.push([emailField, 'Введіть коректну електронну пошту.']);
    if (questionField.value.trim().length < 10) errors.push([questionField, 'Запитання має містити щонайменше 10 символів.']);
    status.classList.toggle('error', errors.length > 0);
    status.classList.toggle('success', errors.length === 0);
    if (errors.length) {
      errors.forEach(([field]) => field.setAttribute('aria-invalid', 'true'));
      status.textContent = errors.map(([, message]) => message).join(' ');
      errors[0][0].focus();
    } else {
      status.textContent = 'Дякуємо, ' + nameField.value.trim() + '! Дані успішно перевірено. Нічого не надіслано на сервер.';
    }
  });
}
