
const CardCompleto = ({Icono, titulo, valor, colorClass = "text-gray-700", descripcion}) =>{

    return (
        <div className="w-full rounded-[10px] border border-[#e4e4e7] flex flex-col justify-center gap-1 p-6">
            <div className="flex justify-between">
                <p className="text-base m-0 font-semibold">{titulo}</p>
                <Icono className={`w-4 h-4 ${colorClass}`}/>
            </div>
            
            <p className={`text-[1.8rem] font-bold m-0 ${colorClass}`}>{valor}</p>

            <p className="text-[0.8rem] text-neutral-500 font-semibold">{descripcion}</p>
            
        </div>
    )
}

export default CardCompleto;