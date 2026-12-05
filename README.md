# Signals Studio

Creadas a partir de [Angular Signals](https://www.youtube.com/playlist?list=PLBqrlkx-BiYlYZcku_bLPMiFHmfbji5x9) Lista sde YouTube de Combinatoria

## Demo 01 - Lista de libros

```shell
ng g app demo-01 --style css --ssr false -t -s -p alc
```

Creación de una lista de libros (o películas, series, platos de comida...) que reciben una puntuación entre 0 y 5 estrellas.
Se incluye un campo de búsqueda para filtrar los elementos de la lista.

Se utilizan:

- signal() - WritableSignal
- computed() - Signal
- model() - ModelSignal
- input() - InputSignal
- output() - OutputEmitterRef

## Deploy

Se puede desplegar la aplicación en GitHub Pages, comenzando con la  instalación del schematic angular-cli-ghpages (No funciona correctamente la instalación seleccionada desde el comando ng deploy):

```shell
 ng add angular-cli-ghpages --project demo-01
 ```

 El resultado es la instalación y el registro de la dependencia en package.json, y la adición de la configuración en angular.json, que se puede comprobar con el comando:

```shell
ng config projects.demo-01.architect.deploy
```

El valor devuelto será:

```
{
  "builder": "angular-cli-ghpages:deploy"
}
```

Se puede modificar añadiendo configuración adicional, por ejemplo para establecer la base de la url de la aplicación:

```json
{
  "builder": "angular-cli-ghpages:deploy",
  "options": {
    "baseHref": "/signals-studio/"
  }
}
```

Para desplegar la aplicación en GitHub Pages, se ejecuta el comando:

```shell
ng deploy demo-01
```

Si no se ha indicado en la configuración de angular.json la base de la url, se puede indicar en el comando:

```shell
ng deploy demo-01 --base-href=/signals-studio/
```

El resultado es el despliegue de la aplicación en la url: [https://usuario/signals-studio](https://alce65.github.io/signals-studio) (reemplazando usuario por el nombre de usuario de GitHub), para lo que GitHub Pages utiliza la rama gh-pages del repositorio, que se crea automáticamente al ejecutar el comando ng deploy.


## Demo 02 - Carrito de compra

```shell
ng g app demo-02 --style css --ssr false -t -s -p alc
```

Se crea un item de un carrito de compra, que muestra el precio unitario, la cantidad y el precio total. Se pueden aumentar o disminuir la cantidad de items, y se actualiza el precio total.

Se utilizan

- signal() - WritableSignal
- computed() - Signal
- effect() - EffectRef

Se añade una lista de items, que utilizará el componente anterior, y se calcula el precio total del carrito.

Se utiliza también

- model() - ModelSignal


## Demo 03 - PokeDesk

```shell
ng g app demo-03 --style css --ssr false -t -s -p alc
```

Api: [https://pokeapi.co/](https://pokeapi.co/)

## Demo 04 - Pipes

```shell
ng g app demo-04 --style css --ssr false -t -s -p alc
```

Estrategias para convertir los datos que se presentan en la vista, e.g. la primera letra de cada palabra en mayúsculas (Title Case)

Tenemos un json con un arra de nombres, y queremos mostrarlo en la vista con la primera letra de cada nombre en mayúsculas.
En el mismo componente tenemos un contador que se incrementa al hacer click en un botón.

1. Una función que se invoca desde la vista

El problema es que cada vez que se hace click en el botón, se vuelve a invocar la función y se recalcula el array de nombres, aunque no haya cambiado.

2. Una señal computada que se invoca desde la vista

3. Un pipe que se invoca desde la vista

En los casos 2 y 3, al hacer click en el botón, no se recalcula el array de nombres, ya que no ha cambiado.

## Demo 05 - Signal form with custom validators

```shell
ng g app demo-05 --style css --ssr false -t -s -p alc
```

En un formulario de registro añadimos un campo de confirmación de contraseña, y un validador personalizado que comprueba que la contraseña y la confirmación son iguales.
