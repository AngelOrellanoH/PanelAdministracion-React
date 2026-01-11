import { Check, SquarePen, Trash2   } from 'lucide-react';
import { useMemo } from 'react';
import { fechaString } from '../../../lib/utils';


const Task = ({task, onToggle, onEdit, onDelete}) => {

    const {
        id,
        titulo,
        descripcion,
        prioridad = "Media",
        fecha,
        estado: isDone=false,
    } = task;

    const prioBadge = useMemo(() => {
        const map = {
            Alta:   "border-red-600  text-red-700  bg-red-100/70",
            Media:  "border-amber-600 text-amber-700 bg-amber-100/70",
            Baja:   "border-green-700 text-green-700 bg-green-100/70",
        };

        return map[prioridad] || map["Media"];
    }, [prioridad]);

    const dateLabel = useMemo(() => {
        return fechaString(fecha);
    }, [fecha]);

    const textMuted = isDone ? "opacity-50" : "";
    const textStrike = isDone ? "line-through" : "";

    

    return (
        <div
            className={`w-full grid grid-cols-[auto_1fr_auto] gap-4 rounded-[10px] border border-[#e4e4e7] p-4`}
        >
            <button
                type='button' 
                role='checkbox'
                onClick={() => onToggle?.(id)}
                aria-checked = {isDone}
                className={`border border-black w-5 h-5 text-white flex items-center justify-center justify-self-end mt-2 rounded-[5px] hover:cursor-pointer ${isDone ? " bg-black" : ""} ${textMuted}`}
            >
                {isDone && <Check size={14}/>}
            </button>
    
            <div 
                className={`flex flex-col gap-2 ${textMuted}`}
            >
                <div 
                    className={`flex items-center gap-4`}
                >
                    <p className={`text-lg font-semibold text-black ${textStrike}`}>
                        {titulo}
                    </p>
                    <div 
                        className={`border h-fit py-[0.1rem] px-2 rounded-[10px] text-[0.8rem] ${prioBadge}`}
                    >
                        <p>{prioridad}</p>
                    </div>
                </div>
    
                
                { descripcion &&
                    <p className={`text-base text-[#4e4e4e] ${textStrike}`}>
                        {descripcion}
                    </p>
                }
                
        
                <div className="flex gap-2 text-[0.8rem] text-[#4e4e4e]">
                    <p>Creada: </p>
                    <p>{dateLabel}</p>
                </div>
            </div>
    
            <div className="flex justify-center items-center gap-10">
                <button 
                    type='button'
                    onClick={() => onEdit?.(task)}
                    disabled={isDone}
                    className={`w-10 h-10 flex items-center justify-center rounded-[10px] hover:bg-[#e7e7e7] hover:cursor-pointer disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:cursor-default`}
                    title='Editar Tarea'
                >
                    <SquarePen />
                </button>
        
                <button
                    type='button'
                    onClick={() => onDelete?.(id)} 
                    className="w-10 h-10 flex items-center justify-center rounded-[10px] hover:bg-[#e7e7e7] hover:cursor-pointer"
                    title='Eliminar Tarea'
                >
                    <Trash2 />
                </button>
            </div>
        </div>
    )
}

export default Task;