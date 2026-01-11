import { ConfirmProvider } from "../components/ui/ConfirmDialog";
import { ToastProvider } from "../components/ui/Toast";
import { TodoProvider } from "../modules/todo/store/TodoContext";
import { UsersProvider } from "../modules/users/store/UsersContext";

export default function Providers({children}){

    return (
        <ToastProvider>
            <ConfirmProvider>
                <UsersProvider>
                    <TodoProvider>
                        {children}
                    </TodoProvider>
                </UsersProvider>
            </ConfirmProvider>
        </ToastProvider>
    )
}