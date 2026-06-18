# Matriz de pruebas manuales

Completa esta tabla mientras pruebas el formulario.

| ID | Caso de prueba | Datos usados | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|---|
| P01 | Enviar formulario vacio | Todos los campos vacios | El sistema muestra errores y no guarda registro | Muestra errores en los campos obligatorios y no guarda registro | Cumple |
| P02 | Nombre muy corto | Nombre: A | El sistema indica que el nombre debe tener minimo 3 caracteres | Muestra el mensaje de longitud minima | Cumple |
| P03 | Nombre con numeros | Nombre: Juan123 | El sistema rechaza numeros en el nombre | Muestra el mensaje de usar solo letras y espacios | Cumple |
| P04 | Edad menor a la permitida | Edad: 12 | El sistema indica edad minima | Muestra que la edad minima es 14 | Cumple |
| P05 | Edad demasiado alta | Edad: 120 | El sistema pide revisar la edad | Muestra que no debe superar 99 | Cumple |
| P06 | Celular con letras | Celular: 300ABC4567 | El sistema indica que solo se permiten numeros | Muestra que el celular solo debe contener numeros | Cumple |
| P07 | Celular incompleto | Celular: 300123 | El sistema indica que debe tener 10 digitos | Muestra que debe tener exactamente 10 digitos | Cumple |
| P08 | Correo incorrecto | correo.com | El sistema pide formato valido | Muestra que el correo debe tener formato valido | Cumple |
| P09 | Taller sin seleccionar | Taller vacio | El sistema solicita seleccionar taller | Muestra que se debe seleccionar un taller | Cumple |
| P10 | Terminos sin aceptar | Casilla desmarcada | El sistema solicita confirmacion | Muestra que se debe confirmar la informacion | Cumple |
| P11 | Datos correctos | Todos los datos validos | El sistema guarda el registro y muestra exito | Guarda el registro y muestra mensaje de exito | Cumple |
| P12 | Limpiar formulario | Clic en limpiar | El formulario queda vacio y sin errores visuales | El formulario queda vacio y sin errores visuales | Cumple |
| P13 | Cargar ejemplo | Clic en cargar ejemplo | El formulario se llena con datos validos | El formulario se llena con datos validos | Cumple |
| P14 | Exportar JSON | Clic en exportar | Se descarga archivo con registros locales | Se descarga el archivo JSON correctamente | Cumple |
| P15 | Borrar registros | Clic en borrar registros | La tabla queda vacia despues de confirmar | La tabla queda vacia despues de confirmar | Cumple |

## Preguntas despues de probar

1. Cual fue el error mas facil de detectar?

El error mas facil de detectar fue el formulario vacio, porque el sistema marca varios campos de inmediato y muestra un mensaje general claro.

2. Cual fue el error mas dificil de entender?

El error mas dificil de entender fue el de la edad demasiado alta, porque no siempre se piensa que tambien hay un maximo permitido y no solo un minimo.

3. Que mensaje de error cambiarias?

Cambiaria el mensaje general de error para que diga exactamente que campos tienen problema y como corregirlos.

4. Que dato consideras mas importante para la integridad del registro?

Considero mas importante el correo electronico, porque sirve para identificar y contactar al usuario, y ademas debe tener un formato valido.

5. Como se podria mejorar el formulario para personas con poca experiencia digital?

Se podria mejorar con mensajes mas simples, ejemplos visibles en cada campo, ayuda mas clara y una interfaz con botones mas obvios y un orden mas guiado.
