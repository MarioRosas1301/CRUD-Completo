const URL_BASE = "https://jsonplaceholder.typicode.com/users";

// Elementos del DOM que vamos a usar
const btnCargar = document.querySelector("#btnCargar");
const btnBuscar = document.querySelector("#btnBuscar");
const btnLimpiar = document.querySelector("#btnLimpiar");
const inputIdBuscar = document.querySelector("#idUsuario");

const formUsuario = document.querySelector("#formUsuario");
const tituloFormulario = document.querySelector("#tituloFormulario");
const inputIdEdicion = document.querySelector("#idEdicion");
const inputNombre = document.querySelector("#nombre");
const inputUsuario = document.querySelector("#usuario");
const inputEmail = document.querySelector("#email");
const inputTelefono = document.querySelector("#telefono");
const inputCiudad = document.querySelector("#ciudad");
const inputSitioWeb = document.querySelector("#sitioWeb");
const btnCancelar = document.querySelector("#btnCancelar");

const estadoElemento = document.querySelector("#estado");
const totalUsuariosElemento = document.querySelector("#totalUsuarios");
const contenedorUsuarios = document.querySelector("#usuarios");

// Guardamos aquí la lista actual en pantalla para poder crear, editar o borrar sin recargar
let listaUsuarios = [];

// Muestra un mensaje de estado, éxito o error en pantalla
function mostrarMensaje(texto, tipo = "normal") {
  estadoElemento.textContent = texto;
  estadoElemento.classList.remove("mensaje-error", "mensaje-exito");

  if (tipo === "error") {
    estadoElemento.classList.add("mensaje-error");
  } else if (tipo === "exito") {
    estadoElemento.classList.add("mensaje-exito");
  }
}

// Limpia el formulario y lo devuelve a modo "Crear nuevo usuario"
function resetearFormulario() {
  formUsuario.reset();
  inputIdEdicion.value = "";
  tituloFormulario.textContent = "Crear nuevo usuario";
  btnCancelar.classList.add("oculto");
}

// Toma los valores escritos en los inputs y arma un objeto usuario
function obtenerDatosFormulario() {
  return {
    name: inputNombre.value.trim(),
    username: inputUsuario.value.trim(),
    email: inputEmail.value.trim(),
    phone: inputTelefono.value.trim(),
    website: inputSitioWeb.value.trim() || "ejemplo.com",
    address: {
      city: inputCiudad.value.trim()
    }
  };
}

// Carga los datos de un usuario en el formulario para editarlo
function prepararEdicion(usuario) {
  inputIdEdicion.value = usuario.id;
  inputNombre.value = usuario.name || "";
  inputUsuario.value = usuario.username || "";
  inputEmail.value = usuario.email || "";
  inputTelefono.value = usuario.phone || "";
  inputCiudad.value = usuario.address && usuario.address.city ? usuario.address.city : "";
  inputSitioWeb.value = usuario.website || "";

  tituloFormulario.textContent = `Editando usuario #${usuario.id}`;
  btnCancelar.classList.remove("oculto");
  mostrarMensaje(`Editando a ${usuario.name}. Modifica los campos y guarda.`, "normal");
}

// Crea una tarjeta HTML por cada usuario y le agrega botones Editar y Eliminar
function crearTarjetaUsuario(usuario) {
  const tarjeta = document.createElement("article");
  tarjeta.classList.add("tarjeta");

  const ciudad = usuario.address && usuario.address.city ? usuario.address.city : "No indicada";

  tarjeta.innerHTML = `
    <h3>${usuario.name}</h3>
    <p><strong>ID:</strong> ${usuario.id}</p>
    <p><strong>Usuario:</strong> ${usuario.username}</p>
    <p><strong>Email:</strong> ${usuario.email}</p>
    <p><strong>Teléfono:</strong> ${usuario.phone}</p>
    <p><strong>Ciudad:</strong> ${ciudad}</p>
    <p><strong>Sitio web:</strong> ${usuario.website}</p>
    <div class="acciones-tarjeta">
      <button type="button" class="btn-editar">Editar</button>
      <button type="button" class="btn-eliminar">Eliminar</button>
    </div>
  `;

  // Evento del botón Editar de esta tarjeta
  const btnEditar = tarjeta.querySelector(".btn-editar");
  btnEditar.addEventListener("click", () => {
    prepararEdicion(usuario);
  });

  // Evento del botón Eliminar de esta tarjeta
  const btnEliminar = tarjeta.querySelector(".btn-eliminar");
  btnEliminar.addEventListener("click", () => {
    eliminarUsuario(usuario.id);
  });

  return tarjeta;
}

// Dibuja todas las tarjetas dentro de #usuarios
function renderizarUsuarios(usuarios) {
  contenedorUsuarios.innerHTML = "";
  totalUsuariosElemento.textContent = `Total de usuarios: ${usuarios.length}`;

  usuarios.forEach((usuario) => {
    const tarjeta = crearTarjetaUsuario(usuario);
    contenedorUsuarios.appendChild(tarjeta);
  });
}

