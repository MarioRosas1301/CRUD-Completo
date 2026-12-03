# Directorio de Usuarios — CRUD con API REST y Manipulación del DOM

Este proyecto corresponde al laboratorio de **CRUD completo con API REST y manipulación del DOM** para la materia de **Programación Web** (ESPE). La idea de la tarea fue ampliar nuestro **Directorio de usuarios** —que antes solo consultaba y mostraba datos— para que ahora permita **crear, leer, actualizar y eliminar** registros consumiendo la API REST pública **JSONPlaceholder** (`/users`) desde JavaScript y actualizando la interfaz sin recargar la página.

## De qué trata la tarea

La aplicación consume los datos de usuarios desde `https://jsonplaceholder.typicode.com/users` mediante `fetch()` y manipula el DOM de forma dinámica para mostrar cada usuario en una tarjeta. Sobre esa base, se implementaron las cuatro operaciones del CRUD junto con avisos claros cuando algo sale bien o cuando ocurre un error, además de dejar el proyecto listo para probarse en el navegador (revisando **Console** y **Network**) y ejecutarse mediante **Docker**.

## Qué hace el código y cómo funciona

Todo el comportamiento de la página se maneja desde `js/app.js`, conectado a los controles de `index.html` y a los estilos de `css/estilos.css`:

- **Consultar (`GET`):** al pulsar **Cargar usuarios** o buscar por un ID, `obtenerUsuarios()` hace una petición `GET` con `fetch()`, comprueba que la respuesta sea correcta (`respuesta.ok`), convierte el cuerpo a JSON y dibuja las tarjetas en pantalla.
- **Crear (`POST`):** el formulario `#formUsuario` permite ingresar los datos de un nuevo usuario. Cuando el campo oculto `#idEdicion` está vacío, al enviar el formulario se llama a `crearUsuario()`, que envía los datos por `POST` en formato JSON (`Content-Type: application/json`) y agrega el nuevo registro a la vista.
- **Actualizar (`PATCH`):** cada tarjeta tiene un botón **Editar**. Al pulsarlo, `prepararEdicion()` carga los datos de ese usuario en el formulario y guarda su `id` en `#idEdicion`. Al guardar los cambios, `actualizarUsuario()` envía una petición `PATCH` a `/users/{id}` y actualiza la tarjeta en pantalla.
- **Eliminar (`DELETE`):** cada tarjeta cuenta con un botón **Eliminar** que ejecuta `eliminarUsuario(id)`, envía la petición `DELETE` correspondiente y quita ese usuario de la interfaz.
- **Actualización sin recargar y mensajes:** se usa un arreglo `listaUsuarios` en memoria para reflejar al instante lo que se crea, edita o borra, mientras `mostrarMensaje()` informa el estado actual (carga, éxito o error).

## Qué cambió respecto a la versión anterior

Antes solo teníamos una consulta de lectura (`GET`) con botones para cargar todos los usuarios, buscar uno por ID o limpiar la pantalla, y los datos se pintaban directo sin guardarse en una lista de trabajo en memoria. Ahora se sumó un formulario con doble modo (crear o editar), botones de **Editar** y **Eliminar** en cada tarjeta, envío de cuerpo JSON en `POST` y `PATCH`, borrado con `DELETE` y mensajes diferenciados de éxito o error.

## Afecta en algo a la API (`JSONPlaceholder`) que usamos?

No afecta en nada a la API ni altera sus datos reales. JSONPlaceholder es una API pública pensada para pruebas y prácticas: cuando haces un `POST`, `PATCH` o `DELETE`, el servidor responde con normalidad (por ejemplo, `201` o `200`, lo cual se puede ver en la pestaña **Network**), pero los cambios son simulados. Si recargas la página desde cero y vuelves a consultar `/users`, seguirán apareciendo los usuarios originales de prueba. Por eso la aplicación actualiza `listaUsuarios` en el lado del cliente, para que durante la prueba veas todos los cambios funcionando en vivo sin recargar.

## Estructura del proyecto

```text
├── index.html          # Estructura HTML, controles de búsqueda y formulario CRUD
├── css/
│   └── estilos.css     # Estilos de la página, formulario y tarjetas en cuadrícula
├── js/
│   └── app.js          # Peticiones fetch (GET, POST, PATCH, DELETE) y manejo del DOM
├── Dockerfile          # Configuración para servir la aplicación en un contenedor Nginx
└── README.md           # Descripción general y guía de ejecución