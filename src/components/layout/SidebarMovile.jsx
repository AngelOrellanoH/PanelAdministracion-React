import { CircleX, House, SquareCheckBig, Users } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const SidebarMovile = ({onMenuClick, menuOpen})  => {
    return (
        <div className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 p-4 flex flex-col transform transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}>
            <div className="flex flex-col gap-[0.5rem] mb-6">
              <button onClick={onMenuClick} className=' self-end text-[#71717a] hover:text-black hover:cursor-pointer'><CircleX></CircleX></button>
              <h1 className="font-bold text-lg">Gestión Personal</h1>
            </div>
            <div className="p-4 flex flex-col text-[1rem] gap-4 text-[#71717a]">
            
                <NavLink
                to="/"
                className={({ isActive }) =>
                    `flex items-center gap-[0.8rem] p-2 rounded-[10px] pl-4 
                    ${isActive ? 'bg-black text-white' : 'cursor-pointer hover:text-black hover:bg-[#f6f6fd]'}`
                }
                >
                    <House className="w-[1.2rem] h-[1.2rem]" />
                    <p>Dashboard</p>
                </NavLink>

                <NavLink
                to="/tasks"
                className={({ isActive }) =>
                    `flex items-center gap-[0.8rem] p-2 rounded-[10px] pl-4 
                    ${isActive ? 'bg-black text-white' : 'cursor-pointer hover:text-black hover:bg-[#f6f6fd] '}`
                }
                >
                    <SquareCheckBig className="w-[1.2rem] h-[1.2rem]" />
                    <p>Tareas</p>
                </NavLink>

                <NavLink
                to="/users"
                className={({ isActive }) =>
                    `flex items-center gap-[0.8rem] p-2 rounded-[10px] pl-4 
                    ${isActive ? 'bg-black text-white' : 'cursor-pointer hover:text-black hover:bg-[#f6f6fd] '}`
                }
                >
                    <Users className="w-[1.2rem] h-[1.2rem]" />
                    <p>Usuarios</p>
                </NavLink>
          </div>
        </div>
    )
}

export default SidebarMovile;