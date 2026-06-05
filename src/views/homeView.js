import Sidebar from "@/components/Sidebar";
import { getSession } from "@/utils";
import { homeController } from "@/controllers/home.controller";

export default function homeView() {
  const user = getSession();

  setTimeout(() => {
    homeController();
  });

  return `
    <div class="flex">
      ${Sidebar()}

      <main class="flex-1 p-6 bg-slate-100 min-h-screen">
        <div class="mb-6">
          <h1 class="text-2xl font-bold">Bienvenido ${user?.name}</h1>
          <p class="text-slate-600">Rol: ${user?.role}</p>
        </div>

        <section class="bg-white p-5 rounded-lg shadow">
          <div class="flex justify-between items-center mb-4">
            <h2 class="font-bold text-xl">Reservas</h2>
            <div class="flex gap-2 items-center">
              <span class="text-sm text-slate-500">
                ${user?.role === "admin" ? "Todas las reservas" : "Tus reservas"}
              </span>
              <button id="toggleFormBtn" class="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition text-sm">
                + Añadir Reserva
              </button>
            </div>
          </div>

          <!-- Formulario oculto para crear reserva -->
          <div id="formContainer" class="hidden bg-slate-50 p-4 rounded-lg mb-4 border border-green-200">
            <h3 id="formTitle" class="font-bold text-lg mb-4">Nueva Reserva</h3>
            <input type="hidden" id="reservationId" value="">
            <div class="grid gap-3">
              <input id="workspace" type="text" placeholder="Espacio de trabajo" class="border p-2 rounded">
              <select id="assignedUser" class="border p-2 rounded">
                <option value="">Select assigned user</option>
              </select>
              <input id="date" type="date" class="border p-2 rounded">
              <div class="grid grid-cols-2 gap-2">
                <input id="startHour" type="time" class="border p-2 rounded" placeholder="Hora inicio">
                <input id="endHour" type="time" class="border p-2 rounded" placeholder="Hora fin">
              </div>
              <textarea id="reason" placeholder="Motivo" class="border p-2 rounded"></textarea>
              <div class="flex gap-2">
                <button id="createReservationBtn" class="flex-1 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">Crear</button>
                <button id="cancelFormBtn" class="flex-1 bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition">Cancelar</button>
              </div>
            </div>
          </div>

          <div id="reservationsContainer" class="grid gap-4 md:grid-cols-2">
            <div class="w-full text-center py-8 col-span-2">
              <p class="text-emerald-800">Cargando reservas...</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  `;
}