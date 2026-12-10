# Demo 06 - Tabs accesible y otros ejemplos de Angular Aria

Creamos un componente de tabs accesible, siguiendo las recomendaciones de Angular Aria, y utilizando señales para gestionar el estado del tab activo. Tendremos 3 ejemplos de tabs:

- no accesible, con renderizado condicional de los paneles
- accesible, con renderizado condicional de los paneles
- accesible, con Angular Aria

Añadimos un componente de menu accesible, para navegar entre los 3 ejemplos de tabs

También incluimos un toolbar para un contador, utilizando Angular Aria Toolbar

## Angular aria

- [Angular Aria](https://angular.dev/guide/aria/overview) Guía en Angular.dev

- [Angular ARIA is here: what it does, why it exists, and when to use it](https://www.youtube.com/watch?v=JFBxibPBqRs) video en YouTube de Brian Treese

- [Angular Aria — First Look & Material Comparison](https://www.youtube.com/watch?v=UZAF7oYZohI) video en YouTube de 
Igor Sedov

Angular Aria proporciona directivas para crear componentes accesibles, siguiendo las recomendaciones de WAI-ARIA, y que se pueden usar en cualquier aplicación Angular, sin necesidad de usar Angular Material.

- Search and selection
  - Autocomplete
  - Listbox
  - Select
  - Multi-select
  - Combo box
- Navigation and call to actions
  - Menu
  - Menu bar
  - Toolbar
- Content organization
  - Accordion
  - Tabs
  - Tree
  - Grid

## Crear proyecto demo-06

```shell
ng g app demo-06 --style css --ssr false -t -s -p alc
git add .
git commit -m "Add demo-06, Tabs project accesible with Angular Aria)"
```

Ajustamos los estilos globales y el header de app con un título y un subtitulo

Añadimos el resultado a git

```shell
git add .
git commit -m "Update app header and styles for demo-06"
```

## Componente inicial

```shell
ng g c components/tabs --project demo-06 
```

Lo incorporamos en el `app.routes.ts` para que sea la página principal de la aplicación.

```typescript
[
  {
    path: '',
    redirectTo: '1',
    pathMatch: 'full'
  },
    {
    path: '1',
    component: Tabs
  }
]
```

La estructura de un componente tabs es sencilla, 

- un contenedor de tabs (section) opcional
  - una **lista** de tabs de role `tablist`,
  - cada uno de los **items** de role `tab`,
- un renderizado condicional de los paneles
  - cada panel como **sección** de role `tabpanel`, y con un `aria-label` que describe el contenido del panel. 

Añadimos el resultado a git

```shell
git add .
git commit -m "Add non-accesible tabs component to demo-06"
```

Una siguiente refactorización consistía en usar un array de tabs que se recorre para generar los tabs y los paneles.

## Componente accesible

```shell
ng g c components/tabs-accessible --project demo-06 
```

Lo incorporamos en el `app.routes.ts` para que sea la página principal de la aplicación.

```typescript
[
  {
    path: '2',
    component: TabsAccessible
  }
]
```

Se debe controlar:

- la relación entre tab y panel, mediante el atributo `aria-controls` en el tab, y el atributo `aria-labelledby` en el panel. Para ello tanto el tab como el panel deben tener un `id` único.

- el desplazamiento mediante el tabulador. Para ello se debe controlar el `tabindex` de cada tab, y el `selectedTab` activo. El elemento activo tendrá un valor 0 y el resto -1.

- las respuestas a las teclas de navegación, y el cambio de tab mediante las flechas izquierda y derecha. Se necesita responder al evento `keydown` de la lista de tabs, con un método capaz de detectar las teclas de flecha y cambiar el `selectedTab` activo.

- las respuestas a las teclas de activación, y el cambio de tab mediante la tecla `Enter` o la barra espaciadora. Se necesita responder al evento `keydown` de cada tab, con un método capaz de detectar las teclas `Enter` y `Space`, y cambiar el `selectedTab` activo.


Añadimos el resultado a git

```shell
git add .
git commit -m "[demo-06] Add accesible tabs component"
```

## Angular Aria: Tabs

Proporciona las directivas:

- `ngTabs`: toda la estructura
- `ngTablist`: la lista de tabs
- `ngTab`: cada tab individual, con el parámetro `value`
- `ngTabPanel`: cada panel de tab, con el parámetro `value` que debe coincidir con el del tab correspondiente
- `ngTabContent`: el contenido de cada tab

```shell
npm i @angular/aria
ng g c components/tabs-aria --project demo-06 
```

Lo incorporamos en el `app.routes.ts` para que sea la página principal de la aplicación.

```typescript
[
  {
    path: '3',
    component: TabsAria
  }
]
```

- Añadimos un wrapper a toda la estructure con la directiva `ngTabs` 
- Añadimos a la lista de tabs la directiva `ngTablist` y el atributo `selectedTab` con la tab inicialmente seleccionada
- Añadimos a cada tab la directiva `ngTab` con el parámetro `value` correspondiente
- Añadimos a casa panel la directiva `ngTabPanel` con el parámetro `value` correspondiente
- dentro de cada panel, el contenido se envuelve en un ng template con la directiva `ngTabContent`
- eliminamos la estructura de renderizado condicional de los paneles, ya que Angular Aria se encarga de mostrar el panel correspondiente al tab activo.


Las propias directivas de Angular Aria, como atributor que son, pueden usarse en el css para aplicar estilos a los elementos que las contienen, e.g. `ul[ngTabList]` o `li[ngTab]` o `section[ngTabPanel]`.

Añadimos el resultado a git

```shell
git add .
git commit -m "[demo-06] Add aria tabs component"
```

## Barra de menu

```shell
ng g i types/menu-option --project demo-06
ng g c components/tabs --project demo-06 
```

Refactorizamos el componente menu usado en otros proyectos mejorando su accesibilidad mediante Angular aria Menu

- definimos el tipo para las opciones del menu, con un `label` y un `path`
- creamos en app-routes un array de opciones del menu, con un label y un path para cada opción
- en el componente menu, añadimos un `input()` para recibir las opciones del menu, 
- en el template iteramos sobre las opciones del menu para generar los items del menu, con un `routerLink` a cada path, y un `aria-label` con el label de la opción.

- a la lista de opciones le correspondemos la directiva `ngMenu` 
- en ella se incluye un ng-template con la directiva `ngMenuContent`
- cada item del menu tiene la directiva `ngMenuItem` con el atributo `value` con el path de la opción

Añadimos el resultado a git

```shell
git add .
git commit -m "[demo-06] Add aria menu-bar component"
```

## Contador toolbar

```shell
ng g c components/toolbar --project demo-06 
```

- El contenido del toolbar utiliza la directiva `ngToolbar`. El elemento tiene el rol de toolbar, al que se le añade accesible name gracias al atributo `aria-label` con el valor "Contador toolbar"
- Cada botón del toolbar utiliza la directiva `ngToolbarWidget` con el atributo `value` con el valor del botón. El elemento conserva el rol de button, al que se le añade accesible name gracias al atributo `aria-label` con el mismo valor que `value` 

Los atributos de estado se pueden vincular a señales, e.g. `aria-pressed` a una señal booleana que indica si el botón está presionado o no.

A su vez, el atributo `aria-pressed` puede usarse para definir los estilos de los botones, e.g. `button[aria-pressed="true"]` y `button[aria-pressed="false"]`

Se pueden crear referencias locales a la directiva `ngToolbarWidget` de cada botón, para tener asi acceso a sus propiedades y métodos, e.g. `#resetBtn="ngToolbarWidget"` y luego usar `doubleBtn.value` o `doubleBtn.active()` o `doubleBtn.disabled()`.

Añadimos el resultado a git

```shell
git add .
git commit -m "[demo-06] Add aria counter-toolbar component"
```