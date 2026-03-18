import { useState, useEffect } from "react";
import "./styles.css";

function WordCounter() {
  const [text, setText] = useState("");
  const [count, setCount] = useState([]);

  function handleCount() {
    // 1. Clean the input → lowercase + remove non-alphabets + trim spaces
    const cleaned = text
      .toLowerCase()
      .replace(/[^a-z\s]/g, " ") // replace punctuation/numbers with space
      .trim();

    // If cleaned text is empty → no words to count
    if (!cleaned) {
      setCount([]);
      return;
    }

    // 2. Split into words (split on one or more spaces)
    const words = cleaned.split(/\s+/);

    // 3. Count frequency using a simple object
    const freq = {};
    words.forEach((w) => {
      freq[w] = (freq[w] || 0) + 1; // increment count
    });

    // 4. Convert object to array and sort by frequency (descending)
    const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1]);

    // 5. Update state → UI will show results
    setCount(sorted);
  }

  // Run handleCount() every time `text` changes
  useEffect(() => {
    handleCount();
  }, [text]);

  console.log(count);
  return (
    <div className="wordCounter">
      <h1>Word Counter</h1>

      <div className="container">
        <textarea
          className="textarea"
          placeholder="Type your text here"
          data-testid="textarea"
          onChange={(e) => setText(e.target.value)}
        ></textarea>

        {/* Display result on if there are any characters or words */}

        {count.length > 0 && (
          <div className="results">
            <h3>Word Frequencies</h3>
            <ul data-testid="result-list">
              {count.map(([word, count], index) => (
                <li key={word} data-testid={`word-${word}`}>
                  <strong>{word} count</strong>: {count} Times
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
export default WordCounter;
