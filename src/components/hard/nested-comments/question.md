# Nested Comments --- Final Problem Statement

Build a nested comments component with the following functionality:

### **1. Add Top-Level Comments**

-   There must be an input box (`data-testid="new-comment-input"`) to
    enter a new top-level comment.\
-   A button to submit it (`data-testid="add-comment-btn"`).\
-   Empty or whitespace-only input must NOT create a comment.

### **2. Add Replies (Infinite Nesting)**

-   Every comment should display a **Reply** button
    (`data-testid="reply-btn-{id}`).\
-   Clicking it should open a reply input
    (`data-testid="reply-input-{id}") and a submit button (`data-testid="submit-reply-{id}\`).\
-   Submitting creates a nested reply **under that specific comment**,
    preserving hierarchy.\
-   Replies can themselves be replied to → infinite nesting.

### **3. Independent Reply Boxes**

-   Opening a reply input for one comment must not affect reply inputs
    for other comments.\
-   Each comment manages its own reply box state.

### **4. Rendering & Structure**

-   Each comment and reply must be rendered in a container:\
    `data-testid="comment-{id}"`\
-   Replies must render inside their parent's container.

### **5. ID Rules**

-   Each comment (top-level or nested) must have a **unique numeric
    ID**.\
-   These IDs must be used in all `data-testid` attributes.

### **6. Initial Data**

-   On load, preload comments from a `mock.json` file containing an
    array of comment objects:\
    `{ id, text, replies: [...] }`\
-   The `replies` field contains nested comment objects with the same
    shape.
