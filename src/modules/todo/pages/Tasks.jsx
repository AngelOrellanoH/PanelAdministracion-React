import { CircleSmall, ClipboardClock , CircleCheckBig, Plus , Circle   } from 'lucide-react';
import Task from "../components/Task";
import { useTodos } from '../store/TodoContext';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Button from '../../../components/ui/Button';
import { useConfirm } from '../../../components/ui/ConfirmDialog';
import { useToast } from '../../../components/ui/Toast';
import FormTask from '../components/FormTask';
import CardSimple from '../../../components/ui/CardSimple';
import { useLocation, useNavigate } from 'react-router-dom';

const FILTERS = {
    total: "total",
    pendientes: "pendientes",
    completadas: "completadas",
  };


const Tasks = () => {

    const confirm = useConfirm();

    const {success, error, info} = useToast();
    
    const {tasks, toggle, remove, add, update} = useTodos();

    const [activeFilter, setActiveFilter] = useState(FILTERS.total);


    const [openCreate, setOpenCreate] = useState(false);
    const [openEdit, setOpenEdit] = useState(false);
    const [editedTask, setEditedTask] = useState(null);


    const {total, pendientes, completos} = useMemo(() => {

        const list = tasks ?? [];
        const total = list.length;

        let pendientes = 0, completos= 0 ;

        for( const t of list) (t.estado ? completos++ : pendientes++);

        return {total, pendientes, completos}
    }, [tasks]);


    const filtrado = useMemo(() => {
        if(!tasks) return [];

        switch (activeFilter) {
            case FILTERS.pendientes: return tasks.filter(t => !t.estado);

            case FILTERS.completadas: return tasks.filter(t => t.estado);

            default: return tasks;
        };
    }, [tasks, activeFilter]);

    const onToggle = useCallback((id) => {
        toggle(id);
        info("Se cambió el estado de la tarea");
    }, [toggle, info]);

    const onEdit = useCallback((task) => {
        update(task);
        success("Se actualizó la tarea correctamente");
    }, [update, success]);

    const onCreate = useCallback((data) => {
        add({ ...data, estado: false });
        success("Tarea creada correctamente");
    }, [add, success]);

    const onDelete = useCallback(async (id) => {
        const ok = await confirm({
                titulo: "¿Estás seguro?",
                descripcion: "Esta acción no se puede deshacer. La tarea será eliminada permanentemente.",
                confirmText: "Eliminar",
                cancelText: "Cancelar",
                confirmVariant: "danger",
                cancelVariant: "outline"
            });
            if (ok) {
                remove(id);
                error("Se eliminó la tarea correctamente");
            }
    }, [confirm, remove]);

    const handleOpenEdit = useCallback((task) => {
        setEditedTask(task);
        setOpenEdit(true);
    }, []);

    return (
        <div className="flex flex-col gap-6 w-[90%] mx-auto pt-4">
            <div className="flex justify-between items-center">
                <div className="flex flex-col">
                    <h1 className="text-[2rem] font-bold text-black">Gestion de Tareas</h1>
                    <h3 className="text-[1.2rem] text-[#4e4e4e]">
                        Organiza y controla tus tareas diarias
                    </h3>
                </div>

                <Button leftIcon={Plus} onClick={() => setOpenCreate(true)}>Nueva Tarea</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <CardSimple 
                    Icono={CircleSmall} 
                    titulo="Total" 
                    valor={total} 
                    colorClass="text-blue-600"
                />
                <CardSimple 
                    Icono={ClipboardClock } 
                    titulo="Pendientes" 
                    valor={pendientes} 
                    colorClass="text-amber-600"
                />
                <CardSimple 
                    Icono={CircleCheckBig } 
                    titulo="Completadas" 
                    valor={completos} 
                    colorClass="text-green-600"
                />
            </div>

            <div className="flex flex-col gap-4">
                <div className="p-[0.3rem] flex bg-[#f4f4f5] text-[#4e4e4e] items-center w-fit rounded-[10px]">
                    <button
                        type='button'
                        aria-pressed={activeFilter===FILTERS.total}
                        onClick={() => setActiveFilter(FILTERS.total)} 
                        className={`py-[0.3rem] px-4 flex gap-[0.2rem] justify-center items-center transition-colors duration-200 hover:cursor-pointer  ${activeFilter===FILTERS.total ? "bg-white text-black" : ""}`}>
                            <p>Todas</p>
                            <span>({total})</span>
                    </button>

                    <button
                        type='button'
                        aria-pressed={activeFilter === FILTERS.pendientes}
                        onClick={() => setActiveFilter(FILTERS.pendientes)} 
                        className={`py-[0.3rem] px-4 flex gap-[0.2rem] justify-center items-center transition-colors duration-200 hover:cursor-pointer ${activeFilter===FILTERS.pendientes ? "bg-white text-black" : ""}`}>
                            <p>Pendientes</p>
                            <span>({pendientes})</span>
                    </button>

                    <button
                        type='button'
                        aria-pressed={activeFilter === FILTERS.completadas}
                        onClick={() => setActiveFilter(FILTERS.completadas)} 
                        className={`py-[0.3rem] px-4 flex gap-[0.2rem] justify-center items-center transition-colors duration-200 hover:cursor-pointer ${activeFilter===FILTERS.completadas ? "bg-white text-black" : ""}`}>
                        <p>Completadas</p>
                        <span>({completos})</span>
                    </button>
                </div>

                {
                    filtrado.map(task => (
                        
                        <Task key={task.id} task={task} onToggle={onToggle} onEdit={handleOpenEdit}
                        onDelete={onDelete}/>
                       
                    ))
                }

                {
                    filtrado.length === 0 && (
                        <div className='w-full flex flex-col gap-4 rounded-[10px] border border-[#e4e4e7] items-center justify-center py-[3rem] text-neutral-500'>
                            <Circle size={48}></Circle>
                            <h2 className='text-neutral-900 text-xl font-semibold'>No hay tareas</h2>
                            <h3>{`${activeFilter === FILTERS.completadas ? "No has completado niguna tarea aún" : activeFilter === FILTERS.pendientes ? "No tienes tareas pendientes" : "Crea tu primera tarea para comenzar"}`}</h3>
                        </div>
                    )
                }
            </div>

            <FormTask
                open={openCreate}
                onClose={() => setOpenCreate(false)}
                onSubmit={onCreate}
                titulo="Crear Nueva Tarea"
                descripcion='Añade una nueva tarea a tu lista de pendientes'
            />

            <FormTask
                open={openEdit}
                onClose={() => setOpenEdit(false)}
                onSubmit={(data) => {
                    const next = { ...editedTask, ...data };
                    onEdit(next);                              
                    setOpenEdit(false);
                  }}
                task={editedTask}
                titulo="Editar Tarea"
                descripcion='Modifica los detalles de tu tarea'
            />
        </div>
    )
}

export default Tasks;