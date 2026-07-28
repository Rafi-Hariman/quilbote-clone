
import { useState, useEffect } from "react";
import {  Navbar } from "flowbite-react";
import { Icon } from "@iconify/react";
import Profile from "./Profile";
import Notification from "./notification";
import { Drawer } from "flowbite-react";
import MobileSidebar from "../sidebar/MobileSidebar";


const Header = () => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // mobile-sidebar
  const [isOpen, setIsOpen] = useState(false);
  const handleClose = () => setIsOpen(false);
  return (
    <>
      <header
        className={`sticky top-0 z-[5] ${isSticky
            ? "bg-white dark:bg-dark fixed w-full"
            : "bg-white"
          }`}
      >
        <Navbar
          fluid
          className={`rounded-none bg-transparent dark:bg-transparent py-4 sm:px-30 px-4`}
        >
          {/* Mobile Toggle Icon */}

          <div className="flex gap-3 items-center justify-between w-full ">
            <div className="flex gap-2 items-center">
              <span
                onClick={() => setIsOpen(true)}
                className="h-10 w-10 flex text-black dark:text-white text-opacity-65 xl:hidden hover:text-primary hover:bg-lightprimary rounded-full justify-center items-center cursor-pointer"
              >
                <Icon icon="solar:hamburger-menu-line-duotone" height={21} />
              </span>
              <Notification />
            </div>

            <div className="flex gap-4 items-center">
              <div
                aria-label="You have 10 out of 100 premium credits remaining"
                className="bg-amber-50 text-amber-900 text-sm font-semibold px-4 py-2 rounded-xl border border-amber-200/60 hover:bg-amber-100 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Icon icon="solar:medal-ribbon-star-line-duotone" height={16} />
                Premium Status 10 / 100 Credits
              </div>
              <Profile />
            </div>
          </div>
        </Navbar>
      </header>

      {/* Mobile Sidebar — smooth slide (300ms eased) + fade backdrop */}
      <Drawer
        open={isOpen}
        onClose={handleClose}
        backdrop={false}
        className="w-130"
        theme={{
          root: {
            base: "fixed z-40 overflow-y-auto bg-white transition-transform duration-300 ease-in-out dark:bg-gray-800",
          },
        }}
      >
        <Drawer.Items>
          <MobileSidebar />
        </Drawer.Items>
      </Drawer>

      {/* Custom fade backdrop — always mounted so it fades (Flowbite's default
          backdrop pops in/out because it is conditionally rendered). */}
      <div
        onClick={handleClose}
        aria-hidden="true"
        className={`fixed inset-0 z-30 bg-gray-900/50 transition-opacity duration-300 ease-in-out ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />
    </>
  );
};

export default Header;
