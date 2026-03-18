import { lazy } from "react";

export const componentRegistry = [
  {
    name: "Accordion",
    path: "accordion",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/accordion/Accordion.jsx")
    ),
    concepts: ["useState", "conditional rendering", "props"],
  },
  {
    name: "Search",
    path: "search",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/search/Search.jsx")
    ),
    concepts: ["useEffect", "debounce", "caching", "API"],
  },
  {
    name: "Pagination",
    path: "pagination",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/pagination/Pagination.jsx")
    ),
    concepts: ["useEffect", "useState", "offset pagination", "API"],
  },
  {
    name: "Pagination (FE)",
    path: "pagination-fe",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/pagination-fe/PaginationFE.jsx")
    ),
    concepts: ["useEffect", "useState", "client-side pagination", "slice"],
  },
  {
    name: "Chips Input",
    path: "chips-input",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/chips-input/ChipsInput.jsx")
    ),
    concepts: ["useState", "onKeyDown", "array manipulation"],
  },
  {
    name: "Progress Bar",
    path: "progress-bar",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/progress-bar/ProgressBar.jsx")
    ),
    concepts: ["useEffect", "useState", "CSS transitions", "accessibility"],
  },
  {
    name: "Todo List",
    path: "todo-list",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/todo-list/TodoList.jsx")
    ),
    concepts: ["useState", "CRUD", "array methods", "conditional styling"],
  },
  {
    name: "Image Slider",
    path: "image-slider",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/image-slider/ImageSlider.jsx")
    ),
    concepts: ["useEffect", "useState", "setInterval", "auto-play"],
  },
  {
    name: "Image Slider (Transition)",
    path: "image-slider-transition",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/image-slider-transition/ImageSliderWithTransition.jsx")
    ),
    concepts: ["useEffect", "useState", "CSS keyframes", "direction state"],
  },
  {
    name: "Comments",
    path: "comments",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/comments/Comments.jsx")
    ),
    concepts: ["recursion", "nested data", "component composition"],
  },
  {
    name: "Analogue Clock",
    path: "analogue-clock",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/analogue-clock/AnalogueClock.jsx")
    ),
    concepts: ["useEffect", "setInterval", "trigonometry", "CSS transforms"],
  },
  {
    name: "Breadcrumb",
    path: "breadcrumb",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/breadcrumb/BreadcrumbBasic.jsx")
    ),
    concepts: ["aria-label", "conditional rendering", "navigation"],
  },
  {
    name: "Chat App",
    path: "chat-app",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/chat-app/ChatApp.jsx")
    ),
    concepts: ["useState", "onKeyDown", "conditional rendering", "chat UI"],
  },
  {
    name: "Countdown Timer",
    path: "countdown-timer",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/countdown-timer/CountdownTimer.jsx")
    ),
    concepts: ["useEffect", "setInterval", "Date API", "countdown"],
  },
  {
    name: "Count-Up Timer",
    path: "count-up-timer",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/count-up-timer/CountUpTimer.jsx")
    ),
    concepts: ["useEffect", "setInterval", "useState", "stopwatch"],
  },
  {
    name: "Dropdown",
    path: "dropdown",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/dropdown/Dropdown.jsx")
    ),
    concepts: ["useRef", "useEffect", "keyboard navigation", "click outside"],
  },
  {
    name: "Dropdown (Multi-Select)",
    path: "dropdown-multi-select",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/dropdown-multi-select/DropdownMultiSelect.jsx")
    ),
    concepts: ["useRef", "useEffect", "multi-select", "checkbox", "click outside"],
  },
  {
    name: "Feed",
    path: "feed",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/feed/Feed.jsx")
    ),
    concepts: ["useState", "form handling", "like toggle", "array methods"],
  },
  {
    name: "Holy Grail Layout",
    path: "holy-grail-layout",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/holy-grail-layout/HolyGrailLayout.jsx")
    ),
    concepts: ["CSS Grid", "grid shorthand", "responsive layout", "media query"],
  },
  {
    name: "Semantic Layout",
    path: "semantic-layout",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/semantic-layout/SemanticLayout.jsx")
    ),
    concepts: ["semantic HTML", "CSS Grid", "grid-template-areas", "responsive layout", "media query"],
  },
  {
    name: "Push Notification",
    path: "push-notification",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/push-notification/PushNotification.jsx")
    ),
    concepts: ["useEffect", "Notification API", "toast", "auto-dismiss", "aria-live"],
  },
  {
    name: "Slider",
    path: "slider",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/slider/Slider.jsx")
    ),
    concepts: ["useState", "input range", "controlled component", "props"],
  },
  {
    name: "Tooltip",
    path: "tooltip",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/tooltip/Tooltip.jsx")
    ),
    concepts: ["useState", "hover events", "CSS positioning", "keyboard accessible"],
  },
  {
    name: "Weather App",
    path: "weather-app",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/weather-app/WeatherApp.jsx")
    ),
    concepts: ["useState", "async/await", "fetch API", "error handling"],
  },
  {
    name: "Data Table",
    path: "data-table",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/data-table/DataTable.jsx")
    ),
    concepts: ["useState", "client-side pagination", "dynamic headers", "slice"],
  },
  {
    name: "Tabs Form",
    path: "tabs-form",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/tabs-form/TabsForm.jsx")
    ),
    concepts: ["useState", "config-driven UI", "validation", "multi-step form"],
  },
  {
    name: "Calendar",
    path: "calendar",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/calendar/Calendar.jsx")
    ),
    concepts: ["useState", "Date API", "grid layout", "date arithmetic"],
  },
  {
    name: "Dynamic Form",
    path: "dynamic-form",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/dynamic-form/DynamicForm.jsx")
    ),
    concepts: ["config-driven UI", "validation", "switch rendering", "multi-field types"],
  },
  {
    name: "Multi-Step Form",
    path: "multi-step-form",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/multi-step-form/MultiStepForm.jsx")
    ),
    concepts: ["useState", "step navigation", "validation", "config-driven UI"],
  },
  {
    name: "Accessible Form",
    path: "accessible-form",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/accessible-form/AccessibleForm.jsx")
    ),
    concepts: ["aria attributes", "validation", "accessibility", "form elements"],
  },
  {
    name: "Socket Chat",
    path: "socket-chat",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/socket-chat/SocketChat.jsx")
    ),
    concepts: ["Socket.IO", "useRef", "useEffect", "real-time", "typing indicator"],
  },
  {
    name: "Image Cropper",
    path: "image-cropper",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/image-cropper/ImageCropper.jsx")
    ),
    concepts: ["useRef", "Canvas API", "mouse events", "FileReader", "drag selection"],
  },
  {
    name: "Multi-Select Input",
    path: "multi-select-input",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/multi-select-input/MultiSelectInput.jsx")
    ),
    concepts: ["useRef", "useEffect", "API", "Set", "keyboard navigation", "pills"],
  },
  {
    name: "Selectable Grid",
    path: "selectable-grid",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/selectable-grid/SelectableGrid.jsx")
    ),
    concepts: ["useCallback", "mouse events", "CSS Grid", "rectangular selection"],
  },
  {
    name: "Stepper",
    path: "stepper",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/stepper/Stepper.jsx")
    ),
    concepts: ["useRef", "useEffect", "progress bar", "step navigation", "dynamic width"],
  },
  {
    name: "Calendar Events",
    path: "calendar-events",
    difficulty: "hard",
    component: lazy(
      () => import("../components/hard/calendar-events/CalendarEvents.jsx")
    ),
    concepts: ["useState", "Date API", "CRUD", "modal", "validation", "event management"],
  },
  {
    name: "Calendar App (Componentized)",
    path: "calendar-app",
    difficulty: "hard",
    component: lazy(
      () => import("../components/hard/calendar-app/CalendarApp.jsx")
    ),
    concepts: ["useMemo", "component composition", "Date API", "CRUD", "modal"],
  },
  {
    name: "File Explorer",
    path: "file-explorer",
    difficulty: "hard",
    component: lazy(
      () => import("../components/hard/file-explorer/FileExplorer.jsx")
    ),
    concepts: ["recursion", "tree structure", "useState", "CRUD"],
  },
  {
    name: "File & Folder Explorer",
    path: "file-folder-explorer",
    difficulty: "hard",
    component: lazy(
      () => import("../components/hard/file-folder-explorer/FileFolderExplorer.jsx")
    ),
    concepts: ["recursion", "tree traversal", "modal", "CRUD", "component composition"],
  },
  {
    name: "Nested Checkboxes",
    path: "nested-checkboxes",
    difficulty: "hard",
    component: lazy(
      () => import("../components/hard/nested-checkboxes/NestedCheckBoxes.jsx")
    ),
    concepts: ["recursion", "tree traversal", "parent-child propagation"],
  },
  {
    name: "OTP Input",
    path: "otp-input",
    difficulty: "hard",
    component: lazy(
      () => import("../components/hard/otp-input/OtpInput.jsx")
    ),
    concepts: ["useRef", "useEffect", "focus management", "paste handling"],
  },
  {
    name: "Comment App",
    path: "comment-app",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/comment-app/CommentApp.jsx")
    ),
    concepts: ["recursion", "nested data", "useState", "CRUD"],
  },
  {
    name: "Pagination (Products)",
    path: "pagination-products",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/pagination-products/PaginationProducts.jsx")
    ),
    concepts: ["useEffect", "useState", "offset pagination", "API", "product cards"],
  },
  {
    name: "Tree Navigation",
    path: "tree-navigation",
    difficulty: "hard",
    component: lazy(
      () => import("../components/hard/tree-navigation/TreeNavigation.jsx")
    ),
    concepts: ["recursion", "tree traversal", "parent-child propagation", "Set", "expand/collapse"],
  },
  {
    name: "Array to Zig Zag",
    path: "array-to-zig-zag",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/array-to-zig-zag/ArrayToZigZag.jsx")
    ),
    concepts: ["useState", "array manipulation", "zig-zag pattern"],
  },
  {
    name: "Asterisk Field Validation",
    path: "asterisk-field-validation",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/asterisk-field-validation/AsteriskFieldValidation.jsx")
    ),
    concepts: ["useState", "form validation", "required fields"],
  },
  {
    name: "Authentication",
    path: "authentication",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/authentication/index.jsx")
    ),
    concepts: ["useContext", "UserProvider", "login/logout", "conditional rendering"],
  },
  {
    name: "Autosave Input (LocalStorage)",
    path: "autosave-input-localstorage",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/autosave-input-localstorage/index.jsx")
    ),
    concepts: ["useState", "useEffect", "localStorage", "auto-save"],
  },
  {
    name: "Back to Top",
    path: "back-to-top",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/back-to-top/index.jsx")
    ),
    concepts: ["useState", "useEffect", "scroll event", "window.scrollTo"],
  },
  {
    name: "Blog Posts",
    path: "blog-posts",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/blog-posts/BlogPosts.jsx")
    ),
    concepts: ["useState", "useEffect", "fetch API", "card layout"],
  },
  {
    name: "Calculate Age",
    path: "calculate-age",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/calculate-age/CalculateAge.jsx")
    ),
    concepts: ["useState", "Date API", "age calculation"],
  },
  {
    name: "Character Count",
    path: "character-count",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/character-count/index.jsx")
    ),
    concepts: ["useState", "string length", "controlled input"],
  },
  {
    name: "Color Explorer",
    path: "color-explorer",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/color-explorer/ColorExplorer.jsx")
    ),
    concepts: ["useState", "filter", "color data", "search"],
  },
  {
    name: "Confirmation Modal",
    path: "confirmation-modal",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/confirmation-modal/ConfirmationModal.jsx")
    ),
    concepts: ["useState", "modal", "confirm/cancel", "callback"],
  },
  {
    name: "Contact Form",
    path: "contact-form",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/contact-form/ContactForm.jsx")
    ),
    concepts: ["useState", "form handling", "validation", "onSubmit"],
  },
  {
    name: "Copy to Clipboard",
    path: "copy-to-clipboard",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/copy-to-clipboard/CopyToClipboard.jsx")
    ),
    concepts: ["navigator.clipboard", "useState", "async/await"],
  },
  {
    name: "Counter",
    path: "counter",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/counter/Counter.jsx")
    ),
    concepts: ["useState", "increment/decrement/reset"],
  },
  {
    name: "Dark Mode Toggle",
    path: "dark-mode-toggle",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/dark-mode-toggle/DarkMode.jsx")
    ),
    concepts: ["useState", "CSS variables", "theme toggle"],
  },
  {
    name: "Dynamic Greeting",
    path: "dynamic-greeting",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/dynamic-greeting/DynamicGreeting.jsx")
    ),
    concepts: ["useState", "Date API", "time-based rendering"],
  },
  {
    name: "Even or Odd",
    path: "even-or-odd",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/even-or-odd/EvenOrOdd.jsx")
    ),
    concepts: ["useState", "modulo operator", "conditional rendering"],
  },
  {
    name: "Focus Input",
    path: "focus-input",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/focus-input/FocusInput.jsx")
    ),
    concepts: ["useRef", "focus", "programmatic DOM access"],
  },
  {
    name: "Frequently Asked Questions",
    path: "frequently-asked-questions",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/frequently-asked-questions/FrequentlyAskedQuestions.jsx")
    ),
    concepts: ["useState", "toggle", "accordion pattern"],
  },
  {
    name: "Get Weekday",
    path: "get-weekday",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/get-weekday/GetWeekday.jsx")
    ),
    concepts: ["useState", "Date API", "getDay"],
  },
  {
    name: "Guess the Number",
    path: "guess-the-number",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/guess-the-number/GuessTheNumber.jsx")
    ),
    concepts: ["useState", "Math.random", "comparison logic"],
  },
  {
    name: "Leap Year",
    path: "leap-year",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/leap-year/LeapYear.jsx")
    ),
    concepts: ["useState", "leap year logic", "conditional rendering"],
  },
  {
    name: "Mortgage Calculator",
    path: "mortgage-calculator",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/mortgage-calculator/MortgageCalculator.jsx")
    ),
    concepts: ["useState", "math formula", "controlled inputs"],
  },
  {
    name: "Navbar",
    path: "navbar",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/navbar/index.jsx")
    ),
    concepts: ["MemoryRouter", "NavLink", "Routes", "active styling"],
  },
  {
    name: "Password Strength",
    path: "password-strength",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/password-strength/PasswordStrength.jsx")
    ),
    concepts: ["useState", "regex validation", "strength meter"],
  },
  {
    name: "Read More",
    path: "read-more",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/read-more/ReadMore.jsx")
    ),
    concepts: ["useState", "string slice", "toggle"],
  },
  {
    name: "Recipe Filter App",
    path: "recipe-filter-app",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/recipe-filter-app/RecipeFilterApp.jsx")
    ),
    concepts: ["useState", "filter", "search", "category filter"],
  },
  {
    name: "Sidebar",
    path: "sidebar",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/sidebar/Sidebar.jsx")
    ),
    concepts: ["useState", "toggle", "CSS transition", "overlay"],
  },
  {
    name: "Tab Switcher",
    path: "tab-switcher",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/tab-switcher/TabSwitcher.jsx")
    ),
    concepts: ["useState", "tab navigation", "conditional rendering"],
  },
  {
    name: "Toggle Button (Custom Hook)",
    path: "toggle-button-with-custom-hook",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/toggle-button-with-custom-hook/ToggleButtonWithCustomHook.jsx")
    ),
    concepts: ["custom hook", "useState", "reusable logic"],
  },
  {
    name: "Toggle Password",
    path: "toggle-password",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/toggle-password/TogglePassword.jsx")
    ),
    concepts: ["useState", "input type toggle", "visibility"],
  },
  {
    name: "UsePrevious Hook Counter",
    path: "useprevioushook-counter",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/useprevioushook-counter/UsePreviousHookCounter.jsx")
    ),
    concepts: ["useRef", "custom hook", "previous value tracking"],
  },
  {
    name: "User Profile",
    path: "user-profile",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/user-profile/UserProfile.jsx")
    ),
    concepts: ["useState", "useEffect", "fetch API", "profile card"],
  },
  {
    name: "Breadcrumb Routes",
    path: "breadcrumb-routes",
    difficulty: "easy",
    component: lazy(
      () => import("../components/easy/breadcrumb-routes/BreadcrumbRoutes.jsx")
    ),
    concepts: ["MemoryRouter", "useLocation", "useParams", "dynamic breadcrumbs", "API"],
  },
  {
    name: "Autosave Form (LocalStorage)",
    path: "autosave-form-localstorage",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/autosave-form-localstorage/index.jsx")
    ),
    concepts: ["useState", "useEffect", "localStorage", "auto-save", "form"],
  },
  {
    name: "Billing Counter",
    path: "billing-counter",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/billing-counter/index.jsx")
    ),
    concepts: ["useState", "queue", "counter logic"],
  },
  {
    name: "Bishop Moves",
    path: "bishop-moves",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/bishop-moves/BishopMoves.jsx")
    ),
    concepts: ["useState", "chess board", "diagonal movement"],
  },
  {
    name: "BMI Calculator",
    path: "bmi-calculator",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/bmi-calculator/BMICalculator.jsx")
    ),
    concepts: ["useState", "math formula", "conditional rendering"],
  },
  {
    name: "Calculator",
    path: "calculator",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/calculator/Calculator.jsx")
    ),
    concepts: ["useState", "eval", "button grid", "display"],
  },
  {
    name: "Captcha Generator",
    path: "captcha-generator",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/captcha-generator/CaptchaGenerator.jsx")
    ),
    concepts: ["useState", "random string", "canvas", "validation"],
  },
  {
    name: "Cards Carousel",
    path: "cards-carousal",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/cards-carousal/CardsCarousal.jsx")
    ),
    concepts: ["useState", "index navigation", "card layout"],
  },
  {
    name: "Cinema Hall Booking",
    path: "cinema-hall-booking",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/cinema-hall-booking/index.jsx")
    ),
    concepts: ["useState", "seat selection", "grid layout", "booking"],
  },
  {
    name: "Color Code Game",
    path: "color-code-game",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/color-code-game/ColorCodeGame.jsx")
    ),
    concepts: ["useState", "random colors", "score tracking"],
  },
  {
    name: "Dice Roller",
    path: "dice-roller",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/dice-roller/DiceRoller.jsx")
    ),
    concepts: ["useState", "Math.random", "animation"],
  },
  {
    name: "Drag and Drop",
    path: "drag-and-drop",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/drag-and-drop/DragAndDrop.jsx")
    ),
    concepts: ["HTML5 drag API", "onDragStart", "onDrop", "state transfer"],
  },
  {
    name: "Drag and Drop 2",
    path: "drag-and-drop-2",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/drag-and-drop-2/DragAndDrop2.jsx")
    ),
    concepts: ["HTML5 drag API", "reorder", "cross-list transfer"],
  },
  {
    name: "Draw Circles",
    path: "draw-circles",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/draw-circles/DrawCircles.jsx")
    ),
    concepts: ["useState", "onClick coordinates", "undo/redo"],
  },
  {
    name: "Emoji Replacer",
    path: "emoji-replacer",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/emoji-replacer/EmojiReplacer.jsx")
    ),
    concepts: ["useState", "string replace", "emoji mapping"],
  },
  {
    name: "Expense Tracker",
    path: "expense-tracker",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/expense-tracker/ExpenseTracker.jsx")
    ),
    concepts: ["useState", "CRUD", "income/expense", "balance"],
  },
  {
    name: "Grid Lights",
    path: "grid-lights",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/grid-lights/GridLights.jsx")
    ),
    concepts: ["useState", "Set", "activation order", "reverse deactivation"],
  },
  {
    name: "Grid Lights 2",
    path: "grid-lights-2",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/grid-lights-2/GridLights2.jsx")
    ),
    concepts: ["useState", "2D grid", "toggle neighbors"],
  },
  {
    name: "Image Carousel",
    path: "image-carousal",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/image-carousal/ImageCarousal.jsx")
    ),
    concepts: ["useState", "auto-play", "dot indicators", "circular index"],
  },
  {
    name: "Image Gallery",
    path: "image-gallery",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/image-gallery/ImageGallery.jsx")
    ),
    concepts: ["useState", "modal", "grid layout", "lightbox"],
  },
  {
    name: "JSON Formatter & Validator",
    path: "json-formatter-and-validator",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/json-formatter-and-validator/JSONFormatterAndValidator.jsx")
    ),
    concepts: ["useState", "JSON.parse", "JSON.stringify", "error handling"],
  },
  {
    name: "Kanban Board",
    path: "kanban-board",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/kanban-board/KanbanBoard.jsx")
    ),
    concepts: ["useState", "drag and drop", "column layout", "task management"],
  },
  {
    name: "King Moves",
    path: "king-moves",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/king-moves/KingMoves.jsx")
    ),
    concepts: ["useState", "chess board", "adjacent cells"],
  },
  {
    name: "Knight Moves",
    path: "knight-moves",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/knight-moves/KnightMoves.jsx")
    ),
    concepts: ["useState", "chess board", "L-shape movement"],
  },
  {
    name: "List Sorter",
    path: "list-sorter",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/list-sorter/ListSorter.jsx")
    ),
    concepts: ["useState", "sort", "localeCompare", "asc/desc"],
  },
  {
    name: "Markdown Editor",
    path: "markdown-editor",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/markdown-editor/MarkDownEditor.jsx")
    ),
    concepts: ["useState", "dangerouslySetInnerHTML", "markdown parsing"],
  },
  {
    name: "Modal",
    path: "modal",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/modal/Modal.jsx")
    ),
    concepts: ["useState", "portal", "overlay", "close on escape"],
  },
  {
    name: "Multi-Select Dropdown",
    path: "multi-select-dropdown",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/multi-select-dropdown/MultiSelectDropdown.jsx")
    ),
    concepts: ["useState", "checkbox", "click outside", "multi-select"],
  },
  {
    name: "Paginated Bookmark List",
    path: "paginated-bookmarklist",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/paginated-bookmarklist/PaginatedBookmarkList.jsx")
    ),
    concepts: ["useState", "bookmark toggle", "pagination", "filter"],
  },
  {
    name: "Password Generator",
    path: "password-generator",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/password-generator/PasswordGenerator.jsx")
    ),
    concepts: ["useState", "Math.random", "character sets", "clipboard"],
  },
  {
    name: "Pawn Moves",
    path: "pawn-moves",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/pawn-moves/PawnMoves.jsx")
    ),
    concepts: ["useState", "chess board", "forward movement"],
  },
  {
    name: "Pin Items",
    path: "pin-items",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/pin-items/PinItems.jsx")
    ),
    concepts: ["useState", "pin/unpin", "sort pinned first"],
  },
  {
    name: "Queen Moves",
    path: "queen-moves",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/queen-moves/QueenMoves.jsx")
    ),
    concepts: ["useState", "chess board", "all directions"],
  },
  {
    name: "Quiz App",
    path: "quiz-app",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/quiz-app/QuizApp.jsx")
    ),
    concepts: ["useState", "score tracking", "question navigation"],
  },
  {
    name: "Rock Paper Scissor",
    path: "rock-paper-scissor",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/rock-paper-scissor/RockPaperScissor.jsx")
    ),
    concepts: ["useState", "Math.random", "game logic", "score"],
  },
  {
    name: "Rook Moves",
    path: "rook-moves",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/rook-moves/RookMoves.jsx")
    ),
    concepts: ["useState", "chess board", "horizontal/vertical movement"],
  },
  {
    name: "Social Share",
    path: "social-share",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/social-share/SocialShare.jsx")
    ),
    concepts: ["window.open", "encodeURIComponent", "share URLs"],
  },
  {
    name: "Sortable List",
    path: "sortable-list",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/sortable-list/SortableList.jsx")
    ),
    concepts: ["useState", "localeCompare", "sort order toggle"],
  },
  {
    name: "Star Rating",
    path: "star-rating",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/star-rating/StarRating.jsx")
    ),
    concepts: ["useState", "hover preview", "click to rate"],
  },
  {
    name: "Star Rating Half",
    path: "star-rating-half",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/star-rating-half/StarRatingHalf.jsx")
    ),
    concepts: ["useState", "getBoundingClientRect", "half-star detection"],
  },
  {
    name: "Stopwatch",
    path: "stopwatch",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/stopwatch/StopWatch.jsx")
    ),
    concepts: ["useState", "useEffect", "setInterval", "start/stop/reset"],
  },
  {
    name: "Temperature Converter",
    path: "temperature-converter",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/temperature-converter/TemperatureConverter.jsx")
    ),
    concepts: ["useState", "conversion formula", "bidirectional input"],
  },
  {
    name: "Tic Tac Toe (2P)",
    path: "tic-tac-toe-2p",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/tic-tac-toe/TicTacToe.jsx")
    ),
    concepts: ["useState", "win detection", "two-player", "draw detection"],
  },
  {
    name: "Toast",
    path: "toast",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/toast/Toast.jsx")
    ),
    concepts: ["useState", "auto-dismiss", "notification types"],
  },
  {
    name: "Todo List with Timeout",
    path: "todolist-timeout",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/todoList2/TodoListWithTimeout.jsx")
    ),
    concepts: ["useState", "setTimeout", "CRUD", "auto-delete"],
  },
  {
    name: "Traffic Lights",
    path: "traffic-lights",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/traffic-lights/TrafficLights.jsx")
    ),
    concepts: ["useState", "setTimeout chain", "light sequence"],
  },
  {
    name: "Transfer List",
    path: "transfer-list",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/transfer-list/TransferList.jsx")
    ),
    concepts: ["useState", "two-panel", "multi-select", "move items"],
  },
  {
    name: "Typewriter Effect",
    path: "typewriter-effect",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/typewriter-effect/TypeWrterEffect.jsx")
    ),
    concepts: ["useState", "useEffect", "setInterval", "character-by-character"],
  },
  {
    name: "Undo Redo",
    path: "undo-redo",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/undo-redo/UndoRedo.jsx")
    ),
    concepts: ["useState", "history stack", "past/present/future"],
  },
  {
    name: "Word Counter",
    path: "word-counter",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/word-counter/WordCounter.jsx")
    ),
    concepts: ["useState", "regex", "word frequency", "text analysis"],
  },
  {
    name: "Nested Comments",
    path: "nested-comments",
    difficulty: "hard",
    component: lazy(
      () => import("../components/hard/nested-comments/NestedComments.jsx")
    ),
    concepts: ["recursion", "tree structure", "nested data", "CRUD"],
  },
  {
    name: "Sticky Note",
    path: "sticky-note",
    difficulty: "hard",
    component: lazy(
      () => import("../components/hard/sticky-note/index.jsx")
    ),
    concepts: ["useState", "drag", "position tracking", "CRUD"],
  },
  {
    name: "Product Store",
    path: "product-store",
    difficulty: "medium",
    component: lazy(
      () => import("../components/medium/product-store/ProductStore.jsx")
    ),
    concepts: ["React Router", "useParams", "useEffect", "API", "MemoryRouter"],
  },
  {
    name: "2048",
    path: "game-2048",
    difficulty: "games",
    component: lazy(
      () => import("../components/games/game-2048/Game2048.jsx")
    ),
    concepts: ["useState", "useEffect", "keyboard events", "2D array", "game logic"],
  },
  {
    name: "Connect Four",
    path: "connect-four",
    difficulty: "games",
    component: lazy(
      () => import("../components/games/connect-four/ConnectFour.jsx")
    ),
    concepts: ["useState", "2D array", "win detection", "column-drop"],
  },
  {
    name: "Memory Game",
    path: "memory-game",
    difficulty: "games",
    component: lazy(
      () => import("../components/games/memory-game/MemoryGame.jsx")
    ),
    concepts: ["useState", "useEffect", "card flip", "pair matching", "CSS 3D transforms"],
  },
  {
    name: "Minesweeper",
    path: "minesweeper",
    difficulty: "games",
    component: lazy(
      () => import("../components/games/minesweeper/Minesweeper.jsx")
    ),
    concepts: ["useState", "DFS reveal", "adjacency count", "grid", "win detection"],
  },
  {
    name: "Sudoku",
    path: "sudoku",
    difficulty: "games",
    component: lazy(
      () => import("../components/games/sudoku/Sudoku.jsx")
    ),
    concepts: ["useState", "validation", "2D grid", "row/column/box check"],
  },
  {
    name: "Tic Tac Toe",
    path: "tic-tac-toe",
    difficulty: "games",
    component: lazy(
      () => import("../components/games/tic-tac-toe/TicTacToe.jsx")
    ),
    concepts: ["useState", "useEffect", "AI opponent", "win detection", "setTimeout"],
  },
  {
    name: "Wordle",
    path: "wordle",
    difficulty: "games",
    component: lazy(
      () => import("../components/games/wordle/Wordle.jsx")
    ),
    concepts: ["useState", "useEffect", "keyboard events", "color feedback", "virtual keyboard"],
  },
  {
    name: "Match Pair Game",
    path: "match-pair-game",
    difficulty: "games",
    component: lazy(
      () => import("../components/games/match-pair-game/MatchPairGame.jsx")
    ),
    concepts: ["useState", "useEffect", "card matching", "shuffle", "move counter"],
  },
];

export function getComponentsByDifficulty() {
  return componentRegistry.reduce((acc, entry) => {
    acc[entry.difficulty] = acc[entry.difficulty] || [];
    acc[entry.difficulty].push(entry);
    return acc;
  }, {});
}
