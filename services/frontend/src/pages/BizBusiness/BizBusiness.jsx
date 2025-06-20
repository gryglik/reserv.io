import { useParams } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import {
  fetchOwnerSalons,
  fetchSalonImage,
  sendAddSpecialistRequest,
  deleteSpecialistRequest,
  fetchServiceTypes,
  sendAddServiceRequest,
  addServiceToSpecialistOffer
} from "../../util/ApiCalls";
import ImageSlider from "../../components/ImageSlider/ImageSlider";

import classes from "./BizBusiness.module.css";

export default function BizBusiness() {
  const { businessId } = useParams();

  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [editError, setEditError] = useState(null);
  const [editSuccess, setEditSuccess] = useState(null);
  const [editingSpecialistId, setEditingSpecialistId] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [addError, setAddError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [specialistToDelete, setSpecialistToDelete] = useState(null);
  const [deleteError, setDeleteError] = useState(null);

  const [isAddServiceModalOpen, setIsAddServiceModalOpen] = useState(false);
  const [serviceName, setServiceName] = useState("");
  const [serviceDescription, setServiceDescription] = useState("");
  const [serviceCost, setServiceCost] = useState("");
  const [serviceTime, setServiceTime] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [serviceTypes, setServiceTypes] = useState([]);
  const [serviceAddError, setServiceAddError] = useState(null);

  const fetchSalons = useCallback(() => fetchOwnerSalons(), []);
  const [isFetching, error, salons] = useFetch(fetchSalons, []);

  const salon = salons.find((salon) => salon.id.toString() === businessId);
  const imagePath = salon?.image_paths?.[0] ?? null;

  const fetchImage = useCallback(() => {
    if (!imagePath) return Promise.resolve(null);
    return fetchSalonImage(imagePath);
  }, [imagePath]);
  const [isImgLoading, imgError, imageUrl] = useFetch(fetchImage, null);

  useEffect(() => {
    if (isAddServiceModalOpen) {
      fetchServiceTypes()
        .then(setServiceTypes)
        .catch(() => setServiceTypes([]));
    }
  }, [isAddServiceModalOpen]);

  if (isFetching) return <p>Ładowanie...</p>;
  if (!salon) return <p>Nie znaleziono salonu.</p>;

  const handleAddClick = () => {
    setIsModalOpen(true);
    setEmailInput("");
    setAddError(null);
    setSuccessMsg(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAddError(null);
    setSuccessMsg(null);
    try {
      await sendAddSpecialistRequest(emailInput, salon.id, 1);
      setSuccessMsg("Specjalista dodany pomyślnie.");
      setIsModalOpen(false);
      window.location.reload();
    } catch {
      setAddError("Błąd dodawania specjalisty.");
    }
  };

  const handleAddServiceToSpecialist = async () => {
    setEditError(null);
    setEditSuccess(null);
    if (!selectedServiceId) {
        setEditError("Proszę wybrać usługę.");
        return;
    }
    try {
        await addServiceToSpecialistOffer(selectedServiceId, editingSpecialistId);
        setEditSuccess("Usługa została dodana.");
        setEditingSpecialistId(null);
        setSelectedServiceId("");
        window.location.reload(); // lub odśwież dane w inny sposób
    } catch (error) {
        setEditError(error.message || "Błąd podczas dodawania usługi.");
    }
  };


  const openDeleteModal = (personId) => {
    setSpecialistToDelete(personId);
    setIsDeleteModalOpen(true);
    setDeleteError(null);
  };
  const cancelDelete = () => {
    setSpecialistToDelete(null);
    setIsDeleteModalOpen(false);
  };
  const confirmDelete = async () => {
    if (!specialistToDelete) return;
    setDeleteError(null);
    try {
      await deleteSpecialistRequest(specialistToDelete, salon.id);
      setIsDeleteModalOpen(false);
      setSpecialistToDelete(null);
      window.location.reload();
    } catch {
      setDeleteError("Błąd podczas usuwania pracownika.");
    }
  };

  const openAddServiceModal = () => {
    setIsAddServiceModalOpen(true);
    setServiceName("");
    setServiceDescription("");
    setServiceCost("");
    setServiceTime("");
    setServiceType("");
    setServiceAddError(null);
  };

  const closeAddServiceModal = () => {
    setIsAddServiceModalOpen(false);
  };

  const handleAddServiceSubmit = async (e) => {
    e.preventDefault();
    setServiceAddError(null);

    if (!serviceName || !serviceDescription || !serviceCost || !serviceTime || !serviceType) {
      setServiceAddError("Proszę wypełnić wszystkie pola.");
      return;
    }

    const costNumber = Number(serviceCost);
    if (isNaN(costNumber) || costNumber <= 0) {
      setServiceAddError("Koszt musi być liczbą większą od 0.");
      return;
    }

    try {
      await sendAddServiceRequest({
        name: serviceName,
        description: serviceDescription,
        cost: costNumber,
        time: serviceTime,
        service_type: serviceType,
        salon_id: salon.id,
      });
      setIsAddServiceModalOpen(false);
      window.location.reload();
    } catch {
      setServiceAddError("Błąd podczas dodawania usługi.");
    }
  };

  return (
    <div className={classes.container}>
      <div className={classes.leftColumn}>
        <h1 className={classes.title}>{salon.name}</h1>

        {isImgLoading && <p>Ładowanie zdjęcia...</p>}
        {imgError && <p>Błąd ładowania zdjęcia</p>}


        {!isImgLoading && !imgError && salon.image_paths && salon.image_paths.length > 0 ? (
            <ImageSlider images={salon.image_paths} className={classes.imageSlider} />
        ) : (
            <div className={classes.imagePlaceholder}>Brak zdjęcia</div>
        )}


        <div className={classes.personnelSection}>
          <h2>Personel</h2>
          <div className={classes.personnelGrid}>
            {salon.personel && salon.personel.length > 0 ? (
              salon.personel.map((person) => {
                const personServices = salon.services.filter((service) =>
                  person.offers.some((offer) => offer.service_id === service.id)
                );
                return (
                  <div key={person.id} className={classes.personTile}>
                    <div className={classes.personTileOverlay}>
                    <button
                        className={classes.editButton}
                        onClick={() => {
                        setEditingSpecialistId(person.id);
                        setSelectedServiceId("");
                        setEditError(null);
                        setEditSuccess(null);
                        }}
                    >
                        Edytuj
                    </button>
                    <button
                        className={classes.deleteButton}
                        onClick={() => openDeleteModal(person.id)}
                    >
                        Usuń
                    </button>
                    </div>

                    <div className={classes.personHeader}>
                      <strong>
                        {person.name} {person.surname}
                      </strong>
                    </div>
                    <ul className={classes.serviceList}>
                      {personServices.length > 0 ? (
                        personServices.map((service) => (
                          <li key={service.id} className={classes.serviceItem}>
                            <strong>{service.name}</strong> – {service.cost} zł, {service.time}
                            <br />
                            <em>{service.description}</em>
                          </li>
                        ))
                      ) : (
                        <li>Brak usług</li>
                      )}
                    </ul>
                  </div>
                );
              })
            ) : (
              <p>Brak personelu do wyświetlenia</p>
            )}
          </div>
          {deleteError && <p className={classes.error}>{deleteError}</p>}
          <div className={classes.addEmployeeButtonContainer}>
            <button className={classes.addEmployeeButton} onClick={handleAddClick}>
              Dodaj pracownika
            </button>
          </div>
        </div>
      </div>

      {/* <div className={classes.rightColumn}> */}
        <InformationPanel
          description={salon.description}
          address={salon.address}
          phone={salon.phone}
          services={salon.services}
          onAddService={openAddServiceModal}
        />
      {/* </div> */}

      {isModalOpen && (
        <div className={classes.modalOverlay}>
          <div className={classes.modalContent}>
            <h2>Dodaj specjalistę</h2>
            <form onSubmit={handleSubmit} className={classes.modalForm}>
              <input
                type="email"
                placeholder="Email specjalisty"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                required
              />
              <div className={classes.modalButtons}>
                <button type="submit">Wyślij zaproszenie</button>
                <button type="button" onClick={() => setIsModalOpen(false)}>
                  Anuluj
                </button>
              </div>
              {addError && <p className={classes.error}>{addError}</p>}
              {successMsg && <p className={classes.success}>{successMsg}</p>}
            </form>
          </div>
        </div>
      )}

      {isDeleteModalOpen && (
        <div className={classes.modalOverlay}>
          <div className={classes.modalContent}>
            <h2>Potwierdzenie usunięcia</h2>
            <p>Czy na pewno chcesz usunąć tego pracownika?</p>
            <div className={classes.modalButtons}>
              <button className={classes.deleteButton} onClick={confirmDelete}>
                Usuń
              </button>
              <button onClick={cancelDelete}>Anuluj</button>
            </div>
            {deleteError && <p className={classes.error}>{deleteError}</p>}
          </div>
        </div>
      )}
        {editingSpecialistId !== null && (
        <div className={classes.modalOverlay}>
            <div className={classes.modalContent}>
            <h2>Dodaj usługę do specjalisty</h2>
            <select
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className={classes.serviceTypeSelect}
            >
                <option value="">Wybierz usługę</option>
                {salon.services
                .filter(
                    (service) =>
                    !salon.personel
                        .find((p) => p.id === editingSpecialistId)
                        .offers.some((offer) => offer.service_id === service.id)
                )
                .map((service) => (
                    <option key={service.id} value={service.id}>
                    {service.name}
                    </option>
                ))}
            </select>
            <div className={classes.modalButtons}>
                <button

                onClick={async () => {
                    if (!selectedServiceId) {
                    setEditError("Proszę wybrać usługę.");
                    return;
                    }
                    setEditError(null);
                    try {
                    await addServiceToSpecialistOffer(selectedServiceId, editingSpecialistId);
                    setEditSuccess("Usługa dodana pomyślnie.");
                    setTimeout(() => {
                        setEditingSpecialistId(null);
                        window.location.reload();
                    }, 1000);
                    } catch (error) {
                    setEditError(error.message || "Błąd podczas dodawania usługi.");
                    }
                }}
                disabled={!selectedServiceId}
                >
                Dodaj usługę
                </button>
                <button
                onClick={() => {
                    setEditingSpecialistId(null);
                    setEditError(null);
                    setEditSuccess(null);
                }}
                >
                Anuluj
                </button>
            </div>
            {editError && <p className={classes.error}>{editError}</p>}
            {editSuccess && <p className={classes.success}>{editSuccess}</p>}
            </div>
        </div>
        )}

      {isAddServiceModalOpen && (
        <div className={classes.modalOverlay}>
          <div className={classes.modalContent}>
            <h2>Dodaj usługę</h2>
            <form onSubmit={handleAddServiceSubmit} className={classes.modalForm}>
              <input
                type="text"
                placeholder="Nazwa usługi"
                value={serviceName}
                onChange={(e) => setServiceName(e.target.value)}
                required
              />
              <textarea
                placeholder="Opis usługi"
                value={serviceDescription}
                onChange={(e) => setServiceDescription(e.target.value)}
                rows={3}
                required
              />
              <input
                type="number"
                placeholder="Koszt (zł)"
                value={serviceCost}
                onChange={(e) => setServiceCost(e.target.value)}
                min="1"
                required
              />
              <input
                type="text"
                placeholder="Czas trwania (np. 30m)"
                value={serviceTime}
                onChange={(e) => setServiceTime(e.target.value)}
                required
              />
              <select
                className={classes.serviceTypeSelect}
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                required
              >
                <option value="">Wybierz typ usługi</option>
                {serviceTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <div className={classes.modalButtons}>
                <button type="submit">Dodaj usługę</button>
                <button type="button" onClick={closeAddServiceModal}>
                  Anuluj
                </button>
              </div>
              {serviceAddError && <p className={classes.error}>{serviceAddError}</p>}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function InformationPanel({ description, address, phone, services, onAddService }) {
  return (
    <div className={classes.informationPanel}>
      <About description={description} />
      <Map address={address} />
      <Contact phone={phone} />
      <ServicesList services={services} onAddService={onAddService} />
    </div>
  );
}

function About({ description }) {
  return (
    <div>
      <h2>O nas</h2>
      <p>{description}</p>
    </div>
  );
}

function Map({ address }) {
  const mapQuery = encodeURIComponent(address);
  const src = `https://maps.google.com/maps?q=${mapQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className={classes.mapContainer}>
      <h2>Mapa</h2>
      <iframe
        title="Mapa lokalizacji"
        src={src}
        width="100%"
        height="300"
        style={{ border: 0, borderRadius: "var(--border-radius)" }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <p>{address}</p>
    </div>
  );
}

function Contact({ phone }) {
  return (
    <div>
      <h2>Kontakt</h2>
      <p>Telefon: {phone}</p>
    </div>
  );
}

function ServicesList({ services, onAddService }) {
  return (
    <div className={classes.servicesList}>
      <h2>Usługi</h2>
      {services && services.length > 0 ? (
        <ul>
          {services.map((service) => (
            <li key={service.id} className={classes.serviceItem}>
              <strong>{service.name}</strong> – {service.cost} zł, {service.time}
              <br />
              <em>{service.description}</em>
            </li>
          ))}
        </ul>
      ) : (
        <p>Brak usług w salonie</p>
      )}
      <div style={{ textAlign: "center", marginTop: "1em" }}>
        <button className={classes.addServiceButton} onClick={onAddService}>
          Dodaj usługę
        </button>
      </div>
    </div>
  );
}
