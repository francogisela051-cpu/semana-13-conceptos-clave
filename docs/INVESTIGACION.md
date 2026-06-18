# Investigacion guiada

Consulta fuentes confiables y responde con tus propias palabras.

## Tema 1: Validacion de formularios

1. Que es la validacion del lado del cliente?

Es la revision de datos que ocurre en el navegador antes de enviar el formulario. Sirve para dar respuestas rapidas, mostrar errores al usuario y evitar envios obvios incorrectos.

2. Que es la validacion del lado del servidor?

Es la revision que hace el backend despues de recibir los datos. Esta validacion confirma que la informacion sea realmente segura, coherente y aceptable para guardarla.

3. Que ventajas tiene usar validacion en HTML?

Permite usar atributos como `required`, `type`, `min` o `maxlength` sin escribir mucho codigo. Es una primera barrera sencilla, rapida y util para evitar errores basicos.

4. Que ventajas tiene usar validacion con JavaScript?

Permite crear reglas personalizadas, mostrar mensajes claros y validar en tiempo real. Tambien permite mejorar la experiencia de usuario con avisos mas especificos que los del navegador.

5. Por que un sistema real no debe confiar solamente en JavaScript?

Porque JavaScript puede desactivarse, manipularse o fallar. Si el sistema solo dependiera del navegador, podria aceptar datos falsos o inseguros.

## Tema 2: Integridad de datos

1. Que significa que un dato sea integro?

Significa que el dato es correcto, completo, coherente y util. Un dato integro no esta dañado y puede usarse con confianza en el sistema.

2. Que problemas aparecen cuando se guardan datos incompletos?

Se generan registros incompletos, reportes poco confiables, errores en procesos posteriores y dificultad para contactar o identificar correctamente a una persona.

3. Que problemas aparecen cuando se guardan datos duplicados?

Se repiten registros, se alteran estadisticas, se confunden los usuarios y se vuelve mas dificil administrar la informacion.

4. Como ayuda la validacion a mantener datos confiables?

La validacion evita que entren datos vacios, mal escritos o incoherentes. Eso mejora la calidad de la informacion y hace que los datos sirvan para tomar decisiones.

5. Como se relacionan los datos confiables con la toma de decisiones?

Si los datos son confiables, las decisiones tambien lo seran en mayor medida. En cambio, si los datos son incorrectos, las decisiones pueden ser equivocadas o injustas.

## Tema 3: Experiencia de usuario UX

1. Que es UX?

UX significa experiencia de usuario. Es la forma en que una persona percibe y usa un sistema, incluyendo facilidad, claridad, rapidez y satisfaccion.

2. Que diferencia hay entre una interfaz bonita y una interfaz facil de usar?

Una interfaz bonita se enfoca en lo visual. Una interfaz facil de usar ayuda a completar tareas sin confusion, con pasos claros, mensajes utiles y buena estructura.

3. Que caracteristicas debe tener un buen mensaje de error?

Debe ser claro, especifico, amable y explicar como corregir el problema. No debe culpar al usuario ni dejarlo sin orientacion.

4. Por que es importante indicar el formato esperado antes de que el usuario se equivoque?

Porque reduce errores desde el inicio y ahorra tiempo. Si el usuario sabe que se espera, por ejemplo, un correo o 10 digitos, puede escribirlo correctamente desde el principio.

5. Como puede la accesibilidad mejorar la experiencia de todos los usuarios?

La accesibilidad permite que mas personas usen el formulario, incluyendo quienes navegan con teclado, lectores de pantalla o tienen dificultades visuales. Tambien hace la interfaz mas clara para todos.

## Fuentes sugeridas para buscar

Puedes investigar en documentacion y sitios educativos como:

- MDN Web Docs: formularios HTML y validacion.
- W3Schools: HTML forms y JavaScript forms.
- freeCodeCamp: form validation.
- Nielsen Norman Group: usability y UX.
- WebAIM: accesibilidad en formularios.

## Producto de investigacion

Entrega una respuesta breve de 1 a 2 parrafos por tema. Incluye minimo 3 conceptos tecnicos:

- `required`
- `type="email"`
- expresiones regulares
- mensajes de error
- validacion del servidor
- accesibilidad
- integridad de datos
