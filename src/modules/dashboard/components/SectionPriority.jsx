import ProgressBar from "../../../components/ui/ProgressBar";

const SectionPriority = ({alta, media, baja, total}) => {
    return (
        <div className="w-full h-full rounded-[10px] border border-[#e4e4e7] flex flex-col gap-4 p-6">
            <div>
                <h3 className="font-bold text-[1.5rem] text-neutral-900">Distribución por Prioridad</h3>
                <p className="text-[1rem] text-neutral-600">Tareas organizadas por nivel de prioridad</p>
            </div>

            <div className="flex flex-col gap-4">
                <div className="grid grid-cols-[1fr_8fr_1fr] gap-4 items-center">
                    <p>Alta</p>
                    <ProgressBar value={alta} max={total} porcentaje={false} colorClass="bg-red-500/70"></ProgressBar>
                    <p className="justify-self-center font-semibold">{alta}</p>
                </div>
                <div className="grid grid-cols-[1fr_8fr_1fr] gap-4 items-center">
                    <p>Media</p>
                    <ProgressBar value={media} max={total} porcentaje={false} colorClass="bg-amber-500/70"></ProgressBar>
                    <p className="justify-self-center font-semibold">{media}</p>
                </div>
                <div className="grid grid-cols-[1fr_8fr_1fr] gap-4 items-center">
                    <p>Baja</p>
                    <ProgressBar value={baja} max={total} porcentaje={false} colorClass="bg-green-500/70"></ProgressBar>
                    <p className="justify-self-center font-semibold">{baja}</p>
                </div>
            </div>
        </div>
    )
}

export default SectionPriority;