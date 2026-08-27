const menu = document.querySelector('.menu');
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
  document.querySelector('#nav')?.classList.toggle('open', !open);
});

const pathChoices = document.querySelectorAll('input[name="path"]');
const credit = document.querySelector('.credit');
pathChoices.forEach(choice => choice.addEventListener('change', () => {
  if (credit) credit.hidden = choice.value !== 'Include tool order' || !choice.checked;
}));

document.querySelectorAll('.zion-form').forEach(form => form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const kind = form.dataset.kind;
  const status = form.querySelector('.form-status');
  const endpoint = kind === 'booking' ? window.ZION_CONFIG.bookingEndpoint : window.ZION_CONFIG.contactEndpoint;
  const payload = Object.fromEntries(new FormData(form));
  if (!endpoint) {
    status.textContent = kind === 'booking'
      ? 'Secure checkout is not connected in this preview. No booking or payment was created.'
      : 'Project intake delivery is not connected in this preview. Please email zioncommand2@proton.me.';
    status.className = 'form-status error';
    return;
  }
  try {
    status.textContent = 'Submitting securely…';
    const response = await fetch(endpoint, {method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify(payload)});
    if (!response.ok) throw new Error('Request failed');
    const result = await response.json();
    if (kind === 'booking') {
      const destination = result.checkoutUrl || window.ZION_CONFIG.paymentUrl;
      if (!destination) throw new Error('Checkout URL missing');
      window.location.assign(destination);
    } else {
      status.textContent = 'Your project intake was received.';
      status.className = 'form-status success';
      form.reset();
    }
  } catch {
    status.textContent = 'We could not complete this request. No payment was recorded. Please try again or contact Zion.';
    status.className = 'form-status error';
  }
}));
