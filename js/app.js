/*
  Semana 13 - Logica del formulario
  Este archivo muestra como validar datos, dar retroalimentacion al usuario
  y guardar registros en el navegador usando localStorage.
*/

// 1. Seleccion de elementos principales del documento.
const form = document.querySelector('#registrationForm');
const globalMessage = document.querySelector('#globalMessage');
const recordsTableBody = document.querySelector('#recordsTableBody');
const clearRecordsBtn = document.querySelector('#clearRecordsBtn');
const exportBtn = document.querySelector('#exportBtn');
const loadExampleBtn = document.querySelector('#loadExampleBtn');
const comments = document.querySelector('#comments');
const commentsCounter = document.querySelector('#commentsCounter');

// 2. Clave usada para guardar datos en el navegador.
const STORAGE_KEY = 'semana13_registros_talleres';

// 3. Reglas de validacion.
// Cada regla recibe el valor del campo y devuelve un mensaje de error.
// Si no hay error, devuelve una cadena vacia.
const validationRules = {
  fullName(value) {
    const cleanValue = value.trim();
    if (!cleanValue) return 'Escribe el nombre completo.';
    if (cleanValue.length < 3) return 'El nombre debe tener minimo 3 caracteres.';
    if (!/^[\p{L}\s'.-]+$/u.test(cleanValue)) return 'Usa solo letras y espacios en el nombre.';
    return '';
  },

  age(value) {
    const ageNumber = Number(value);
    if (!value) return 'Escribe la edad.';
    if (!Number.isInteger(ageNumber)) return 'La edad debe ser un numero entero.';
    if (ageNumber < 14) return 'La edad minima para inscribirse es 14.';
    if (ageNumber > 99) return 'Revisa la edad ingresada. No debe superar 99.';
    return '';
  },

  phone(value) {
    const cleanValue = value.trim();
    if (!cleanValue) return 'Escribe el numero de celular.';
    if (!/^\d+$/.test(cleanValue)) return 'El celular solo debe contener numeros.';
    if (cleanValue.length !== 10) return 'El celular debe tener exactamente 10 digitos.';
    return '';
  },

  email(value) {
    const cleanValue = value.trim();
    if (!cleanValue) return 'Escribe el correo electronico.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanValue)) return 'Escribe un correo valido. Ejemplo: nombre@correo.com';
    return '';
  },

  community(value) {
    const cleanValue = value.trim();
    if (!cleanValue) return 'Escribe la vereda o barrio.';
    if (cleanValue.length < 3) return 'El nombre del lugar debe tener minimo 3 caracteres.';
    return '';
  },

  workshop(value) {
    if (!value) return 'Selecciona un taller.';
    return '';
  },

  schedule(value) {
    if (!value) return 'Selecciona un horario.';
    return '';
  },

  comments(value) {
    if (value.length > 180) return 'Las observaciones no deben superar 180 caracteres.';
    return '';
  },

  terms(checked) {
    if (!checked) return 'Debes confirmar que la informacion es correcta.';
    return '';
  },
};

// 4. Funciones para leer y guardar registros.
function getStoredRecords() {
  const rawRecords = localStorage.getItem(STORAGE_KEY);
  return rawRecords ? JSON.parse(rawRecords) : [];
}

function saveRecords(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

// 5. Mostrar mensajes generales al usuario.
function showGlobalMessage(message, type) {
  globalMessage.textContent = message;
  globalMessage.className = `global-message ${type}`;
}

function clearGlobalMessage() {
  globalMessage.textContent = '';
  globalMessage.className = 'global-message';
}

// 6. Mostrar o limpiar errores de un campo especifico.
function setFieldState(field, errorMessage) {
  const errorElement = document.querySelector(`#${field.id}Error`);

  field.classList.remove('is-valid', 'is-invalid');
  field.removeAttribute('aria-invalid');

  if (errorElement) {
    errorElement.textContent = errorMessage;
  }

  if (errorMessage) {
    field.classList.add('is-invalid');
    field.setAttribute('aria-invalid', 'true');
  } else {
    field.classList.add('is-valid');
  }
}

// 7. Validar un solo campo.
function validateField(field) {
  const rule = validationRules[field.name];
  if (!rule) return true;

  const valueToValidate = field.type === 'checkbox' ? field.checked : field.value;
  const errorMessage = rule(valueToValidate);
  setFieldState(field, errorMessage);

  return errorMessage === '';
}

// 8. Validar todo el formulario.
function validateForm() {
  const fields = Array.from(form.elements).filter((element) => element.name);
  const results = fields.map((field) => validateField(field));
  return results.every(Boolean);
}

// 9. Convertir datos del formulario en un objeto ordenado.
function buildRecord() {
  const formData = new FormData(form);

  return {
    fullName: formData.get('fullName').trim(),
    age: Number(formData.get('age')),
    phone: formData.get('phone').trim(),
    email: formData.get('email').trim(),
    community: formData.get('community').trim(),
    workshop: formData.get('workshop'),
    schedule: formData.get('schedule'),
    comments: formData.get('comments').trim(),
    createdAt: new Date().toLocaleString('es-CO'),
  };
}

// 10. Escapar texto antes de insertarlo con innerHTML.
// Esto evita que datos escritos por el usuario sean interpretados como codigo HTML.
function escapeHTML(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('\"', '&quot;')
    .replaceAll("'", '&#039;');
}

// 11. Pintar los registros en la tabla.
function renderRecords() {
  const records = getStoredRecords();

  if (records.length === 0) {
    recordsTableBody.innerHTML = '<tr><td colspan="6">Aun no hay registros aceptados.</td></tr>';
    return;
  }

  recordsTableBody.innerHTML = records
    .map(
      (record) => `
        <tr>
          <td>${escapeHTML(record.fullName)}</td>
          <td>${escapeHTML(record.age)}</td>
          <td>${escapeHTML(record.phone)}</td>
          <td>${escapeHTML(record.email)}</td>
          <td>${escapeHTML(record.workshop)}</td>
          <td>${escapeHTML(record.createdAt)}</td>
        </tr>
      `
    )
    .join('');
}

// 12. Enviar formulario: validar, guardar y mostrar respuesta.
form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearGlobalMessage();

  const isValid = validateForm();

  if (!isValid) {
    showGlobalMessage('Revisa los campos marcados. Hay datos incompletos o con formato incorrecto.', 'error');
    const firstInvalidField = form.querySelector('.is-invalid');
    if (firstInvalidField) firstInvalidField.focus();
    return;
  }

  const newRecord = buildRecord();
  const records = getStoredRecords();
  records.push(newRecord);
  saveRecords(records);

  renderRecords();
  form.reset();
  commentsCounter.textContent = '0 / 180';
  form.querySelectorAll('.is-valid, .is-invalid').forEach((field) => {
    field.classList.remove('is-valid', 'is-invalid');
    field.removeAttribute('aria-invalid');
  });

  showGlobalMessage('Inscripcion registrada correctamente. Los datos cumplen las reglas de validacion.', 'success');
});

// 13. Validacion en tiempo real para mejorar la experiencia de usuario.
form.addEventListener('input', (event) => {
  const field = event.target;
  if (field.name) validateField(field);

  if (field.id === 'comments') {
    commentsCounter.textContent = `${field.value.length} / 180`;
  }
});

form.addEventListener('blur', (event) => {
  const field = event.target;
  if (field.name) validateField(field);
}, true);

// 14. Limpiar estado visual al reiniciar el formulario.
form.addEventListener('reset', () => {
  setTimeout(() => {
    clearGlobalMessage();
    commentsCounter.textContent = '0 / 180';
    form.querySelectorAll('.is-valid, .is-invalid').forEach((field) => {
      field.classList.remove('is-valid', 'is-invalid');
      field.removeAttribute('aria-invalid');
    });
    form.querySelectorAll('.error-message').forEach((error) => {
      error.textContent = '';
    });
  }, 0);
});

// 15. Acciones de apoyo para la practica.
clearRecordsBtn.addEventListener('click', () => {
  const confirmDelete = confirm('Seguro que deseas borrar todos los registros locales?');
  if (!confirmDelete) return;

  localStorage.removeItem(STORAGE_KEY);
  renderRecords();
  showGlobalMessage('Registros locales eliminados.', 'success');
});

exportBtn.addEventListener('click', () => {
  const records = getStoredRecords();
  const jsonContent = JSON.stringify(records, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = 'registros_talleres.json';
  link.click();

  URL.revokeObjectURL(url);
});

loadExampleBtn.addEventListener('click', () => {
  document.querySelector('#fullName').value = 'Laura Gomez';
  document.querySelector('#age').value = '16';
  document.querySelector('#phone').value = '3001234567';
  document.querySelector('#email').value = 'laura.gomez@correo.com';
  document.querySelector('#community').value = 'El Progreso';
  document.querySelector('#workshop').value = 'Uso responsable de IA';
  document.querySelector('#schedule').value = 'Tarde';
  document.querySelector('#comments').value = 'Deseo practicar desde mi celular.';
  document.querySelector('#terms').checked = true;
  commentsCounter.textContent = `${document.querySelector('#comments').value.length} / 180`;
  validateForm();
});

// 16. Inicio de la aplicacion.
renderRecords();

/*
  Retos para el estudiante:
  1. Cambia la edad minima de 14 a 15 y prueba que el mensaje siga siendo claro.
  2. Agrega una validacion que impida usar el correo ejemplo@correo.com.
  3. Cambia el mensaje general de error por uno mas amable y especifico.
  4. Agrega un nuevo campo llamado "institucion" y crea su validacion.
  5. Investiga por que estas validaciones tambien se deben repetir en el backend.
*/
