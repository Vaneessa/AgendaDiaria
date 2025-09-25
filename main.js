let tareas = JSON.parse(localStorage.getItem("tareas")) || [];
let tareaId = tareas.length > 0 ? Math.max(...tareas.map(t => t.id)) + 1 : 0;

// Guardar en localStorage
const guardarTareas = () => {
  localStorage.setItem("tareas", JSON.stringify(tareas));
};

// Agregar tarea
const agregarTarea = (text, date) => {
  if (text.trim() === "") {
    alert("La tarea no puede estar vacía");
    return;
  }
  if (!date) {
    alert("Debes seleccionar una fecha");
    return;
  }

  const tarea = {
    id: tareaId++,
    text,
    completed: false,
    date // guardamos como string "YYYY-MM-DD"
  };

  tareas.push(tarea);
  guardarTareas();
  renderizarTareas();
};

// Eliminar tarea con confirmación
const eliminarTarea = id => {
  const idNumero = parseInt(id);
  if (confirm("¿Seguro que quieres eliminar esta tarea?")) {
    tareas = tareas.filter(tarea => tarea.id !== idNumero);
    guardarTareas();
    renderizarTareas();
  }
};

// Completar tarea
const alternarTarea = id => {
  // Convertir a número por si viene como string
  const idNumero = parseInt(id);
  const tarea = tareas.find(tarea => tarea.id === idNumero);
  if (tarea) {
    tarea.completed = !tarea.completed;
    guardarTareas();
    renderizarTareas();
  }
};

// Editar tarea
const editarTarea = id => {
  const idNumero = parseInt(id);
  const tarea = tareas.find(tarea => tarea.id === idNumero);
  if (tarea) {
    const newText = prompt("Editar tarea:", tarea.text);
    if (newText && newText.trim() !== "") {
      tarea.text = newText.trim();
      guardarTareas();
      renderizarTareas();
    }
  }
};

// Renderizar lista de tareas agrupadas por fecha
const renderizarTareas = () => {
  const listaTareas = document.getElementById("listaTareas");
  listaTareas.innerHTML = "";

  if (tareas.length === 0) {
    listaTareas.innerHTML = `<p class="text-center text-muted">No hay tareas aún</p>`;
    return;
  }

  // Ordenar por fecha
  const tareasOrdenadas = [...tareas].sort((a, b) => a.date.localeCompare(b.date));

  // Agrupar por fecha
  const agrupadas = {};
  tareasOrdenadas.forEach(tarea => {
    if (!agrupadas[tarea.date]) agrupadas[tarea.date] = [];
    agrupadas[tarea.date].push(tarea);
  });

  // Pintar cada grupo
  Object.entries(agrupadas).forEach(([date, tareasDelDia]) => {
    const card = document.createElement("div");
    card.className = "card mb-3 shadow-sm";

    const cardHeader = document.createElement("div");
    cardHeader.className = "card-header fw-bold";

    // Convertimos la fecha en formato claro
    const formattedDate = new Date(date + "T00:00:00").toLocaleDateString("es-AR", {
      weekday: "long",
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

    cardHeader.textContent = `📅 ${formattedDate}`;
    card.appendChild(cardHeader);

    const listGroup = document.createElement("ul");
    listGroup.className = "list-group list-group-flush";

    tareasDelDia.forEach(tarea => {
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `
        <span class="${tarea.completed ? "completed" : ""}">${tarea.text}</span>
        <div>
          <button class="btn btn-warning btn-sm me-2" onclick="editarTarea(${tarea.id})">✏️</button>
          <button class="btn btn-success btn-sm me-2" onclick="alternarTarea(${tarea.id})">✔</button>
          <button class="btn btn-danger btn-sm" onclick="eliminarTarea(${tarea.id})">🗑</button>
        </div>
      `;
      listGroup.appendChild(li);
    });

    card.appendChild(listGroup);
    listaTareas.appendChild(card);
  });
};

// Capturar evento submit del formulario
document.getElementById("formularioTarea").addEventListener("submit", e => {
  e.preventDefault();
  const input = document.getElementById("inputTarea");
  const date = document.getElementById("fechaTarea");
  agregarTarea(input.value, date.value);
  input.value = "";
  date.value = "";
});

// Render inicial al cargar la página
renderizarTareas();
