import React from "react";
import "./styles.css";

function BreadcrumbBasic() {
  const items = [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: "Mobiles", path: "/mobiles" },
  ];
  if (!items.length) return null;

  return (
    <nav aria-label="breadcrumb" className="bc-breadcrumb">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <span key={item.path || index}>
            {!isLast ? (
              <>
                <a href={item.path}>{item.label}</a>
                <span className="bc-separator">{">"}</span>
              </>
            ) : (
              <strong className="bc-current">{item.label}</strong>
            )}
          </span>
        );
      })}
    </nav>
  );
}

export default BreadcrumbBasic;
