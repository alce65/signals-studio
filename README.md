# Signals Studio

Creadas a partir de [Angular Signals](https://www.youtube.com/playlist?list=PLBqrlkx-BiYlYZcku_bLPMiFHmfbji5x9) Lista sde YouTube de Combinatoria

## Demo 01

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

## Demo 02

```shell
ng g app demo-02 --style css --ssr false -t -s -p alc
```

Se crea un item de un carrito de compra, que muestra el precio unitario, la cantidad y el precio total. Se pueden aumentar o disminuir la cantidad de items, y se actualiza el precio total.

Se utilizan

- signal() - WritableSignal
- computed() - Signal
- effect() - EffectRef