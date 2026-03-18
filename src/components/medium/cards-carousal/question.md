# Cards Carousel — Problem Statement

- Build a card carousel component in React.
- The component receives a prop `cards`, which is an array of objects each having:
  - `title`
  - `description`
- Initially display the first card (title + description).
- Provide **Next** and **Previous** buttons to navigate through cards.
  - **Previous** should go to the previous card.
  - **Next** should go to the next card.
  - Buttons should be disabled at the ends (first / last).
- Show a label like **"1 of 5"** indicating the current card index and total.
- If `cards` is empty, render **"No cards available"**.
- Handle the case when there's exactly one card gracefully (buttons disabled / hidden as needed).
