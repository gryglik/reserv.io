import classes from "./BusinessPage.module.css";

import { useRouteLoaderData } from "react-router-dom";
import { useIsScreenNarrow } from "../../hooks/useIsScreenNarrow";
import ImageSlider from "../../components/ImageSlider/ImageSlider";
import ServicesTile from "../../components/ServicesTile/ServicesTile";
import PersonnelIcon from "../../components/PersonnelIcon/PersonnelIcon";

import { useTranslation } from "react-i18next";
import Review from "../../components/Rewiev/Review";

import { fetchBusinessDetails, fetchReviews } from "../../util/ApiCalls";

export default function BusinessPage() {
    const isScreenNarrow = useIsScreenNarrow(800);

    if (isScreenNarrow) {
        return <BusinessPageNarrow />;
    }
    return <BusinessPageNormal />;
}

function BusinessPageNormal() {
    const { businessData, reviews } = useRouteLoaderData("business");

    return (
        <div className={classes.businessPageNormal}>
            <div className={classes.mainPanel}>
                <ImageSlider images={businessData.image_paths} className={classes.imageSlider} />
                <ServicesPanel services={businessData.services} personel={businessData.personel} businessId={businessData.id} />
                <ReviewsPanel reviews={reviews} />
            </div>
            <InformationPanel businessData={businessData} />
        </div>
    );
}

function BusinessPageNarrow() {
    const { businessData, reviews } = useRouteLoaderData("business");

    return (
        <div className={classes.businessPageNarrow}>
            <ImageSlider images={businessData.images} className={classes.imageSlider} />
            <ServicesPanel services={businessData.services} personel={businessData.personel} businessId={businessData.id} />
            <InformationPanel businessData={businessData} />
            <ReviewsPanel reviews={reviews} />
        </div>
    );
}

function ServicesPanel({ personel, services, businessId }) {
    const servicesPerPerson = mapServicesToPersonnel(services, personel);
    const { t } = useTranslation("businessPage");

    return (
        <div className={classes.servicesPanel}>
            <h1>{t("servicesPanel.services")}</h1>
            {servicesPerPerson.map(person =>
                <ServicesPerPerson key={person.id} person={person} businessId={businessId} />
            )}
        </div>
    );
}

function ServicesPerPerson({ person, businessId }) {

    // tu je błąd - ServicesTile bierze coś innego
    return (
        <div>
            <PersonnelIcon className={classes.personnelIcon} person={person} />
            {/* <h1>{person.name} {person.surname}</h1> */}
            <ServicesTile className={classes.servicesTile} services={person.services} bookBaseURL={`/business/${businessId}/book/?personnel=${person.id}`} />
        </div>
    );
}

function ReviewsPanel({ reviews }) {
    const { t } = useTranslation("businessPage");

    return (
        <div className={classes.reviewsPanel}>
            <h1>{t("reviewsPannel.reviews")}</h1>
            {reviews.map((review, index) => <><Review className={classes.review} key={review.id} review={review} />{index !== reviews.length - 1 && <hr />}</>)}
        </div>
    );
}

function InformationPanel({ businessData }) {
    return (
        <div className={classes.informationPanel}>
            <About description={businessData.description} />
            <Map address={businessData.address} />
            <OpeningHours openingHours={businessData.openingHours} />
            <Contact businessData={businessData} />
            <Workers workers={businessData.personel} />
        </div>
    );
}

function Map({ address }) {
    return (
        <div>
            <h2>Map</h2>
            <iframe
                className={classes.map}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2714.872577190619!2d21.009283576752935!3d52.2190378584682!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ecce91dd158b3%3A0x188bc853d7b6b561!2sWydzia%C5%82%20Elektroniki%20i%20Technik%20Informacyjnych%2C%20Politechnika%20Warszawska!5e1!3m2!1spl!2spl!4v1747580413613!5m2!1spl!2spl"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade">
            </iframe>
            <p>{address}</p>
        </div>
    );

}

function Contact({ businessData }) {
    return (
        <div>
            <h2>Contact</h2>
            <p>Phone: {businessData.phone}</p>
        </div>
    );
}

function OpeningHours({ openingHours }) {
    return (<div>{openingHours}</div>)
}

function About({ description }) {
    return (
        <div>
            <h1>About</h1>
            <p>{description}</p>
        </div>
    );
}

function Workers({ workers }) {
    const { t } = useTranslation("businessPage");

    return (
        <div>
            <h2>{t("informationPanel.personnel")}</h2>
            {workers.map(worker => <PersonnelIcon key={worker.id} person={worker} />)}
        </div>
    );
}




function mapServicesToPersonnel(services, personnel) {
    return personnel.map(person => {
        const personServices = services.filter(service =>
            // Line 154 should be changed to:
            person.offers.some(offer => offer.service_id === service.id)
        );
        return { ...person, services: personServices };
    });
}

const MOCK_DATA_BUSINESS_INFORMATION = {
    id: 1,
    images: [
        "https://cdn.pixabay.com/photo/2018/04/05/02/52/room-3291779_1280.jpg",
        "https://cdn.pixabay.com/photo/2018/04/13/07/14/furniture-3315726_1280.jpg",
        "https://cdn.pixabay.com/photo/2018/04/13/07/14/furniture-3315726_1280.jpg",
        "https://cdn.pixabay.com/photo/2018/04/13/07/14/furniture-3315726_1280.jpg",
    ],
    title: "Barber Bartek",
    category: "Barber",
    address: "warszawa",
    description: "gole gole gole",
    openingHours: "10-16",
    phoneNumber: "+48 123 456 789",
    services: [
        {
            id: 1,
            title: "Golenie",
            duration: "1.5h",
            price: 100,
            currency: "zl",
            requiresPersonnel: true
        },
        {
            id: 2,
            title: "Masowanie",
            duration: "1.5h",
            price: 100,
            currency: "zl",
            requiresPersonnel: true
        },
        {
            id: 2,
            title: "Solariumn",
            duration: "1.5h",
            price: 100,
            currency: "zl",
            requiresPersonnel: false
        },
        {
            id: 3,
            title: "Masowanie",
            duration: "1.5h",
            price: 100,
            currency: "zl",
            requiresPersonnel: true
        }],
    personel: [
        {
            id: 1,
            name: "Jan",
            surname: "Kowalski",
            role: "Barber",
            image: "https://cdn.pixabay.com/photo/2018/04/05/02/52/room-3291779_1280.jpg",
            services: [1, 2]
        },
        {
            id: 2,
            name: "Anna",
            surname: "Nowak",
            role: "Barber",
            image: "https://cdn.pixabay.com/photo/2018/04/05/02/52/room-3291779_1280.jpg",
            services: [3]
        }
    ]
}


const MOCK_DATA_REVIEWS = [
    {
        id: 1,
        author: "Kowalski Jan",
        rating: 5,
        comment: "Świetna obsługa!",
        date: "2023-10-01"
    },
    {
        id: 2,
        author: "Nowak Anna",
        rating: 4,
        comment: "Bardzo zadowolona z usług.",
        date: "2023-10-02"
    }
]

export async function loader({ request, params }) {

    const businessDetailsresponse = await fetchBusinessDetails(params.businessId);
    const businessData = await businessDetailsresponse.json();
    // const reviewsResponse = await fetchReviews(params.businessId);
    // const reviews = await reviewsResponse.json();

    return { businessData, reviews: MOCK_DATA_REVIEWS };
}