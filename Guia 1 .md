# Guía  - Semana 13

## Actividad: Formularios confiables, integridad de datos y experiencia de usuario UX

Esta guía está escrita para que puedas orientar la clase como docente, explicando con claridad qué se busca, por qué se trabaja este proyecto, cómo se debe abrir en VS Code, qué debe observar el estudiante, qué debe modificar y cómo debe documentar su aprendizaje.

---

## 1. Intención pedagógica de la actividad

Esta actividad no debe presentarse como “hacer un formulario” únicamente. El objetivo real es que el estudiante comprenda que un formulario web es una entrada de datos al sistema y que, si esa entrada no se controla, todo el sistema puede fallar.

Como docente, la idea central que debes transmitir es:

> “Un formulario no es profesional solo porque se vea bonito. Es profesional cuando guía al usuario, evita errores, protege la calidad de los datos y permite comprobar que la información recibida es útil.”

La actividad se conecta con tres ideas principales:

| Concepto | Explicación para clase |
|---|---|
| Validación de formularios | Revisar que cada dato cumpla reglas antes de aceptar el registro. |
| Integridad de datos | Garantizar que los datos sean completos, coherentes, útiles y no contradictorios. |
| UX | Facilitar que el usuario entienda qué debe escribir, qué error cometió y cómo corregirlo. |

---

## 2. Contexto de clase

El proyecto simula un formulario de inscripción a talleres comunitarios. El estudiante debe probar el sistema como usuario, analizarlo como tester y modificarlo como desarrollador inicial.

La situación didáctica es sencilla:

> Una comunidad necesita registrar personas interesadas en talleres. El formulario debe pedir datos personales, datos del taller y una confirmación. El sistema no debe aceptar información vacía, mal escrita o incoherente. Además, debe ayudar al usuario con mensajes claros.

Este contexto permite trabajar una problemática real sin necesidad de usar bases de datos ni backend. Todo se ejecuta en el navegador, usando HTML, CSS, JavaScript y almacenamiento local.

---

## 3. Resultados de aprendizaje esperados

Al terminar la actividad, el estudiante debe demostrar que puede:

1. Abrir un proyecto web en VS Code.
2. Identificar la función de los archivos `index.html`, `css/styles.css` y `js/app.js`.
3. Ejecutar la página en el navegador.
4. Probar un formulario con datos válidos e inválidos.
5. Reconocer reglas de validación en HTML y JavaScript.
6. Relacionar validación con integridad de datos.
7. Reconocer buenas prácticas básicas de UX.
8. Modificar al menos una regla de validación.
9. Registrar los cambios realizados en una bitácora.
10. Explicar con sus propias palabras por qué el formulario es más confiable después de validar.

---

## 4. Preparación antes de la clase

Antes de iniciar con los estudiantes, realiza estas acciones:

1. Descomprime el ZIP.
2. Abre la carpeta en VS Code.
3. Abre `index.html` con Live Server.
4. Prueba enviar el formulario vacío.
5. Prueba datos incorrectos:
   - Nombre de una sola letra.
   - Edad menor de 14.
   - Celular con letras.
   - Correo sin arroba.
   - Taller sin seleccionar.
6. Envía un registro correcto.
7. Revisa que aparezca en la tabla.
8. Usa el botón **Exportar JSON**.
9. Abre la consola del navegador y verifica que no existan errores.

Esta revisión previa te permitirá anticipar preguntas de los estudiantes.

---

## 5. Inicio de clase: explicación sugerida

Puedes iniciar la sesión con esta explicación:

> “Hoy vamos a trabajar una parte fundamental del desarrollo de software: la validación. En muchas ocasiones, cuando pensamos en una página web, creemos que lo importante es que se vea bonita. Pero un sistema real necesita algo más: debe recibir datos correctos, evitar errores y ayudar al usuario. Por eso vamos a estudiar un formulario web y vamos a comprobar qué ocurre cuando los datos están bien y qué ocurre cuando los datos están mal.”

