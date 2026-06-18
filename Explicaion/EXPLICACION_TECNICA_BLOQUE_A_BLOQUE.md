# Explicación técnica bloque a bloque

## 1. HTML: estructura del formulario

El archivo `index.html` define los elementos visibles de la página. Allí se encuentran:

- Encabezado de la actividad.
- Tarjetas explicativas.
- Formulario de inscripción.
- Mensajes de ayuda.
- Tabla de registros aceptados.
- Botones de acción.

### Elemento clave: `<form>`

El formulario está definido con:

```html
<form id="registrationForm" class="form" novalidate>
```

Explicación:

- `id="registrationForm"`: permite que JavaScript encuentre el formulario.
- `class="form"`: permite aplicar estilos desde CSS.
- `novalidate`: desactiva la validación automática del navegador para que podamos mostrar nuestros propios mensajes con JavaScript.

### Campos obligatorios

Ejemplo:

```html
<input id="fullName" name="fullName" type="text" required>
```

- `id`: identifica el campo en HTML y JavaScript.
- `name`: permite que el campo sea leído por `FormData`.
- `type`: define el tipo de dato esperado.
- `required`: indica que el campo no debe quedar vacío.

---

## 2. CSS: presentación y UX visual

El archivo `css/styles.css` mejora la experiencia visual del usuario.

Los estados más importantes son:

```css
.is-valid
.is-invalid
.error-message
.global-message
```

Estos estilos permiten que el usuario identifique rápidamente si un campo está correcto o necesita corrección.

Una buena UX no consiste únicamente en usar colores agradables. También significa organizar la información, reducir confusión y hacer visibles los mensajes importantes.

---

## 3. JavaScript: lógica de validación

El archivo `js/app.js` contiene la lógica del formulario.

### Selección de elementos

```js
const form = document.querySelector('#registrationForm');
```

Esta línea busca en el HTML el elemento con `id="registrationForm"`.

### Reglas de validación

```js
const validationRules = {
```

Este objeto agrupa las reglas de cada campo. Cada función recibe un valor, lo revisa y devuelve:

- Un mensaje de error si el dato no cumple la regla.
- Una cadena vacía si el dato está bien.

Ejemplo:

```js
phone(value) {
  const cleanValue = value.trim();
  if (!cleanValue) return 'Escribe el número de celular.';
  if (!/^\d+$/.test(cleanValue)) return 'El celular solo debe contener números.';
  if (cleanValue.length !== 10) return 'El celular debe tener exactamente 10 dígitos.';
  return '';
}
```

### Estado visual del campo

```js
function setFieldState(field, errorMessage) {
```

Esta función se encarga de marcar visualmente un campo como válido o inválido.

Si hay error:

- Agrega la clase `.is-invalid`.
- Muestra el mensaje.
- Añade `aria-invalid="true"` para accesibilidad.

Si no hay error:

- Agrega la clase `.is-valid`.
- Limpia el estado de error.

### Validar un campo

```js
function validateField(field) {
```

Valida un campo individual. Busca la regla correspondiente usando el nombre del campo.

### Validar todo el formulario

```js
function validateForm() {
```

Recorre todos los campos del formulario y confirma si todos son válidos.

### Construir el registro

```js
function buildRecord() {
```

Toma los datos del formulario y los convierte en un objeto ordenado.

### Guardar en localStorage

```js
localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
```

Guarda los registros en la memoria local del navegador. Esto no es una base de datos real, pero sirve para practicar persistencia básica.

### Seguridad básica: `escapeHTML`

```js
function escapeHTML(value) {
```

Evita que texto escrito por el usuario se inserte como código HTML. Esta es una buena práctica básica cuando se muestran datos ingresados por usuarios.

---

## 4. Flujo completo del formulario

1. El usuario escribe datos.
2. JavaScript valida en tiempo real.
3. Si hay error, se muestra un mensaje.
4. Si todo está correcto, se construye un registro.
5. El registro se guarda en `localStorage`.
6. La tabla se actualiza.
7. El usuario recibe confirmación.

---

## 5. Idea profesional importante

La validación en frontend mejora la experiencia del usuario, pero en sistemas reales no es suficiente. Todo dato importante debe validarse también en backend antes de guardarlo en una base de datos.

Frontend ayuda al usuario. Backend protege el sistema.
