import { ArrowRight, CircleCheckBig, Plus, Users2 } from "lucide-react";
import Button from "../../../components/ui/Button";

const SectionUser = ({activos, inactivos, total, toUsersView}) => {
    return (
        <div className="w-full rounded-[10px] border border-[#e4e4e7] flex flex-col gap-1 p-6">
            <div className="flex gap-2 text-neutral-700 items-center">
                <Users2 size={20}></Users2>
                <h3 className="font-bold text-[1.5rem] text-neutral-900">Gestión de Usuarios</h3>
            </div>

            <p className="text-[1rem] text-neutral-600">Administra la base de datops de usuarios con herramientas avanzadas de búsqueda y filtrado</p>

            <div className="mt-4 flex gap-6 justify-between font-semibold">
                <p>Total de usuarios: </p>
                <p>{`${total} registrados`}</p>
            </div>

            <div className="mb-4 mt-2 flex gap-4 justify-between items-center">
                <div className="flex-1 bg-[#f4f4f5] flex flex-col items-center py-2">
                    <p className="font-bold text-neutral-800">{activos}</p>
                    <p className="text-neutral-600">Activos</p>
                </div>
                <div className="flex-1 bg-[#f4f4f5] flex flex-col items-center py-2">
                    <p className="font-bold text-neutral-800">{inactivos}</p>
                    <p className="text-neutral-600">Inactivos</p>
                </div>
            </div>

            
            <Button leftIcon={Users2} rightIcon={ArrowRight} onClick={toUsersView}>Gestionar Usuarios</Button>
            
        </div>
    )
}

export default SectionUser;