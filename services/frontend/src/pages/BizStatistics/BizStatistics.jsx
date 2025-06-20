import { useState, useEffect, useCallback } from "react";
import { fetchOwnerSalons, fetchSalonLastWeekIncomes } from "../../util/ApiCalls";
import classes from "./BizStatistics.module.css";

function getPolishDayName(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("pl-PL", { weekday: "short" }).replace(".", "");
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("pl-PL", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export default function BizStatistics() {
  const [salons, setSalons] = useState([]);
  const [selectedSalonId, setSelectedSalonId] = useState("");
  const [incomeData, setIncomeData] = useState([]);
  const [dateRange, setDateRange] = useState({ start: null, end: null });

  const fetchSalonsData = useCallback(async () => {
    const data = await fetchOwnerSalons();
    setSalons(data);
  }, []);

  useEffect(() => {
    fetchSalonsData();
  }, [fetchSalonsData]);

  useEffect(() => {
    async function fetchIncomes() {
      if (!selectedSalonId) {
        setIncomeData([]);
        setDateRange({ start: null, end: null });
        return;
      }
      try {
        const response = await fetchSalonLastWeekIncomes(selectedSalonId);
        const entries = Object.entries(response);

        if (entries.length === 0) {
          setIncomeData([]);
          setDateRange({ start: null, end: null });
          return;
        }

        const formatted = entries.map(([date, income]) => ({
          day: getPolishDayName(date),
          date,
          income,
        }));

        setIncomeData(formatted);

        const sortedDates = entries.map(([date]) => new Date(date)).sort((a,b) => a - b);
        setDateRange({
          start: sortedDates[0],
          end: sortedDates[sortedDates.length - 1],
        });
      } catch {
        setIncomeData([]);
        setDateRange({ start: null, end: null });
      }
    }
    fetchIncomes();
  }, [selectedSalonId]);

  return (
    <div className={classes.container}>
      <div className={classes.controlGroup}>
        <label htmlFor="salon-select" className={classes.label}>Wybierz salon:</label>
        <select
            id="salon-select"
            value={selectedSalonId}
            onChange={(e) => setSelectedSalonId(e.target.value)}
            className={classes.select}
        >
            <option value="">-- wybierz salon --</option>
            {salons.map((salon) => (
            <option key={salon.id} value={salon.id}>{salon.name}</option>
            ))}
        </select>
      </div>


      {dateRange.start && dateRange.end && (
        <p className={classes.dateRange}>
          Zakres dat: <strong>{formatDate(dateRange.start.toISOString())}</strong> – <strong>{formatDate(dateRange.end.toISOString())}</strong>
        </p>
      )}
      {!selectedSalonId ? (
        <p className={classes.noData}>Wybierz salon, aby wyświetlić statystyki</p>
        ) : incomeData.length === 0 ? (
        <p className={classes.noData}>Brak danych do wyświetlenia</p>
        ) : (
        <table className={classes.table}>
        </table>
      )}

      {incomeData.length === 0 && selectedSalonId && (
        <p className={classes.noData}>Brak danych do wyświetlenia</p>
      )}

      {incomeData.length > 0 && (
        <table className={classes.table}>
          <thead>
            <tr>
              <th className={classes.th}>Dzień</th>
              <th className={classes.th}>Data</th>
              <th className={classes.th}>Zarobki</th>
            </tr>
          </thead>
          <tbody>
            {incomeData.map(({ day, date, income }) => (
              <tr
                key={date}
                className={income === 0 ? classes.zeroIncomeRow : undefined}
              >
                <td className={classes.td}>{day}</td>
                <td className={classes.td}>{formatDate(date)}</td>
                <td className={classes.td}>{income} zł</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
