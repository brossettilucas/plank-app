import  { type ReactNode, useState } from 'react';
import Sidebar from '../SideBar';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [showSidebar, setShowSidebar] = useState(false);

  return (
    <div>
      {/* Header */}
      <header className="d-flex align-items-center justify-content-between bg-dark text-white p-2">
        {/* Toggle button only on small screens */}
        <button
          className="btn btn-primary d-lg-none"
          type="button"
          onClick={() => setShowSidebar(true)}
        >
          ☰ Menu
        </button>
        <h1 className="h5 mb-0">Activity Log Analytics</h1>
      </header>

      {/* Sidebar + content */}
      <div className="d-flex">
        <Sidebar show={showSidebar} setShow={setShowSidebar} />
        <div className="flex-grow-1 p-3">{children}</div>
      </div>
    </div>
  );
}
