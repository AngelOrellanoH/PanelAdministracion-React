import { Children, createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { TodoRepository } from "../../../services/repo/TodoRepository";

const TodoContext = createContext(null);

const initialState = {tasks: [], error: null};

function reducer (state, action) {
    switch (action.type){
        case "REPLACE":
            return { ...state, tasks: action.payload, error: null};
        
        case "ADD":
            return { ...state, tasks: [action.payload, ...state.tasks]};

        case "TOGGLE":{
            const updated = action.payload;
            return {
                ...state,
                tasks: state.tasks.map(t => t.id === updated.id ? updated : t)
            };
        }
        case "REMOVE":
            return {
                ...state,
                tasks: state.tasks.filter(t => t.id !== action.payload)
            };
        case "ERROR":
            return {
                ...state,
                error: action.payload || "Error inesperado"
            };
        default:
            return state;
    }
}


export function TodoProvider({children}){
    const [state, dispatch] = useReducer(
        reducer,
        initialState,
        () => ({
            tasks: TodoRepository.list(),
            error: null
        })
    )
    
    const actions = useMemo(() => ({
        reload(){
            dispatch({type: "REPLACE", payload: TodoRepository.list()})
        },
        add(task){
            try{
                const created = TodoRepository.create({task});
                dispatch({type: "ADD", payload: created})
            }catch (e) {
                dispatch({type: "ERROR", payload: e.message});
            }
        },
        toggle(id) {
            try {
              const updated = TodoRepository.toggle(id);
              dispatch({ type: "TOGGLE", payload: updated });
            } catch (e) {
              dispatch({ type: "ERROR", payload: e.message });
            }
          },
        update(task){
            try{
                const updated = TodoRepository.update(task.id, task);
                dispatch({type: "TOGGLE", payload: updated});
            }  catch (e){
                dispatch({type: "ERROR", payload: e.message})
            }
        },
        remove(id) {
            try {
              TodoRepository.remove(id);
              dispatch({ type: "REMOVE", payload: id });
            } catch (e) {
              dispatch({ type: "ERROR", payload: e.message });
            }
          },
        search(q) {
            try {
              const results = TodoRepository.search(q);
              dispatch({ type: "REPLACE", payload: results });
            } catch (e) {
              dispatch({ type: "ERROR", payload: e.message });
            }
          }
    }), []);

    const value = useMemo(() => ({
        ...state, ...actions
    }), [state, actions]);

    return (
        <TodoContext.Provider value={value}>
            {children}
        </TodoContext.Provider>
    )
}

export const useTodos = () =>{
    const ctx = useContext(TodoContext);
    if(!ctx) throw new Error("useTodos debe usarse dentro de un provider");
    return ctx;
}
