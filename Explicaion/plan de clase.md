# Plan de clase de 90 minutos

## Tema
Validación de formularios, integridad de datos y experiencia de usuario UX.

## Duración
90 minutos.

## Modalidad
Individual con socialización breve en grupo.

## Herramientas
Visual Studio Code, navegador web, Live Server opcional.

---

## Momento 1 - Activación de saberes previos (10 minutos)

Pregunta inicial:

> ¿Qué problemas puede causar un formulario que acepta cualquier dato?

El docente escucha respuestas y las organiza en tres categorías:

- Errores de usuario.
- Datos inútiles o incompletos.
- Mala experiencia de uso.

Producto rápido: cada estudiante escribe un ejemplo de dato inválido.

---

## Momento 2 - Presentación del reto (10 minutos)

El docente presenta el proyecto:

> “Vamos a revisar un formulario de inscripción a talleres comunitarios. Primero lo vamos a probar como usuarios, luego como testers y finalmente como desarrolladores iniciales.”

Se explica la diferencia:

- Usuario: intenta completar el formulario.
- Tester: busca fallos y registra pruebas.
- Desarrollador: modifica reglas y mejora mensajes.

---

## Momento 3 - Apertura del proyecto en VS Code (10 minutos)

Los estudiantes:

1. Abren la carpeta completa en VS Code.
2. Identifican `index.html`, `styles.css` y `app.js`.
3. Ejecutan la página en navegador.

El docente verifica que todos vean la página funcionando.

---

## Momento 4 - Pruebas como usuario (15 minutos)

Los estudiantes ejecutan pruebas intencionalmente incorrectas:

- Formulario vacío.
- Edad menor de 14.
- Celular con letras.
- Correo incorrecto.
- Taller sin seleccionar.

Deben responder:

- ¿Qué error aparece?
- ¿Qué campo se marca?
- ¿El mensaje ayuda a corregir?

---

## Momento 5 - Explicación técnica guiada (15 minutos)

El docente explica:

1. HTML estructura los campos.
2. CSS muestra estados visuales.
3. JavaScript valida reglas.
4. `localStorage` guarda registros temporalmente.
5. Los mensajes de error son parte de la UX.

No se debe profundizar excesivamente en sintaxis avanzada. La meta es comprensión funcional.

---

## Momento 6 - Modificación controlada (15 minutos)

Cada estudiante escoge una modificación:

- Cambiar edad mínima.
- Mejorar mensaje de celular.
- Cambiar longitud mínima del nombre.
- Agregar una restricción al correo.

Regla: modificar una sola cosa y probar.

---

## Momento 7 - Investigación breve y documentación (10 minutos)

Los estudiantes responden en la plantilla:

- ¿Por qué validar?
- ¿Qué es integridad de datos?
- ¿Cómo se relaciona UX con mensajes de error?
- ¿Por qué validar también en backend?

---

## Momento 8 - Cierre y reflexión (5 minutos)

Pregunta final:

> ¿Qué hace que un formulario sea confiable?

Cierre docente:

> “Un formulario confiable no es el que permite enviar cualquier cosa; es el que guía, valida, protege la información y ayuda al usuario a completar el proceso correctamente.”
