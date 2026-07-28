import { Badge, Dropdown } from "flowbite-react";
import { Icon } from "@iconify/react";
import { Link } from "react-router";
import user1 from "/src/assets/images/profile/user-1.jpg";
import user2 from "/src/assets/images/profile/user-2.jpg";
import user3 from "/src/assets/images/profile/user-3.jpg";
import user4 from "/src/assets/images/profile/user-4.jpg";

// Split into prefix / name / suffix so the name can be highlighted for hierarchy.
const Notifications = [
    {
        id: 1,
        prefix: "Received Order from ",
        name: "John Doe",
        suffix: " of $385.90",
        user: user1,
    },
    {
        id: 2,
        prefix: "Received Order from ",
        name: "Jessica Williams",
        suffix: " of $249.99",
        user: user2,
    },
    {
        id: 3,
        prefix: "Received Order from ",
        name: "John Edison",
        suffix: " of $499.99",
        user: user3,
    },
    {
        id: 4,
        prefix: "Received message from ",
        name: "Nitin Chohan",
        suffix: "",
        user: user4,
    },
];

const Notification = () => {
    return (
        <div className="relative group/menu">
            <Dropdown
                label=""
                className="bg-white shadow-2xl border border-slate-100 rounded-2xl z-50 w-[300px] notification"
                dismissOnClick={false}
                renderTrigger={() => (
                    <span
                        className="h-10 w-10 hover:text-primary group-hover/menu:bg-lightprimary group-hover/menu:text-primary hover:bg-lightprimary rounded-full flex justify-center items-center cursor-pointer relative"
                        aria-label="Notifications"
                    >
                        <Icon icon="solar:bell-linear" height={20} className="origin-top transition-transform duration-200 ease-out hover:animate-ring active:scale-90" />
                        <Badge className="h-2 w-2 rounded-full absolute end-2 top-1 bg-primary p-0" />
                    </span>
                )}
            >
                {Notifications.map((item) => (
                    <Dropdown.Item
                        as={Link}
                        key={item.id}
                        to="#"
                        className="p-4 w-full flex items-center gap-3 border-b border-slate-50 last:border-0 hover:bg-slate-50/80 transition-colors cursor-pointer"
                    >
                        <img
                            src={item.user}
                            alt={`${item.name} avatar`}
                            width={40}
                            height={40}
                            className="rounded-full shrink-0"
                        />
                        <p className="text-sm text-slate-700">
                            {item.prefix}
                            <span className="font-semibold text-slate-900">{item.name}</span>
                            {item.suffix}
                        </p>
                    </Dropdown.Item>
                ))}
            </Dropdown>
        </div>
    );
};

export default Notification;
