import { CircleCheckBig, CircleSmall, ClipboardClock, MonitorCheck, MonitorX, Plus, Search, Users2 } from "lucide-react";
import CardSimple from "../../../components/ui/CardSimple";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import TablaUsers from "../components/TablaUsers";
import { useUsers } from "../store/UsersContext";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useConfirm } from "../../../components/ui/ConfirmDialog";
import { useToast } from "../../../components/ui/Toast";
import FormUser from "../components/FormUser";

const Users = () => {

    const {users, reload, remove, add, update} = useUsers();
    const confirm = useConfirm();
    const {success, error, info} = useToast();
    
    const { total, activos, inactivos } = useMemo(() => {
        let a = 0, i = 0;
        for (const t of users) (t.estado ? a++ : i++);
        return { total: users.length, activos: a, inactivos: i };
    }, [users]);

    
    const [query, setQuery] = useState("");
    const [queryTemp, setQueryTemp] = useState("");

    const handleInput = useCallback((e) => {
        setQueryTemp(e?.target?.value ?? "");
    }, []);

    
    const usersFilter = useMemo(() => {
        const qn = query.trim().toLowerCase();
        if (!qn) return users;

        return users.filter((t) => {
        return [t.nombreCompleto, t.email, t.departamento, t.rol]
            .filter(Boolean)
            .some((campo) => campo.toLowerCase().includes(qn));
        });
    }, [users, query]);


    useEffect(() => {
        
        if (!queryTemp){
            setQuery("");
            return;
        } 
            
        const delayDebounce = setTimeout(() => {
            setQuery(queryTemp);
        }, 500);
    
        return () => clearTimeout(delayDebounce);
    
      }, [queryTemp]);


    const [sortBy, setSortBy] = useState("fecha");
    const [order, setOrder] = useState("desc");

    const ordenar = (col) => {
    const nextOrder = col === sortBy ? (order === "asc" ? "desc" : "asc") : "asc";
    setSortBy(col);
    setOrder(nextOrder);
    
    reload( col, nextOrder);
    };


    const [openCreate, setOpenCreate] = useState(false);
    const [openEdit, setOpenEdit] = useState(false);
    const [editedUser, setEditedUser] = useState(null);

    const onDelete = useCallback(async (id) => {
        const ok = await confirm({
                titulo: "¿Estás seguro?",
                descripcion: "Esta acción no se puede deshacer. El usuario será eliminado permanentemente.",
                confirmText: "Eliminar",
                cancelText: "Cancelar",
                confirmVariant: "danger",
                cancelVariant: "outline"
            });
            if (ok) {
                remove(id);
                error("Se eliminó el usuario correctamente");
            }
    }, [confirm, remove]);

    const onCreate = useCallback((data) => {
        add({ ...data, estado: false });
        success("Usuario creado correctamente");
    }, [add, success]);

    const onEdit = useCallback((user) => {
        update(user);
        success("Se actualizó el usuario correctamente");
    }, [update, success]);

    const handleOpenEdit = useCallback((user) => {
        setEditedUser(user);
        setOpenEdit(true);
    }, []);

    return (
        <div className="flex flex-col gap-6 w-[90%] mx-auto pt-4">
            <div className="flex justify-between items-center">
                <div className="flex flex-col">
                    <h1 className="text-[2rem] font-bold text-black">Gestion de Usuarios</h1>
                    <h3 className="text-[1.2rem] text-[#4e4e4e]">
                        Administra la base de datos de usuarios
                    </h3>
                </div>

                <Button leftIcon={Plus} onClick={() => setOpenCreate(true)}>Nuevo usuario</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <CardSimple 
                    Icono={Users2} 
                    titulo="Total" 
                    valor={total} 
                    colorClass="text-blue-600"
                />
                <CardSimple 
                    Icono={MonitorCheck  } 
                    titulo="Activos" 
                    valor={activos} 
                    colorClass="text-green-600"
                />
                <CardSimple 
                    Icono={MonitorX  } 
                    titulo="Inactivos" 
                    valor={inactivos} 
                    colorClass="text-red-600"
                />
            </div>

            <div className="flex gap-4 items-center border p-4 rounded-[10px] border-[#e4e4e7] text-neutral-600">
                <Search size={16}></Search>
                <Input
                    placeholder="Buscar usuarios por nombre, email, rol o departamento..."
                    value={queryTemp}
                    onChange={handleInput}
                />
            </div>

            <TablaUsers users={usersFilter} ordenar={ordenar} onDelete={onDelete} onEdit={handleOpenEdit}></TablaUsers>

            <FormUser
                open={openCreate}
                onClose={() => setOpenCreate(false)}
                onSubmit={onCreate}
                titulo="Crear Nuevo Usuario"
                descripcion='Añade un nuevo usuario al sistema'
            />

            <FormUser
                open={openEdit}
                onClose={() => setOpenEdit(false)}
                onSubmit={(data) => {
                    const next = { ...editedUser, ...data };
                    onEdit(next);                              
                    setOpenEdit(false);
                  }}
                user={editedUser}
                titulo="Editar Usuario"
                descripcion='Modifica la informacion del usuario'
            />
        </div>
    )
}

export default Users;