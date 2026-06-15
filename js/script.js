let tareas = [];

const txtTarea = document.getElementById("txtTarea");
const priodidad = document.getElementById("prioridad");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");
const contador = document.getElementById("contador");

btnAgregar.addEventListener("click", agregarTarea);

function agregarTarea(){
    const nombreTarea = txtTarea.value.trim();
    const priodidadTarea = prioridad.value;
}
Swal.fire({
    icon: "warning",
    title: "Campos incompletos",
    text: "Debes escribir una tarea y seleccionar una prioridad.",
    confirmButtonText: 'Aceptar'
});

if (nombreTarea == "" || priodidadTarea ==""){
    Swal.fire({
        icon: "Warning",
        title: "camopos incompletos",
        text: "debes escribir una tarea y seleccionar una prioridad",
        confirmButtonText: 'Aceptar'

    });
    return;
}
const tarea = {
    nombre: nombreTarea,
    prioridad: priodidadTarea,
};
tareas.push(tarea);
mostrarTareas();
limpiarFormulario();

Swal.fire({
    icon: "success",
    title: "Tarea agregada",
    text: "La tarea se agregó correctamente.",
    confirmButtonText: "Aceptar"
});

function mostrarTareas(){
    listaTareas.innerHTML="";
}
