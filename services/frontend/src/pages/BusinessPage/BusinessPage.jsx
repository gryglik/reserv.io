import classes from "./BusinessPage.module.css";

import { useParams } from "react-router-dom";
import { useRouteLoaderData } from "react-router-dom";
import { useIsScreenNarrow } from "../../hooks/useIsScreenNarrow";
import ImageSlider from "../../components/ImageSlider/ImageSlider";
import ServicesTile from "../../components/ServicesTile/ServicesTile";


export default function BusinessPage() {
    const isScreenNarrow = useIsScreenNarrow(800);

    if (isScreenNarrow) {
        return <BusinessPageNarrow />;
    }
    return <BusinessPageNormal />;
}

function BusinessPageNormal() {
    const businessData = useRouteLoaderData("business");

    return (
        <div className={classes.businessPageNormal}>
            <div className={classes.mainPanel}>
                <ImageSlider images={businessData.images} className={classes.imageSlider} />
                <ServicesPanel services={businessData.services} personel={businessData.personel} businessId={businessData.id} />
                <ReviewsPanel />
            </div>
            <InformationPanel />
        </div>
    );
}

function BusinessPageNarrow() {
    const businessData = useRouteLoaderData("business");

    return (
        <div className={classes.businessPageNarrow}>
            <ImageSlider images={businessData.images} className={classes.imageSlider} />
            <ServicesPanel services={businessData.services} personel={businessData.personel} businessId={businessData.id} />
            <InformationPanel />
            <ReviewsPanel />
        </div>
    );
}

function ServicesPanel({ personel, services, businessId }) {
    const servicesPerPerson = mapServicesToPersonnel(services, personel);

    return (
        <div>
            {servicesPerPerson.map(person =>
                <PersonelServices key={person.id} person={person} businessId={businessId} />
            )}
        </div>
    );
}

function PersonelServices({ person, businessId }) {

    // tu je błąd - ServicesTile bierze coś innego
    return (
        <div>
            <h1>{person.name}</h1>
            <ServicesTile services={person.services} bookBaseURL={`/business/${businessId}/book/?personnel=${person.id}`} />
        </div>
    );
}

function ReviewsPanel() {
    return <h1>reviews panel</h1>;
}

function InformationPanel() {
    return <h1>information panel</h1>;
}

function mapServicesToPersonnel(services, personnel) {
    return personnel.map(person => {
        const personServices = services.filter(service =>
            person.services.includes(service.id)
        );
        return { ...person, services: personServices };
    });
}

const MOCK_DATA = {
    id: 1,
    images: [
        "https://cdn.pixabay.com/photo/2018/04/05/02/52/room-3291779_1280.jpg",
        "https://cdn.pixabay.com/photo/2018/04/13/07/14/furniture-3315726_1280.jpg",
    ],
    title: "Barber Bartek",
    category: "Barber",
    address: "warszawa",
    description: "gole gole gole",
    services: [
        {
            id: 1,
            title: "Golenie",
            duration: "1.5h",
            price: 100,
            currency: "zl"
        },
        {
            id: 2,
            title: "Masowanie",
            duration: "1.5h",
            price: 100,
            currency: "zl"
        },
        {
            id: 3,
            title: "Masowanie",
            duration: "1.5h",
            price: 100,
            currency: "zl"
        }],
    personel: [
        {
            id: 1,
            name: "Jan Kowalski",
            role: "Barber",
            image: "https://cdn.pixabay.com/photo/2018/04/05/02/52/room-3291779_1280.jpg",
            services: [1, 2]
        },
        {
            id: 2,
            name: "Anna Nowak",
            role: "Barber",
            image: "https://cdn.pixabay.com/photo/2018/04/05/02/52/room-3291779_1280.jpg",
            services: [3]
        }
    ]
}

export function loader({ request, params }) {
    // const response = await fetch("https://api.github.com/users");   
    // handle fetching data etc etc
    console.log("loader did execute");


    const businessId = params.businessId;
    return MOCK_DATA;
    // return new Response(MOCK_DATA, { status: 200 });
}