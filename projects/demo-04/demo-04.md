# Demo 04 - Pipes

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
