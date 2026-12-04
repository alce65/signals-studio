# Demo 05 - Signal form with custom validators

```shell
ng g app demo-05 --style css --ssr false -t -s -p alc
```

En un formulario de registro añadimos un campo de confirmación de contraseña, y un validador personalizado que comprueba que la contraseña y la confirmación son iguales.

1. Creamos un interface para el modelo de datos del formulario, con los campos email, password, confirmPassword y rememberMe.

2. Creamos un componente login-form, y definimos un estado inicial para el formulario, con los valores por defecto de cada campo, del tipo LoginFormModel.

3 Creamos el modelo del formulario como una signal, del tipo LoginFormModel, y lo inicializamos con el estado inicial.

4. Creamos el `FieldTree` que representa el formulario como wrapper del modelo anterior, utilizando la función form() de Angular

5. Añadimos en el template el formulario con los campos email, password, confirmPassword y rememberMe, y un botón de submit.

6. Cada control del formulario se vincula con un elemento del `FieldTree`, que a su vez es un `FieldTree`, utilizando la directiva FormField

7. Para comprobar el funcionamiento durante el desarrollo añadimos un párrafo prev del estado del formulario, correspondiente al value() del `FieldState` , que muestra el valor de cada campo, y el estado de validación del formulario.


## Validación

1. Se añade un schema con las validaciones definidas en Angular

2. Se deshabilita el botón de submit mientras el formulario no sea válido, utilizando la propiedad valid() del `FieldState` del formulario.

3. Se añade un validador personalizado que comprueba que el valor del campo password y confirmPassword son iguales, utilizando la función validator() de Angular.

4. Se muestran los mensajes de error de cada campo debajo del mismo, utilizando la propiedad errors() del `FieldState` del campo, y la propiedad touched() para mostrar los errores solo cuando el campo ha sido tocado.

## Submit

1. Se utiliza la directiva FormRoot para vincular el formulario completo con el `FieldTree` del formulario.

2. En la creación del `FieldTree` del formulario se añade un tercer parametro con el objeto que configura el comportamiento del formulario, con la propiedad submission, un objeto con la propiedad action, que define una función asíncrona que se ejecuta en respuesta al evento submit del formulario, y que recibe como parámetro el `FieldTree` del formulario.

3. En esta función:

- Se comprueba si el formulario es válido, utilizando la propiedad valid() del `FieldState` del formulario.

- Se crea el objeto con los datos de login, de acuerdo con el tipo definido en base a los requerimientos del backend, y se envía al backend utilizando el servicio de login (cuando exista). De momento, se muestra en consola el objeto con los datos de login.

- Se resetea el formulario, utilizando la función reset() del `FieldTree` del formulario, para limpiar los campos y volver al estado inicial (pristine, untouched, invalid).
