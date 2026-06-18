# Bitacora de aprendizaje

Nombre del estudiante:
Fecha: 29/05/2026
Grupo:

## 1. Exploracion inicial

Que entendi al abrir el proyecto?

Respuesta: Entendi que se trata de un formulario web de inscripcion a talleres comunitarios, con validaciones en HTML y JavaScript, mensajes de error, una tabla de registros y almacenamiento local en el navegador.

## 2. Pruebas realizadas

Describe minimo 5 pruebas con datos incorrectos.

| Numero | Dato probado | Resultado observado | Era el resultado esperado? |
|---|---|---|---|
| 1 | Formulario vacio | Aparecen errores en los campos obligatorios y un mensaje general de revision. | Si |
| 2 | Nombre con una letra | El nombre se marca como invalido y pide minimo de caracteres. | Si |
| 3 | Edad 10 | El sistema indica que la edad minima es 14. | Si |
| 4 | Celular con letras | El sistema muestra que el celular solo debe tener numeros. | Si |
| 5 | Correo sin arroba | El sistema pide un correo con formato valido. | Si |

## 3. Error o comportamiento interesante encontrado

Que error, advertencia o comportamiento te llamo la atencion?

Respuesta: Llamo la atencion que el formulario no solo valida al enviar, sino tambien mientras se escribe, mostrando mensajes en tiempo real y ayudando a corregir antes de terminar.

## 4. Cambio realizado en el codigo

Archivo modificado: `js/app.js`

Bloque modificado: Regla de validacion de `age` y texto de ayuda relacionado en `index.html`.

Antes:

```js
if (ageNumber < 14) return 'La edad minima para inscribirse es 14.';
```

Despues:

```js
if (ageNumber < 15) return 'La edad minima para inscribirse es 15.';
```

Por que realice este cambio?

Respuesta: Lo hice para practicar una modificacion simple pero realista de una regla de validacion y verificar que el formulario siguiera siendo coherente.

## 5. Prueba despues del cambio

Como comprobe que el cambio funciono?

Respuesta: Probe la edad 14 y el formulario la rechazo, y despues probe la edad 15 y permitio continuar sin error.

## 6. Mejora de UX propuesta

Que texto, ayuda, mensaje o elemento visual mejorarias?

Respuesta: Mejoraria el mensaje general de error para que diga exactamente que campos faltan o cuales estan mal, en vez de solo indicar que hay datos incorrectos.

Por que esa mejora ayuda al usuario?

Respuesta: Porque le ahorra tiempo al usuario y le dice con mas precision como corregir el formulario.

## 7. Conclusion personal

Que aprendi sobre validacion, integridad de datos y UX?

Respuesta: Aprendi que validar no es solo bloquear errores, sino proteger la calidad de los datos y guiar mejor al usuario. Tambien entendi que la experiencia de usuario mejora cuando los mensajes son claros y utiles.
