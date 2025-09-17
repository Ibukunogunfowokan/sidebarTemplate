import clsx from "clsx";
import React, { Children } from "react";
import { NavLink } from "react-router";

const NavigationItem = ({
  to,
  svgPath,
  label,
  isSidebarOpen,
  toggleSidebar,
  //   isActive = false,
  svgProps = {
    xmlns: "http://www.w3.org/2000/svg",
    height: "24px",
    viewBox: "0 -960 960 960",
    width: "24px",
    fill: "#e6e6ef",
  },
}) => {
  return (
    console.log(isSidebarOpen),
    (
      <li>
        <NavLink
          to={to}
          className={({ isActive }) =>
            clsx(
              "rounded-[0.5em] p-[0.85em]  no-underline flex items-center gap-[1em] hover:bg-hover",
              isActive ? "text-accent" : "text-text"
            )
          }
          onClick={() => {
            if (!isSidebarOpen) {
              toggleSidebar();
            }
          }}
        >
          {({ isActive }) => (
            <>
              <svg
                {...svgProps}
                className={clsx(
                  "flex-shrink-0",
                  isActive ? "fill-accent" : "fill-text"
                )}
              >
                <path d={svgPath} />
              </svg>
              {isSidebarOpen && <span>{label}</span>}
            </>
          )}
        </NavLink>
      </li>
    )
  );
};

const DropdownNavigationItem = ({
  svgPath,
  label,
  children,
  isOpen = false,
  onToggle,
  isSidebarOpen,
  toggleSidebar,
  id,
  svgProps = {
    xmlns: "http://www.w3.org/2000/svg",
    height: "24px",
    viewBox: "0 -960 960 960",
    width: "24px",
    fill: "#e6e6ef",
  },
}) => {
  const toggleSubMenu = () => {
    onToggle(id);
  };
  const chevronPath = "M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z";
  return (
    <li>
      <button
        className={clsx(
          "dropdown-btn w-full cursor-pointer bg-none border-none font-inherit text-left",
          "rounded-[0.5em] p-[0.85em] text-text flex items-center gap-[1em] hover:bg-hover",
          isOpen && "rotate"
        )}
        onClick={() => {
          if (!isSidebarOpen) {
            toggleSidebar();
          }
          toggleSubMenu();
        }}
      >
        <svg {...svgProps} className="flex-shrink-0 fill-text">
          <path d={svgPath} />
        </svg>
        {isSidebarOpen && <span className="flex-grow">{label}</span>}
        {isSidebarOpen && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            className={clsx(
              "flex-shrink-0 fill-text transition-transform duration-200",
              isOpen && "rotate-180"
            )}
          >
            <path d={chevronPath} />
          </svg>
        )}
      </button>

      <ul
        className={clsx(
          "sub-menu grid transition-all duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr] show" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">{children}</div>
      </ul>
    </li>
  );
};

const SubMenuItem = ({ to, label }) => {
  return (
    <li>
      <NavLink
        to={to}
        className={({ isActive }) =>
          clsx(
            "rounded-[0.5em] pl-[2em] pr-[0.85em] py-[0.85em] no-underline flex items-center gap-[1em] hover:bg-hover",
            isActive ? "text-accent" : "text-text"
          )
        }
      >
        <span>{label}</span>
      </NavLink>
    </li>
  );
};

export { NavigationItem, DropdownNavigationItem, SubMenuItem };
