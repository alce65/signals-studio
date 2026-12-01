## Demo 02 - Carrito de compra

## Cart Item

Se crea un item de un carrito de compra, que muestra el precio unitario, la cantidad y el precio total. Se pueden aumentar o disminuir la cantidad de items, y se actualiza el precio total.

Se utilizan

- signal() - WritableSignal
- computed() - Signal
- effect() - EffectRef

El estado del componente se gestiona mediante señales, lo que permite una actualización reactiva y eficiente del DOM.

- `item()`: Señal que representa el item del carrito, incluyendo su nombre, precio unitario y cantidad.
- `quantity()`: Señal que representa la cantidad de items en el carrito.

El precio total se  calcula mediante una señal computada `totalPrice()`, que se actualiza automáticamente cuando cambian las señales `item()` o `quantity()`.

Una serie de botones permiten aumentar o disminuir la cantidad de items en el carrito, y se actualiza el precio total en consecuencia.

Los efectos se utilizan para realizar acciones secundarias cuando cambian las señales, como un log en la consola.

## Cart List

Se crea un componente que representa la lista de items en el carrito de compra. Este componente utiliza el componente `CartItem` para mostrar cada item individualmente.

El estado del carrito se gestiona mediante una señal `items()`, que es un array de objetos `CartItemState`. Cada objeto contiene un item y su cantidad. Esta última esta representada como una signal `WritableSignal<number>`, lo que permite una actualización reactiva de la cantidad de items en el carrito.

El componente `CartItem` se modifica para que reciba desde el componente `Cart` cada item y su cantidad como señales. Al menos en el caso de la cantidad, se utiliza el doble binding para que el componente `CartItem` pueda modificar la cantidad directamente.

El total del carrito se calcula mediante una señal computada `total()`, que se actualiza automáticamente cuando cambian las señales correspondientes a las cantidades de cada item (`quantity()`).
