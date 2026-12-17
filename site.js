// Set the confirmed business WhatsApp as 55 + area code + phone, digits only.
const contactNumber = '';
const whatsappAvailable = /^55[1-9]\d{9,10}$/.test(contactNumber);
const quoteForm = document.querySelector('.quote-form');
const serviceField = document.querySelector('#service');
const cityField = document.querySelector('#city');
const detailsField = document.querySelector('#details');
const quoteResult = document.querySelector('.quote-result');
const summary = document.querySelector('#quote-summary');
const status = document.querySelector('.form-status');
const contactNote = document.querySelector('[data-contact-note]');

quoteForm.hidden = false;

if (whatsappAvailable) {
  contactNote.textContent = 'Ao continuar, o WhatsApp abre com uma mensagem pronta para você revisar e enviar.';
  document.querySelector('[data-quote-action]').firstChild.nodeValue = 'Continuar no WhatsApp ';
}

for (const link of document.querySelectorAll('[data-service]')) {
  link.addEventListener('click', () => {
    serviceField.value = link.dataset.service;
    quoteResult.hidden = true;
    status.textContent = '';
    serviceField.focus({ preventScroll: true });
  });
}

quoteForm.addEventListener('submit', event => {
  event.preventDefault();
  const city = cityField.value.trim();
  const details = detailsField.value.trim();
  const lines = [
    'Olá! Gostaria de solicitar um orçamento.',
    'Serviço: ' + serviceField.value,
  ];

  if (city) lines.push('Cidade e UF: ' + city);
  if (details) lines.push('Detalhes: ' + details);
  const message = lines.join('\n');

  if (whatsappAvailable) {
    window.location.assign('https://wa.me/' + contactNumber + '?text=' + encodeURIComponent(message));
    return;
  }

  summary.value = message;
  quoteResult.hidden = false;
  summary.focus();
  status.textContent = 'Resumo preparado. Nenhuma mensagem foi enviada.';
});

quoteForm.addEventListener('input', event => {
  if (event.target === summary) return;
  quoteResult.hidden = true;
  status.textContent = '';
});

document.querySelector('[data-copy]').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(summary.value);
    status.textContent = 'Resumo copiado.';
  } catch {
    summary.focus();
    summary.select();
    status.textContent = 'Copie o texto selecionado usando o comando de cópia do dispositivo.';
  }
});
