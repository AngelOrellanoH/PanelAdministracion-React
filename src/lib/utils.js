export const fechaString = (fecha) =>{
    const hoy = new Date().setHours(0,0,0,0);
        try{
            if(hoy === new Date(fecha).setHours(0,0,0,0)){
                return new Date(fecha).toLocaleTimeString(undefined,{
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true
                  });
            } else{ 
                return new Date(fecha).toLocaleDateString();
            }
        
        }catch{
            return String(fecha ?? "");
        }
}