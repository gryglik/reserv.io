import { useState } from "react";
import BizBusinessTile from "../../components/BizBusinessTile/BizBusinessTile";
import classes from "./BizMyBusinesses.module.css";

const salons = [
  {
    id: 1,
    image_paths: ["https://cdn.pixabay.com/photo/2018/04/05/02/52/room-3291779_1280.jpg"],
    name: "Wolę kręcone",
    phone: "+48 123 456 789",
    type: "fryzjer",
    address: "Kwiatowa 12A 00-001 Warszawa",
    services: [
      {
        id: 1,
        name: "Strzyżenie damskie Włosy do linii łopatek",
        description: "Mycie/pielęgnacja dobrana do rodzaju włosów/strzyżenie/stylizacja",
        cost: 190,
        time: "1g"
      },
      {
        id: 2,
        name: "Strzyżenie damskie Włosy do linii brody",
        description: "Mycie/pielęgnacja dobrana do rodzaju włosów/strzyżenie/stylizacja",
        cost: 150,
        time: "1g"
      }
    ],
    personnel: [
      {
        id: 1,
        name: "Anna",
        surname: "Nowak",
        offers: [{ service_id: 1 }]
      }
    ]
  },
  {
    id: 2,
    image_paths: ["https://cdn.pixabay.com/photo/2018/04/05/02/52/room-3291779_1280.jpg"],
    name: "Męska Strefa",
    phone: "+48 987 654 321",
    type: "barber",
    address: "Barberska 5, 00-002 Warszawa",
    services: [
      {
        id: 3,
        name: "Strzyżenie męskie klasyczne",
        description: "Nożyczki i maszynka",
        cost: 80,
        time: "45m"
      }
    ],
    personnel: [
      {
        id: 2,
        name: "Bartek",
        surname: "Lis",
        offers: [{ service_id: 3 }]
      }
    ]
  },
  {
    id: 3,
    image_paths: ["https://cdn.pixabay.com/photo/2018/04/05/02/52/room-3291779_1280.jpg"],
    name: "Salon Blask",
    phone: "+48 555 123 000",
    type: "kosmetyczka",
    address: "Piękna 20, 00-003 Warszawa",
    services: [
      {
        id: 4,
        name: "Manicure hybrydowy",
        description: "Kolor, utwardzanie, pielęgnacja",
        cost: 100,
        time: "1g"
      }
    ],
    personnel: [
      {
        id: 3,
        name: "Karolina",
        surname: "Wójcik",
        offers: [{ service_id: 4 }]
      }
    ]
  },
  {
    id: 4,
    image_paths: ["https://cdn.pixabay.com/photo/2018/04/05/02/52/room-3291779_1280.jpg"],
    name: "Relaks Spa",
    phone: "+48 111 222 333",
    type: "spa",
    address: "Relaksowa 10, 00-004 Warszawa",
    services: [
      {
        id: 5,
        name: "Masaż relaksacyjny",
        description: "Całe ciało – olejki, relaks, muzyka",
        cost: 200,
        time: "1.5g"
      }
    ],
    personnel: [
      {
        id: 4,
        name: "Zenon",
        surname: "Kowalski",
        offers: [{ service_id: 5 }]
      },
      {
        id: 4,
        name: "Zenon",
        surname: "Kowalski",
        offers: [{ service_id: 5 }]
      },
      {
        id: 4,
        name: "Zenon",
        surname: "Kowalski",
        offers: [{ service_id: 5 }]
      },
      {
        id: 4,
        name: "Zenon",
        surname: "Kowalski",
        offers: [{ service_id: 5 }]
      },
      {
        id: 4,
        name: "Zenon",
        surname: "Kowalski",
        offers: [{ service_id: 5 }]
      },
      {
        id: 4,
        name: "Zenon",
        surname: "Kowalski",
        offers: [{ service_id: 5 }]
      }
    ]
  }
];

export default function BizMyBusinesses() {
  const [filter, setFilter] = useState("");

  const filtered = salons.filter((biz) =>
    biz.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className={classes.page}>
      <div className={classes.main}>
        {filtered.map((biz) => (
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
  );
}
