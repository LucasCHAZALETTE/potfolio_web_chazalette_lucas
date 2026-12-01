// Envoi du formulaire de contact via Web3Forms (fonctionne sur GitHub Pages, sans PHP)
document.addEventListener('submit', async function (e) {
  if (!e.target || e.target.id !== 'contact_form') return;

  // Empêche l'ancien envoi vers mail.php
  e.preventDefault();
  e.stopImmediatePropagation();

  const form = e.target;
  const ok = document.getElementById('mail_statut_success');
  const ko = document.getElementById('mail_statut_error');
  const btn = document.getElementById('contact_sendBtn');

  ok.classList.add('hidden');
  ko.classList.add('hidden');

  // Anti-robot : 5 - 1 = 4
  if (form.elements['check'].value.trim() !== '4') {
    ko.classList.remove('hidden');
    return;
  }

  const data = new FormData();
  data.append('access_key', 'a360b618-1120-4bda-87ff-6c18c48c3528');
  data.append('from_name', 'Portfolio');
  data.append('email', form.elements['email'].value);
  data.append('subject', form.elements['object'].value || 'Message depuis le portfolio');
  data.append('message', form.elements['msg'].value);

  btn.disabled = true;
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: data
    });
    const result = await response.json();
    if (result.success) {
      ok.classList.remove('hidden');
      form.reset();
    } else {
      ko.classList.remove('hidden');
    }
  } catch (err) {
    ko.classList.remove('hidden');
  } finally {
    btn.disabled = false;
  }
}, true);
