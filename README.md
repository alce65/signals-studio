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

## Deploy Demo-01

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

## Deploy Demo-02

Se puede desplegar la aplicación en **Netlify**, creando un proyecto nuevo en Netlify enlazado con el repositorio de GitHub, y configurando:

- nombre del proyecto (signalsDemo02)
- la rama a desplegar (main), 
- Netlify detecta automáticamente que se trata de una aplicación Angular
- base directory: (nada)
- comando de build (ng build demo-02 --project demo-02) 
- carpeta de salida (dist/demo-02/browser). 

Además, en workspaces con múltiples proyectos, es necesario añadir una variable de entorno en Netlify con el nombre ANGULAR_PROJECT y el valor demo-02, para que Netlify pueda ejecutar correctamente el comando de build.

Desde **Angular** el proceso de despliegue comienza con la instalación del schematic angular-cli-netlify (No funciona correctamente la instalación seleccionada desde el comando ng deploy)

Antes de ejecutar el comando, 

- se modifica el archivo angular.json para añadir la opción outputPath en la configuración de build del proyecto demo-02, con el valor `dist/demo-02`, que es la carpeta de salida que se ha configurado en Netlify.

En caso contrario, al ejecutar el comando ng deploy demo-02, se obtiene el error:

```
Error: Cannot read the output path(architect.build.options.outputPath) of the Angular project "demo-02" in angular.json
```

- se deben añadir las variables de entorno en el archivo .env, con los valores del ProjectID (SITE ID) y Personal Access Token, que se pueden obtener en la configuración del proyecto en Netlify.

```shell
ng add @netlify-builder/deploy --project demo-02 --netlify-token <PersonalAccessToken> --site-id <ProjectID>
```

 El resultado es la instalación y el registro de la dependencia en package.json, y la adición de la configuración en angular.json, que se puede comprobar con el comando:

```shell
ng config projects.demo-02.architect.deploy
```

El valor devuelto será:

{
  "builder": "@netlify-builder/deploy:deploy",
  "options": {
    "outputPath": "dist/demo-02",
    "netlifyToken": "nfp_c3GB7AFk6E8fF3fFdG11794Q2YM5DxTicbc1",
    "siteId": "62389b93-a388-4676-abd9-4c0734d5e369"
  }
}

Sustituimos el valor de netlifyToken y siteId por un placeholder

```json
{
  
  "builder": "@netlify-builder/deploy:deploy",
  "options": {
    "outputPath": "dist/demo-02",
    "netlifyToken": "<PersonalAccessToken>",
    "siteId": "<ProjectID
}
```

Completamos el comando de despliegue con los valores reales y lo guardamos en un archivo que no se incluye en el repositorio de GitHub, para poder ejecutarlo posteriormente:

```shell
ng deploy demo-02 --netlify-token <PersonalAccessToken> --site-id <ProjectID>
```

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

## Deploy Demo-04

Se puede desplegar la aplicación en **Netlify**, creando un proyecto nuevo en Netlify enlazado con el repositorio de GitHub, y configurando:

- nombre del proyecto: `signalsDemo04`
- la rama a desplegar: `main`, 
- Netlify detecta automáticamente que se trata de una aplicación Angular
- base directory: (nada)
- comando de build: `npm run build demo-04` (= ng build --project demo-04) 
- carpeta de salida: `dist/demo-04/browser`. 
- Variable de entorno en Netlify: `ANGULAR_PROJECT=demo-04` 

## Demo 05 - Signal form with custom validators

```shell
ng g app demo-05 --style css --ssr false -t -s -p alc
```

En un formulario de registro añadimos un campo de confirmación de contraseña, y un validador personalizado que comprueba que la contraseña y la confirmación son iguales.

Queda pendiente añadir un validador personalizado asíncrono que compruebe que el nombre de usuario no está ya registrado en la base de datos.

## Demo 06 - Tabs accesible (Angular Aria)

```shell
ng g app demo-06 --style css --ssr false -t -s -p alc
git add .
git commit -m "Add demo-06, Tabs project accesible with Angular Aria)"
ng g c components/tabs --project demo-06 
```

Creamos un componente de tabs accesible, siguiendo las recomendaciones de Angular Aria, y utilizando señales para gestionar el estado del tab activo.