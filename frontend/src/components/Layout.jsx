import Sidebar from "./Sidebar";
import { UserButton } from "@clerk/clerk-react";
import "./Layout.css";

function Layout({ children }) {
  return (
    <div className="layout-container">
      <Sidebar />

      <div className="main-content">
        <div className="topbar">
          <UserButton afterSignOutUrl="/sign-in" />
        </div>

        {children}
      </div>
    </div>
  );
}

export default Layout;
