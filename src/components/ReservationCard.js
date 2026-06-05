import { getSession, isAdmin } from "../utils";

export default function ReservationCard(reservation) {
  const { workspace, date, startHour, endHour, reason, status, id, userId, assignedUserName } = reservation;
  const user = getSession();

  const statusColors = {
      pending: "bg-yellow-200 text-yellow-800",
      approved: "bg-green-200 text-green-800",
      rejected: "bg-red-200 text-red-800",
      cancelled: "bg-gray-200 text-gray-800",
    };

  const statusLabels = {
    pending: "Pendiente",
    approved: "Aprobada",
    rejected: "Rechazada",
    cancelled: "Cancelada",
  };
  
  const statusClass = statusColors[status] || "bg-gray-200 text-gray-800";
  const statusLabel = statusLabels[status] || "Desconocido";

  const isOwner = user?.role === "user" && status === "pending";
  const edittingAllowed = isAdmin() || isOwner;
  const deleteAllowed = isAdmin();
  const approvedAllowed = isAdmin() && status === "pending";
  const rejectedAllowed = isAdmin() && status === "pending";
  const cancelAllowed =
    (user?.id === userId && (status === "pending" || status === "approved")) ||
    isAdmin();

  return `
    <article
      class="bg-white border border-slate-200 rounded-lg p-4 shadow-sm flex flex-col gap-4"
      data-id="${id}"
    >
      <div class="flex justify-between items-start">
        <h3 class="font-bold text-lg text-slate-800">${workspace}</h3>
        <span class="text-xs px-2 py-1 rounded-full font-medium ${statusClass}">
          ${statusLabel}
        </span>
      </div>

      <div class="space-y-2 text-sm">
        ${user?.role === "admin" ? `<p><span class="font-semibold">Usuario:</span> ${assignedUserName || userId}</p>` : ``}
        <p><span class="font-semibold">Fecha:</span> ${date}</p>
        <p><span class="font-semibold">Horario:</span> ${startHour} - ${endHour}</p>
        <p><span class="font-semibold">Motivo:</span> ${reason}</p>
      </div>

      <div class="flex gap-2 flex-wrap mt-4">
        ${edittingAllowed ? `<button class="edit-btn bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded transition">Editar</button>` : ""}
        ${deleteAllowed ? `<button class="delete-btn bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition">Eliminar</button>` : ""}
        ${cancelAllowed ? `<button class="cancel-btn bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded transition">Cancelar</button>` : ""}
        ${approvedAllowed ? `<button class="approve-btn bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition">Aprobar</button>` : ""}
        ${rejectedAllowed ? `<button class="reject-btn bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition">Rechazar</button>` : ""}
      </div>
    </article>
  `;
}

export function ReservationCardSkeleton() {
  return `
    <article
      class="bg-white border border-slate-200 rounded-lg p-4 shadow-sm animate-pulse"
    >
      <div class="flex justify-between items-start">
        <div class="h-6 w-1/3 bg-gray-300 rounded"></div>
        <div class="h-4 w-1/4 bg-gray-300 rounded"></div>
      </div>
    </article>
  `;
}