import { Delete, Edit, SquarePen, Trash2 } from "lucide-react";


const UserMobile = ({user, onDelete}) => {


    return (
        <tr className="hover:bg-[#f6f6fd]">
            <td className="px-4 py-6 truncate">
                {user.nombreCompleto}
            </td>
            <td className="px-4 py-6 truncate">
                {user.email}
            </td>
            <td className="px-4 py-6">
                <div className="text-[0.8rem] font-semibold px-2 py-1 bg-[#ffffff] w-fit border border-[#e4e4e7] rounded-[15px]">
                    {user.rol} 
                </div>
            </td>
            <td className="px-4 py-6 flex gap-2">
                <div className="flex gap-2 text-neutral-600">
                    <button 
                        type='button'
                        className={`w-10 h-10 flex items-center justify-center rounded-[10px] hover:bg-[#e7e7e7] hover:cursor-pointer`}
                        title='Editar Usuario'
                        onClick={() => onEdit(user)}
                    >
                        <SquarePen />
                    </button>
            
                    <button
                        type='button'
                        className="w-10 h-10 flex items-center justify-center rounded-[10px] hover:bg-[#e7e7e7] hover:cursor-pointer"
                        title='Eliminar Usuario'
                        onClick={() => onDelete(user.id)}
                    >
                        <Trash2 />
                    </button>
                </div>
            </td>
        </tr>
    )
}

export default UserMobile;