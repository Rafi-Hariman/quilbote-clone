
import { Dropdown } from "flowbite-react";
import { Icon } from "@iconify/react";
import user1 from "/src/assets/images/profile/user-1.jpg";
import { Link } from "react-router";

const menuItems = [
  { label: "My Profile", icon: "solar:user-circle-outline" },
  { label: "My Account", icon: "solar:letter-linear" },
  { label: "My Task", icon: "solar:checklist-linear" },
];

const Profile = () => {
  return (
    <div className="relative group/menu">
      <Dropdown
        label=""
        className="bg-white shadow-2xl border border-slate-100 rounded-2xl p-2 !w-fit !min-w-[240px] z-50"
        dismissOnClick={false}
        renderTrigger={() => (
          <span className="h-11 w-11 hover:text-primary hover:bg-lightprimary rounded-full flex justify-center items-center cursor-pointer group-hover/menu:bg-lightprimary group-hover/menu:text-primary hover:ring-2 hover:ring-indigo-100 hover:ring-offset-2 transition-all">
            <img
              src={user1}
              alt="User settings and profile menu"
              height="40"
              width="40"
              className="rounded-full w-10 h-10"
            />
          </span>
        )}
      >
        {menuItems.map((item) => (
          <Dropdown.Item
            key={item.label}
            as={Link}
            to="#"
            className="px-4 py-3 w-full flex items-center gap-3 text-slate-700 font-medium text-sm rounded-xl outline-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 cursor-pointer"
          >
            <Icon icon={item.icon} height={20} />
            {item.label}
          </Dropdown.Item>
        ))}

        <div className="p-3 pt-2 mt-2 border-t border-slate-100">
          <Link
            to="/auth/login"
            className="group w-full bg-slate-50/50 hover:bg-rose-50/80 text-rose-600 hover:text-rose-700 rounded-xl py-2.5 px-4 flex items-center justify-center gap-2 font-medium transition-all duration-200 cursor-pointer no-underline outline-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
          >
            <Icon
              icon="solar:logout-3-line-duotone"
              height={16}
              className="text-rose-500 transition-colors"
            />
            Logout
          </Link>
        </div>
      </Dropdown>
    </div>
  );
};

export default Profile;
