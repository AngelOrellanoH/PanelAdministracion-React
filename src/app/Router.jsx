import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./MainLayout";
import Dashboard from "../modules/dashboard/pages/Dashboard";
import Tasks from "../modules/todo/pages/Tasks";
import Users from "../modules/users/pages/Users";

const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        { path: "/", element: <Dashboard />},
        { path: "/dashboard", element: <Dashboard />},
        { path: "/tasks", element: <Tasks />},
        { path: "/users", element: <Users />}
      ],
    },
]);

export default router;