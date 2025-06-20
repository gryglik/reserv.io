import { useEffect, useState, useCallback } from "react";
import Timetable from "../../components/Timetable/Timetable";
import classes from "./BizTimetable.module.css";
import { fetchOwnerSalons, fetchAppointmentsForSalon } from "../../util/ApiCalls";
import { useFetch } from "../../hooks/useFetch";

function getWeekStart(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = (day === 0 ? -6 : 1) - day;
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + diff);
  return d;
}

function formatDate(date) {
  return date.toLocaleDateString("pl-PL", { day: "2-digit", month: "2-digit", year: "numeric" });
}

function parseBackendAppointments(data) {
  return data.map(appt => {
    const start_time = `${appt.date}T${appt.start_hour}`;
    const end_time = `${appt.date}T${appt.end_hour}`;
    return {
      id: appt.id,
      client_name: appt.client,
      specialist: appt.specialist,
      start_time,
      end_time,
      deposit_status: appt.deposit_status,
      status: appt.status,
      service: appt.service
    };
  });
}

export default function BizTimetable() {
  const [selectedSalonId, setSelectedSalonId] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [weekStart, setWeekStart] = useState(getWeekStart(new Date()));
  const [appointments, setAppointments] = useState([]);
  const [employees, setEmployees] = useState([]);

  const fetchSalons = useCallback(() => fetchOwnerSalons(), []);
  const [isFetching, error, salons] = useFetch(fetchSalons, []);

  useEffect(() => {
    if (selectedSalonId) {
      const selectedSalon = salons.find((s) => s.id === parseInt(selectedSalonId));
      const uniqueEmployees = selectedSalon?.personel?.map(p => `${p.name} ${p.surname}`) || [];
      setEmployees(uniqueEmployees);
      setSelectedEmployee("");
      setAppointments([]);
    }
  }, [selectedSalonId, salons]);

  useEffect(() => {
    const fetchAppointments = async () => {
      if (!selectedSalonId || !selectedEmployee) return;
      try {
        const data = await fetchAppointmentsForSalon(selectedSalonId);
        const parsed = parseBackendAppointments(data);
        const filtered = parsed.filter(a => a.specialist === selectedEmployee);
        setAppointments(filtered);
      } catch (err) {
        console.error("Błąd pobierania wizyt:", err);
      }
    };
    fetchAppointments();
  }, [selectedSalonId, selectedEmployee]);

  const filteredAppointments = appointments;

  function changeWeek(delta) {
    setWeekStart(prev => {
      const next = new Date(prev);
      next.setDate(next.getDate() + delta * 7);
      return getWeekStart(next);
    });
  }

  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6);

  return (
    <div className={classes.container}>
      <h1 className={classes.title}>Terminarz salonu</h1>

      <div className={classes.controls}>
        <div className={classes.controlGroup}>
          <label htmlFor="salon-select" className={classes.label}>Wybierz salon:</label>
          <select
            id="salon-select"
            className={classes.select}
            value={selectedSalonId}
            onChange={(e) => setSelectedSalonId(e.target.value)}
          >
            <option value="">-- wybierz salon --</option>
            {salons.map((salon) => (
              <option key={salon.id} value={salon.id}>{salon.name}</option>
            ))}
          </select>
        </div>

        <div className={classes.controlGroup}>
          <label htmlFor="employee-select" className={classes.label}>Wybierz pracownika:</label>
          <select
            id="employee-select"
            className={classes.select}
            value={selectedEmployee}
            onChange={(e) => setSelectedEmployee(e.target.value)}
            disabled={!selectedSalonId}
          >
            <option value="">-- wybierz pracownika --</option>
            {employees.map((emp) => (
              <option key={emp} value={emp}>{emp}</option>
            ))}
          </select>
        </div>
      </div>

      <div className={classes.buttons}>
        <button
          className={classes.button}
          onClick={() => changeWeek(-1)}
          disabled={!selectedSalonId || !selectedEmployee}
        >
          « Poprzedni tydzień
        </button>

        <span className={classes.weekLabel}>
          {formatDate(weekStart)} – {formatDate(weekEnd)}
        </span>

        <button
          className={classes.button}
          onClick={() => changeWeek(1)}
          disabled={!selectedSalonId || !selectedEmployee}
        >
          Następny tydzień »
        </button>
      </div>

      {!selectedSalonId ? (
        <p className={classes.message}>Proszę wybrać salon, aby wyświetlić terminarz.</p>
      ) : !selectedEmployee ? (
        <p className={classes.message}>Proszę wybrać pracownika, aby wyświetlić terminarz.</p>
      ) : (
        <div className={classes.fullWidthCalendarWrapper}>
          <Timetable appointments={filteredAppointments} weekStart={weekStart} />
        </div>
      )}
    </div>
  );
}
