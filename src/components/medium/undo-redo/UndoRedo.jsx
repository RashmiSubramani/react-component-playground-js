import { useState } from "react";

function UndoRedo() {
  const [text, setText] = useState("");
  const [history, setHistory] = useState([""]); // History of all text changes (array of strings)
  const [currentStep, setCurrentStep] = useState(0); // Which history index we are currently on

  //When user types → update text + history
  function handleChange(e) {
    const newValue = e.target.value;

    // When the user types AFTER undo,
    // we must remove "future" history entries
    const updateHistory = history.slice(0, currentStep + 1);
    setHistory([...updateHistory, newValue]); // Add new value to updated history
    setCurrentStep(updateHistory.length); // Move pointer to the latest step

    // Update textarea
    setText(newValue);

    // history = ["", "h", "he", "hel", "hell", "hello"];
    // currentStep = 5; // pointing to "hello"
    // text = "hello";
    // -- Step 1: compute updateHistory
    // updateHistory = history.slice(0, currentStep + 1)
    //    = history.slice(0, 6)
    //    = ["", "h", "he", "hel", "hell", "hello"]
    // currentStep is still 5 here
    // -- Step 2: Add newValue to history
    // history becomes: ["", "h", "he", "hel", "hell", "hello", "hello!"]
    // currentStep is still 5 here
    // -- Step 3: Move pointer to latest entry
    // setCurrentStep(updateHistory.length)
    // updateHistory.length = 6
    // ➡️ currentStep becomes 6
    // -- Step 4: Update text
    // text = "hello!"

    // Final after handleChange
    // history = ["", "h", "he", "hel", "hell", "hello", "hello!"]
    // currentStep = 6   // 🔥 Now pointing to "hello!"
    // text = "hello!"
  }

  // Redo: Move forward in history
  function handleRedo() {
    // Only redo if we are not at the last step
    if (currentStep < history.length - 1) {
      setCurrentStep((prev) => prev + 1);

      // Update the textarea with the next history value
      setText(history[currentStep + 1]);
    }

    // Starting again from:

    // history = ["", "h", "he", "hel", "hell", "hello", "hello!"]
    // currentStep = 6         // "hello!"
    // text = "hello!"

    // Undo Step 1: Check if undo possible
    // Yes, because:
    // currentStep > 0
    // 🟢 currentStep = 6

    // Undo Step 2: Move pointer backward
    // currentStep becomes 5
    // 🟡 currentStep = 5

    // Undo Step 3: Update text
    // text = history[5] = "hello"

    // Final after Undo
    // currentStep = 5      // 🔥 now pointing to "hello"
    // text = "hello"
  }

  //Undo: Move backward in history
  function handleUndo() {
    // Only undo if we are not already at the first step
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);

      // Update the textarea with the previous history value
      setText(history[currentStep - 1]);
    }

    // Now starting from:

    // history = ["", "h", "he", "hel", "hell", "hello", "hello!"]
    // currentStep = 5
    // text = "hello"

    // Redo Step 1: Check if redo possible
    // currentStep < history.length - 1
    // 5 < 6  → true
    // 🟢 currentStep = 5

    // Redo Step 2: Move pointer forward
    // currentStep becomes 6
    // 🟡 currentStep = 6

    // Redo Step 3: Update text
    // text = history[6] = "hello!"

    // Final after Redo
    // currentStep = 6      // 🔥 pointing to "hello!"
    // text = "hello!"
  }

  return (
    <div className="undoRedo">
      <h1>Undo Redo History</h1>

      <div className="container">
        {/* Textarea input */}
        <textarea
          className="textarea"
          onChange={handleChange}
          value={text}
          data-testid="textarea"
        />
      </div>

      <div className="buttons">
        {/* Redo button */}
        <button
          onClick={handleRedo}
          data-testid="redo-button"
          disabled={currentStep === history.length - 1} // disable if no redo possible
        >
          Redo
        </button>

        {/* Undo button */}
        <button
          onClick={handleUndo}
          data-testid="undo-button"
          disabled={currentStep === 0} // disable if no undo possible
        >
          Undo
        </button>
      </div>
    </div>
  );
}

export default UndoRedo;

// | Action                | What Happens                                            |
// | --------------------- | ------------------------------------------------------- |
// | **Typing**            | Saves each version to history and moves pointer forward |
// | **Undo**              | Moves pointer backward and restores older text          |
// | **Redo**              | Moves pointer forward and restores newer text           |
// | **Typing after Undo** | Deletes future history and starts new branch            |
