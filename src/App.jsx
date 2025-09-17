import "./App.css";
import { Outlet, Link } from "react-router";
import clsx from "clsx";
import {
  NavigationItem,
  SubMenuItem,
  DropdownNavigationItem,
} from "./components/NavigationItem";
import { useState } from "react";
function App() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const handleDropdownToggle = (dropdownId) => {
    setOpenDropdown(openDropdown === dropdownId ? null : dropdownId);
  };
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const toggleSidebar = () => {
    if(isSidebarOpen){
      setOpenDropdown(null);
    }
    setIsSidebarOpen(!isSidebarOpen);}
  return (
    <>
      <div className="min-h-screen bg-base text-text grid grid-cols-[auto_1fr] ">
        <nav
          id="sidebar"
          className={clsx(
            "box-border h-screen  bg-base border-r border-line sticky top-0  self-start transition-all duration-300 ease-in-out overflow-hidden text-nowrap", isSidebarOpen ? "w-[250px] py-[5px] px-[1em]" : "w-[60px] py-[5px]"
          )}
        >
          <ul>
            <li className="flex justify-end  mb-4 ">
              <span className="font-bold rounded-[0.5em] p-[0.85em] flex items-center gap-[1em] no-underline text-text">
                Twitch
              </span>
              <button className="toggleBtn bg-none hover:bg-hover p-4 rounded-md ml-auto border-none cursor-pointer" onClick={toggleSidebar} aria-label="Toggle Sidebar">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="24px"
                  viewBox="0 -960 960 960"
                  width="24px"
                  className=" fill-text"
                >
                  <path d="M440-240 200-480l240-240 56 56-183 184 183 184-56 56Zm264 0L464-480l240-240 56 56-183 184 183 184-56 56Z" />
                </svg>
              </button>
            </li>

            <NavigationItem
             isSidebarOpen={isSidebarOpen}
             toggleSidebar={toggleSidebar}
              label={"Home"}
              to={"/"}
              svgPath={
                "M240-200h120v-240h240v240h120v-360L480-740 240-560v360Zm-80 80v-480l320-240 320 240v480H520v-240h-80v240H160Zm320-350Z"
              }
            />
            <NavigationItem
             isSidebarOpen={isSidebarOpen}
             toggleSidebar={toggleSidebar}
              label={"DashBoard"}
              to={"/second"}
              svgPath={
                "M520-600v-240h320v240H520ZM120-440v-400h320v400H120Zm400 320v-400h320v400H520Zm-400 0v-240h320v240H120Zm80-400h160v-240H200v240Zm400 320h160v-240H600v240Zm0-480h160v-80H600v80ZM200-200h160v-80H200v80Zm160-320Zm240-160Zm0 240ZM360-280Z"
              }
            />
            <NavigationItem
             isSidebarOpen={isSidebarOpen}
             toggleSidebar={toggleSidebar}
              label={"Calender"}
              to={"/third"}
              svgPath={
                "M200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Zm0 0v-80 80Zm280 240q-17 0-28.5-11.5T440-440q0-17 11.5-28.5T480-480q17 0 28.5 11.5T520-440q0 17-11.5 28.5T480-400Zm-160 0q-17 0-28.5-11.5T280-440q0-17 11.5-28.5T320-480q17 0 28.5 11.5T360-440q0 17-11.5 28.5T320-400Zm320 0q-17 0-28.5-11.5T600-440q0-17 11.5-28.5T640-480q17 0 28.5 11.5T680-440q0 17-11.5 28.5T640-400ZM480-240q-17 0-28.5-11.5T440-280q0-17 11.5-28.5T480-320q17 0 28.5 11.5T520-280q0 17-11.5 28.5T480-240Zm-160 0q-17 0-28.5-11.5T280-280q0-17 11.5-28.5T320-320q17 0 28.5 11.5T360-280q0 17-11.5 28.5T320-240Zm320 0q-17 0-28.5-11.5T600-280q0-17 11.5-28.5T640-320q17 0 28.5 11.5T680-280q0 17-11.5 28.5T640-240Z"
              }
            />
            <DropdownNavigationItem
             isSidebarOpen={isSidebarOpen}
             toggleSidebar={toggleSidebar}
              id="todos"
              svgPath="M222-200 80-342l56-56 85 85 170-170 56 57-225 226Zm0-320L80-662l56-56 85 85 170-170 56 57-225 226Zm298 240v-80h360v80H520Zm0-320v-80h360v80H520Z"
              label="To-do lists"
              isOpen={openDropdown === "todos"}
              onToggle={handleDropdownToggle}
            >
              <SubMenuItem to="/fifth" label="Folder"  isSidebarOpen={isSidebarOpen}/>
            </DropdownNavigationItem>

            <DropdownNavigationItem
             isSidebarOpen={isSidebarOpen}
             toggleSidebar={toggleSidebar}
              id="projects"
              svgPath="M440-183v-274L200-596v274l240 139Zm80 0l240-139v-274L520-457v274Zm-40-343l237-137-237-137-237 137 237 137ZM160-252q-19-11-29.5-29T120-321v-318q0-22 10.5-40t29.5-29l320-184q18-10 40-10t40 10l320 184q19 11 29.5 29t10.5 40v318q0 22-10.5 40T880-252L560-68q-18 10-40 10t-40-10L160-252Zm320-228Z"
              label="Projects"
              isOpen={openDropdown === "projects"}
              onToggle={handleDropdownToggle}
            >
              <SubMenuItem to="/sixth" label="Web Development"  isSidebarOpen={isSidebarOpen}/>
            </DropdownNavigationItem>
          </ul>
        </nav>

        <main className="main-padding text-text">
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default App;
