# Explicacion del codigo

Este documento ayuda a entender que hace cada parte del proyecto.

## 1. index.html

El archivo `index.html` define la estructura de la pagina.

### Bloque `<head>`

Contiene configuracion del documento:

- `charset="UTF-8"`: permite caracteres del idioma español.
- `viewport`: adapta la pagina a celulares y computadores.
- `title`: titulo que aparece en la pestaña del navegador.
- `link rel="stylesheet"`: conecta el archivo CSS.

### Header o encabezado

Presenta el objetivo de la actividad. Usa clases como `hero` y `hero__content` para aplicar estilos.

### Seccion de aprendizaje

Explica tres conceptos:

- Validacion.
- Integridad de datos.
- UX.

Esto ayuda a que el estudiante entienda el sentido tecnico antes de usar el formulario.

### Formulario

El formulario esta dentro de:

```html
<form id="registrationForm" class="form" novalidate></form>
```

El atributo `novalidate` desactiva algunos mensajes automaticos del navegador para que JavaScript controle la experiencia de validacion.

### Campos de entrada

Ejemplo:

```html
<input id="phone" name="phone" type="tel" maxlength="10" required />
```

- `id`: identifica el campo en HTML y JavaScript.
- `name`: permite que FormData lea el valor.
- `type`: indica el tipo de dato esperado.
- `maxlength`: limita la cantidad maxima de caracteres.
- `required`: indica que el campo no debe estar vacio.

### Mensajes de error

Cada campo tiene un parrafo para mostrar errores:

```html
<p id="phoneError" class="error-message"></p>
```

JavaScript cambia el contenido de ese parrafo cuando encuentra un error.

## 2. css/styles.css

El archivo CSS define la apariencia de la pagina.

### Variables CSS

En `:root` se guardan colores y medidas reutilizables:

```css
--primary: #2457a6;
--danger: #b42318;
--success: #16703f;
```

Esto facilita cambiar el diseño desde un solo lugar.

### Estados visuales

```css
input.is-invalid {
  border-color: var(--danger);
  background: var(--danger-bg);
}
```

Cuando JavaScript agrega la clase `is-invalid`, el campo se pinta como incorrecto.

```css
input.is-valid {
  border-color: var(--success);
  background: var(--success-bg);
}
```

Cuando el dato es correcto, se muestra un estado visual positivo.

### Diseño responsive

Al final hay una regla `@media` para adaptar el formulario a pantallas pequeñas.

## 3. js/app.js

Este archivo contiene la logica principal.

### Seleccion de elementos

```js
const form = document.querySelector("#registrationForm");
```

Busca el formulario en el documento para poder escucharlo y manipularlo.

### Reglas de validacion

El objeto `validationRules` contiene una funcion por cada campo.

Ejemplo:

```js
phone(value) {
  if (!/^\d+$/.test(value)) return 'El celular solo debe contener numeros.';
  if (value.length !== 10) return 'El celular debe tener exactamente 10 digitos.';
  return '';
}
```

Esta funcion valida que el celular tenga solo numeros y exactamente 10 digitos.

### Funcion `setFieldState`

Actualiza la interfaz:

- Muestra mensaje de error.
- Agrega clase `is-invalid` si el campo esta mal.
- Agrega clase `is-valid` si el campo esta bien.
- Usa `aria-invalid` para apoyar accesibilidad.

### Funcion `validateField`

Valida un campo especifico usando la regla correspondiente.

### Funcion `validateForm`

Valida todos los campos y devuelve `true` si todo esta correcto.

### Evento submit

```js
form.addEventListener('submit', (event) => { ... });
```

Este bloque se ejecuta cuando el usuario intenta enviar el formulario.

Si hay errores:

- Detiene el envio.
- Muestra un mensaje general.
- Enfoca el primer campo incorrecto.

Si todo esta bien:

- Crea un registro.
- Lo guarda en `localStorage`.
- Actualiza la tabla.
- Muestra mensaje de exito.

### localStorage

`localStorage` permite guardar datos en el navegador. No es una base de datos real. Sirve para practicar sin backend.

## 4. Ideas para mejorar

- Agregar campo de institucion educativa.
- Validar que el correo no este repetido.
- Agregar boton para editar un registro.
- Agregar boton para eliminar un solo registro.
- Conectar el formulario a un backend real.
