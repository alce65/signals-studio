# Signals Studio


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

Carrito de compra