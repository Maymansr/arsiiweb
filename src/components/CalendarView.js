import { useMemo, useState } from 'react';

const dayNames = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
const monthNames = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

function toKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function CalendarView({ view, setView, date, setDate, items = {}, itemType = 'appointment', onDayAction }) {
  const [selectedDay, setSelectedDay] = useState(toKey(date));
  const year = date.getFullYear();
  const month = date.getMonth();

  function shiftDate(amount) {
    const next = new Date(date);
    if (view === 'month') next.setMonth(next.getMonth() + amount);
    else if (view === 'week') next.setDate(next.getDate() + amount * 7);
    else next.setDate(next.getDate() + amount);
    setDate(next);
  }

  const monthDays = useMemo(() => {
    const first = new Date(year, month, 1);
    const start = new Date(first);
    start.setDate(first.getDate() - ((first.getDay() + 6) % 7));
    return Array.from({ length: 42 }, (_, index) => {
      const day = new Date(start);
      day.setDate(start.getDate() + index);
      return day;
    });
  }, [year, month]);

  const weekDays = useMemo(() => {
    const start = new Date(date);
    start.setDate(date.getDate() - ((date.getDay() + 6) % 7));
    return Array.from({ length: 7 }, (_, index) => {
      const day = new Date(start);
      day.setDate(start.getDate() + index);
      return day;
    });
  }, [date]);

  const title = view === 'month'
    ? `${monthNames[month]} ${year}`
    : view === 'week'
      ? `Semaine du ${weekDays[0].getDate()} ${monthNames[weekDays[0].getMonth()].slice(0, 3)}`
      : `${dayNames[(date.getDay() + 6) % 7]} ${date.getDate()} ${monthNames[month]} ${year}`;

  function selectDay(day) {
    setSelectedDay(toKey(day));
    setDate(day);
  }

  const selectedItems = items[selectedDay] || [];

  return (
    <div className="calendar-card">
      <div className="calendar-toolbar">
        <button type="button" className="calendar-nav" onClick={() => shiftDate(-1)} aria-label="Période précédente">←</button>
        <strong>{title}</strong>
        <button type="button" className="calendar-nav" onClick={() => shiftDate(1)} aria-label="Période suivante">→</button>
        <button type="button" className="calendar-today" onClick={() => setDate(new Date(2026, 10, 29))}>Aujourd’hui</button>
        <div className="calendar-views" aria-label="Type de vue calendrier">
          {['day', 'week', 'month'].map((option) => (
            <button type="button" key={option} className={view === option ? 'active' : ''} onClick={() => setView(option)}>
              {option === 'day' ? 'Jour' : option === 'week' ? 'Semaine' : 'Mois'}
            </button>
          ))}
        </div>
      </div>

      {view === 'month' && (
        <div className="month-calendar">
          {dayNames.map((day) => <div className="month-name" key={day}>{day}</div>)}
          {monthDays.map((day) => {
            const key = toKey(day);
            const dayItems = items[key] || [];
            return (
              <button type="button" key={key} className={`month-day${day.getMonth() !== month ? ' outside' : ''}${key === selectedDay ? ' selected' : ''}`} onClick={() => selectDay(day)}>
                <span>{day.getDate()}</span>
                {dayItems.slice(0, 2).map((item, index) => <i key={index} className={`calendar-dot type-${(item.type || '').toLowerCase()}`} title={item.title || item.type}>{item.time || item.start}</i>)}
              </button>
            );
          })}
        </div>
      )}

      {view === 'week' && (
        <div className="week-calendar">
          {weekDays.map((day) => {
            const key = toKey(day);
            const dayItems = items[key] || [];
            return (
              <button type="button" key={key} className={`week-day${key === selectedDay ? ' selected' : ''}`} onClick={() => selectDay(day)}>
                <b>{dayNames[(day.getDay() + 6) % 7]}</b><strong>{day.getDate()}</strong>
                <div>{dayItems.length ? dayItems.map((item, index) => <i key={index}>{item.time || `${item.start}-${item.end}`}</i>) : <span>Aucun créneau</span>}</div>
              </button>
            );
          })}
        </div>
      )}

      {view === 'day' && (
        <div className="day-calendar">
          {selectedItems.length ? selectedItems.map((item, index) => (
            <div className={`day-slot ${item.type ? item.type.toLowerCase() : itemType}`} key={item.id || index}>
              <time>{item.time || `${item.start} — ${item.end}`}</time>
              <div><b>{item.title || item.type}</b><span>{item.professional || item.address || ''}</span></div>
              {onDayAction && <button type="button" onClick={() => onDayAction(item)}>Gérer</button>}
            </div>
          )) : (
            <div className="calendar-empty"><b>Jour disponible</b><span>Aucune intervention programmée.</span></div>
          )}
        </div>
      )}
    </div>
  );
}
