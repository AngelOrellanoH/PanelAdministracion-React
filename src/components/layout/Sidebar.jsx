import { House } from 'lucide-react';
import { Users } from 'lucide-react';
import { SquareCheckBig } from 'lucide-react';
import { NavLink } from 'react-router-dom';



const Sidebar = () => {
    return (
        <div className="bg-[#fbfbfb] border-r border-r-[#e4e4e7] h-full">
          <h1 className="p-4 font-bold text-[1.2rem] text-black">Gestión Personal</h1>

          <div className="p-4 flex flex-col text-[1rem] gap-4 text-[#71717a] border-t border-t-[#e4e4e7]">
            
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

export default Sidebar;