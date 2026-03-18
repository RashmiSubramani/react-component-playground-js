import { useState } from "react";
import { FiChevronLeft, FiChevronRight, FiPlus, FiX } from "react-icons/fi";
import "./styles.css";

const CalendarEventManagement = () => {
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
  const today = new Date();

  /* ------------------ DATE CALCULATIONS ------------------ */

  // Number of days in current month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  // Day index (0-6) of first day of the month
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  /* ------------------ MONTH NAVIGATION ------------------ */

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  };

  /* ------------------ MODAL HANDLERS ------------------ */

  const openAddEventModal = () => {
    setValidationError("");
    setEventTitle("");
    setEventDate("");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setValidationError("");
  };

  /* ------------------ EVENT CRUD ------------------ */

  const saveEvent = () => {
    // Basic validation
    if (!eventTitle.trim()) {
      setValidationError("Please enter event title");
      return;
    }

    if (!eventDate) {
      setValidationError("Please select event date");
      return;
    }

    const newEvent = {
      id: Date.now(),
      title: eventTitle,
    };

    setEvents((prev) => ({
      ...prev,
      [eventDate]: prev[eventDate]
        ? [...prev[eventDate], newEvent]
        : [newEvent],
    }));

    closeModal();
  };

  const deleteEvent = (eventId, date) => {
    setEvents((prev) => {
      const updatedEvents = prev[date].filter((e) => e.id !== eventId);

      // Remove key if no events left for that date
      if (updatedEvents.length === 0) {
        const copy = { ...prev };
        delete copy[date];
        return copy;
      }

      return { ...prev, [date]: updatedEvents };
    });
  };

  /* ------------------ HELPERS ------------------ */

  const isToday = (day) => {
    return (
      day === today.getDate() &&
      currentMonth === today.getMonth() &&
      currentYear === today.getFullYear()
    );
  };

  const getEventsForDay = (day) => {
    const dateKey = `${currentYear}-${String(currentMonth + 1).padStart(
      2,
      "0"
    )}-${String(day).padStart(2, "0")}`;
    return events[dateKey] || [];
  };

  /* ------------------ RENDER CALENDAR ------------------ */

  const renderCalendarDays = () => {
    const days = [];

    // Empty cells before first day
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="ce-day-empty" />);
    }

    // Actual days
    for (let day = 1; day <= daysInMonth; day++) {
      const dayEvents = getEventsForDay(day);

      days.push(
        <div
          key={day}
          className={`ce-day ${isToday(day) ? "ce-today" : ""}`}
          data-testid={`day-${day}`}
        >
          <span className="ce-day-number">{day}</span>
          <div className="ce-events">
            {dayEvents.map((event) => (
              <div key={event.id} className="ce-event-item">
                <span>{event.title}</span>
                <button
                  className="ce-delete-btn"
                  data-testid="delete-event-btn"
                  onClick={() =>
                    deleteEvent(
                      event.id,
                      `${currentYear}-${String(currentMonth + 1).padStart(
                        2,
                        "0"
                      )}-${String(day).padStart(2, "0")}`
                    )
                  }
                >
                  <FiX size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return days;
  };

  /* ------------------ JSX ------------------ */

  return (
    <div className="ce-app" data-testid="calendar-container">
      <div className="ce-header">
        <button
          data-testid="prev-month-btn"
          className="ce-nav-btn"
          onClick={goToPreviousMonth}
        >
          <FiChevronLeft />
        </button>

        <span data-testid="month-year-display">
          {monthNames[currentMonth]} {currentYear}
        </span>

        <button
          data-testid="next-month-btn"
          className="ce-nav-btn"
          onClick={goToNextMonth}
        >
          <FiChevronRight />
        </button>
      </div>

      <button
        data-testid="add-event-btn"
        className="ce-add-event-btn"
        onClick={openAddEventModal}
      >
        <FiPlus /> Add Event
      </button>

      <div className="ce-grid">
        <div className="ce-weekdays">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="ce-weekday">
              {d}
            </div>
          ))}
        </div>

        <div className="ce-days-grid">{renderCalendarDays()}</div>
      </div>

      {showModal && (
        <div className="ce-modal-overlay" data-testid="event-modal">
          <div className="ce-modal">
            {/* ---------- Modal Header ---------- */}
            <div className="ce-modal-header">
              <h3>Add Event</h3>
              <button
                onClick={closeModal}
                className="ce-close-btn"
                data-testid="close-modal-btn"
              >
                <FiX />
              </button>
            </div>

            {/* ---------- Modal Body ---------- */}
            <div className="ce-modal-body">
              {/* Validation Error */}
              {validationError && (
                <div className="ce-error-message" data-testid="validation-error">
                  {validationError}
                </div>
              )}

              {/* Event Title */}
              <div className="ce-form-group">
                <label>Event Title:</label>
                <input
                  type="text"
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  placeholder="Enter event title"
                  data-testid="event-title-input"
                />
              </div>

              {/* Event Date */}
              <div className="ce-form-group">
                <label>Event Date:</label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  data-testid="event-date-input"
                />
              </div>
            </div>

            {/* ---------- Modal Footer ---------- */}
            <div className="ce-modal-footer">
              <button
                onClick={saveEvent}
                className="ce-save-btn"
                data-testid="save-event-btn"
              >
                Save Event
              </button>
              <button onClick={closeModal} className="ce-cancel-btn">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarEventManagement;
