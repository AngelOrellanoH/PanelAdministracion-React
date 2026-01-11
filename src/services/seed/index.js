import { makeStorage } from "../storage/localStorage";
import { TODO_SEED } from "./TodoSeed";
import { USERS_SEED } from "./UsersSeed";


const todoStorage = makeStorage("todo-react:v1");
const userStorage = makeStorage("users-react:v1");

export const runSeedsOnce = () => {
    if(!todoStorage.has("tasks")){
        todoStorage.set("tasks", TODO_SEED);
    }

    if(!userStorage.has("users")){
        userStorage.set("users", USERS_SEED);
    }
};