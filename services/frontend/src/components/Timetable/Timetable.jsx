import { useState } from 'react';
import classes from './Timetable.module.css';

const days = ['Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Nd'];
const hours = Array.from({ length: 9 }, (_, i) => i + 8);
const hourHeight = 60;

export default function Timetable({ appointments = [], weekStart = new Date() }) {
    const [selectedAppointment, setSelectedAppointment] = useState(null);

    const getDayDate = (offset) => {
        const date = new Date(weekStart);
        date.setDate(date.getDate() + offset);
        return date.toISOString().split('T')[0];
    };

    const getTimeFraction = (date) => {
        const d = new Date(date);
        return d.getHours() + d.getMinutes() / 60;
    };

    return (
        <div className={classes.calendar}>
            <div className={classes.header}>
                <div className={classes.timeCol}></div>
                {days.map((day, i) => (
                    <div key={i} className={classes.headerCell}>{day}</div>
                ))}
            </div>
            <div className={classes.body}>
                <div className={classes.timeCol}>
                    {hours.map(hour => (
                        <div key={hour} className={classes.hourCell}>{hour}:00</div>
                    ))}
                </div>
                {days.map((_, dayIndex) => {
                    const dayDate = getDayDate(dayIndex);
                    const dayAppointments = appointments.filter(appt =>
                        new Date(appt.start_time).toISOString().startsWith(dayDate)
                    );

                    return (
                        <div key={dayIndex} className={classes.dayColumn}>
                            {hours.map(hour => (
                                <div key={hour} className={classes.hourCell}></div>
                            ))}
                            {dayAppointments.map(appt => {
                                const start = getTimeFraction(appt.start_time);
                                const end = getTimeFraction(appt.end_time);
                                const top = (start - 8) * hourHeight;
                                const height = (end - start) * hourHeight;

                                return (
                                    <div
                                        key={appt.id}
                                        className={classes.appointment}
                                        style={{ top: `${top}px`, height: `${height}px` }}
                                        onClick={() => setSelectedAppointment(appt)}
                                    >
                                        {/* <strong>{appt.client_name}</strong> */}
                                        <div className={classes.time}>
                                            {new Date(appt.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} –{' '}
                                            {new Date(appt.end_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    );
                })}
            </div>

            {selectedAppointment && (
                <div className={classes.modalOverlay} onClick={() => setSelectedAppointment(null)}>
                    <div className={classes.modal} onClick={(e) => e.stopPropagation()}>
                        <h3>Szczegóły wizyty</h3>
                        <p><strong>Klient:</strong> {selectedAppointment.client_name}</p>
                        <p><strong>Status zadatku:</strong> {selectedAppointment.deposit_status}</p>
                        <p><strong>Usługa:</strong> {selectedAppointment.service}</p>
                        <p><strong>Status wizyty:</strong> {selectedAppointment.status}</p>
                        <button onClick={() => setSelectedAppointment(null)}>Zamknij</button>
                    </div>
                </div>
            )}
        </div>
    );
}
