import React, { useState, useRef, useEffect } from "react";
import { Plus, X } from "lucide-react";
import "./styles.css";

/* -------------------- CONSTANTS -------------------- */

const COLORS = [
  "#FFFA65",
  "#FF9AA2",
  "#FFB7B2",
  "#FFDAC1",
  "#E2F0CB",
  "#B5EAD7",
  "#C7CEEA",
];

const NOTE_WIDTH = 200;
const NOTE_HEIGHT = 150;
const GAP = 15;
const COLUMNS = 3;

/* -------------------- HELPERS -------------------- */
// Pick a random background color
function getRandomColor() {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
}

// Convert index → grid position (x, y)
function getGridPosition(index) {
  const col = index % COLUMNS;
  const row = Math.floor(index / COLUMNS);

  return {
    x: col * (NOTE_WIDTH + GAP),
    y: row * (NOTE_HEIGHT + GAP),
  };
}

/* -------------------- MAIN COMPONENT -------------------- */
function StickyNote() {
  const [notes, setNotes] = useState([]);
  const containerRef = useRef(null);

  /* Bring clicked note to front by reordering array */
  const bringNoteToFront = (id) => {
    setNotes((prev) => {
      const note = prev.find((n) => n.id === id);
      if (!note) return prev;

      const remaining = prev.filter((n) => n.id !== id);
      return [...remaining, note]; // last = top
    });
  };

  /* -------------------- ADD NOTE -------------------- */
  const addNote = () => {
    // Track occupied grid positions using Set for O(1) lookup
    const occupiedPositions = new Set(
      notes.map((n) => `${n.position.x},${n.position.y}`)
    );

    let index = 0;
    let position = null;

    // Find first free grid cell
    while (true) {
      const pos = getGridPosition(index);
      const key = `${pos.x},${pos.y}`;

      if (!occupiedPositions.has(key)) {
        position = pos;
        break;
      }
      index++;
    }

    const newNote = {
      id: Date.now(),
      text: "",
      color: getRandomColor(),
      position,
      isDragging: false,
      offset: { x: 0, y: 0 },
    };

    setNotes((prev) => [...prev, newNote]);
  };

  /* -------------------- REMOVE NOTE -------------------- */
  const removeNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  /* -------------------- UPDATE TEXT -------------------- */
  const updateText = (id, text) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, text } : n)));
  };

  /* -------------------- DRAG START -------------------- */
  const onMouseDown = (e, id) => {
    e.preventDefault();

    const rect = containerRef.current.getBoundingClientRect();
    const note = notes.find((n) => n.id === id);
    if (!note) return;

    bringNoteToFront(id);

    const offsetX = e.clientX - rect.left - note.position.x;
    const offsetY = e.clientY - rect.top - note.position.y;

    setNotes((prev) =>
      prev.map((n) =>
        n.id === id
          ? { ...n, isDragging: true, offset: { x: offsetX, y: offsetY } }
          : n
      )
    );
  };

  /* -------------------- DRAG MOVE -------------------- */
  const onMouseMove = (e) => {
    // If no note is being dragged, exit early
    if (notes.every((n) => !n.isDragging)) return;

    const rect = containerRef.current.getBoundingClientRect();

    setNotes((prev) =>
      prev.map((n) => {
        if (!n.isDragging) return n;

        let x = e.clientX - rect.left - n.offset.x;
        let y = e.clientY - rect.top - n.offset.y;

        // Clamp inside container
        x = Math.max(0, Math.min(x, rect.width - NOTE_WIDTH));
        y = Math.max(0, Math.min(y, rect.height - NOTE_HEIGHT));

        return { ...n, position: { x, y } };
      })
    );
  };

  /* -------------------- DRAG END -------------------- */
  const onMouseUp = () => {
    setNotes((prev) =>
      prev.map((n) => (n.isDragging ? { ...n, isDragging: false } : n))
    );
  };

  /* Auto-scroll container when new note is added */
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [notes.length]);

  /* -------------------- RENDER -------------------- */
  return (
    <div
      className="container"
      ref={containerRef}
      data-testid="sticky-notes-container"
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height:
            notes.length === 0
              ? "100%"
              : Math.max(...notes.map((n) => n.position.y + NOTE_HEIGHT)) + 30,
        }}
      >
        {notes.map(({ id, text, color, position }, index) => (
          <div
            key={id}
            className="note"
            data-testid="sticky-note"
            style={{
              backgroundColor: color,
              left: position.x,
              top: position.y,
              position: "absolute",
              cursor: "grab",
              userSelect: "none",
              zIndex: index + 1, // order in array controls stacking
            }}
            onMouseDown={(e) => onMouseDown(e, id)}
          >
            {/* Close button */}
            <button
              className="close-btn"
              data-testid="close-button"
              onClick={(e) => {
                e.stopPropagation();
                removeNote(id);
              }}
              onMouseDown={(e) => e.stopPropagation()}
            >
              <X size={16} />
            </button>

            {/* Text area */}
            <textarea
              className="note-textarea"
              data-testid="note-textarea"
              placeholder="Enter Text"
              value={text}
              onChange={(e) => updateText(id, e.target.value)}
              onMouseDown={(e) => e.stopPropagation()}
            />
          </div>
        ))}
      </div>

      {/* Add note button */}
      <button
        className="add-note-btn"
        data-testid="add-note-button"
        onClick={addNote}
        style={{ zIndex: 1000 }}
      >
        <Plus size={20} data-testid="icon-add" />
      </button>
    </div>
  );
}

export default StickyNote;
