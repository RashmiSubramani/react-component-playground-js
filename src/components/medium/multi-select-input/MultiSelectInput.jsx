import { useEffect, useRef, useState } from "react";
import { FiX } from "react-icons/fi";
import "./styles.css";

function MultiSelectInput() {
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]); // Stores API response (list of suggested users)
  const [selectedUsers, setSelectedUsers] = useState([]); // Stores users selected by the user (for rendering pills)

  // Stores selected user emails for O(1) lookup
  // Used to prevent showing already selected users in suggestions
  const [selectedUserSet, setSelectedUserSet] = useState(new Set());

  // Tracks the currently highlighted suggestion (keyboard navigation)
  const [activeSuggestion, setActiveSuggestion] = useState(0);

  // Reference to the input element (used for focusing)
  const inputRef = useRef(null);

  // Fetch users whenever search term changes
  useEffect(() => {
    const fetchUsers = () => {
      // Reset active suggestion on new search
      setActiveSuggestion(0);

      // If input is empty, clear suggestions
      if (searchTerm.trim() === "") {
        setSuggestions([]);
        return;
      }

      // Fetch matching users from API
      fetch(`https://dummyjson.com/users/search?q=${searchTerm}`)
        .then((res) => res.json())
        .then((data) => setSuggestions(data))
        .catch((err) => {
          console.error(err);
        });
    };

    fetchUsers();
  }, [searchTerm]);

  // Handle selecting a user from suggestions
  const handleSelectUser = (user) => {
    // Add user to selected list
    setSelectedUsers([...selectedUsers, user]);

    // Track email in Set to prevent duplicates
    setSelectedUserSet(new Set([...selectedUserSet, user.email]));

    // Clear input and suggestions
    setSearchTerm("");
    setSuggestions([]);

    // Bring focus back to input
    inputRef.current.focus();
  };

  // Handle removing a selected user (pill click or backspace)
  const handleRemoveUser = (user) => {
    // Remove user from selectedUsers array
    const updatedUsers = selectedUsers.filter(
      (selectedUser) => selectedUser.id !== user.id
    );
    setSelectedUsers(updatedUsers);

    // Remove email from Set
    const updatedEmails = new Set(selectedUserSet);
    updatedEmails.delete(user.email);
    setSelectedUserSet(updatedEmails);
  };

  // Keyboard interactions
  const handleKeyDown = (e) => {
    // Backspace removes last selected user if input is empty
    if (
      e.key === "Backspace" &&
      e.target.value === "" &&
      selectedUsers.length > 0
    ) {
      const lastUser = selectedUsers[selectedUsers.length - 1];
      handleRemoveUser(lastUser);
      setSuggestions([]);
    }

    // Navigate down in suggestions
    else if (e.key === "ArrowDown" && suggestions?.users?.length > 0) {
      e.preventDefault();
      setActiveSuggestion((prevIndex) =>
        prevIndex < suggestions.users.length - 1 ? prevIndex + 1 : prevIndex
      );
    }

    // Navigate up in suggestions
    else if (e.key === "ArrowUp" && suggestions?.users?.length > 0) {
      e.preventDefault();
      setActiveSuggestion((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : 0));
    }

    // Select user on Enter key
    else if (
      e.key === "Enter" &&
      activeSuggestion >= 0 &&
      activeSuggestion < suggestions.users.length
    ) {
      handleSelectUser(suggestions.users[activeSuggestion]);
    }
  };

  return (
    <div className="msi-container">
      <div className="msi-input-wrapper">
        {/* Selected user pills */}
        {selectedUsers.map((user) => {
          return (
            <Pill
              key={user.email}
              image={user.image}
              text={`${user.firstName} ${user.lastName}`}
              onClick={() => handleRemoveUser(user)}
            />
          );
        })}

        {/* Input field with suggestions */}
        <div>
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search For a User..."
            onKeyDown={handleKeyDown}
          />

          {/* Suggestions dropdown */}
          <ul className="msi-suggestions">
            {suggestions?.users?.map((user, index) => {
              // Hide users already selected
              return !selectedUserSet.has(user.email) ? (
                <li
                  key={user.email}
                  className={index === activeSuggestion ? "msi-active" : ""}
                  onClick={() => handleSelectUser(user)}
                >
                  <img
                    src={user.image}
                    alt={`${user.firstName} ${user.lastName}`}
                  />
                  <span>
                    {user.firstName} {user.lastName}
                  </span>
                </li>
              ) : null;
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default MultiSelectInput;

/* eslint-disable react/prop-types */
const Pill = ({ image, text, onClick }) => {
  return (
    // Displays selected user with remove action
    <span className="msi-pill" onClick={onClick}>
      <img src={image} alt={text} />
      <span>{text}</span>
      <FiX />
    </span>
  );
};
