import { ArrowBigRight, ArrowRight, ArrowRightToLine, BookMarked, CircleCheckBig, Plus, Users2 } from "lucide-react";
import Button from "../../../components/ui/Button";
import ProgressBar from "../../../components/ui/ProgressBar";

const SectionTask = ({total, completos, toTaskView}) => {

    return (
        <div className="w-full rounded-[10px] border border-[#e4e4e7] flex flex-col gap-1 p-6">
            <div className="flex gap-2 text-neutral-700 items-center">
                <CircleCheckBig size={20}></CircleCheckBig>
                <h3 className="font-bold text-[1.5rem] text-neutral-900">Gestión de Tareas</h3>
            </div>

            <p className="text-[1rem] text-neutral-600">Crea, edita y organiza tus tareas diarias. Mantén el control de tu productividad</p>

            <div className="mt-4 flex gap-6 justify-between font-semibold">
                <p>Progreso actual: </p>
                <p>{`${completos}/${total} tareas`}</p>
            </div>

            <div className="mb-4 mt-2">
                <ProgressBar value={completos} max={total}></ProgressBar>
            </div>

            <Button 
                leftIcon={BookMarked} 
                rightIcon={ArrowRight}
                onClick={toTaskView}
            >
                Gestionar Tareas
            </Button>
        </div>
    )
}

export default SectionTask;