Después plantea estas preguntas al grupo:

- ¿Qué pasa si una persona deja vacío el nombre en un formulario?
- ¿Qué pasa si escribe letras en un campo de celular?
- ¿Qué pasa si escribe una edad imposible?
- ¿Qué pasa si el sistema solo dice “error” y no explica nada?
- ¿Por qué una empresa, colegio o comunidad necesita datos confiables?

La intención es que los estudiantes relacionen el tema con problemas reales antes de entrar al código.

---

## 6. Recorrido por el proyecto en VS Code

Cuando todos tengan abierto VS Code, orienta el recorrido así:

### 6.1 Archivo `index.html`

Explícales:

> “Este archivo contiene la estructura de la página. Aquí están los títulos, textos, secciones, campos del formulario, botones y tabla de registros. HTML responde principalmente a la pregunta: ¿qué elementos aparecen en la página?”

Puntos que debes mostrar:

- La etiqueta `<form>` agrupa todos los campos.
- Los `<input>` permiten ingresar datos.
- Los `<select>` permiten elegir opciones.
- El `<textarea>` permite escribir observaciones.
- Los atributos `required`, `type`, `min`, `maxlength` y `aria-describedby` ayudan a controlar datos y mejorar accesibilidad.

### 6.2 Archivo `css/styles.css`

Explícales:

> “Este archivo controla la presentación visual. CSS responde a la pregunta: ¿cómo se ve la página? Aquí aparecen colores, tamaños, espacios, bordes, distribución responsive y estados visuales cuando un campo es válido o inválido.”

Puntos que debes mostrar:

- Clases como `.is-valid` y `.is-invalid` cambian el aspecto del campo.
- El diseño usa tarjetas para separar la información.
- El formulario se adapta a pantallas pequeñas.
- Los mensajes de error tienen estilo para ser visibles.

### 6.3 Archivo `js/app.js`

Explícales:

> “Este archivo contiene la lógica. JavaScript responde a la pregunta: ¿qué hace la página cuando el usuario interactúa con ella? Aquí se validan datos, se muestran errores, se guardan registros y se exporta información.”

Puntos que debes mostrar:

- `validationRules` contiene las reglas de validación.
- `validateField()` valida un campo individual.
- `validateForm()` valida todo el formulario.
- `setFieldState()` muestra o limpia mensajes de error.
- `localStorage` guarda registros en el navegador.
- `escapeHTML()` evita insertar directamente código escrito por el usuario.

---

## 7. Secuencia de trabajo para los estudiantes

### Fase 1: Observar como usuario

Indica:

> “Antes de tocar el código, van a usar el formulario como usuarios. La primera tarea es equivocarse intencionalmente para ver cómo responde el sistema.”

Acciones:

1. Enviar el formulario vacío.
2. Escribir un nombre de una sola letra.
3. Escribir edad menor de 14.
4. Escribir celular con letras.
5. Escribir correo incorrecto.
6. No aceptar la confirmación.
7. Corregir todo y enviar.

Pregunta guía:

> “¿El sistema les explicó bien qué debían corregir?”

### Fase 2: Analizar como tester

Indica:

> “Ahora no vamos a usar el formulario como usuarios, sino como testers. Un tester busca errores y comprueba que el sistema responda bien.”

Los estudiantes deben diligenciar `plantillas/MATRIZ_PRUEBAS.md` con casos válidos e inválidos.

### Fase 3: Leer como desarrollador

Indica:

> “Ahora vamos a mirar el código. No tienen que memorizarlo todo. La meta es reconocer dónde están las reglas y cómo se conectan con los mensajes que vimos en pantalla.”

Deben ubicar en `js/app.js`:

- Regla del nombre.
- Regla de edad.
- Regla de celular.
- Regla de correo.
- Mensaje general de error.

### Fase 4: Modificar una regla

