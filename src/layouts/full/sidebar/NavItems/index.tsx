import React from "react";
import { ChildItem } from "../Sidebaritems";
import { Sidebar } from "flowbite-react";
import { Icon } from "@iconify/react";
import { Link, useLocation } from "react-router";



interface NavItemsProps {
  item: ChildItem;
  collapsed?: boolean;
}
const NavItems: React.FC<NavItemsProps> = ({ item, collapsed }) => {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <>
      <Sidebar.Item
        to={item.url}
        as={Link}
        title={collapsed ? item.name : undefined}
        className={`${
          item.url == pathname
            ? "text-white bg-primary rounded-xl  hover:text-white hover:bg-primary dark:hover:text-white shadow-btnshdw active"
            : "text-link bg-transparent group/link "
        } ${collapsed ? "justify-center" : ""}`}
      >
        <span className={`flex gap-3 align-center items-center ${collapsed ? "justify-center" : ""}`}>
          {item.icon ? (
            <Icon icon={item.icon} strokeWidth={2} className={`${item.color ?? ""} transition-transform duration-200 hover:scale-110 active:scale-90`} height={18} />
          ) : (
            <span
              className={`${
                item.url == pathname
                  ? "dark:bg-white rounded-full mx-1.5 group-hover/link:bg-primary !bg-primary h-[6px] w-[6px]"
                  : "h-[6px] w-[6px] bg-black/40 dark:bg-white rounded-full mx-1.5 group-hover/link:bg-primary"
              } `}
            ></span>
          )}
          {!collapsed && (
            <span
              className={`max-w-36 overflow-hidden`}
            >
              {item.name}
            </span>
          )}
        </span>
      </Sidebar.Item>
    </>
  );
};

export default NavItems;
