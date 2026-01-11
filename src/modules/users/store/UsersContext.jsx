import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { UsersRepository } from "../../../services/repo/UsersRepository";


const UsersContext = createContext(null);

const initialState = {users: [], error: null};

function reducer (state, action) {
    switch (action.type){
        case "REPLACE":
            return { ...state, users: action.payload, error: null};
        
        case "ADD":
            return { ...state, users: [action.payload, ...state.users]};

        case "UPDATE":{
            const updated = action.payload;
            return {
                ...state,
                users: state.users.map(t => t.id === updated.id ? updated : t)
            };
        }
        case "REMOVE":
            return {
                ...state,
                users: state.users.filter(t => t.id !== action.payload)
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


export function UsersProvider({children}){
    const [state, dispatch] = useReducer(
        reducer,
        initialState,
        () => ({
            users: UsersRepository.list(),
            error: null
        })
    )
    
    const actions = useMemo(() => ({
        reload(sortBy, order){
            dispatch({type: "REPLACE", payload: UsersRepository.list({ sortBy: sortBy, order: order })})
        },
        add(user){
            try{
                const created = UsersRepository.create({user});
                dispatch({type: "ADD", payload: created})
            }catch (e) {
                dispatch({type: "ERROR", payload: e.message});
            }
        },
        toggle(id) {
            try {
              const updated = UsersRepository.toggle(id);
              dispatch({ type: "UPDATE", payload: updated });
            } catch (e) {
              dispatch({ type: "ERROR", payload: e.message });
            }
          },
        update(user){
            try{
                const updated = UsersRepository.update(user.id, user);
                dispatch({type: "UPDATE", payload: updated});
            }  catch (e){
                dispatch({type: "ERROR", payload: e.message})
            }
        },
        remove(id) {
            try {
              UsersRepository.remove(id);
              dispatch({ type: "REMOVE", payload: id });
            } catch (e) {
              dispatch({ type: "ERROR", payload: e.message });
            }
          },
        search(q) {
            try {
              const results = UsersRepository.search(q);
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
        <UsersContext.Provider value={value}>
            {children}
        </UsersContext.Provider>
    )
}

export const useUsers = () =>{
    const ctx = useContext(UsersContext);
    if(!ctx) throw new Error("useUsers debe usarse dentro de un provider");
    return ctx;
}