// READ (GET): obtiene todos los usuarios o uno por su URL
async function obtenerUsuarios(endpoint = URL_BASE) {
  mostrarMensaje("Cargando usuarios...", "normal");

  try {
    const respuesta = await fetch(endpoint);

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const datos = await respuesta.json();
    listaUsuarios = Array.isArray(datos) ? datos : [datos];

    renderizarUsuarios(listaUsuarios);
    mostrarMensaje("Usuarios cargados correctamente.", "exito");
  } catch (error) {
    console.error("Error en GET:", error);
    contenedorUsuarios.innerHTML = "";
    totalUsuariosElemento.textContent = "Total de usuarios: 0";
    mostrarMensaje("No se pudieron cargar los usuarios. Revisa la conexión o el ID.", "error");
  }
}

// CREATE (POST): envía un nuevo usuario a la API
async function crearUsuario(nuevoUsuario) {
  mostrarMensaje("Creando usuario...", "normal");

  try {
    const respuesta = await fetch(URL_BASE, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(nuevoUsuario)
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP en POST: ${respuesta.status}`);
    }

    const creadoEnApi = await respuesta.json();

    // Asignamos un ID visible en la interfaz para no repetir si creas varios seguidos
    const nuevoId = listaUsuarios.length > 0
      ? Math.max(...listaUsuarios.map((u) => Number(u.id) || 0)) + 1
      : (creadoEnApi.id || 1);

    const usuarioCreado = {
      ...nuevoUsuario,
      id: nuevoId
    };

    listaUsuarios.push(usuarioCreado);
    renderizarUsuarios(listaUsuarios);
    resetearFormulario();
    mostrarMensaje(`Usuario "${usuarioCreado.name}" creado (POST).`, "exito");
  } catch (error) {
    console.error("Error en POST:", error);
    mostrarMensaje("Ocurrió un error al crear el usuario.", "error");
  }
}

// UPDATE (PATCH): envía los cambios de un usuario existente a la API
async function actualizarUsuario(id, datosActualizados) {
  mostrarMensaje(`Actualizando usuario #${id}...`, "normal");

  try {
    const respuesta = await fetch(`${URL_BASE}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(datosActualizados)
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP en PATCH: ${respuesta.status}`);
    }

    await respuesta.json();

    // Actualizamos el registro en nuestro arreglo local para verlo reflejado al instante
    listaUsuarios = listaUsuarios.map((usuario) => {
      if (String(usuario.id) === String(id)) {
        return {
          ...usuario,
          name: datosActualizados.name,
          username: datosActualizados.username,
          email: datosActualizados.email,
          phone: datosActualizados.phone,
          website: datosActualizados.website,
          address: {
            ...usuario.address,
            city: datosActualizados.address.city
          }
        };
      }
      return usuario;
    });

    renderizarUsuarios(listaUsuarios);
    resetearFormulario();
    mostrarMensaje(`Usuario #${id} actualizado (PATCH).`, "exito");
  } catch (error) {
    console.error("Error en PATCH:", error);
    mostrarMensaje("Ocurrió un error al actualizar el usuario.", "error");
  }
}

// DELETE (DELETE): elimina un usuario por su ID en la API y en la vista
async function eliminarUsuario(id) {
  mostrarMensaje(`Eliminando usuario #${id}...`, "normal");

  try {
    const respuesta = await fetch(`${URL_BASE}/${id}`, {
      method: "DELETE"
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP en DELETE: ${respuesta.status}`);
    }

    listaUsuarios = listaUsuarios.filter((usuario) => String(usuario.id) !== String(id));
    renderizarUsuarios(listaUsuarios);
    mostrarMensaje(`Usuario #${id} eliminado (DELETE).`, "exito");
  } catch (error) {
    console.error("Error en DELETE:", error);
    mostrarMensaje("Ocurrió un error al eliminar el usuario.", "error");
  }
}

// Buscar usuario por ID
function buscarUsuarioPorId() {
  const id = inputIdBuscar.value.trim();

  if (!id) {
    mostrarMensaje("Por favor, ingresa un ID para buscar.", "error");
    return;
  }

  obtenerUsuarios(`${URL_BASE}/${id}`);
}

// Limpiar pantalla y reiniciar estado
function limpiarResultados() {
  listaUsuarios = [];
  contenedorUsuarios.innerHTML = "";
  totalUsuariosElemento.textContent = "Total de usuarios: 0";
  inputIdBuscar.value = "";
  resetearFormulario();
  mostrarMensaje("Resultados limpiados.", "normal");
}

// Al enviar el formulario: si hay idEdicion actualiza (PATCH), si no crea (POST)
formUsuario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // Evita que la página se recargue sola al enviar el form

  const datos = obtenerDatosFormulario();
  const idEdicion = inputIdEdicion.value;

  if (idEdicion) {
    actualizarUsuario(idEdicion, datos);
  } else {
    crearUsuario(datos);
  }
});

// Eventos de botones
btnCargar.addEventListener("click", () => {
  obtenerUsuarios(URL_BASE);
});

btnBuscar.addEventListener("click", buscarUsuarioPorId);

inputIdBuscar.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    buscarUsuarioPorId();
  }
});

btnLimpiar.addEventListener("click", limpiarResultados);

btnCancelar.addEventListener("click", () => {
  resetearFormulario();
  mostrarMensaje("Edición cancelada.", "normal");
});