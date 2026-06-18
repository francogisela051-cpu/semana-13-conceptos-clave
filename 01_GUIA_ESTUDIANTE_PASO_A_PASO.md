# Guía del estudiante - Paso a paso

## Tema de la clase

Validación de formularios, integridad de datos y experiencia de usuario UX.

## Propósito

En esta actividad vas a abrir un proyecto web en Visual Studio Code, probar un formulario, identificar errores, modificar reglas de validación y documentar tus aprendizajes.

No se trata solo de que la página “se vea bien”. La meta es entender cómo un formulario puede ayudar a recolectar datos correctos y cómo una buena experiencia de usuario permite que las personas entiendan qué deben hacer.

---

## 1. Abre el proyecto

1. Descomprime el archivo ZIP.
2. Abre Visual Studio Code.
3. Haz clic en **File > Open Folder**.
4. Selecciona la carpeta completa del proyecto.
5. Abre el archivo `index.html`.
6. Si tienes Live Server, haz clic derecho sobre `index.html` y selecciona **Open with Live Server**.

---

## 2. Observa la estructura

En VS Code encontrarás estos archivos principales:

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Contiene la estructura de la página y los campos del formulario. |
| `css/styles.css` | Controla colores, tamaños, distribución y diseño visual. |
| `js/app.js` | Contiene las validaciones, mensajes y acciones del formulario. |

Piensa así:

- HTML = qué aparece.
- CSS = cómo se ve.
- JavaScript = qué hace.

---

## 3. Prueba antes de modificar

Antes de cambiar código, usa el formulario como si fueras un usuario.

Realiza estas pruebas:

1. Envía el formulario vacío.
2. Escribe un nombre muy corto.
3. Escribe una edad menor de 14.
4. Escribe un celular con letras.
5. Escribe un correo sin arroba.
6. Deja sin seleccionar el taller.
7. Corrige todos los datos y envía correctamente.

Mientras pruebas, responde:

- ¿Qué mensaje aparece cuando hay error?
- ¿El mensaje es claro?
- ¿El sistema te ayuda a corregir?
- ¿Qué campo fue más fácil de entender?
- ¿Qué campo mejorarías?

---

## 4. Completa la matriz de pruebas

Abre el archivo:

`plantillas/MATRIZ_PRUEBAS.md`

Allí debes registrar pruebas como estas:

| Caso | Dato ingresado | Resultado esperado | Resultado obtenido | ¿Funcionó? |
|---|---|---|---|---|
| Edad inválida | 10 | Debe mostrar error | Muestra error | Sí |
| Celular inválido | 300abc | Debe mostrar error | Muestra error | Sí |

La matriz te ayuda a pensar como tester.

---

## 5. Revisa el archivo JavaScript

Abre:

`js/app.js`

Busca esta parte:

```js
const validationRules = {
```

Allí están las reglas del formulario.

Por ejemplo, la regla del celular revisa que:

- No esté vacío.
- Solo tenga números.
- Tenga exactamente 10 dígitos.

---

## 6. Modifica una validación

Escoge solo una de estas opciones:

### Opción A: Cambiar la edad mínima

Busca esta línea:

```js
if (ageNumber < 14) return 'La edad mínima para inscribirse es 14.';
```

Cámbiala para que la edad mínima sea 15.

### Opción B: Mejorar el mensaje del celular

Busca el mensaje:

```js
'El celular debe tener exactamente 10 dígitos.'
```

Cámbialo por un mensaje más amable, por ejemplo:

```js
'Revisa tu celular: debe tener 10 números, sin espacios ni letras.'
```

### Opción C: Aumentar el mínimo del nombre

Cambia el mínimo de 3 caracteres a 5 caracteres.

Después de modificar:

1. Guarda el archivo.
2. Recarga el navegador.
3. Prueba de nuevo.
4. Escribe en tu bitácora qué cambiaste y qué ocurrió.

---

## 7. Investiga

Responde en tu cuaderno o en el archivo `plantillas/RESPUESTAS_INVESTIGACION.md`:

1. ¿Qué significa validar un formulario?
2. ¿Qué es la integridad de datos?
3. ¿Por qué un formulario debe mostrar mensajes claros?
4. ¿Qué diferencia hay entre un dato incompleto y un dato incorrecto?
5. ¿Por qué en sistemas reales también se debe validar en el backend?

---

## 8. Entrega

Debes entregar:

1. Captura del formulario con un error.
2. Captura del formulario enviado correctamente.
3. Matriz de pruebas diligenciada.
4. Bitácora con al menos un cambio técnico.
5. Respuestas de investigación.
6. Mapa conceptual o apuntes técnicos.

---

## 9. Recomendación final

No tengas miedo de equivocarte. En esta actividad, los errores son parte del aprendizaje. Lo importante es probar, observar, corregir y explicar lo que hiciste.
