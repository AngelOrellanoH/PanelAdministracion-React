import { CircleSmall } from "lucide-react";



const SectionDepartmentUser = ({data = []}) => {

    return (
        <div className="w-full rounded-[10px] border border-[#e4e4e7] flex flex-col gap-4 p-6">
            <div>
                <h3 className="font-bold text-[1.5rem] text-neutral-900">Distribución de Usuarios</h3>
                <p className="text-[1rem] text-neutral-600">Por Departamento</p>
            </div>

            <div className="flex flex-col gap-2">
                {data.map(dep => (
                    <div key={dep.label} className={`grid grid-cols-[2rem_2fr_2rem] ${dep.color}`}>
                        <CircleSmall></CircleSmall>     
                        <p className="text-neutral-800">{dep.label}</p>
                        <p className="text-neutral-800 font-semibold">{dep.count}</p>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default SectionDepartmentUser;