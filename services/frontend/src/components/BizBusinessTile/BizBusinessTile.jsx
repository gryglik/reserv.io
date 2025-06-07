import { useState } from "react";
import { Link } from "react-router-dom";
import classes from "./BizBusinessTile.module.css";

export default function BizBusinessTile({ salon }) {
  const [activeTab, setActiveTab] = useState("services");

  return (
    <Link to={`/biz/businesses/${salon.id}`} className={classes.linkWrapper}>
      <div className={classes.tile}>
        <div className={classes.imageSection}>
          <img src={salon.image_paths?.[0]} alt={salon.name} className={classes.image} />
        </div>

        <div className={classes.infoSection}>
          <h2 className={classes.title}>{salon.name}</h2>
          <p className={classes.address}>{salon.address}</p>

          <div className={classes.tabs} onClick={(e) => e.preventDefault()}>
            <button
              className={`${classes.tabButton} ${activeTab === "services" ? classes.active : ""}`}
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("services");
              }}
            >
              Usługi
            </button>
            <button
              className={`${classes.tabButton} ${activeTab === "personel" ? classes.active : ""}`}
              onClick={(e) => {
                e.preventDefault();
                setActiveTab("personel");
              }}
            >
              Personel
            </button>
          </div>

          <div className={classes.tabContent} onClick={(e) => e.preventDefault()}>
            {activeTab === "services" && (
              <ul>
                {salon.services?.map(service => (
                  <li key={service.id} className={classes.serviceItem}>
                    <strong>{service.name}</strong> – {service.cost} zł, {service.time}
                    <br />
                    <em>{service.description}</em>
                  </li>
                )) || <li>Brak usług do wyświetlenia</li>}
              </ul>
            )}

            {activeTab === "personel" && (
              <ul>
                {salon.personel?.map(person => (
                  <li key={person.id} className={classes.personItem}>
                    <strong>{person.name} {person.surname}</strong>
                    <br />
                    <span>
                      Usługi:{" "}
                      {person.offers?.map(offer => {
                        const service = salon.services?.find(s => s.id === offer.service_id);
                        return service ? service.name : "Nieznana usługa";
                      }).join(", ") || "Brak ofert"}
                    </span>
                  </li>
                )) || <li>Brak personelu do wyświetlenia</li>}
              </ul>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
