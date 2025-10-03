import Sidebar from "../components/sidebar.jsx";
import { Outlet } from "react-router-dom";
import "./MainLayout.css"; // Import the new CSS file

function MainLayout() {
    return (
        <div className="main-layout">
            <Sidebar />
            <div className="content-area">
                <Outlet />
            </div>
        </div>
    );
}

export default MainLayout;
