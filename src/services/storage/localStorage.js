//FUNCION PARA LEER EN EL LOCALSTORAGE
const readJSON = (key, fallback) => {
    try{
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    }catch{
        return fallback;
    }
}



//FUNCION PARA ESCRIBIR EN EL LOCALSTORAGE
const writeJSON = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
}


//FUNCION PARA CREAR UN ALMACENAMIENTO VERSIONADO y EXPONER LAS FUNCIONALIDADES
export const makeStorage = (namespace = "app") => {
    const ns = (k) => `${namespace}:${k}`;

    return {
        get(key, fallback = null) {
            return readJSON(ns(key), fallback);
        },
        set(key, value) {
          writeJSON(ns(key), value);  
        },
        remove(key){
            localStorage.removeItem(ns(key));
        },
        has(key){
            return localStorage.getItem(ns(key)) !== null;
        }
    };
};