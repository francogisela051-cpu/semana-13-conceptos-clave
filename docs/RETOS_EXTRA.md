# Retos extra

Estos retos son opcionales para estudiantes que avancen mas rapido.

## Reto 1: Validar correo repetido

Evita que se registre dos veces el mismo correo electronico.

Pistas:

- Lee los registros guardados con `getStoredRecords()`.
- Usa `some()` para revisar si ya existe el correo.
- Muestra un mensaje claro al usuario.

## Reto 2: Campo institucion

Agrega un nuevo campo llamado institucion educativa.

Debes modificar:

- `index.html`
- `js/app.js`
- La tabla de registros
- La matriz de pruebas

## Reto 3: Boton eliminar registro

Agrega un boton para eliminar un registro individual de la tabla.

Pistas:

- Cada registro puede tener un identificador.
- Puedes usar `Date.now()` para crear un ID simple.
- Al hacer clic, filtra la lista y guarda de nuevo.

## Reto 4: Validacion de disponibilidad

Limita cada taller a maximo 3 registros locales.

Pistas:

- Cuenta cuantos registros tienen el mismo taller.
- Si ya hay 3, muestra mensaje de cupo lleno.

## Reto 5: Accesibilidad

Revisa el formulario usando solo teclado.

Preguntas:

- Puedes llegar a todos los campos con Tab?
- El foco visual se ve claramente?
- Los mensajes de error son comprensibles?
- El orden de lectura tiene sentido?
