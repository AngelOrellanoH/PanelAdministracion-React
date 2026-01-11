export const TODO_SEED = [
    {
        id: crypto.randomUUID(),
        titulo: "Primera tarea",
        descripcion: "Es la primera tarea de prueba",
        prioridad: "Alta",
        fecha: Date.now(),
        estado: false
    },
    {
        id: crypto.randomUUID(),
        titulo: "Segunda tarea",
        descripcion: "Es la Segunda tarea de prueba",
        prioridad: "Media",
        fecha: Date.now(),
        estado: false
    },
    {
        id: crypto.randomUUID(),
        titulo: "Tercera tarea",
        descripcion: "Es la Tercera tarea de prueba",
        prioridad: "Baja",
        fecha: Date.now(),
        estado: true
    }
]