# Guia docente

## Actividad

Semana 13: conceptos clave + quiz sobre validacion de formularios, integridad de datos y experiencia de usuario UX.

## Proposito pedagogico

Antes de que el estudiante construya proyectos mas grandes, debe comprender que un formulario no es solo un conjunto de campos visuales. Un formulario es un punto critico de entrada de datos. Si se diseña mal, genera informacion incompleta, errores de registro, frustracion y baja confianza del usuario.

Esta carpeta ofrece un mini laboratorio para abrir en VS Code. El estudiante puede observar, probar, modificar e investigar.

## Duracion sugerida

Entre 90 y 120 minutos.

## Secuencia de clase sugerida

### Momento 1: Activacion de saberes previos - 10 minutos

Preguntas para abrir la clase:

1. Que formularios usan ustedes en la vida diaria?
2. Que errores han visto en formularios reales?
3. Que pasa si una plataforma permite registrar datos incorrectos?
4. Como se siente un usuario cuando solo aparece el mensaje "Error"?

### Momento 2: Explicacion conceptual - 20 minutos

Explicar los tres conceptos centrales:

- Validacion: revisar reglas antes de aceptar datos.
- Integridad de datos: garantizar datos completos, correctos, coherentes y utiles.
- UX: facilitar que el usuario complete la tarea sin confusion.

### Momento 3: Exploracion en VS Code - 20 minutos

El estudiante abre el ZIP y revisa:

- `index.html`: estructura del formulario.
- `css/styles.css`: diseño visual.
- `js/app.js`: logica y validaciones.

Se recomienda proyectar el archivo `js/app.js` y explicar el objeto `validationRules`.

### Momento 4: Pruebas manuales - 25 minutos

Los estudiantes ejecutan casos invalidos y validos usando `tests/PRUEBAS_MANUALES.md`.

El objetivo no es solo que encuentren errores, sino que entiendan que cada prueba representa un posible comportamiento de usuario.

### Momento 5: Modificacion guiada - 25 minutos

Pida que cambien una validacion o un mensaje de UX. Sugerencias:

- Cambiar edad minima.
- Hacer mas amable un mensaje de error.
- Agregar nueva validacion.
- Mejorar una ayuda debajo de un campo.

### Momento 6: Cierre y socializacion - 10 minutos

Cada estudiante o pareja responde:

1. Que dato era mas facil de validar?
2. Que dato era mas dificil?
3. Que mensaje mejoraron?
4. Que aprendieron sobre la experiencia de usuario?

## Criterios de evaluacion

- Reconoce sintaxis y funcion de campos HTML.
- Describe la estructura del formulario.
- Identifica buenas practicas de validacion.
- Diferencia datos validos e invalidos.
- Relaciona mensajes de error con UX.
- Documenta pruebas y conclusiones.

## Evidencias

1. Cuestionario en Moodle.
2. Mapa conceptual o apuntes tecnicos.
3. Matriz de pruebas manuales.
4. Bitacora de cambios.
5. Captura del formulario funcionando.

## Recomendacion para Moodle

Use la herramienta **Leccion** para presentar contenido corto y luego un **Cuestionario** con preguntas de seleccion multiple, verdadero/falso y analisis de caso. El banco de preguntas esta en `evaluacion/BANCO_PREGUNTAS_CUESTIONARIO.md`.

## Nota tecnica importante

El proyecto usa `localStorage`, por lo tanto los datos se guardan solo en el navegador del estudiante. No hay backend ni base de datos real. Esta decision es intencional para concentrar la actividad en validacion, integridad de datos y UX.
