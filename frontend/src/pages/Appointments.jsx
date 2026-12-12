
import { useEffect, useState } from "react";

import {
  getAppointments,
  addAppointment,
  updateAppointment,
  deleteAppointment
} from "../services/appointmentApi";

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [doctorName, setDoctorName] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [reason, setReason] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [appointmentMessage, setAppointmentMessage] = useState("");

  useEffect(() => {
    loadAppointments();
  }, []);

  async function loadAppointments() {
    try {
      const data = await getAppointments();
      setAppointments(data);
    } catch (error) {
      setAppointmentMessage(error.message);
    }
  }

  async function handleAppointmentSubmit(event) {
    event.preventDefault();
    setAppointmentMessage("");

    const appointmentData = {
      doctorName,
      appointmentDate,
      appointmentTime,
      reason
    };

    try {
      if (editingId) {
        await updateAppointment(editingId, appointmentData);
        setAppointmentMessage("Appointment updated successfully!");
      } else {
        await addAppointment(appointmentData);
        setAppointmentMessage("Appointment added successfully!");
      }

      setDoctorName("");
      setAppointmentDate("");
      setAppointmentTime("");
      setReason("");
      setEditingId(null);

      loadAppointments();
    } catch (error) {
      setAppointmentMessage(error.message);
    }
  }

  function handleEditAppointment(appointment) {
    setDoctorName(appointment.doctorName);
    setAppointmentDate(
      appointment.appointmentDate.slice(0, 10)
    );
    setAppointmentTime(appointment.appointmentTime);
    setReason(appointment.reason);
    setEditingId(appointment._id);

    setAppointmentMessage("Editing appointment...");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDeleteAppointment(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this appointment?"
    );

    if (!confirmDelete) return;

    try {
      await deleteAppointment(id);
      setAppointmentMessage("Appointment deleted successfully!");
      loadAppointments();
    } catch (error) {
      setAppointmentMessage(error.message);
    }
  }

  return (
    <div className="app">
      <section className="card">
        <h2>Doctor Appointment Tracker</h2>
        <p>Add and manage your doctor appointments.</p>

        <form onSubmit={handleAppointmentSubmit}>
          <label htmlFor="doctorName">Doctor Name</label>
          <input
            id="doctorName"
            type="text"
            placeholder="Enter doctor name"
            value={doctorName}
            onChange={(event) => setDoctorName(event.target.value)}
            required
          />

          <label htmlFor="appointmentDate">Appointment Date</label>
          <input
            id="appointmentDate"
            type="date"
            value={appointmentDate}
            min={new Date().toISOString().slice(0, 10)}
            onChange={(event) => setAppointmentDate(event.target.value)}
            required
          />

          <label htmlFor="appointmentTime">Appointment Time</label>
          <input
            id="appointmentTime"
            type="time"
            value={appointmentTime}
            onChange={(event) => setAppointmentTime(event.target.value)}
            required
          />

          <label htmlFor="reason">Reason for Visit</label>
          <input
            id="reason"
            type="text"
            placeholder="Enter reason for visit"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            required
          />

          <button type="submit">
            {editingId ? "Update Appointment" : "Add Appointment"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setDoctorName("");
                setAppointmentDate("");
                setAppointmentTime("");
                setReason("");
                setAppointmentMessage("");
              }}
            >
              Cancel Editing
            </button>
          )}
        </form>

        {appointmentMessage && (
          <p className="message">{appointmentMessage}</p>
        )}
      </section>

      <section className="card">
        <h2>Your Appointments</h2>

        {appointments.length === 0 ? (
          <p>No appointments added yet.</p>
        ) : (
          appointments.map((appointment) => (
            <div className="appointment-item" key={appointment._id}>
              <h3>{appointment.doctorName}</h3>

              <p>
                <strong>Date:</strong>{" "}
                {new Date(appointment.appointmentDate).toLocaleDateString("en-IN")}
              </p>

              <p>
                <strong>Time:</strong> {appointment.appointmentTime}
              </p>

              <p>
                <strong>Reason:</strong> {appointment.reason}
              </p>

              <div className="appointment-buttons">
                <button
                  type="button"
                  onClick={() => handleEditAppointment(appointment)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDeleteAppointment(appointment._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default Appointments;
