# Demo 01

Creación de una lista de libros (o películas, series, platos de comida...) que reciben una puntuación entre 0 y 5 estrellas.
Se incluye un campo de búsqueda para filtrar los elementos de la lista.

- Los datos proceden de un servicio que devuelve un observable de un array de objetos:
  - Se define el interface Book con los campos: id, title, author, rating
  - Se almacenan los datos en un fichero JSON
  - Se crea un servicio Books con el método getBooks que devuelve un observable de un array de libros
- Inicialmente se crea todo el código en el componente app
