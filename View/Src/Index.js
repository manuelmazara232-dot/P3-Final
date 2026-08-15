const API_URL = "/api/Libros"

const formLibro = document.getElementById("formLibro")
const libroId = document.getElementById("libroId")
const isbn = document.getElementById("isbn")
const titulo = document.getElementById("titulo")
const autorNombre = document.getElementById("autorNombre")
const autorApellido = document.getElementById("autorApellido")
const stock = document.getElementById("stock")
const precio = document.getElementById("precio")
const disponible = document.getElementById("disponible")
const cuerpoTabla = document.getElementById("cuerpoTabla")
const mensaje = document.getElementById("mensaje")
const tituloFormulario = document.getElementById("tituloFormulario")
const btnGuardar = document.getElementById("btnGuardar")
const btnCancelar = document.getElementById("btnCancelar")
const busqueda = document.getElementById("busqueda")
const btnBuscar = document.getElementById("btnBuscar")
const btnMostrarTodos = document.getElementById("btnMostrarTodos")

function mostrarMensaje(texto, esError) {
  mensaje.textContent = texto
  mensaje.className = esError ? "mensaje error" : "mensaje exito"
}

function limpiarFormulario() {
  formLibro.reset()
  libroId.value = ""
  tituloFormulario.textContent = "Agregar libro"
  btnGuardar.textContent = "Guardar"
  btnCancelar.classList.add("oculto")
}

function formatearFecha(fecha) {
  if (!fecha) return ""
  const d = new Date(fecha)
  return d.toLocaleDateString()
}

function renderizarLibros(libros) {
  cuerpoTabla.innerHTML = ""
  libros.forEach(function (libro) {
    const fila = document.createElement("tr")

    const celdaIsbn = document.createElement("td")
    celdaIsbn.textContent = libro.isbn
    fila.appendChild(celdaIsbn)

    const celdaTitulo = document.createElement("td")
    celdaTitulo.textContent = libro.titulo
    fila.appendChild(celdaTitulo)

    const celdaAutor = document.createElement("td")
    const nombreAutor = libro.autor && libro.autor.nombre ? libro.autor.nombre : ""
    const apellidoAutor = libro.autor && libro.autor.apellido ? libro.autor.apellido : ""
    celdaAutor.textContent = (nombreAutor + " " + apellidoAutor).trim()
    fila.appendChild(celdaAutor)

    const celdaStock = document.createElement("td")
    celdaStock.textContent = libro.stock
    fila.appendChild(celdaStock)

    const celdaPrecio = document.createElement("td")
    celdaPrecio.textContent = libro.precio
    fila.appendChild(celdaPrecio)

    const celdaDisponible = document.createElement("td")
    celdaDisponible.textContent = libro.disponible ? "Sí" : "No"
    fila.appendChild(celdaDisponible)

    const celdaFecha = document.createElement("td")
    celdaFecha.textContent = formatearFecha(libro.fechaRegistro)
    fila.appendChild(celdaFecha)

    const celdaAcciones = document.createElement("td")

    const btnEditar = document.createElement("button")
    btnEditar.textContent = "Editar"
    btnEditar.className = "btn-accion"
    btnEditar.addEventListener("click", function () {
      cargarLibroEnFormulario(libro)
    })
    celdaAcciones.appendChild(btnEditar)

    const btnEliminar = document.createElement("button")
    btnEliminar.textContent = "Eliminar"
    btnEliminar.className = "btn-accion btn-eliminar"
    btnEliminar.addEventListener("click", function () {
      eliminarLibro(libro._id)
    })
    celdaAcciones.appendChild(btnEliminar)

    fila.appendChild(celdaAcciones)
    cuerpoTabla.appendChild(fila)
  })
}

function cargarLibroEnFormulario(libro) {
  libroId.value = libro._id
  isbn.value = libro.isbn
  titulo.value = libro.titulo
  autorNombre.value = libro.autor && libro.autor.nombre ? libro.autor.nombre : ""
  autorApellido.value = libro.autor && libro.autor.apellido ? libro.autor.apellido : ""
  stock.value = libro.stock
  precio.value = libro.precio
  disponible.checked = !!libro.disponible
  tituloFormulario.textContent = "Editar libro"
  btnGuardar.textContent = "Actualizar"
  btnCancelar.classList.remove("oculto")
  window.scrollTo(0, 0)
}

async function obtenerLibros() {
  try {
    const respuesta = await fetch(API_URL + "/Get")
    if (!respuesta.ok) throw new Error("No se pudo obtener el listado de libros")
    const libros = await respuesta.json()
    renderizarLibros(libros)
  } catch (error) {
    mostrarMensaje(error.message, true)
  }
}

async function buscarLibros() {
  const texto = busqueda.value.trim()
  if (!texto) {
    obtenerLibros()
    return
  }
  try {
    const respuesta = await fetch(API_URL + "/Get/" + encodeURIComponent(texto))
    if (!respuesta.ok) throw new Error("No se pudo realizar la búsqueda")
    const libros = await respuesta.json()
    renderizarLibros(libros)
  } catch (error) {
    mostrarMensaje(error.message, true)
  }
}

async function guardarLibro(evento) {
  evento.preventDefault()

  const cuerpo = {
    isbn: isbn.value.trim(),
    titulo: titulo.value.trim(),
    autor: {
      nombre: autorNombre.value.trim(),
      apellido: autorApellido.value.trim()
    },
    stock: Number(stock.value),
    precio: Number(precio.value),
    disponible: disponible.checked
  }

  const esEdicion = libroId.value !== ""
  const url = esEdicion ? API_URL + "/Put/" + libroId.value : API_URL + "/Post"
  const metodo = esEdicion ? "PUT" : "POST"

  try {
    const respuesta = await fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cuerpo)
    })
    if (!respuesta.ok) {
      const detalle = await respuesta.json().catch(function () { return {} })
      throw new Error(detalle.detalles || detalle.error || "No se pudo guardar el libro")
    }
    mostrarMensaje(esEdicion ? "Libro actualizado correctamente" : "Libro agregado correctamente", false)
    limpiarFormulario()
    obtenerLibros()
  } catch (error) {
    mostrarMensaje(error.message, true)
  }
}

async function eliminarLibro(id) {
  const confirmado = confirm("¿Eliminar este libro?")
  if (!confirmado) return
  try {
    const respuesta = await fetch(API_URL + "/Delete/" + id, { method: "DELETE" })
    if (!respuesta.ok) throw new Error("No se pudo eliminar el libro")
    mostrarMensaje("Libro eliminado correctamente", false)
    obtenerLibros()
  } catch (error) {
    mostrarMensaje(error.message, true)
  }
}

formLibro.addEventListener("submit", guardarLibro)
btnCancelar.addEventListener("click", limpiarFormulario)
btnBuscar.addEventListener("click", buscarLibros)
btnMostrarTodos.addEventListener("click", function () {
  busqueda.value = ""
  obtenerLibros()
})

obtenerLibros()
