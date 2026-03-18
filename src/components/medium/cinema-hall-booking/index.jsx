import { useState } from "react";
import "./styles.css";

const ROW = 10;
const COL = 10;

export default function CinemaHallBooking() {
  const [bookedSeats, setBookedSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);

  function getSeatNumber(rowIdx, colIdx) {
    return `${String.fromCharCode(65 + rowIdx)}${colIdx}`;
  }

  function selectSeat(seatNumber) {
    // Prevent selecting booked seats
    if (bookedSeats.includes(seatNumber)) return;

    // Handles clicking on a seat:
    // Selects it if not selected
    // Unselects it if already selected
    setSelectedSeats((prevSeats) =>
      prevSeats.includes(seatNumber)
        ? prevSeats.filter((seat) => seat !== seatNumber)
        : [...prevSeats, seatNumber]
    );
  }

  function bookSeats() {
    if (selectedSeats.length === 0) {
      window.alert("Please select at least one seat");
      return;
    }

    setBookedSeats((prevSeats) => [...prevSeats, ...selectedSeats]);
    // prevSeats = ["A1"]
    // selectedSeats = ["A2", "A3"]
    // bookedSeats becomes:
    //     ["A1", ["A2", "A3"]] ❌ This will happen if we use below commented code

    // setBookedSeats([
    //   ...prevSeats,
    //   selectedSeats,
    // ]);
    setSelectedSeats([]);
  }

  function clearSeats() {
    setSelectedSeats([]);
  }

  function reset() {
    setBookedSeats([]);
    setSelectedSeats([]);
  }

  function getSeatClassName(seatNumber) {
    if (bookedSeats.includes(seatNumber)) return "disabled-seat";
    if (selectedSeats.includes(seatNumber)) return "selected-seat";
    return "seat";
  }

  return (
    <div className="main-container">
      <h1>Cinema Hall</h1>

      <div className="button-section">
        <button data-testid="book-button" onClick={bookSeats}>
          Book Seats
        </button>
        <button data-testid="clear-button" onClick={clearSeats}>
          Clear
        </button>
        <button data-testid="reset-button" onClick={reset}>
          Reset
        </button>
      </div>

      <div className="cinema-hall" data-testid="cinema-hall">
        {Array.from({ length: ROW }, (_, rowIdx) => (
          <div className="row" key={rowIdx}>
            {Array.from({ length: COL }, (_, colIdx) => {
              const seatNumber = getSeatNumber(rowIdx, colIdx);

              return (
                <div
                  key={colIdx}
                  data-testid={`seat-${seatNumber}`}
                  className={`col ${getSeatClassName(seatNumber)}`}
                  onClick={() => selectSeat(seatNumber)}
                >
                  {seatNumber}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
