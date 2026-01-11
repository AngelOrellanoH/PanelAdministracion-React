import { Delete, Edit, SquarePen, Trash2 } from "lucide-react";
import { fechaString } from "../../../lib/utils";
import { useMemo } from "react";

const ESTADO_STYLE = (estado) =>{
    if(estado){
        return "bg-[#dcfce7] text-[#236f40]"
    }else{
        return "bg-[#fee2e2] text-[#b34e4e]"
    }
}


const UserDesktop = ({user, onDelete, onEdit}) => {

    const dateLabel = useMemo(() => {
        return fechaString(user.fecha);
    }, [user.fecha]);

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
            <td className="px-4 py-6 truncate">
                {user.departamento}
            </td>
            <td className="px-4 py-6">
                <div className={`text-[0.8rem] font-semibold px-2 py-1 w-fit rounded-[15px] ${ESTADO_STYLE(user.estado)}`}>
                    {user.estado ? "Activo" : "Inactivo"}
                </div>
            </td>
            <td className="px-4 py-26whitespace-nowrap">
                {dateLabel}
            </td>
            <td className="px-4 py-6">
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

export default UserDesktop;