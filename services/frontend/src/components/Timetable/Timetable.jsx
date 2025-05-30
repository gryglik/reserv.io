import classes from './Timetable.module.css';

const days = ['Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Nd'];
const hours = Array.from({ length: 13 }, (_, i) => i + 8);
const hourHeight = 60;

export default function Timetable({ appointments = [], weekStart = new Date() }) {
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
                        new Date(appt.start).toISOString().startsWith(dayDate)
                    );

                    return (
                        <div key={dayIndex} className={classes.dayColumn}>
                            {hours.map(hour => (
                                <div key={hour} className={classes.hourCell}></div>
                            ))}
                            {dayAppointments.map(appt => {
                                const start = getTimeFraction(appt.start);
                                const end = getTimeFraction(appt.end);
                                const top = (start - 8) * hourHeight;
                                const height = (end - start) * hourHeight;

                                return (
                                    <div
                                        key={appt.id}
                                        className={classes.appointment}
                                        style={{ top: `${top}px`, height: `${height}px` }}
                                    >
                                        <strong>{appt.client}</strong>
                                        <div className={classes.time}>
                                            {new Date(appt.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} –{' '}
                                            {new Date(appt.end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
