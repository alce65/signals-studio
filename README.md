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
