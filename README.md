# Directorio de Usuarios — CRUD con API REST y Manipulación del DOM

Este proyecto corresponde al laboratorio de **CRUD completo con API REST y manipulación del DOM** para la materia de **Programación Web** (ESPE). Aquí ampliamos el **Directorio de usuarios** —que antes solo consultaba y mostraba datos— para que ahora permita **crear, leer, actualizar y eliminar** registros consumiendo la API REST pública **JSONPlaceholder** (`/users`) desde JavaScript y actualizando la interfaz sin recargar la página.

## De qué trata la tarea

La aplicación consume los datos de usuarios desde `https://jsonplaceholder.typicode.com/users` mediante `fetch()` y manipula el DOM de forma dinámica para mostrar cada usuario en una tarjeta. Sobre esa base, se implementaron las cuatro operaciones del CRUD junto con mensajes claros de éxito o error después de cada acción, permitiendo probar todo en el navegador (revisando **Console** y **Network**) y levantarlo fácilmente con **Docker**.

## Qué hace el código y cómo funciona

Todo el funcionamiento está en `js/app.js`, conectado a `index.html` y `css/estilos.css`:

- **Consultar (`GET`):** al pulsar **Cargar usuarios** o buscar por ID, `obtenerUsuarios()` hace una petición `GET` con `fetch()`, valida `respuesta.ok`, convierte los datos a JSON y dibuja las tarjetas en pantalla.
- **Crear (`POST`):** el formulario `#formUsuario` permite ingresar los datos de un nuevo usuario. Cuando el campo oculto `#idEdicion` está vacío, al enviar el formulario se ejecuta `crearUsuario()`, que envía los datos por `POST` en formato JSON (`Content-Type: application/json`) y agrega el registro a la vista.
- **Actualizar (`PATCH`):** cada tarjeta tiene un botón **Editar**. Al pulsarlo, `prepararEdicion()` carga los datos de ese usuario en el formulario y guarda su `id` en `#idEdicion`. Al guardar los cambios, `actualizarUsuario()` envía una petición `PATCH` a `/users/{id}` y actualiza la tarjeta en pantalla.
- **Eliminar (`DELETE`):** cada tarjeta tiene un botón **Eliminar** que ejecuta `eliminarUsuario(id)`, envía la petición `DELETE` correspondiente y quita ese usuario de la interfaz.
- **Actualización sin recargar y mensajes:** se usa un arreglo `listaUsuarios` en memoria para reflejar al instante lo que se crea, edita o borra, mientras `mostrarMensaje()` muestra avisos de carga, éxito o error.

## Qué cambió respecto a la versión anterior

Antes solo teníamos una consulta de lectura (`GET`) con botones para cargar todos los usuarios, buscar uno por ID o limpiar la pantalla, y los datos se pintaban directo sin guardarse en una lista en memoria. Ahora se añadió un formulario con doble modo (crear o editar), botones de **Editar** y **Eliminar** en cada tarjeta, envío de cuerpo JSON en `POST` y `PATCH`, borrado con `DELETE` y mensajes claros para cada operación.

## ¿Afecta en algo a la API (`JSONPlaceholder`) que usamos?

No afecta en nada a la API ni altera sus datos reales. JSONPlaceholder es una API pública pensada para pruebas y prácticas: cuando haces un `POST`, `PATCH` o `DELETE`, el servidor responde con normalidad (por ejemplo, `201` o `200`, visible en la pestaña **Network**), pero los cambios son simulados. Si recargas la página desde cero y vuelves a consultar `/users`, seguirán apareciendo los usuarios originales de prueba. Por eso la aplicación actualiza `listaUsuarios` en el cliente, para que durante la prueba veas todos los cambios funcionando en vivo sin recargar.

## Levantar el Docker y ver el proyecto desde otra máquina

Para que el ingeniero pueda revisar la aplicación directamente en un contenedor desde su máquina (asegurándose de tener **Docker** instalado y en ejecución), solo necesita ejecutar estos comandos:

### Descargar la imagen desde Docker Hub

```bash
docker pull mirosas/crud-completo:latest
```

### Levantar el Docker

```bash
docker run -d -p 8080:80 --name app-crud-usuarios mirosas/crud-completo:latest
```

*(Si el puerto `8080` ya estuviera ocupado en la máquina donde se prueba, puede cambiarse el puerto externo, por ejemplo `-p 8081:80`, y entrar a `http://localhost:8081`.)*

### Abrir en el navegador

Una vez levantado el contenedor, abra su navegador y vaya a:

```plaintext
http://localhost:8080
```

Ahí podrá probar directamente cargar usuarios (`GET`), crear (`POST`), editar (`PATCH`), eliminar (`DELETE`) y revisar **Console** y **Network**.