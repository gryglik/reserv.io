import { useState, useCallback, useEffect } from "react";
import BizBusinessTile from "../../components/BizBusinessTile/BizBusinessTile";
import classes from "./BizMyBusinesses.module.css";
import { useFetch } from "../../hooks/useFetch";
import { fetchOwnerSalons } from "../../util/ApiCalls";
import { NavLink } from "react-router-dom";

export default function BizMyBusinesses() {
  const [filter, setFilter] = useState("");
  const ownerId = 3;

  const fetchSalons = useCallback(() => fetchOwnerSalons(ownerId), [ownerId]);

  const [isFetching, error, salons] = useFetch(fetchSalons, []);

  const filtered = salons.filter((biz) =>
    biz.name.toLowerCase().includes(filter.toLowerCase())
  );
  console.log(salons);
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
          <NavLink to="/addnewbusiness" className={classes.addButton}>
            + Nowy Biznes
          </NavLink>
        </div>
      </div>
    </div>
  );
}

