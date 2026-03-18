import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import "./styles.css";

export default function Search() {
  const [searchText, setSearchText] = useState("");
  const [serachResults, setSearchResults] = useState([]);
  const [isSearchResultsVisible, setIsSearchResultsVisible] = useState(false);
  const [cache, setCache] = useState({}); // WHy object ? TC for finding a cache is O(1)

  // What's going on step-by-step
  // User types → searchText changes
  // useEffect runs
  // setTimeout(fetchData, 2000) schedules API call
  // If the user types again within 2 seconds:
  // cleanup runs → clearTimeout(timer)
  // previous API call is cancelled

  // Only when the user stops typing for 2 seconds → fetchData() runs

  // 👉 That is classic debounce behavior
  useEffect(() => {
    const timer = setTimeout(fetchData, 2000); // delaying api call by 2seconds. Make sure to not call the method here
    return () => clearTimeout(timer); //If within 2seconds another keystroke happens, we should remove old setTimeout and create another setTimeout with new keystroke
  }, [searchText]);

  async function fetchData() {
    if (!searchText.trim()) {
      setSearchResults([]);
      return;
    }

    //If cache has searchText, send data from cache.
    if (cache[searchText]) {
      setSearchResults(cache[searchText]);
      return;
    } else {
      //If cache does not have searchText, make an api call and get new data and update the cache
      const data = await fetch(
        "https://www.google.com/complete/search?client=firefox&q=" + searchText,
      );
      const json = await data.json();
      setSearchResults(json[1]);
      //   cache[searchText] = json[1];
      setCache((prevCache) => ({
        ...prevCache,
        [searchText]: json[1],
      }));

      console.log(json);
    }
  }
  //Build Input box and Output area
  // Make api call
  // Add searchText state variable
  // Add serachResults state variable
  //On clicking outside, serachResults are gone --> show/hide serachResults on not focusing input area
  //Every key stroke - api call goes - many users will use - so so many calls - need to implement debounce
  //Optimisation i) Debounce - based on difference between key stroke, we need to make api call
  //Optimisation ii) Caching - When we type E - api call goes. El - api call goes. Elo - api call goes. Elon - api call goes. Erase and have Elo - api call goes(Since we alraedy had api call for Elo, we need to cache it when api call happened first time and then reuse from cache the next time)
  //Clear search - TODO

  return (
    <div className="search-root">
      <div className="search-input-wrapper">
        <FiSearch className="search-icon" />
        <input
          type="text"
          className="search-input"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onFocus={() => setIsSearchResultsVisible(true)}
          onBlur={() => setIsSearchResultsVisible(false)} //on removing focus
        />
      </div>
      {serachResults.length > 0 && isSearchResultsVisible && (
        <ul className="search-results">
          {serachResults.map((res) => (
            <li
              key={res}
              className="search-result-item"
            >
              {res}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
