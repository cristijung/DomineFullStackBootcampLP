(() => {
  'use strict';

  const STORAGE_KEY = 'vemser_fullstack_leads_v1';

  const form = document.querySelector('#lead-form');
  const nomeInput = document.querySelector('#nome');
  const emailInput = document.querySelector('#email');
  const whatsappInput = document.querySelector('#whatsapp');
  const successBox = document.querySelector('#form-success');
  const successText = document.querySelector('#form-success-text');
  const savedCountEl = document.querySelector('#saved-count');
  const savedListEl = document.querySelector('#saved-list');
  const clearBtn = document.querySelector('#clear-storage');
  const faqItems = document.querySelectorAll('.faq-item');

  if (!form || !nomeInput || !emailInput || !whatsappInput) {
    return;
  }

  const readLeads = () => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const writeLeads = (leads) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
      return true;
    } catch {
      return false;
    }
  };

  const formatPhone = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  };

  const setFieldError = (input, message) => {
    const errorId = input.getAttribute('aria-describedby');
    const errorEl = errorId ? document.getElementById(errorId) : null;
    const hasError = Boolean(message);

    input.setAttribute('aria-invalid', String(hasError));
    if (errorEl) {
      errorEl.textContent = message;
    }
  };

  const validateForm = () => {
    let firstInvalid = null;

    const nome = nomeInput.value.trim();
    if (nome.length < 2) {
      setFieldError(nomeInput, 'Digite seu nome completo (mínimo 2 caracteres).');
      firstInvalid ??= nomeInput;
    } else {
      setFieldError(nomeInput, '');
    }

    const email = emailInput.value.trim();
    if (!email || !emailInput.validity.valid) {
      setFieldError(emailInput, 'Informe um endereço de e-mail válido.');
      firstInvalid ??= emailInput;
    } else {
      setFieldError(emailInput, '');
    }

    const whatsappDigits = whatsappInput.value.replace(/\D/g, '');
    if (whatsappDigits.length < 10) {
      setFieldError(whatsappInput, 'Informe um WhatsApp válido com DDD.');
      firstInvalid ??= whatsappInput;
    } else {
      setFieldError(whatsappInput, '');
    }

    return {
      isValid: !firstInvalid,
      firstInvalid,
      lead: {
        nome,
        email,
        whatsapp: whatsappInput.value.trim(),
        inscritoEm: new Date().toISOString()
      }
    };
  };

  const renderSavedLeads = () => {
    const leads = readLeads();
    savedCountEl.textContent = String(leads.length);
    savedListEl.replaceChildren();

    if (leads.length === 0) {
      const empty = document.createElement('li');
      empty.textContent = 'Nenhum registro salvo ainda.';
      savedListEl.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    leads.slice(-3).reverse().forEach((item) => {
      const li = document.createElement('li');
      li.textContent = `${item.nome} — ${item.email} (${item.whatsapp})`;
      fragment.appendChild(li);
    });

    savedListEl.appendChild(fragment);
  };

  whatsappInput.addEventListener('input', () => {
    whatsappInput.value = formatPhone(whatsappInput.value);
    if (whatsappInput.getAttribute('aria-invalid') === 'true') {
      validateForm();
    }
  });

  [nomeInput, emailInput].forEach((input) => {
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') {
        validateForm();
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    successBox.hidden = true;

    const { isValid, firstInvalid, lead } = validateForm();
    if (!isValid) {
      firstInvalid.focus();
      return;
    }

    const leads = readLeads();
    leads.push(lead);

    if (!writeLeads(leads)) {
      successText.textContent = 'Não foi possível salvar no armazenamento local deste navegador.';
      successBox.hidden = false;
      return;
    }

    form.reset();
    [nomeInput, emailInput, whatsappInput].forEach((el) => setFieldError(el, ''));
    renderSavedLeads();

    successText.textContent = `Inscrição de ${lead.nome} salva! Enviamos a ementa da Trilha Full-Stack #VemSer para ${lead.email}.`;
    successBox.hidden = false;
  });

  clearBtn?.addEventListener('click', () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      renderSavedLeads();
      successBox.hidden = true;
    } catch {
      // Ignora erro caso storage esteja bloqueado
    }
  });

  // Garante comportamento exclusivo de acordeão no FAQ em navegadores sem suporte a <details name="">
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item && other.open) {
          other.open = false;
        }
      });
    });
  });

  renderSavedLeads();
})();
