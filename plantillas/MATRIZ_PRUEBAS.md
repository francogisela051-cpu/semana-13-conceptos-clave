# Matriz de pruebas del formulario

Nombre del estudiante: ____________________________
Fecha: 29/05/2026

| No | Campo probado | Dato ingresado | Resultado esperado | Resultado obtenido | ?Aprobo? | Observacion |
|---:|---|---|---|---|---|---|
| 1 | Nombre |  | Debe mostrar error porque esta vacio | Muestra el mensaje "Escribe el nombre completo." | Si | El campo queda marcado en rojo. |
| 2 | Nombre | A | Debe mostrar error por longitud minima | Muestra el mensaje "El nombre debe tener minimo 3 caracteres." | Si | La validacion evita nombres incompletos. |
| 3 | Edad | 10 | Debe mostrar error por edad minima | Muestra el mensaje "La edad minima para inscribirse es 14." | Si | La regla nueva funciona con la modificacion. |
| 4 | Edad | 16 | Debe aceptarse | No muestra error y permite continuar | Si | El dato cumple la validacion. |
| 5 | Celular | 300abc | Debe mostrar error porque contiene letras | Muestra el mensaje "El celular solo debe contener numeros." | Si | Detecta caracteres no numericos. |
| 6 | Celular | 3001234567 | Debe aceptarse | No muestra error y permite continuar | Si | Tiene 10 digitos numericos. |
| 7 | Correo | correo.com | Debe mostrar error por formato invalido | Muestra el mensaje "Escribe un correo valido. Ejemplo: nombre@correo.com" | Si | Falta el simbolo @. |
| 8 | Correo | estudiante@correo.com | Debe aceptarse | No muestra error y permite continuar | Si | El formato es correcto. |
| 9 | Taller | Sin seleccionar | Debe mostrar error | Muestra el mensaje "Selecciona un taller." | Si | No permite enviar el formulario incompleto. |
| 10 | Formulario completo | Datos correctos | Debe guardar el registro | Guarda el registro en la tabla y en localStorage | Si | El formulario se envia correctamente. |

## Conclusion del estudiante

Que aprendiste al probar datos correctos e incorrectos?

Respuesta: Aprendi que un formulario no solo debe verse bien, sino tambien controlar los datos antes de aceptarlos. Las pruebas me ayudaron a notar como los mensajes de error guian al usuario y evitan que se guarden registros incompletos o incorrectos.
