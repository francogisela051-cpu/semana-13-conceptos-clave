# Guia del estudiante

## Nombre de la actividad

Formulario confiable: validacion, integridad de datos y experiencia de usuario.

## Contexto

Una institucion educativa necesita registrar estudiantes en talleres comunitarios. El formulario debe evitar errores comunes: nombres vacios, correos incorrectos, edades no permitidas, celulares incompletos y seleccion de talleres sin informacion clara.

Tu tarea es analizar, probar, modificar y documentar el formulario incluido en este proyecto.

## Competencias a desarrollar

- Reconocer la estructura de un formulario HTML.
- Aplicar reglas basicas de validacion.
- Verificar integridad de datos.
- Analizar la experiencia de usuario UX.
- Usar VS Code y navegador como entorno de pruebas.
- Documentar errores, decisiones tecnicas y mejoras.

## Paso 1: Exploracion del proyecto

Abre la carpeta en VS Code y revisa los archivos principales:

- `index.html`: estructura del formulario.
- `css/styles.css`: apariencia visual y responsive.
- `js/app.js`: reglas de validacion y comportamiento.
- `tests/PRUEBAS_MANUALES.md`: matriz de pruebas.
- `docs/BITACORA.md`: espacio para documentar tu proceso.

Responde en tu cuaderno o bitacora:

1. Que campos tiene el formulario?
2. Cuales campos son obligatorios?
3. Que mensajes de ayuda aparecen debajo de los campos?
4. Que botones tiene la pagina?
5. Que ocurre al enviar datos correctos?

## Paso 2: Prueba de errores

Ejecuta el formulario en el navegador y prueba estos casos:

- Formulario vacio.
- Nombre con una sola letra.
- Edad menor de 14.
- Celular con letras.
- Celular con menos de 10 digitos.
- Correo sin arroba.
- Taller sin seleccionar.
- Casilla de confirmacion sin marcar.

Registra tus resultados en `tests/PRUEBAS_MANUALES.md`.

## Paso 3: Analisis tecnico

Abre `js/app.js` y localiza el bloque llamado `validationRules`.

Alli encontraras funciones como:

```js
fullName(value) { ... }
age(value) { ... }
phone(value) { ... }
email(value) { ... }
```

Cada funcion revisa un campo y devuelve un mensaje cuando encuentra un error.

Preguntas:

1. Que funcion valida el celular?
2. Que expresion verifica que el celular tenga solo numeros?
3. Que funcion valida el correo?
4. Que pasa cuando una funcion devuelve una cadena vacia?
5. Que funcion muestra los errores en pantalla?

## Paso 4: Modificacion obligatoria

Elige una de estas opciones:

Opcion A: Cambia la edad minima de 14 a 15.

Opcion B: Cambia el mensaje de error del celular para que sea mas claro.

Opcion C: Agrega una restriccion al nombre de la vereda para que tenga minimo 4 caracteres.

Despues de modificar, prueba nuevamente el formulario y documenta:

- Que archivo cambiaste.
- Que linea o bloque modificaste.
- Que problema querias resolver.
- Como comprobaste que funciono.

## Paso 5: Mejora de UX

Propone una mejora de experiencia de usuario. Puede ser:

- Cambiar un texto de ayuda.
- Mejorar un mensaje de error.
- Cambiar el orden de los campos.
- Agregar una instruccion al inicio.
- Mejorar el contraste o separacion visual.

Explica por que esa mejora ayuda al usuario.

## Paso 6: Investigacion breve

Consulta fuentes confiables y responde:

1. Que es validacion del lado del cliente?
2. Que es validacion del lado del servidor?
3. Por que no basta con validar solamente en JavaScript?
4. Que relacion existe entre integridad de datos y toma de decisiones?
5. Como se relaciona UX con accesibilidad?

## Producto final

Entrega:

- Carpeta del proyecto modificada.
- Matriz de pruebas completa.
- Bitacora de aprendizaje.
- Mapa conceptual o apuntes tecnicos.
- Respuestas de investigacion.
