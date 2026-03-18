import { useState } from "react";
import { AccordionItem } from "./AccordionItem";
import "./styles.css";

const data = [
  {
    title: "Accordion Item #1",
    body: "This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow.",
  },
  {
    title: "Accordion Item #2",
    body: "This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow.",
  },
  {
    title: "Accordion Item #3",
    body: "This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow.",
  },
];

export default function Accordion() {
  const [openIndex, setIsOpenIndex] = useState(0);

  // Ask interviewer :
  // Where will I get data from? - APi or Dummy data
  return (
    <div className="accordion-container">
      {data.map((item, index) => {
        return (
          <AccordionItem
            title={item.title}
            body={item.body}
            key={index}
            isOpen={index === openIndex}
            setIsOpen={() => {
              if (index === openIndex) {
                // why this ? If we click on the same open accordion, it should close
                setIsOpenIndex(null);
              } else {
                setIsOpenIndex(index);
              }
            }}
          />
        );
      })}
    </div>
  );
}
