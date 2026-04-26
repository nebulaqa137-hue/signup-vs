// ─── Indicador de fortaleza de contraseña ────────────────────────────────────

const passwordInput = document.getElementById('password');
const fill = document.getElementById('strength-fill');
const label = document.getElementById('strength-label');

passwordInput.addEventListener('input', () => {
  const val = passwordInput.value;
  let score = 0;

  if (val.length >= 8)          score++;
  if (/[A-Z]/.test(val))        score++;
  if (/[0-9]/.test(val))        score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;

  const levels = [
    { pct: '0%',   color: 'transparent', text: '' },
    { pct: '25%',  color: '#ff6b6b',     text: 'Muy débil' },
    { pct: '50%',  color: '#facc15',     text: 'Débil' },
    { pct: '75%',  color: '#a3e635',     text: 'Buena' },
    { pct: '100%', color: '#c8f55a',     text: 'Fuerte' },
  ];

  const lv = levels[score];
  fill.style.width      = lv.pct;
  fill.style.background = lv.color;
  label.textContent     = lv.text;
  label.style.color     = lv.color;
});

// ─── Validación del formulario ────────────────────────────────────────────────

function validate() {
  let ok = true;

  const name     = document.getElementById('name');
  const nameErr  = document.getElementById('name-err');
  if (!name.value.trim()) {
    name.classList.add('error');
    nameErr.classList.add('visible');
    ok = false;
  } else {
    name.classList.remove('error');
    nameErr.classList.remove('visible');
  }

  const email    = document.getElementById('email');
  const emailErr = document.getElementById('email-err');
  const emailOk  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  if (!emailOk) {
    email.classList.add('error');
    emailErr.classList.add('visible');
    ok = false;
  } else {
    email.classList.remove('error');
    emailErr.classList.remove('visible');
  }

  const pass    = document.getElementById('password');
  const passErr = document.getElementById('pass-err');
  if (pass.value.length < 8) {
    pass.classList.add('error');
    passErr.classList.add('visible');
    ok = false;
  } else {
    pass.classList.remove('error');
    passErr.classList.remove('visible');
  }

  return ok;
}

// ─── Envío del formulario ─────────────────────────────────────────────────────

function handleSubmit() {
  if (!validate()) return;

  const name = document.getElementById('name').value.trim().split(' ')[0];
  document.getElementById('success-msg').innerHTML =
    `¡Hola, <strong>${name}</strong>! Tu cuenta fue creada.<br/>Revisa tu correo para confirmarla.`;

  document.getElementById('form-section').style.display = 'none';
  const s = document.getElementById('success-section');
  s.style.display = 'block';
}
