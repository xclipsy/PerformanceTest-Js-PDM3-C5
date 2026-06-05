import ReservationCard from "@components/ReservationCard";
import { getReservations, createReservations, updateReservation, deleteReservation } from "@services/reservation.service";
import { getSession } from "@/utils";
import { http } from "@/api/http";

export const homeController = async () => {
  const container = document.querySelector("#reservationsContainer");
  const user = getSession();

  try {
    const reservations = await getReservations();
    const users = await http.get("/users");
    const userMap = users.reduce((map, u) => {
      map[u.id] = u.name || u.email;
      return map;
    }, {});
    const filteredReservations =
      user.role === "admin"
        ? reservations
        : reservations.filter((reservation) => reservation.userId === user.id);
    const reservationsWithNames = filteredReservations.map((reservation) => ({
      ...reservation,
      assignedUserName: userMap[reservation.userId] || reservation.userId,
    }));

    container.innerHTML = reservationsWithNames?.length
      ? reservationsWithNames
          .map((reservation) => ReservationCard(reservation))
          .join("")
      : `
        <div class="w-full text-center py-8 col-span-2">
          <p class="text-slate-500 mb-4">
            No hay reservas disponibles
          </p>
          <button id="createEmptyBtn" class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
            + Crear Nueva Reserva
          </button>
        </div>
      `;

      const assignedUserSelect = document.querySelector("#assignedUser");
      if (assignedUserSelect) {
        assignedUserSelect.innerHTML = users
          .map(
            (u) => `<option value="${u.id}" ${u.id === user.id ? "selected" : ""}>${u.name || u.email}</option>`
          )
          .join("");
        if (user.role !== "admin") {
          assignedUserSelect.disabled = true;
        }
      }

    container.onclick = async (e) => {
      if (e.target.matches("#createEmptyBtn")) {
        const toggleBtn = document.querySelector("#toggleFormBtn");
        if (toggleBtn) {
          toggleBtn.click();
          document.querySelector("#workspace")?.focus();
        }
        return;
      }

      const reservationId = e.target.closest("[data-id]")?.dataset.id;
      if (!reservationId) return;
      
      if (e.target.matches(".edit-btn")) {
        const reservation = reservations.find((item) => String(item.id) === String(reservationId));
        if (reservation) {
          openForm(reservation);
        }
        return;
      }

      if (e.target.matches(".cancel-btn")) {
        if (confirm("¿Deseas cancelar esta reserva?")) {
          await updateReservation(reservationId, { status: "cancelled" });
          await homeController();
        }
        return;
      }

      if (e.target.matches(".delete-btn")) {
        if (confirm("¿Estás seguro de que deseas eliminar esta reserva?")) {
          await deleteReservation(reservationId);
          await homeController();
        }
        return;
      }

      if (e.target.matches(".approve-btn")) {
        await updateReservation(reservationId, { status: "approved" });
        await homeController();
        return;
      }

      if (e.target.matches(".reject-btn")) {
        await updateReservation(reservationId, { status: "rejected" });
        await homeController();
        return;
      }
    };

    // Event listener para crear nueva reserva
    const toggleFormBtn = document.querySelector("#toggleFormBtn");
    const formContainer = document.querySelector("#formContainer");
    const cancelFormBtn = document.querySelector("#cancelFormBtn");

    if (toggleFormBtn && formContainer) {
      toggleFormBtn.onclick = () => {
        formContainer.classList.toggle("hidden");
      };
    }

    if (cancelFormBtn && formContainer) {
      cancelFormBtn.onclick = () => {
        formContainer.classList.add("hidden");
        document.querySelector("#workspace").value = "";
        document.querySelector("#date").value = "";
        document.querySelector("#startHour").value = "";
        document.querySelector("#endHour").value = "";
        document.querySelector("#reason").value = "";
      };
    }

    const createBtn = document.querySelector("#createReservationBtn");
    if (createBtn) {
      createBtn.onclick = async () => {
        const workspace = document.querySelector("#workspace")?.value.trim();
        const date = document.querySelector("#date")?.value;
        const startHour = document.querySelector("#startHour")?.value;
        const endHour = document.querySelector("#endHour")?.value;
        const reason = document.querySelector("#reason")?.value.trim();
        const reservationId = document.querySelector("#reservationId")?.value;
        const assignedUserId = document.querySelector("#assignedUser")?.value || user.id;

        if (!workspace || !date || !startHour || !endHour || !reason) {
          alert("Por favor completa todos los campos");
          return;
        }

        if (startHour >= endHour) {
          alert("La hora de inicio debe ser anterior a la hora de fin");
          return;
        }

        try {
          const existingReservations = await getReservations();
          const isDuplicate = existingReservations.some((reservation) => {
            if (String(reservation.id) === String(reservationId)) return false;
            if (reservation.workspace !== workspace) return false;
            if (reservation.date !== date) return false;

            const existingStart = reservation.startHour;
            const existingEnd = reservation.endHour;
            return startHour < existingEnd && endHour > existingStart;
          });

          if (isDuplicate) {
            alert("Ya existe una reserva para ese espacio y horario.");
            return;
          }

          const data = {
            workspace,
            date,
            startHour,
            endHour,
            reason,
          };

          let result;
          if (reservationId) {
            result = await updateReservation(reservationId, {
              ...data,
              userId: assignedUserId,
            });
            alert("Reserva actualizada exitosamente");
          } else {
            result = await createReservations({
              ...data,
              status: "pending",
              userId: assignedUserId,
            });
            alert("Reserva creada exitosamente");
          }

          console.log("Reserva guardada:", result);

          document.querySelector("#workspace").value = "";
          document.querySelector("#date").value = "";
          document.querySelector("#startHour").value = "";
          document.querySelector("#endHour").value = "";
          document.querySelector("#reason").value = "";
          document.querySelector("#reservationId").value = "";
          document.querySelector("#formTitle").textContent = "Nueva Reserva";

          if (formContainer) {
            formContainer.classList.add("hidden");
          }

          await homeController();
        } catch (error) {
          console.error("Error al guardar reserva:", error);
          alert("Error al guardar la reserva: " + (error.message || "Intenta de nuevo"));
        }
      };
    }

    const openForm = (reservation = null) => {
      if (!formContainer) return;
      formContainer.classList.remove("hidden");
      if (reservation) {
        document.querySelector("#workspace").value = reservation.workspace;
        document.querySelector("#date").value = reservation.date;
        document.querySelector("#startHour").value = reservation.startHour;
        document.querySelector("#endHour").value = reservation.endHour;
        document.querySelector("#reason").value = reservation.reason;
        document.querySelector("#assignedUser").value = reservation.userId;
        document.querySelector("#reservationId").value = reservation.id;
        document.querySelector("#formTitle").textContent = "Editar Reserva";
      } else {
        document.querySelector("#workspace").value = "";
        document.querySelector("#date").value = "";
        document.querySelector("#startHour").value = "";
        document.querySelector("#endHour").value = "";
        document.querySelector("#reason").value = "";
        document.querySelector("#reservationId").value = "";
        document.querySelector("#formTitle").textContent = "Nueva Reserva";
      }
    };

  } catch (error) {
    console.error("Error al cargar las reservas:", error);
    container.innerHTML = `
      <div class="w-full text-center py-8 col-span-2">
        <p class="text-red-500">
          Error al cargar las reservas. Por favor, inténtalo de nuevo más tarde.
        </p>
      </div>
    `;  
  }
};