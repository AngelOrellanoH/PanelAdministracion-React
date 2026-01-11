import { Menu } from 'lucide-react';


const Header = ({onMenuClick}) => {
    return (
        <div className="flex gap-8 items-center border-b border-[#e4e4e7] pl-4">
            <div 
                className="p-2 rounded-[10px] hover:bg-[#f6f6fd] cursor-pointer" 
                onClick={onMenuClick}
                >
                <Menu className="w-[1.2rem] h-[1.2rem]" />
            </div>
            <h1 className="py-4 text-[1.2rem] font-bold">Gestión Personal</h1>
        </div>
    )
}

export default Header;