## Demo 02 - Carrito de compra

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
