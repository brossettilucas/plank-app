// src/components/Sidebar.tsx
// src/components/Sidebar.tsx
import type { Dispatch, SetStateAction } from 'react';
import { Link } from 'react-router-dom';

interface SidebarProps {
  show: boolean;
  setShow: Dispatch<SetStateAction<boolean>>;
}

export default function Sidebar({ show, setShow }: SidebarProps) {
  return (
    <>
      {/* Sidebar always visible on large screens */}
      <div
        className="d-none d-lg-flex flex-column flex-shrink-0 p-3 bg-dark text-white vh-100"
        style={{ width: '250px' }}
      >
        <ul className="nav nav-pills flex-column mb-auto">
          <li className="nav-item">
            <Link to="/" className="nav-link text-white">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/summary" className="nav-link text-white">UserSummary</Link>
          </li>
          <li className="nav-item">
            <Link to="/trends" className="nav-link text-white">Action Trends</Link>
          </li>
        </ul>
      </div>

      {/* Offcanvas sidebar on small screens */}
      {show && (
        <>
          {/* backdrop */}
          <div
            className="offcanvas-backdrop fade show"
            onClick={() => setShow(false)}
          ></div>

          <div
            className="offcanvas offcanvas-start show bg-dark text-white"
            tabIndex={-1}
            style={{ visibility: 'visible', width: '250px' }}
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title">Activity Log Analytics</h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                aria-label="Close"
                onClick={() => setShow(false)}
              ></button>
            </div>
            <div className="offcanvas-body">
              <ul className="nav nav-pills flex-column mb-auto">
                <li className="nav-item">
                  <Link to="/" className="nav-link text-white" onClick={() => setShow(false)}>Home</Link>
                </li>
                <li className="nav-item">
                  <Link to="/summary" className="nav-link text-white" onClick={() => setShow(false)}>UserSummary</Link>
                </li>
                <li className="nav-item">
                  <Link to="/trends" className="nav-link text-white" onClick={() => setShow(false)}>Action Trends</Link>
                </li>
              </ul>
            </div>
          </div>
        </>
      )}
    </>
  );
}
