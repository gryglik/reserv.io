import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import classes from "./BizAddNewBusiness.module.css";
import {
  sendCreateSalon,
  fetchOwnerSalons,
  uploadSalonImage,
} from "../../util/ApiCalls";

export default function BizAddNewBusiness() {
  const navigate = useNavigate();
  const ownerId = 3;

  const [formData, setFormData] = useState({
    name: "",
    type: "",
    description: "",
    street_name: "",
    street_number: "",
    postcode: "",
    city: "",
    country: "",
  });

  const [imageFile, setImageFile] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const createResponse = await sendCreateSalon(formData);
      if (!createResponse.ok) {
        throw new Error("Błąd podczas tworzenia salonu");
      }
      const salons = await fetchOwnerSalons(ownerId);
      const createdSalon = salons.find(
        (s) =>
          s.name === formData.name
      );

      if (!createdSalon) {
        throw new Error("Nie znaleziono nowo utworzonego salonu");
      }
      if (imageFile) {
        await uploadSalonImage(createdSalon.id, imageFile);
      }
      navigate("/biz/mybusinesses");
    } catch (err) {
      console.error(err);
      alert("Wystąpił błąd: " + err.message);
    }
  };

  return (
    <div className={classes.container}>
      <NavLink to="/biz/mybusinesses" className={classes.closeLink} aria-label="Powrót">
        ←
      </NavLink>

      <h2 className={classes.title}>Dodaj nowy biznes</h2>

      <form className={classes.form} onSubmit={handleSubmit}>
        {[
          ["name", "Nazwa"],
          ["type", "Typ"],
          ["description", "Opis", "textarea"],
          ["street_name", "Ulica"],
          ["street_number", "Numer"],
          ["postcode", "Kod pocztowy"],
          ["city", "Miasto"],
          ["country", "Kraj"],
        ].map(([field, label, type]) => (
          <div className={classes.inputWithLabel} key={field}>
            <label htmlFor={field}>{label}</label>
            {type === "textarea" ? (
              <textarea
                id={field}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                required
              />
            ) : (
              <input
                id={field}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                required
              />
            )}
          </div>
        ))}
        <div className={classes.inputWithLabel}>
          <label htmlFor="photo">Zdjęcie salonu</label>
          <input
            type="file"
            id="photo"
            accept="image/png, image/jpeg"
            onChange={handleImageChange}
          />
        </div>

        <button type="submit" className={classes.submitBtn}>
          Dodaj biznes
        </button>
      </form>
    </div>
  );
}
