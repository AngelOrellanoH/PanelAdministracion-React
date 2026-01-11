import { makeStorage } from "../storage/localStorage";

const storage = makeStorage("users-react:v1");


const readAll = () => storage.get("users", []);
const writeAll = (users) => storage.set("users", users);


export const UsersRepository = {
    list({ sortBy = "fecha", order = "desc" } = {}) {
        const users = [...readAll()];
        const dir = order === "asc" ? 1 : -1;
        const collator = new Intl.Collator("es", { numeric: true, sensitivity: "base" });
    
        const getKey = (obj) => obj?.[sortBy];
    
        users.sort((a, b) => {
          let v1 = getKey(a);
          let v2 = getKey(b);
    
          // null/undefined al final
          const n1 = v1 === null || v1 === undefined;
          const n2 = v2 === null || v2 === undefined;
          if (n1 && !n2) return 1;
          if (!n1 && n2) return -1;
          if (n1 && n2) {
            // empate total -> desempate por id
            return collator.compare(String(a.id), String(b.id)) * dir;
          }
    
          // boolean -> número
          if (typeof v1 === "boolean") v1 = v1 ? 1 : 0;
          if (typeof v2 === "boolean") v2 = v2 ? 1 : 0;
    
          // fechas/timestamps (números)
          if (typeof v1 === "number" && typeof v2 === "number") {
            if (v1 === v2) return collator.compare(String(a.id), String(b.id)) * dir;
            return (v1 - v2) * dir;
          }
    
          // strings (locale-aware y numérico)
          const s1 = String(v1);
          const s2 = String(v2);
          const cmp = collator.compare(s1, s2);
          if (cmp !== 0) return cmp * dir;
    
          // desempate estable
          return collator.compare(String(a.id), String(b.id)) * dir;
        });
    
        return users;
      },
    create({user = {}}){
        const users = readAll();
        const newUser = {
            id: crypto.randomUUID(),
            nombreCompleto: user.nombreCompleto || "Sin Nombre",
            email: user.email || "",
            rol: user.rol || "Usuario",
            departamento: user.departamento || "Soporte",
            fecha: Date.now(),
            estado: true
        }
        writeAll([newUser, ...users]);
        return newUser;
    },
    update(id, patch){
        const users = readAll();
        const updated = users.map(t => t.id === id ? {
            ...t, ...(typeof patch === "function" ? patch(t) : patch)
        } : t);
        writeAll(updated);
        return updated.find(t => t.id === id)
    },
    toggle(id){
        return this.update(id, (t) => ({estado: !t.estado}));
    },
    remove(id){
        const users = readAll();
        const next = users.filter(t => t.id !== id);
        writeAll(next);
        return {ok: true};
    },
    search(q) {
        const qn = q.trim().toLowerCase();
        return readAll().filter(t => {
            return [t.nombreCompleto, t.email, t.departamento, t.rol]
                .filter(Boolean) 
                .some(campo => campo.toLowerCase().includes(qn));
        });
    }
};
