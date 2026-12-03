const bienvenida = document.querySelector("#bienvenida");
const cerrarSesion = document.querySelector("#cerrarSesion");
const formRegistroDatos = document.querySelector("#formRegistroDatos");
const mensajeError = document.querySelector("#mensajeError");
const listaRegistros = document.querySelector("#listaRegistros");

const CLAVE_REGISTROS = "registrosFormulario15";

const etiquetasCampos = {
  placa: "Placa",
  marca: "Marca",
  modelo: "Modelo",
  anio: "Año",
  color: "Color",
  conductor: "Conductor",
  documento: "Documento",
  telefono: "Teléfono",
  origen: "Ciudad de origen",
  destino: "Ciudad de destino",
  fechaSalida: "Fecha de salida",
  horaSalida: "Hora de salida",
  tipoCarga: "Tipo de carga",
  pesoKg: "Peso (kg)",
  observaciones: "Observaciones"
};

// Obtener usuario activo
const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));

// Verificar sesión
if (!usuario) {
  window.location.href = "index.html";
} else {
  bienvenida.textContent = usuario.nombre;
}

// Cerrar sesión
cerrarSesion.addEventListener("click", function () {
  localStorage.removeItem("usuarioActivo");
  window.location.href = "index.html";
});

// Obtener registros guardados en localStorage
function obtenerRegistros() {
  return JSON.parse(localStorage.getItem(CLAVE_REGISTROS)) || [];
}

// Mostrar registros en pantalla
function renderizarRegistros() {
  const registros = obtenerRegistros();

  if (registros.length === 0) {
    listaRegistros.innerHTML = "<p>No hay registros guardados todavía.</p>";
    return;
  }

  listaRegistros.innerHTML = registros
    .map(function (registro, index) {
      const items = Object.entries(registro)
        .map(function ([clave, valor]) {
          const etiqueta = etiquetasCampos[clave] || clave;
          return `<li><strong>${etiqueta}:</strong> ${valor}</li>`;
        })
        .join("");

      return `
        <div class="tarjeta-registro">
          <h4>Registro #${index + 1}</h4>
          <ul>${items}</ul>
        </div>
      `;
    })
    .join("");
}

// Validar con FormData, guardar en localStorage y actualizar vista
formRegistroDatos.addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = new FormData(formRegistroDatos);
  const nuevoRegistro = {};
  let hayCamposVacios = false;

  for (const [campo, valor] of formData.entries()) {
    const valorLimpio = String(valor).trim();
    if (valorLimpio === "") {
      hayCamposVacios = true;
    }
    nuevoRegistro[campo] = valorLimpio;
  }

  if (hayCamposVacios) {
    mensajeError.textContent = "Todos los campos son obligatorios. No deje campos vacíos.";
    return;
  }

  mensajeError.textContent = "";

  const registros = obtenerRegistros();
  registros.push(nuevoRegistro);
  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros));

  formRegistroDatos.reset();
  renderizarRegistros();
});

renderizarRegistros();
