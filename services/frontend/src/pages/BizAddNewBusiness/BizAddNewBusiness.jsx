import { useState } from "react";
import { NavLink } from "react-router-dom";
import classes from "./BizAddNewBusiness.module.css";

export default function BizAddNewBusiness() {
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

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Mock send:", formData);
  };

  return (
    <div className={classes.container}>
      <NavLink to="/biz/mybusinesses" className={classes.closeLink} aria-label="Powrót">
        ←
      </NavLink>

      <h2 className={classes.title}>Dodaj nowy biznes</h2>

      <form className={classes.form} onSubmit={handleSubmit}>
        <div className={classes.inputWithLabel}>
          <label htmlFor="name">Nazwa</label>
          <input
            id="name"
            name="name"
            placeholder="Nazwa"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className={classes.inputWithLabel}>
          <label htmlFor="type">Typ</label>
          <input
            id="type"
            name="type"
            placeholder="Typ"
            value={formData.type}
            onChange={handleChange}
            required
          />
        </div>

        <div className={classes.inputWithLabel}>
          <label htmlFor="description">Opis</label>
          <textarea
            id="description"
            name="description"
            placeholder="Opis"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className={classes.inputWithLabel}>
          <label htmlFor="street_name">Ulica</label>
          <input
            id="street_name"
            name="street_name"
            placeholder="Ulica"
            value={formData.street_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className={classes.inputWithLabel}>
          <label htmlFor="street_number">Numer</label>
          <input
            id="street_number"
            name="street_number"
            placeholder="Numer"
            value={formData.street_number}
            onChange={handleChange}
            required
          />
        </div>

        <div className={classes.inputWithLabel}>
          <label htmlFor="postcode">Kod pocztowy</label>
          <input
            id="postcode"
            name="postcode"
            placeholder="Kod pocztowy"
            value={formData.postcode}
            onChange={handleChange}
            required
          />
        </div>

        <div className={classes.inputWithLabel}>
          <label htmlFor="city">Miasto</label>
          <input
            id="city"
            name="city"
            placeholder="Miasto"
            value={formData.city}
            onChange={handleChange}
            required
          />
        </div>

        <div className={classes.inputWithLabel}>
          <label htmlFor="country">Kraj</label>
          <input
            id="country"
            name="country"
            placeholder="Kraj"
            value={formData.country}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className={classes.submitBtn}>
          Dodaj biznes
        </button>
      </form>
    </div>
  );
}
