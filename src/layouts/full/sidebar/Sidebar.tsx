import { Sidebar } from 'flowbite-react';
import React from 'react';
import SimpleBar from 'simplebar-react';
import FullLogo from '../shared/logo/FullLogo';
import Logo from '../shared/logo/Logo';
import NavItems from './NavItems';
import SidebarContent from './Sidebaritems';
import { Icon } from '@iconify/react';

interface SidebarLayoutProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

const SidebarLayout = ({ isSidebarOpen, onToggleSidebar }: SidebarLayoutProps) => {
  // Collapsed = icon-only mode (the inverse of "open").
  const collapsed = !isSidebarOpen;

  return (
    <>
      <div className="xl:block hidden relative">
        <Sidebar
          className={`menu-sidebar bg-white dark:bg-darkgray rtl:pe-4 rtl:ps-0 sticky top-0 h-screen shrink-0 transition-all duration-300 ease-in-out overflow-visible ${
            isSidebarOpen ? 'w-64 md:w-72' : 'w-20'
          }`}
          aria-label="Sidebar with multi-level dropdown example"
        >
          <div className="px-6 py-4 flex items-center sidebarlogo">
            {collapsed ? <Logo /> : <FullLogo />}
          </div>
          <SimpleBar className="h-[calc(100vh_-_230px)]">
            <Sidebar.Items className="px-5 mt-2">
              <Sidebar.ItemGroup className="sidebar-nav hide-menu">
                {SidebarContent &&
                  SidebarContent?.map((item, index) => (
                    <div className="caption" key={item.heading}>
                      <React.Fragment key={index}>
                        {!collapsed && (
                          <h5 className="text-link dark:text-white/70 caption font-semibold leading-6 tracking-widest text-xs pb-2 uppercase">
                            {item.heading}
                          </h5>
                        )}
                        {item.children?.map((child, index) => (
                          <React.Fragment key={child.id && index}>
                            <NavItems item={child} collapsed={collapsed} />
                          </React.Fragment>
                        ))}
                      </React.Fragment>
                    </div>
                  ))}
              </Sidebar.ItemGroup>
            </Sidebar.Items>
          </SimpleBar>
        </Sidebar>

        {/* Floating expand/collapse toggle — rendered outside Sidebar so it is
            never clipped by the sidebar's overflow. Anchored to the right edge. */}
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          className="group absolute top-[145px] z-50 -translate-x-1/2 bg-white border-2 border-gray-300 rounded-full shadow-md hover:shadow-lg hover:border-indigo-500 transition-all text-gray-600 hover:text-indigo-600 cursor-pointer flex items-center justify-center w-9 h-9"
          style={{ left: '100%' }}
        >
          <Icon
            icon="lucide:chevrons-left"
            strokeWidth={2}
            className={`transition-transform duration-200 ease-out ${isSidebarOpen ? 'rotate-0 group-hover:-translate-x-0.5' : 'rotate-180 group-hover:translate-x-0.5'} group-hover:scale-110`}
            height={20}
          />
        </button>
      </div>
    </>
  );
};

export default SidebarLayout;
