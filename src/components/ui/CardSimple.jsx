
const CardSimple = ({Icono, titulo, valor, colorClass = "text-gray-700"}) =>{

    return (
        <div className="w-full rounded-[10px] border border-[#e4e4e7] flex items-center gap-2 p-4">
            <Icono className={`w-6 h-6 ${colorClass}`}/>
            <div className="flex flex-col">
                <p className="text-base m-0">{titulo}</p>
                <p className="text-[2rem] font-bold m-0">{valor}</p>
            </div>
        </div>
    )
}

export default CardSimple;