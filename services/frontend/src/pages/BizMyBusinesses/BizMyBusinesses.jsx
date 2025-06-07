import { useState, useCallback, useEffect } from "react";
import BizBusinessTile from "../../components/BizBusinessTile/BizBusinessTile";
import classes from "./BizMyBusinesses.module.css";
import { useFetch } from "../../hooks/useFetch";
import { fetchOwnerSalons } from "../../util/ApiCalls";

export default function BizMyBusinesses() {
  const [filter, setFilter] = useState("");
  const ownerId = 1;

  useEffect(() => {
  fetch(`http://127.0.0.1:5000/info/owner/1/salons`)
    .then(res => {
      if (!res.ok) throw new Error(res.statusText);
      return res.json();
    })
    .then(data => console.log("Dane z backendu:", data))
    .catch(err => console.error("Błąd fetch:", err));
  }, []);

  const fetchSalons = useCallback(() => fetchOwnerSalons(ownerId), [ownerId]);

  const [isFetching, error, salons] = useFetch(fetchSalons, []);

  const filtered = salons.filter((biz) =>
    biz.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className={classes.container}>
      <div className={classes.page}>
        <div className={classes.main}>
          {isFetching && <p>Ładowanie salonów...</p>}
          {error && <p className={classes.error}>Błąd: {error.message}</p>}

          {!isFetching && !error && filtered.length === 0 && (
            <p>Brak salonów do wyświetlenia.</p>
          )}

          {!isFetching && !error &&
            filtered.map((biz) => (
              <BizBusinessTile key={biz.id} salon={biz} />
            ))}
        </div>

        <div className={classes.sidebar}>
          <input
            type="text"
            placeholder="Szukaj po nazwie"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className={classes.searchInput}
          />
          <button className={classes.addButton}>+ Nowy Biznes</button>
        </div>
      </div>
    </div>
  );
}

