import { useCallback, useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { fetchSalonImage } from "../../util/ApiCalls";
import { Link } from "react-router-dom";
import classes from "./BizBusinessTile.module.css";

export default function BizBusinessTile({ salon }) {
  const [activeTab, setActiveTab] = useState("services");

  const imagePath = salon.image_paths?.[0];
  const fetchImage = useCallback(() => {
    if (!imagePath) throw new Error("No image path");
    return fetchSalonImage(imagePath);
  }, [imagePath]);
  const [isImgLoading, imgError, imageUrl] = useFetch(fetchImage, null);
  return (
    <Link to={`/biz/mybusiness/${salon.id}`} className={classes.linkWrapper}>
      <div className={classes.tile}>
          <div className={classes.imageSection}>
          {isImgLoading && <p>Ładowanie zdjęcia...</p>}
          {imgError && <p>Błąd ładowania zdjęcia</p>}
          {!isImgLoading && !imgError && imageUrl && (
            <img src={imageUrl} alt={salon.name} className={classes.image} />
          )}
          {!imagePath && <div className={classes.imagePlaceholder}>Brak zdjęcia</div>}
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
