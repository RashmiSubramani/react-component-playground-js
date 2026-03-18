import { useState } from "react";
import Interest from "./Interest";
import Profile from "./Profile";
import Settings from "./Settings";
import "./styles.css";

//Render tab header
//create activeTab state
//create ActiveTabComponent
//Add onClick for tab
//Start creating Profile
//Create centralised state to have persistant data

export default function TabsForm() {
  const [activeTab, setActiveTab] = useState(0);
  const [data, setData] = useState({
    name: "Rashmi",
    age: 29,
    email: "rashmi@gmail.com",
    interests: ["dance", "music"],
    theme: "dark",
  });
  const [errors, setErrors] = useState([]);

  //config driven
  const tabs = [
    {
      name: "Profile",
      component: Profile,
      validate: () => {
        const err = {};
        if (!data.name || data.name.length < 2) {
          err.name = "Name is not valid";
        }
        if (!data.age || data.age < 2) {
          err.age = "Age is not valid";
        }
        if (!data.email || data.email.length < 2) {
          err.email = "Email is not valid";
        }
        setErrors(err);
        return err.name || err.age || err.email ? false : true;
      },
    },
    {
      name: "Interests",
      component: Interest,
      validate: () => {
        const err = {};
        if (!data.interests || data.interests.length < 1) {
          err.interests = "Select atleast 1 Interests";
        }

        setErrors(err);
        return err.interests ? false : true;
      },
    },
    { name: "Settings", component: Settings, validate: () => true },
  ];
  const ActiveTabComponent = tabs[activeTab].component;

  function handlePrevClick() {
    if (tabs[activeTab].validate()) {
      setActiveTab((prev) => prev - 1);
    }
  }
  function handleNextClick() {
    if (tabs[activeTab].validate()) {
      setActiveTab((prev) => prev + 1);
    }
  }
  function handleSubmitClick() {
    //Make api call
    console.log(data);
  }
  return (
    <div className="tf-overallContainer">
      <div className="tf-headingContainer">
        {tabs.map((tab, index) => (
          <div
            key={index}
            className={"tf-heading" + (index === activeTab ? " tf-heading-active" : "")}
            onClick={() => tabs[activeTab].validate() && setActiveTab(index)} // when we have error, we should not be able to switch
          >
            {tab.name}
          </div>
        ))}
      </div>
      <div className="tf-tabBody">
        <ActiveTabComponent data={data} setData={setData} errors={errors} />
      </div>

      <div className="tf-actions">
        <div>
          {activeTab > 0 && <button onClick={handlePrevClick}>Previous</button>}
        </div>
        <div>
          {activeTab === tabs.length - 1 && (
            <button onClick={handleSubmitClick}>Submit</button>
          )}
        </div>
        <div>
          {activeTab !== tabs.length - 1 && (
            <button onClick={handleNextClick}>Next</button>
          )}
        </div>
      </div>
    </div>
  );
}

//Another version of Tabs but with just text in Body

// import React, { useState } from "react";
// import "./styles.css";

// function Tabs({ tabs }) {
//     const [activeIndex, setActiveIndex] = useState(0);

//     if (tabs.length <= 0) return <div>No tabs available</div>;

//     return (
//         <div className="tabContainer">
//             <div>
//                 {tabs.map((tab, index) => {
//                     return (
//                         <div
//                             key={index}
//                             className={`tab ${index === activeIndex ? "activeTab" : ""}`}
//                             onClick={() => setActiveIndex(index)}
//                         >
//                             {tab.title || `Tab ${index + 1}`}
//                         </div>
//                     );
//                 })}
//             </div>

//             {tabs[activeIndex].content || "No content available"}
//         </div>
//     );
// }

// export default Tabs;

// import Tabs from "./Tabs";

// export default function App() {
//     const tabsData = [
//         { title: "Tab 1", content: "This is the content of Tab 1" },
//         { title: "Tab 2", content: "This is the content of Tab 2" },
//         { title: "Tab 3", content: "This is the content of Tab 3" }
//     ];

//     return <Tabs tabs={tabsData} />;
// }
