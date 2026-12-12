
const API_URL = "http://localhost:5000/api/appointments";

// Get all appointments
export async function getAppointments() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Could not load appointments");
  }

  return response.json();
}

// Add appointment
export async function addAppointment(appointment) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(appointment)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not add appointment");
  }

  return data;
}

// Update appointment
export async function updateAppointment(id, appointment) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(appointment)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not update appointment");
  }

  return data;
}

// Delete appointment
export async function deleteAppointment(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Could not delete appointment");
  }

  return data;
}
