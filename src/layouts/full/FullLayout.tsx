import { FC, useState } from 'react';
import { Outlet } from "react-router";
import ScrollToTop from 'src/components/shared/ScrollToTop';
import Sidebar from './sidebar/Sidebar';
import Header from './header/Header';
import Toast from 'src/components/shared/Toast';



const FullLayout: FC = () => {
  // Sidebar open/collapse state, owned by the layout. Passed to the Sidebar
  // (Tailwind width + toggle). The canvas is a flex-1 sibling, so it auto-fills
  // the remaining space — no margin-left/padding-left needed.
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen((open) => !open);

  return (
      <>
    <div className="flex w-full min-h-screen dark:bg-darkgray">
      {/* Sidebar — in-flow flex child (desktop only) */}
      <Sidebar isSidebarOpen={isSidebarOpen} onToggleSidebar={toggleSidebar} />

      {/* Main canvas — flex-1 fills the space beside the sidebar */}
      <div className="flex-1 flex flex-col min-w-0 w-full transition-all duration-300 ease-in-out dark:bg-darkgray">
        {/* Top Header  */}
        <Header />

        <div className={`bg-lightgray dark:bg-dark h-full rounded-bb`}>
          {/* Body Content  */}
          <div className={`w-full`}>
            <ScrollToTop>
              <div className="container py-30">
                <Outlet />
              </div>
            </ScrollToTop>
          </div>
        </div>
      </div>

      {/* Global floating toast (overlays app pages only) */}
      <Toast />
    </div>
      </>
  );
};

export default FullLayout;
