import { makeStorage } from "../storage/localStorage";

const storage = makeStorage("todo-react:v1");


const readAll = () => storage.get("tasks", []);
const writeAll = (tasks) => storage.set("tasks", tasks);


export const TodoRepository = {
    list(){
        return readAll().sort((a,b) => b.fecha - a.fecha);
    },
    create({task = {}}){
        const tasks = readAll();
        const newTask = {
            id: crypto.randomUUID(),
            titulo: task.titulo || "Sin titulo",
            descripcion: task.descripcion || "",
            prioridad: task.prioridad || "Media",
            fecha: Date.now(),
            estado: task.estado || false
        }
        writeAll([newTask, ...tasks]);
        return newTask;
    },
    update(id, patch){
        const tasks = readAll();
        const updated = tasks.map(t => t.id === id ? {
            ...t, ...(typeof patch === "function" ? patch(t) : patch)
        } : t);
        writeAll(updated);
        return updated.find(t => t.id === id)
    },
    toggle(id){
        return this.update(id, (t) => ({estado: !t.estado}));
    },
    remove(id){
        const tasks = readAll();
        const next = tasks.filter(t => t.id !== id);
        writeAll(next);
        return {ok: true};
    },
    search(q) {
        const qn = q.trim().toLowerCase();
        return readAll().filter(t => t.titulo.toLowerCase().includes(qn));
    }
};
