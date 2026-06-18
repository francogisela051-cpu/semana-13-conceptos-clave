# Actividad 2 - Modificar validaciones

## Objetivo

Modificar una regla de validacion y comprobar si el formulario sigue funcionando correctamente.

## Instrucciones

Abre el archivo:

`js/app.js`

Busca la seccion:

```js
const validationRules = {
```

Escoge solo uno de los siguientes retos.

---

## Reto A - Cambiar edad minima

Cambia la edad minima de 14 a 15.

Despues de cambiarla, revisa tambien el campo de edad en `index.html` para que el texto de ayuda y el atributo `min` coincidan con la nueva regla.

Despues prueba:

- Edad 14: debe mostrar error.
- Edad 15: debe permitir continuar.

---

## Reto B - Mejorar mensaje de celular

Cambia este mensaje:

```js
'El celular debe tener exactamente 10 digitos.'
```

Por uno mas claro y amable.

Ejemplo:

```js
'Revisa el celular: deben ser 10 numeros, sin espacios ni letras.'
```

---

## Reto C - Agregar restriccion al correo

Agrega una condicion para impedir el correo:

```text
ejemplo@correo.com
```

El mensaje podria ser:

```text
Usa un correo personal real, no el correo de ejemplo.
```

---

## Que debes comprobar

Despues de modificar:

1. Guarda los archivos.
2. Recarga el navegador.
3. Prueba el formulario con datos validos e invalidos.
4. Verifica que el mensaje de error sea claro.
5. Escribe en la bitacora que cambiaste y que ocurrio.

---

## Producto

En `plantillas/BITACORA_ESTUDIANTE.md`, registra:

1. Que archivo modificaste.
2. Que linea o bloque cambiaste.
3. Que esperabas que ocurriera.
4. Que ocurrio realmente.
5. Que aprendiste.
