import { useState, useEffect } from "react";
import Timetable from "../../components/Timetable/Timetable";
import classes from "./BizTimetable.module.css";

const salons = [
  { id: "salon1", name: "Salon Piękności Kraków" },
  { id: "salon2", name: "Salon Fryzjerski Warszawa" },
];

const allAppointments = {
  salon1: [
    { id: "a1", client: "Anna Kowalska", start: "2025-06-02T09:00:00", end: "2025-06-02T10:30:00", employee: "Marta" },
    { id: "a2", client: "Jan Nowak", start: "2025-06-03T11:00:00", end: "2025-06-03T12:00:00", employee: "Marta" },
    { id: "a3", client: "Ewa Zielińska", start: "2025-06-05T14:00:00", end: "2025-06-05T15:00:00", employee: "Tomek" },
  ],
  salon2: [
    { id: "b1", client: "Paweł Wiśniewski", start: "2025-06-02T08:30:00", end: "2025-06-02T09:30:00", employee: "Kasia" },
    { id: "b2", client: "Magda Kaczmarek", start: "2025-06-04T13:00:00", end: "2025-06-04T14:30:00", employee: "Kasia" },
    { id: "b3", client: "Tomasz Lis", start: "2025-06-06T10:00:00", end: "2025-06-06T11:00:00", employee: "Łukasz" },
    { id: "b4", client: "Ewa Zielińska", start: "2025-06-06T09:00:00", end: "2025-06-06T15:00:00", employee: "Tomek" },
  ],
};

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

export default function BizTimetable() {
  const [selectedSalon, setSelectedSalon] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [weekStart, setWeekStart] = useState(getWeekStart(new Date()));
  const [appointments, setAppointments] = useState([]);
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    if (selectedSalon) {
      const salonAppointments = allAppointments[selectedSalon] || [];
      setAppointments(salonAppointments);

      const uniqueEmployees = Array.from(new Set(salonAppointments.map(a => a.employee)));
      setEmployees(uniqueEmployees);
      setSelectedEmployee("");
    } else {
      setAppointments([]);
      setEmployees([]);
      setSelectedEmployee("");
    }
  }, [selectedSalon]);

  const filteredAppointments = selectedEmployee
    ? appointments.filter(a => a.employee === selectedEmployee)
    : [];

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
            value={selectedSalon}
            onChange={(e) => setSelectedSalon(e.target.value)}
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
            disabled={!selectedSalon}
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
          disabled={!selectedSalon || !selectedEmployee}
        >
          « Poprzedni tydzień
        </button>

        <span className={classes.weekLabel}>
          {formatDate(weekStart)} – {formatDate(weekEnd)}
        </span>

        <button
          className={classes.button}
          onClick={() => changeWeek(1)}
          disabled={!selectedSalon || !selectedEmployee}
        >
          Następny tydzień »
        </button>
      </div>

      {!selectedSalon ? (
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
