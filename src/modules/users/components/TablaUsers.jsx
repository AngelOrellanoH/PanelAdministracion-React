import { ChevronLeft , ChevronRight , ArrowDownUp } from "lucide-react";
import UserDesktop from "./UserDesktop";
import UserMobile from "./UserMobile";
import Button from "../../../components/ui/Button";
import { useCallback, useEffect, useMemo, useState } from "react";

const TablaUsers = ({ users = [] , ordenar, onDelete, onEdit }) => {

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    const total = users.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const isFirstPage = page === 1;
    const isLastPage = page >= totalPages;

    const startIndex = (page - 1) * pageSize;
    const endIndex = Math.min(startIndex + pageSize, total);

    const listaFiltrada = useMemo(
        () => users.slice(startIndex, endIndex),
        [users, startIndex, endIndex]
    );

   
    useEffect(() => {
        if (page > totalPages) setPage(totalPages);
    }, [totalPages]);

    const nextPage = useCallback(() => {
        setPage((p) => Math.min(p + 1, totalPages));
    }, [totalPages]);

    const prevPage = useCallback(() => {
        setPage((p) => Math.max(p - 1, 1));
    }, []);

    useEffect(() => {
        setPage(1);
      }, [users]);


    return (
        <div className="p-4 border border-[#e4e4e7] rounded-[10px] flex flex-col gap-6">
            <div className="flex flex-col">
                <h2 className="text-neutral-800 font-semibold text-[1.5rem]">Lista de Usuarios</h2>
                <p className="text-neutral-500 text-[1rem]">{users.length} usuarios encontrados</p>
            </div>

            {/* desktop version */}
            <div className="hidden md:block">
                <div className="w-full overflow-x-auto">
                    <table className="min-w-[1000px] table-fixed border border-[#e4e4e7] rounded-md">
                        <colgroup>
                            <col className="w-[18%]" /> 
                            <col className="w-[25%]" /> 
                            <col className="w-[15%]" /> 
                            <col className="w-[18%]" />
                            <col className="w-[8%]" />  
                            <col className="w-[16%]" /> 
                            <col className="w-[120px]" /> 
                        </colgroup>

                        <thead className="border-b border-[#e4e4e7]">
                            <tr className="hover:bg-[#f6f6fd]">
                                <th className="px-4 py-2 text-left text-neutral-600 font-medium">
                                    <div className="w-fit">
                                        <div className="flex items-center gap-2 hover:cursor-pointer hover:text-neutral-900" onClick={() => ordenar("nombreCompleto")}>
                                        Nombre <ArrowDownUp className="w-4 h-4" />
                                        </div>
                                    </div>
                                </th>
                                <th className="px-4 py-2 text-left text-neutral-600 font-medium">
                                    <div className="w-fit">
                                        <div className="flex items-center gap-2 hover:cursor-pointer hover:text-neutral-900" onClick={() => ordenar("email")}>
                                        Email <ArrowDownUp className="w-4 h-4" />
                                        </div>
                                    </div>
                                </th>
                                <th className="px-4 py-2 text-left text-neutral-600 font-medium">
                                    <div className="w-fit">
                                        <div className="flex items-center gap-2 hover:cursor-pointer hover:text-neutral-900" onClick={() => ordenar("rol")}>
                                        Rol <ArrowDownUp className="w-4 h-4" />
                                        </div>
                                    </div>
                                </th>
                                <th className="px-4 py-2 text-left text-neutral-600 font-medium">
                                    <div className="w-fit">
                                        <div className="flex items-center gap-2 hover:cursor-pointer hover:text-neutral-900" onClick={() => ordenar("departamento")}>
                                        Departamento <ArrowDownUp className="w-4 h-4" />
                                        </div>
                                    </div>
                                </th>
                                <th className="px-4 py-2 text-left text-neutral-600 font-medium">Estado</th>
                                <th className="px-4 py-2 text-left text-neutral-600 font-medium">
                                    <div className="w-fit">
                                        <div className="flex items-center gap-2 hover:cursor-pointer hover:text-neutral-900" onClick={() => ordenar("fecha")}>
                                        Fecha de Registro <ArrowDownUp className="w-4 h-4" />
                                        </div>
                                    </div>
                                </th>
                                <th className="px-4 py-2 text-left text-neutral-600 font-medium ">Acciones</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#e4e4e7]">
                            {users && listaFiltrada.map((u) => (
                                <UserDesktop key={u.id} user={u} onDelete={onDelete} onEdit={onEdit}/>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>


            {/* mobile version */}
            <div className="md:hidden">
                <div className="w-full overflow-x-auto">
                    <table className="min-w-[650px] table-fixed border border-[#e4e4e7] rounded-md">
                        <colgroup>
                            <col className="w-[30%]" /> 
                            <col className="w-[40%]" /> 
                            <col className="w-[15%]" /> 
                            <col className="w-[15%]" /> 
                        </colgroup>

                        <thead className="border-b border-[#e4e4e7]">
                            <tr className="hover:bg-[#f6f6fd]">
                                <th className="px-4 py-2 text-left text-neutral-600 font-medium">
                                    <div className="w-fit">
                                        <div className="flex items-center gap-2 hover:cursor-pointer hover:text-neutral-900" onClick={() => ordenar("nombreCompleto")}>
                                            Nombre <ArrowDownUp className="w-4 h-4" />
                                        </div>
                                    </div>
                                </th>
                                <th className="px-4 py-2 text-left text-neutral-600 font-medium">
                                    <div className="w-fit">
                                        <div className="flex items-center gap-2 hover:cursor-pointer hover:text-neutral-900" onClick={() => ordenar("email")} >
                                            Email <ArrowDownUp className="w-4 h-4" />
                                        </div>
                                    </div>
                                </th>
                                <th className="px-4 py-2 text-left text-neutral-600 font-medium">
                                    <div className="w-fit">
                                        <div className="flex items-center gap-2 hover:cursor-pointer hover:text-neutral-900" onClick={() => ordenar("rol")}>
                                            Rol <ArrowDownUp className="w-4 h-4" />
                                        </div>
                                    </div>
                                </th>
                                <th className="px-4 py-2 text-left text-neutral-600 font-medium">Acciones</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#e4e4e7]">
                            {users && listaFiltrada.map((u) => (
                                <UserMobile key={u.id} user={u} onDelete={onDelete} onEdit={onEdit}/>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="flex justify-between mb-4 items-center gap-4">
                <div className="flex items-center">
                    <p className="text-neutral-500 text-[1rem] text-center">{`Mostrando ${startIndex+1} a ${endIndex} de ${users.length} usuarios`}</p>
                </div>
                <div className="flex gap-4 items-center">
                    <Button 
                        variant={`${isFirstPage ? "subtle" : "outline"}`} 
                        size="sm" 
                        leftIcon={ChevronLeft} 
                        className={`${isFirstPage ? "pointer-events-none" : ""}`}
                        onClick={prevPage}
                    >
                        Anterior
                    </Button>
                    <p className="text-center">{`Página ${page} de ${totalPages}`}</p>
                    <Button 
                        variant={`${isLastPage ? "subtle" : "outline"}`} 
                        size="sm" 
                        rightIcon={ChevronRight }
                        className={`${isLastPage ? "pointer-events-none" : ""}`}
                        onClick={nextPage}
                    >
                        Siguiente
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default TablaUsers;
