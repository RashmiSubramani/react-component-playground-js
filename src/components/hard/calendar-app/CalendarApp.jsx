import { useState, useMemo } from "react";
import { FiChevronLeft, FiChevronRight, FiPlus, FiX } from "react-icons/fi";
import "./styles.css";

const CalendarApp = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [eventTitle, setEventTitle] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [validationError, setValidationError] = useState("");

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const today = useMemo(() => new Date(), []);

  // Date helpers
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const getDateKey = (year, month, day) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(
      2,
      "0"
    )}`;

  /* -------- Navigation -------- */
  const goToPreviousMonth = () =>
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));

  const goToNextMonth = () =>
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));

  /* -------- Modal -------- */
  const openModal = () => {
    setValidationError("");
    setEventTitle("");
    setEventDate("");
    setShowModal(true);
  };

  const closeModal = () => setShowModal(false);

  /* -------- Event CRUD -------- */
  const saveEvent = () => {
    if (!eventTitle.trim() || !eventDate) {
      setValidationError("Title and date are required");
      return;
    }

    const newEvent = { id: Date.now(), title: eventTitle };

    setEvents((prev) => ({
      ...prev,
      [eventDate]: prev[eventDate]
        ? [...prev[eventDate], newEvent]
        : [newEvent],
    }));

    closeModal();
  };

  const deleteEvent = (eventId, dateKey) => {
    setEvents((prev) => {
      const updated = prev[dateKey].filter((e) => e.id !== eventId);
      if (updated.length === 0) {
        const copy = { ...prev };
        delete copy[dateKey];
        return copy;
      }
      return { ...prev, [dateKey]: updated };
    });
  };

  /* -------- Helpers -------- */
  const isToday = (day) =>
    day === today.getDate() &&
    currentMonth === today.getMonth() &&
    currentYear === today.getFullYear();

  const getEventsForDay = (day) =>
    events[getDateKey(currentYear, currentMonth, day)] || [];

  return (
    <div className="ca-app" data-testid="calendar-container">
      <CalendarHeader
        month={monthNames[currentMonth]}
        year={currentYear}
        onPrev={goToPreviousMonth}
        onNext={goToNextMonth}
      />

      <button
        className="ca-add-event-btn"
        data-testid="add-event-btn"
        onClick={openModal}
      >
        <FiPlus /> Add Event
      </button>

      <CalendarGrid
        daysInMonth={daysInMonth}
        firstDayOfMonth={firstDayOfMonth}
        isToday={isToday}
        getEventsForDay={getEventsForDay}
        getDateKey={getDateKey}
        currentMonth={currentMonth}
        currentYear={currentYear}
        onDeleteEvent={deleteEvent}
      />

      <EventModal
        show={showModal}
        onClose={closeModal}
        onSave={saveEvent}
        eventTitle={eventTitle}
        setEventTitle={setEventTitle}
        eventDate={eventDate}
        setEventDate={setEventDate}
        validationError={validationError}
      />
    </div>
  );
};

export default CalendarApp;

const CalendarHeader = ({ month, year, onPrev, onNext }) => (
  <div className="ca-header">
    <button className="ca-nav-btn" onClick={onPrev} data-testid="prev-month-btn">
      <FiChevronLeft />
    </button>
    <span data-testid="month-year-display">
      {month} {year}
    </span>
    <button className="ca-nav-btn" onClick={onNext} data-testid="next-month-btn">
      <FiChevronRight />
    </button>
  </div>
);

const CalendarGrid = ({
  daysInMonth,
  firstDayOfMonth,
  isToday,
  getEventsForDay,
  getDateKey,
  currentMonth,
  currentYear,
  onDeleteEvent,
}) => {
  const days = [];

  // Empty cells
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(<div key={`empty-${i}`} className="ca-empty-day" />);
  }

  // Actual days
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(
      <CalendarDay
        key={day}
        day={day}
        isToday={isToday(day)}
        events={getEventsForDay(day)}
        dateKey={getDateKey(currentYear, currentMonth, day)}
        onDeleteEvent={onDeleteEvent}
      />
    );
  }

  return (
    <div className="ca-grid">
      <div className="ca-weekdays">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="ca-weekday">
            {d}
          </div>
        ))}
      </div>
      <div className="ca-days-grid">{days}</div>
    </div>
  );
};

const CalendarDay = ({ day, isToday, events, dateKey, onDeleteEvent }) => (
  <div className={`ca-day ${isToday ? "ca-today" : ""}`} data-testid={`day-${day}`}>
    <span className="ca-day-number">{day}</span>

    {events.map((event) => (
      <div key={event.id} className="ca-event">
        <span>{event.title}</span>
        <button
          className="ca-delete-btn"
          onClick={() => onDeleteEvent(event.id, dateKey)}
        >
          <FiX size={12} />
        </button>
      </div>
    ))}
  </div>
);

const EventModal = ({
  show,
  onClose,
  onSave,
  eventTitle,
  setEventTitle,
  eventDate,
  setEventDate,
  validationError,
}) => {
  if (!show) return null;

  return (
    <div className="ca-modal-overlay" data-testid="event-modal">
      <div className="ca-modal">
        <div className="ca-modal-header">
          <h3>Add Event</h3>
          <button className="ca-close-btn" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className="ca-modal-body">
          {validationError && (
            <div className="ca-error-message">{validationError}</div>
          )}

          <input
            value={eventTitle}
            onChange={(e) => setEventTitle(e.target.value)}
            placeholder="Event title"
          />

          <input
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
          />
        </div>

        <div className="ca-modal-footer">
          <button className="ca-save-btn" onClick={onSave}>Save</button>
          <button className="ca-cancel-btn" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};
