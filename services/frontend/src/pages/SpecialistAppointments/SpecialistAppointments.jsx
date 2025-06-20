import { useCallback, useState } from "react";
import styles from "./SpecialistAppointments.module.css";
import {
  fetchAppointmentsForLoggedInSpecialist,
  confirmAppointment,
  cancelAppointmentAsSpecialist,
} from "../../util/ApiCalls";
import { useFetch } from "../../hooks/useFetch";

export default function SpecialistAppointments() {
  const fetchAppointments = useCallback(() => fetchAppointmentsForLoggedInSpecialist(), []);
  const [isFetching, error, appointments] = useFetch(fetchAppointments, []);

  const [selectedDate, setSelectedDate] = useState(() => {
    return localStorage.getItem("selectedDate") || new Date().toISOString().slice(0, 10);
  });

  const [searchQuery, setSearchQuery] = useState("");

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
    localStorage.setItem("selectedDate", e.target.value);
  };

  const handleConfirm = async (appointmentId) => {
    try {
      await confirmAppointment(appointmentId);
      alert("Wizyta potwierdzona");
      window.location.reload();
    } catch (err) {
      alert("Błąd: " + err.message);
    }
  };

  const handleCancel = async (appointmentId) => {
    try {
      await cancelAppointmentAsSpecialist(appointmentId);
      alert("Wizyta anulowana");
      window.location.reload();
    } catch (err) {
      alert("Błąd: " + err.message);
    }
  };

  if (isFetching) return <p className={styles.loading}>Ładowanie wizyt...</p>;
  if (error) return <p className={styles.error}>Błąd: {error}</p>;

//   if (!appointments || appointments.length === 0) {
//     return <p className={styles.error}>Brak wizyt do wyświetlenia</p>;
//   }

  const filteredAppointments = appointments.filter((appt) => {
    const matchesClient = appt.client.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDate = appt.date === selectedDate;
    return matchesClient && matchesDate;
  });

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        {filteredAppointments.length === 0 ? (
          <p className={styles.error}>Brak wizyt do wyświetlenia</p>
        ) : (
          filteredAppointments.map((appt) => {
            const isActionDisabled = appt.status !== "pending" || "not confirmed" || "not_confirmed";

            return (
              <div key={appt.id} className={styles.tile}>
                <div className={styles.left}>
                  <div className={styles.title}>{appt.service}</div>
                  <p className={styles.infoRow}>
                    <span className={styles.label}>Klient:</span> {appt.client}
                  </p>
                  <p className={styles.infoRow}>
                    <span className={styles.label}>Data:</span> {appt.date}
                  </p>
                  <p className={styles.infoRow}>
                    <span className={styles.label}>Zaliczka:</span> {appt.deposit_status}
                  </p>
                  <p className={styles.infoRow}>
                    <span className={styles.label}>Godzina:</span> {appt.start_hour} - {appt.end_hour}
                  </p>
                  <p className={styles.infoRow}>
                    <span className={styles.status}>Status:</span> {appt.status}
                  </p>
                </div>
                <div className={styles.actions}>
                  <button
                    className={`${styles.button} ${styles.confirm}`}
                    onClick={() => handleConfirm(appt.id)}
                    disabled={isActionDisabled}
                  >
                    Potwierdź
                  </button>
                  <button
                    className={`${styles.button} ${styles.cancel}`}
                    onClick={() => handleCancel(appt.id)}
                    // disabled={isActionDisabled}
                  >
                    Anuluj
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
      <div className={styles.panel}>
        <label>
          <span>Data:</span>
          <input
            type="date"
            value={selectedDate}
            onChange={handleDateChange}
            className={styles.datePicker}
          />
        </label>
        <label>
          <span>Wyszukaj klienta:</span>
          <input
            type="text"
            placeholder="Imię klienta"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </label>
      </div>
    </div>
  );
}
