import { useParams } from "react-router-dom";
import { useCallback } from "react";
import { useFetch } from "../../hooks/useFetch";
import { fetchOwnerSalons, fetchSalonImage } from "../../util/ApiCalls";
import classes from "./BizBusiness.module.css";

export default function BizBusiness() {
    const { businessId } = useParams();
    const ownerId = 3;
    const fetchSalons = useCallback(() => fetchOwnerSalons(ownerId), [ownerId]);
    const [isFetching, error, salons] = useFetch(fetchSalons, []);

    const salon = salons.find((salon) => salon.id.toString() === businessId);

    const imagePath = salon?.image_paths?.[0] ?? null;

    const fetchImage = useCallback(() => {
    if (!imagePath) return Promise.resolve(null);
    return fetchSalonImage(imagePath);
    }, [imagePath]);

    const [isImgLoading, imgError, imageUrl] = useFetch(fetchImage, null);

    if (isFetching) return <p>Ładowanie...</p>;
    if (!salon) return <p>Nie znaleziono salonu.</p>;

    return (
    <div className={classes.container}>
        <h1 className={classes.title}>{salon.name}</h1>

        {isImgLoading && <p>Ładowanie zdjęcia...</p>}
        {imgError && <p>Błąd ładowania zdjęcia</p>}

        {!isImgLoading && !imgError && imageUrl && (
        <img src={imageUrl} alt={salon.name} className={classes.image} />
        )}

        {!imagePath && (
        <div className={classes.imagePlaceholder}>Brak zdjęcia</div>
        )}
    </div>
    );
}
