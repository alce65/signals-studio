# Demo 01

Creación de una lista de libros (o películas, series, platos de comida...) que reciben una puntuación entre 0 y 5 estrellas.
Se incluye un campo de búsqueda para filtrar los elementos de la lista.

## 1. Versión inicial 

Se utiliza como un componente único `App`, que contiene todo el código.

- Los datos proceden de un servicio que devuelve un observable de un array de objetos:
  - Se define el interface Book con los campos: id, title, author, rating
  - Se almacenan los datos en un fichero JSON
  - Se crea un servicio Books con el método getBooks que devuelve un observable de un array de libros
- Inicialmente se crea todo el código en el componente app
  - Se incluye al inicio un campo de búsqueda
  - Se itera sobre el array de libros para mostrar cada libro en una lista
  - Se muestra el título
  - Se muestra la puntuación de cada libro como un conjunto de estrellas (iconos SVG)
  - Se incluye un método updateRating que permite actualizar la puntuación de un libro al hacer click sobre una estrella

## 2. Componentización 

Se refactoriza el código para separarlo en varios componentes:

- Se crea un componente BookList que recibe como input un array de libros y muestra la lista
- Se crea un componente Rating que recibe como input la puntuación de un libro y muestra las estrellas correspondientes, permitiendo actualizar la puntuación al hacer click sobre una estrella

En esta versión, la comunicación entre componentes utiliza decoradores @Input y @Output, y se utiliza un EventEmitter para emitir el evento de cambio de puntuación desde el componente Rating al componente BookList.

En el componente `Rating`, se define un input `rating` que es obligatorio y un output `ratingChange` que emite el nuevo valor de la puntuación cuando se hace click en una estrella. El método `updateRating` se encarga de emitir el nuevo valor de la puntuación.;

```ts
@Input({required: true}) rating!: ValidRating;
@Output() protected ratingChange = new EventEmitter<ValidRating>();

protected updateRating(value: number) {
  this.ratingChange.emit(value as ValidRating);
}
```

En el componente `BookList`, se utiliza el binding de propiedad para pasar la puntuación de cada libro al componente `Rating`, y se utiliza el binding de evento para actualizar la puntuación del libro cuando se emite el evento `ratingChange` desde el componente `Rating`. 

```html
<alc-rating [rating]="item.rating" (ratingChange)="updateRating(item, $event)"/>
```

Esto mismo puede escribirse utilizando el binding bidireccional `[(rating)]` para simplificar la comunicación entre componentes:

```html
<alc-rating [(rating)]="item.rating"/>
```

## 3. Comunicación de componentes basada en signals

En lugar de utilizar decoradores @Input y @Output, se puede utilizar la nueva API de signals para comunicar los componentes.

En el componente `Rating`, se define un inputSignal `rating` que es obligatorio y un output `ratingChange` que emite el nuevo valor de la puntuación cuando se hace click en una estrella. El método `updateRating` se encarga de emitir el nuevo valor de la puntuación.

```ts
readonly rating = input.required<ValidRating>();
  protected readonly ratingChange = output<ValidRating>();

protected updateRating(value: number) {
  this.ratingChange.emit(value as ValidRating);
}
```

## 4. Comunicación de componentes basada en signal model
 
En lugar de utilizar decoradores input y output de la API de signals para comunicar los componentes, se puede utilizar la nueva primitiva de signal model para comunicar los componentes. 

Model es una primitiva de signals que permite crear un estado compartido entre componentes. Un model es un signal que puede ser leído y escrito desde cualquier componente que lo utilice. Cuando cambia el valor de un model, todos los componentes que lo utilizan se actualizan automáticamente.

En el componente Rating, se define un model `rating` que es obligatorio y un método `updateRating` que actualiza el valor del model cuando se hace click en una estrella.

```ts
readonly rating = model.required<ValidRating>();

protected updateRating(value: number) {
  this.rating.set(value as ValidRating);
}
```

En el componente BookList, se utiliza el binding bidireccional `[(rating)]` para pasar el model `rating` de cada libro al componente Rating. Cuando se hace click en una estrella, el valor del model se actualiza automáticamente y todos los componentes que lo utilizan se actualizan.

```html
 <alc-rating [(rating)]="item.rating" />
 ```

Al usar el operador `[(rating)]`, se está utilizando el binding bidireccional para pasar el model `rating` de cada libro al componente Rating. 

Esto significa que cuando se hace click en una estrella, el valor del model se actualiza automáticamente y todos los componentes que lo utilizan se actualizan. En Books esto implica que la propiedad rating del correspondiente elemento del array de libros se actualiza automáticamente, y en el componente BookList se vuelve a renderizar la lista de libros con la nueva puntuación.

## 5. Componentización del campo de búsqueda

Se añade un nuevo componente para el campo de búsqueda, que recibe como input un model `filter` que es obligatorio y permite filtrar los libros de la lista.

```html
  <input type="text" placeholder="Search..." [(ngModel)]="filter" />
```  
```ts
  readonly filter = model.required<string>();
```

En la aplicación principal, se define un model `filter` que se pasa al componente BookFilter y se utiliza para filtrar los libros de la lista.

```html
  <alc-book-filter [(filter)]="filter" />
  <p> Filter: {{ filter() }}</p>
  <alc-book-list />
```
```ts
  protected readonly filter = model<string>('');
```

De nuevo el model `filter` es un estado compartido entre los componentes BookFilter y BookList, de manera que cuando se escribe en el campo de búsqueda, el valor del model se actualiza automáticamente y todos los componentes que lo utilizan se actualizan.

## Uso de la búsqueda para filtrar los libros

En el componente BookList:

- se recibe el filtro activo como un input requiered
- se crea una señal computada que filtra los libros según el filtro

```ts
  readonly filter = input.required({
    transform: (value: string) => value.toLowerCase(),
  });

  protected readonly filteredBooks = computed(() => {
    return this.books().filter((book) => book.title.toLowerCase().includes(this.filter()));
  });
```

El input `filter` es obligatorio y se transforma a minúsculas para que la búsqueda sea insensible a mayúsculas y minúsculas. La señal computada `filteredBooks` filtra los libros según el filtro activo y se utiliza en la plantilla para mostrar la lista de libros filtrados.

En el template, se itera sobre la señal computada `filteredBooks` para mostrar la lista de libros filtrados.

```html
  @for (item of filteredBooks(); track item.id) {
    ...
  }
```