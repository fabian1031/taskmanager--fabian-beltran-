// Contadores iniciales
let totalDeTareas = 0;
let tareasCompletadas = 0;

// Variables de los elementos del HTML
const cuadroTexto = document.getElementById("ingresarTarea");
const menuCategorias = document.getElementById("categoriaTareas");
const cuadroOtraCategoria = document.getElementById("otraCategoria");
const espacioLista = document.getElementById("listaTareas");
const avisoError = document.getElementById("mensajeError");
const textoHechas = document.getElementById("contadorHechas");
const textoTotales = document.getElementById("contadorTotales");
const botonBorrarTodo = document.getElementById("botonLimpiarCompletadas");

// Mostrar o ocultar el cuadro de "otra categoría"
menuCategorias.onchange = function () {
  if (menuCategorias.value === "otra") {
    cuadroOtraCategoria.classList.remove("oculto");
  } else {
    cuadroOtraCategoria.classList.add("oculto");
  }
};

// Actualizar los nimeros en el HTML
function refrescarContadores() {
  textoHechas.textContent = tareasCompletadas;
  textoTotales.textContent = totalDeTareas;
}

// Funcion para añadir una tarea
function agregarTarea() {
  const contenidoTarea = cuadroTexto.value.trim();
  let categoriaSeleccionada = menuCategorias.value;

  // Si está vacio, mostramos error y paramos
  if (contenidoTarea === "") {
    avisoError.classList.remove("oculto");
    return;
  }
  avisoError.classList.add("oculto");

  // Definir nombre de la categoria
  if (categoriaSeleccionada === "otra") {
  categoriaSeleccionada = cuadroOtraCategoria.value.trim();
  
  if (categoriaSeleccionada === "") {
    categoriaSeleccionada = "Otra";
  }
}
if (categoriaSeleccionada === "") {
  categoriaSeleccionada = "General";
}


  // Crear el elemento de la lista (li)
  const elementoTarea = document.createElement("li");
  elementoTarea.classList.add("tarea-item"); 

  elementoTarea.innerHTML = `
    <span><strong>${categoriaSeleccionada}:</strong> ${contenidoTarea}</span>
    <br>
    <button class="btn-hecha">Hecha</button>
    <button class="btn-urgente">Urgente</button>
    <button class="btn-eliminar">Eliminar</button>
  `;

  // Boton marcar como terminada
  elementoTarea.querySelector(".btn-hecha").onclick = function () {
    elementoTarea.classList.toggle("terminada");
    
    if (elementoTarea.classList.contains("terminada")) {
      tareasCompletadas++;
    } else {
      tareasCompletadas--;
    }
    refrescarContadores();
  };

  // Boton Urgente
  elementoTarea.querySelector(".btn-urgente").onclick = function () {
    elementoTarea.classList.toggle("es-urgente");
  };

  // Boton Eliminar individual
  elementoTarea.querySelector(".btn-eliminar").onclick = function () {
    const seguro = confirm("¿Quieres eliminar esta tarea?");
    if (seguro == true) {
      if (elementoTarea.classList.contains("terminada")) {
        tareasCompletadas = tareasCompletadas - 1;
      }
      totalDeTareas = totalDeTareas - 1;
      elementoTarea.remove();
      refrescarContadores();
    }
  };

  // Agregar a la lista y limpiar
  espacioLista.appendChild(elementoTarea);
  totalDeTareas = totalDeTareas + 1;
  refrescarContadores();

  cuadroTexto.value = "";
  cuadroOtraCategoria.value = "";
  cuadroOtraCategoria.classList.add("oculto");
}

// Borrar todas las hechas
botonBorrarTodo.onclick = function () {
  const tareasHechas = document.querySelectorAll(".terminada");
  
  if (tareasHechas.length > 0) {
    const respuesta = confirm("¿borrar todas las completadas?");
    if (respuesta == true) {
      for (let tarea of tareasHechas) {
        tarea.remove();
        totalDeTareas = totalDeTareas - 1;
        tareasCompletadas = tareasCompletadas - 1;
      }
      refrescarContadores();
    }
  }
};