export interface ChildItem {
  id?: number | string;
  name?: string;
  icon?: any;
  children?: ChildItem[];
  item?: any;
  url?: any;
  color?: string;
}

export interface MenuItem {
  heading?: string;
  name?: string;
  icon?: any;
  id?: number;
  to?: string;
  items?: MenuItem[];
  children?: ChildItem[];
  url?: any;
}

import { uniqueId } from "lodash";

const SidebarContent: MenuItem[] = [
  {
    heading: "WORKSPACE",
    children: [
      {
        name: "Home",
        icon: "solar:home-2-line-duotone",
        id: uniqueId(),
        url: "/",
      },
      {
        name: "Unified Canvas",
        icon: "solar:widget-5-line-duotone",
        id: uniqueId(),
        url: "/canvas",
      },
    ],
  },
  {
    heading: "CORE TOOLS",
    children: [
      {
        name: "Paraphraser",
        icon: "solar:refresh-circle-line-duotone",
        id: uniqueId(),
        url: "/paraphraser",
      },
      {
        name: "Grammar & Flow",
        icon: "solar:pen-2-line-duotone",
        id: uniqueId(),
        url: "/grammar-flow",
      },
      {
        name: "AI Humanizer",
        icon: "solar:user-circle-line-duotone",
        id: uniqueId(),
        url: "/humanizer",
      },
      {
        name: "Summarizer",
        icon: "solar:document-text-line-duotone",
        id: uniqueId(),
        url: "/summarizer",
      },
    ],
  },
  {
    heading: "STORAGE & CONFIG",
    children: [
      {
        name: "My Documents",
        icon: "solar:folder-2-line-duotone",
        id: uniqueId(),
        url: "/documents",
      },
      {
        name: "Settings",
        icon: "solar:settings-line-duotone",
        id: uniqueId(),
        url: "/settings",
      },
    ],
  },
];

export default SidebarContent;
