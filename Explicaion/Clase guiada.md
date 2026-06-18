# Guion docente de clase

Este documento presenta una posible narración docente para conducir la actividad frente a los estudiantes.

---

## Inicio

“Buenos días. Hoy vamos a trabajar un tema muy importante en desarrollo web: la validación de formularios. Cuando una persona entra a una página y llena un formulario, el sistema no puede aceptar cualquier cosa. Si acepta nombres vacíos, edades imposibles, celulares con letras o correos mal escritos, la información deja de ser confiable.”

“Por eso, hoy no vamos a crear solo una página bonita. Vamos a analizar cómo un formulario puede ayudar al usuario y proteger la calidad de los datos.”

---

## Explicación del problema

“Imaginen que la institución necesita inscribir estudiantes a varios talleres. Si una persona escribe mal el celular, no podremos contactarla. Si deja el nombre vacío, no sabremos quién se inscribió. Si escribe una edad incorrecta, el reporte final no será confiable. Eso es un problema de integridad de datos.”

“Entonces, validar significa revisar antes de aceptar.”

---

## Recorrido por VS Code

“Vamos a abrir la carpeta completa del proyecto. No vamos a abrir solo un archivo, porque un proyecto web está compuesto por varias partes.”

“En `index.html` tenemos la estructura. Aquí se definen los campos del formulario.”

“En `styles.css` está el diseño. Aquí se controla cómo se ve la página.”

“En `app.js` está la lógica. Aquí se decide qué pasa cuando el usuario escribe, se equivoca o envía el formulario.”

---

## Prueba inicial

“Antes de tocar código, quiero que hagan algo: intenten dañar el formulario. Envíenlo vacío, escriban un celular con letras, pongan una edad menor a la permitida. El objetivo es observar cómo responde el sistema.”

“Un buen desarrollador no solo prueba cuando todo está bien. También prueba cuando el usuario se equivoca.”

---

## Explicación de UX

“Ahora miren los mensajes. ¿El sistema solo dice error o explica qué hay que corregir? Esa diferencia es experiencia de usuario.”

“UX no es solo color o decoración. UX también es claridad, orientación y facilidad para corregir errores.”

---

## Explicación de JavaScript

“Busquen en `app.js` la sección `validationRules`. Esa parte es como el reglamento del formulario. Cada campo tiene condiciones.”

“Por ejemplo, para el celular se revisa si está vacío, si contiene solo números y si tiene exactamente 10 dígitos.”

“Cuando una regla no se cumple, JavaScript devuelve un mensaje. Ese mensaje se muestra en pantalla para ayudar al usuario.”

---

## Práctica de modificación

“Ahora van a modificar una sola regla. No cambien muchas cosas al tiempo. En programación, cuando cambiamos muchas cosas a la vez y aparece un error, después no sabemos qué lo causó.”

“Cambien una regla, guarden, prueben y documenten.”

---

## Cierre

“Lo importante de hoy no es memorizar todo el código. Lo importante es entender que programar también implica revisar, validar, probar y pensar en las personas que van a usar el sistema.”

“Un software confiable no se improvisa. Se construye probando, corrigiendo y mejorando.”
