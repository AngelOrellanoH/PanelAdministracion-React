import { RouterProvider } from "react-router-dom";
import router from "./app/Router";
import Providers from "./app/Providers";

function App() {
  return (
    <Providers>
      <RouterProvider router={router}></RouterProvider>
    </Providers>
  )
}

export default App
