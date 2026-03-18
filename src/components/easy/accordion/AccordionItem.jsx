import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

// export function AccordionItem({ title, body }) {
//   //With this approach, we can manage the open state of each AccordionItem independently. But we shouldnt do it that way.
//   // In this case When we open one accordion item, the other should close automatically. For that we need to manage the state in the parent component(Accordion.jsx) and pass the necessary props to each AccordionItem.
//   const [isOpen, setIsOpen] = useState(false);
//   return (
//     <div className="accordion-item">
//       <div
//         className="accordion-header"
//         onClick={() => {
//           setIsOpen(!isOpen);
//         }}
//       >
//         <span>{title}</span>
//         <span><FiChevronDown /></span>
//       </div>
//       {isOpen && <div className="accordion-body">{body}</div>}
//     </div>
//   );
// }

export function AccordionItem({ title, body, isOpen, setIsOpen }) {
  //With this approach, we can manage the open state of each AccordionItem independently. But we shouldnt do it that way.
  // In this case When we open one accordion item, the other should close automatically. For that we need to manage the state in the parent component(Accordion.jsx) and pass the necessary props to each AccordionItem.

  return (
    <div className="accordion-item">
      <div
        className="accordion-header"
        onClick={setIsOpen}
      >
        <span>{title}</span>
        <span>{isOpen ? <FiChevronUp /> : <FiChevronDown />}</span>
      </div>
      {isOpen && <div className="accordion-body">{body}</div>}
    </div>
  );
}
