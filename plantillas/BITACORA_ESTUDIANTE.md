# Bitacora del estudiante

Nombre: _alejandro velasquez machado___________________________
Fecha: 29/05/2026

## 1. Que probe

Probe el formulario vacio, un nombre muy corto, una edad menor a la minima, un celular con letras, un correo sin arroba y un envio completo con datos correctos.

## 2. Error o comportamiento observado

Observe que el formulario marca los campos invalidos, muestra mensajes de error debajo de cada campo y en el mensaje general indica que hay datos incompletos o con formato incorrecto.

## 3. Que archivo modifique

Marca el archivo:

- [ ] `index.html`
- [ ] `css/styles.css`
- [x] `js/app.js`
- [x] Otro: `index.html`

## 4. Que cambio realice

Cambie la edad minima de 14 a 15 en la regla de validacion de JavaScript y tambien actualice el texto de ayuda y el atributo `min` del campo edad en HTML para que todo quedara coherente.

## 5. Que esperaba que pasara

Esperaba que la edad 14 fuera rechazada y que la edad 15 fuera aceptada sin mostrar error.

## 6. Que paso realmente

Eso fue lo que ocurrio: la validacion mostro error con 14 y permitio continuar con 15.

## 7. Que aprendi

Aprendi que una validacion debe ser coherente entre el codigo y el texto que ve el usuario. Si el mensaje y el limite no coinciden, el formulario puede confundir.

## 8. Que mejoraria en la experiencia de usuario

Haria los mensajes mas especificos y amables, y agregaria ejemplos mas claros en cada campo para que el usuario sepa exactamente como corregir sus datos.