Propón uno de estos cambios:

- Cambiar edad mínima de 14 a 15.
- Cambiar el mensaje del celular por uno más amable.
- Impedir que el campo nombre acepte menos de 5 caracteres.
- Agregar una validación que rechace el correo `ejemplo@correo.com`.

La regla es:

> “Cambien una sola cosa, guarden, prueben y documenten.”

### Fase 5: Investigar

El estudiante debe responder:

1. ¿Por qué validar solo en el navegador no es suficiente en sistemas reales?
2. ¿Qué diferencia hay entre validación de datos e integridad de datos?
3. ¿Qué características tiene un buen mensaje de error?
4. ¿Cómo ayuda la UX a reducir errores del usuario?
5. ¿Qué validaciones deberían repetirse en backend?

---

## 8. Explicación docente de conceptos clave

### Validación

Validar es comprobar si un dato cumple una regla. No se trata de castigar al usuario, sino de ayudarlo a enviar información correcta.

Ejemplo:

```js
if (cleanValue.length !== 10) return 'El celular debe tener exactamente 10 dígitos.';
```

Aquí el sistema revisa una condición. Si no se cumple, muestra un mensaje.

### Integridad de datos

La integridad de datos significa que la información tiene calidad. Un dato íntegro debe ser:

- Completo: no está vacío.
- Coherente: tiene sentido.
- Válido: cumple el formato esperado.
- Útil: sirve para tomar decisiones.
- Consistente: no contradice otras reglas del sistema.

### UX

La experiencia de usuario se nota especialmente cuando ocurre un error. Un mal sistema dice simplemente “error”. Un buen sistema dice qué pasó, dónde pasó y cómo corregirlo.

Ejemplo malo:

> Error.

Ejemplo correcto:

> El número de celular debe tener exactamente 10 dígitos numéricos.

---

## 9. Errores esperados durante la clase y cómo orientarlos

| Error del estudiante | Causa probable | Orientación docente |
|---|---|---|
| Abre solo `index.html` y no la carpeta completa | No entiende estructura de proyecto | Explicar que VS Code trabaja mejor con carpetas completas. |
| Cambia el HTML pero no ve cambios | No guardó el archivo o no recargó navegador | Recordar Ctrl+S y recargar. |
| Rompe una llave `{}` en JavaScript | Error de sintaxis | Abrir consola y mostrar el mensaje. |
| Cambia el nombre de un `id` y deja de funcionar | Se rompe la conexión HTML-JS | Explicar que JS busca elementos por selector. |
| No entiende `localStorage` | Concepto nuevo | Decir que es una memoria simple del navegador. |
| Confunde validación con diseño | Conceptos cercanos pero distintos | Reforzar que validación revisa datos y CSS mejora apariencia. |

---

## 10. Cierre de clase

Para cerrar, pide a los estudiantes responder en voz alta o por escrito:

1. ¿Qué validación consideras más importante y por qué?
2. ¿Qué mensaje de error mejorarías?
3. ¿Qué dato podría dañar un sistema si no se valida?
4. ¿Qué aprendiste sobre UX?
5. ¿Qué cambiarías del formulario para hacerlo más útil para tu comunidad?

Cierre sugerido como docente:

> “Hoy no solo construimos un formulario. Aprendimos que programar también significa cuidar la calidad de los datos, pensar en el usuario y probar antes de entregar. Un sistema confiable no nace porque escribimos código; se construye cuando revisamos, corregimos y mejoramos.”

---

## 11. Evaluación sugerida

Puedes evaluar con cuatro evidencias:

1. Formulario probado.
2. Matriz de pruebas diligenciada.
3. Bitácora con cambios y errores encontrados.
4. Respuestas de investigación o mapa conceptual.

La nota no debe centrarse únicamente en que el código funcione. También debe valorar si el estudiante entendió el porqué de las validaciones y si fue capaz de explicar sus decisiones.
