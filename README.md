# Una noche de Navidad

## Descripción del proyecto

Este proyecto consiste en una felicitación navideña
creada con Astro y React.

Para el diseño he utilizado un fondo azul oscuro con
detalles dorados, intentando representar una noche
de Navidad.

La página incluye un mensaje de felicitación y un
árbol de Navidad interactivo. Al pulsar un botón,
el usuario puede encender y apagar sus luces.

## Tecnologías utilizadas

- Astro
- React
- HTML
- CSS
- JavaScript

## Componentes

Para organizar mejor el código, he dividido la página
en cuatro componentes:

### Cabecera.astro

Contiene el título de la página y la fecha de Navidad.

### Tarjeta.astro

Muestra el mensaje de felicitación. Utiliza props
para recibir el título y el mensaje desde la página
principal.

### Pie.astro

Contiene el nombre del autor y el año de realización
del proyecto.

### Arbol.jsx

Es el componente interactivo creado con React.
Utiliza useState para guardar el estado de las luces
y onClick para cambiarlo al pulsar el botón.

Se utiliza la directiva client:load para que el
componente funcione de forma interactiva en el
navegador.

## Diseño

Los estilos están realizados con CSS personalizado,
sin utilizar frameworks como Bootstrap o Tailwind.

La página también se adapta a diferentes tamaños
de pantalla. En ordenador, el árbol y la felicitación
aparecen uno al lado del otro, mientras que en móvil
se colocan uno debajo del otro.

## Estructura del proyecto

```text
src/
├── components/
│   ├── Cabecera.astro
│   ├── Tarjeta.astro
│   ├── Pie.astro
│   └── Arbol.jsx
└── pages/
    └── index.astro
```

## Cómo ejecutar el proyecto

Para ejecutar la página es necesario tener instalado
Node.js y npm.

1. Abrir la carpeta del proyecto en Visual Studio Code.

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Iniciar el servidor:

   ```bash
   npm run dev
   ```

4. Abrir en el navegador:

   http://localhost:4321

## Autor

Iván Cabanillas

Desarrollo de Aplicaciones Web - DAW

Diciembre de 2026       