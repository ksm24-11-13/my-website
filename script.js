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

// ПР 12: валідація та локальне збереження.
const form = document.querySelector('#feedbackForm');
if (form) {
  const key = 'www-feedback-pr12';
  const name = form.elements.name, email = form.elements.email;
  const topic = form.elements.topic, question = form.elements.question;
  const consent = form.elements.consent;
  const status = document.querySelector('#formStatus');
  const list = document.querySelector('#savedMessages');
  function notice(text, ok) {
    status.textContent = text;
    status.className = 'form-status ' + (ok ? 'success' : 'error');
  }
  function readMessages() {
    const data = JSON.parse(localStorage.getItem(key) || '[]');
    if (!Array.isArray(data)) throw new Error('Invalid storage');
    return data;
  }
  function renderMessages() {
    list.replaceChildren();
    try {
      const messages = readMessages();
      if (!messages.length) list.textContent = 'Збережених повідомлень поки немає.';
      for (const item of messages.slice().reverse()) {
        const card = document.createElement('article');
        card.className = 'saved-message';
        for (const text of [item.topic, item.name + ' · ' + item.email, item.message]) {
          const line = document.createElement('p');
          line.textContent = text;
          card.append(line);
        }
        list.append(card);
      }
    } catch { list.textContent = 'Не вдалося прочитати локальне сховище.'; }
  }
  function validate() {
    name.setCustomValidity(name.value.trim().length < 2 ? 'Введіть щонайменше 2 символи імені.' : '');
    email.setCustomValidity(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? 'Введіть коректну електронну адресу.' : '');
    question.setCustomValidity(question.value.trim().length < 10 ? 'Повідомлення має містити щонайменше 10 символів.' : '');
    topic.setCustomValidity(!topic.value ? 'Оберіть тему.' : '');
    consent.setCustomValidity(!consent.checked ? 'Встановіть прапорець підтвердження.' : '');
  }
  form.addEventListener('input', validate);
  form.addEventListener('change', validate);
  form.addEventListener('invalid', event => notice(event.target.validationMessage, false), true);
  form.addEventListener('submit', event => {
    event.preventDefault();
    validate();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const message = {name: name.value.trim(), email: email.value.trim(), topic: topic.value, message: question.value.trim(), consent: consent.checked};
    try {
      const messages = readMessages();
      messages.push(message);
      localStorage.setItem(key, JSON.stringify(messages));
    } catch { notice('Не вдалося зберегти дані у браузері.', false); return; }
    form.reset();
    for (const field of form.elements) if (field.setCustomValidity) field.setCustomValidity('');
    notice('Повідомлення успішно збережено у браузері. На сервер нічого не надіслано.', true);
    renderMessages();
  });
  document.querySelector('#clearMessages').addEventListener('click', () => {
    try { localStorage.removeItem(key); renderMessages(); notice('Збережені повідомлення видалено.', true); }
    catch { notice('Не вдалося видалити повідомлення.', false); }
  });
  renderMessages();
}
