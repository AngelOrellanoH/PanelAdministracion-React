import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import { useState } from "react";
import SidebarMovile from "../components/layout/SidebarMovile";


const MainLayout = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="m-0 p-0">
            <div className="hidden xl:flex min-w-screen min-h-screen">
                <div className="flex-1">
                    <Sidebar></Sidebar>
                </div>
                <div className="flex-[5] overflow-y-auto pb-4">
                    <Outlet></Outlet>
                </div>
            </div>
            <div className="xl:hidden flex flex-col min-w-screen min-h-screen">
                <div className="w-full">
                    <Header onMenuClick={() => setMenuOpen(true)}></Header>
                </div>
                <div className="h-full w-full flex-1 w-full overflow-y-auto pb-4">
                    <Outlet></Outlet>
                </div>
            </div>

            <div
                className={`fixed inset-0 z-40 bg-white/40 backdrop-blur-sm transition-opacity duration-300 ${
                menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                }`}
                onClick={() => setMenuOpen(false)}
            />

            <SidebarMovile
                onMenuClick={() => setMenuOpen(false)}
                menuOpen={menuOpen}
            />
        </div>
    )
}

export default MainLayout;