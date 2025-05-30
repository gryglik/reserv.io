import React, { useState } from 'react';
import Timetable from '../../components/Timetable/Timetable';
import styles from './BizTimetable.module.css';

export default function BizTimetable() {
    const [appointments, setAppointments] = useState([
        {
            id: 1,
            client: 'Anna',
            start: '2025-06-02T10:00:00',
            end: '2025-06-02T11:30:00',
        }
    ]);

    const [weekStart, setWeekStart] = useState(getStartOfWeek(new Date()));

    function getStartOfWeek(date) {
        const d = new Date(date);
        const day = d.getDay();
        const diff = d.getDate() - (day === 0 ? 6 : day - 1); // Poniedziałek
        d.setDate(diff);
        d.setHours(0, 0, 0, 0);
        return d;
    }

    const goToPreviousWeek = () => {
        const newDate = new Date(weekStart);
        newDate.setDate(newDate.getDate() - 7);
        setWeekStart(newDate);
    };

    const goToNextWeek = () => {
        const newDate = new Date(weekStart);
        newDate.setDate(newDate.getDate() + 7);
        setWeekStart(newDate);
    };

    const formatDateRange = (start) => {
        const end = new Date(start);
        end.setDate(end.getDate() + 6);

        const format = (date) =>
            date.toLocaleDateString('pl-PL', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
            });

        return `${format(start)} – ${format(end)}`;
    };

    return (
        <div className={styles.container}>
            <h1>Grafik wizyt</h1>

            <div className={styles.header}>
                <button onClick={goToPreviousWeek}>← Poprzedni tydzień</button>

                <h2 className={styles.title}>
                    Tydzień: {formatDateRange(weekStart)}
                </h2>

                <button onClick={goToNextWeek}>Następny tydzień →</button>
            </div>

            <Timetable appointments={appointments} weekStart={weekStart} />
        </div>
    );
}
