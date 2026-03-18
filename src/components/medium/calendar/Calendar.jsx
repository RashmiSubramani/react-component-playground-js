import React, { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./styles.css";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  /**
    * new Date(2025, 11, 1)
    Mon Dec 01 2025 00:00:00 GMT+0530 (India Standard Time)

    Eg :
    year = 2025
    month = 1 // February
    new Date(2025, 2, 0) → Feb 28, 2025
    getDate() → 28

    new Date(year, month, day)
    JavaScript thinks like this:

    "Start at day 1 of the given month
    then move (day - 1) steps forward or backward."

    Case 1️⃣ Normal day
        new Date(2025, 3, 1)
        Month = April
        Day = 1
        Move (1 - 1) = 0 steps

    ➡️ April 1

    Case 2️⃣ Day = 0 (this is the confusing one)
        new Date(2025, 3, 0)
        JavaScript calculation:
        Start at April 1
        Move (0 - 1) = -1 step
        ➡️ One step backward

    What is one day before April 1?
    ➡️ March 31
    ✅ That's why day = 0 = last day of previous month


     * month - January is 0, December is 11
     * 3rd param - day of Month
     * getDay() - 0 is Sunday, 6 is Saturday
     * getDate() - returns day of month (1-31)
     */

  const today = new Date();

  /* ---------- Navigation ---------- */
  function goToPrevMonth() {
    setCurrentDate(new Date(year, month - 1, 1));
  }

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  function goToToday() {
    const now = new Date();
    setCurrentDate(new Date(now.getFullYear(), now.getMonth(), 1));
    setSelectedDate(now);
  }

  /* ---------- Helpers ---------- */
  const isSameDate = (d1, d2) =>
    d1 &&
    d2 &&
    d1.getDate() === d2.getDate() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getFullYear() === d2.getFullYear();

  /* ---------- Build Calendar ---------- */
  const days = [];

  // Empty slots before month starts
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(<div key={`empty-${i}`} className="cal-empty" />);
  }

  // Days of month
  for (let day = 1; day <= daysInMonth; day++) {
    const dateObj = new Date(year, month, day);

    const isToday = isSameDate(dateObj, today);
    const isSelected = isSameDate(dateObj, selectedDate);

    days.push(
      <div
        key={day}
        className={`cal-day
          ${isToday ? "cal-today" : ""}
          ${isSelected ? "cal-selected" : ""}`}
        onClick={() => setSelectedDate(dateObj)}
      >
        {day}
      </div>,
    );
  }

  return (
    <div className="cal-wrapper">
      <div className="cal-calendar">
        {/* Header */}
        <div className="cal-header">
          <button className="cal-navBtn" onClick={goToPrevMonth}>
            <FiChevronLeft />
          </button>
          <h2>
            {currentDate.toLocaleString("default", {
              month: "long",
              year: "numeric",
            })}
          </h2>
          <button className="cal-navBtn" onClick={goToNextMonth}>
            <FiChevronRight />
          </button>
        </div>

        {/* Weekdays */}
        <div className="cal-weekdays">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* Days */}
        <div className="cal-days-grid">{days}</div>
      </div>

      {/* Today button */}
      <button className="cal-today-btn" onClick={goToToday}>
        Today
      </button>

      {/* Selected date */}
      {selectedDate && (
        <div className="cal-selected-date">
          Selected Date: <strong>{selectedDate.toDateString()}</strong>
        </div>
      )}
    </div>
  );
};

export default Calendar;

// import { useState } from "react";
// import "./calendar.css";

// function Calendar() {
//   const [currentDate, setCurrentDate] = useState(new Date());

//   const year = currentDate.getFullYear();
//   const month = currentDate.getMonth();

//   // First day of month (0 = Sunday)
//   const firstDay = new Date(year, month, 1).getDay();

//   // Total days in month
//   const daysInMonth = new Date(year, month + 1, 0).getDate();

//   const today = new Date();

//   const days = [];

//   // Empty slots before first day
//   for (let i = 0; i < firstDay; i++) {
//     days.push(null);
//   }

//   // Actual days
//   for (let d = 1; d <= daysInMonth; d++) {
//     days.push(d);
//   }

//   const prevMonth = () =>
//     setCurrentDate(new Date(year, month - 1, 1));

//   const nextMonth = () =>
//     setCurrentDate(new Date(year, month + 1, 1));

//   const isToday = (day) =>
//     day &&
//     day === today.getDate() &&
//     month === today.getMonth() &&
//     year === today.getFullYear();

//   return (
//     <div className="calendar">
//       {/* Header */}
//       <div className="header">
//         <button onClick={prevMonth}>◀</button>
//         <h3>
//           {currentDate.toLocaleString("default", {
//             month: "long",
//           })}{" "}
//           {year}
//         </h3>
//         <button onClick={nextMonth}>▶</button>
//       </div>

//       {/* Weekdays */}
//       <div className="weekdays">
//         {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
//           <div key={d}>{d}</div>
//         ))}
//       </div>

//       {/* Days */}
//       <div className="days">
//         {days.map((day, index) => (
//           <div
//             key={index}
//             className={`day ${isToday(day) ? "today" : ""}`}
//             onClick={() => day && console.log(day)}
//           >
//             {day}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Calendar;
