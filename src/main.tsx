
import { createRoot } from 'react-dom/client'
import './index.css'
import {RouterProvider} from "react-router-dom";
import {routes} from "./routes/routes.tsx";
import UsersProvider from "./context/UsersProvider.tsx";


createRoot(document.getElementById('root')!).render(
    <UsersProvider>

      <RouterProvider router={routes}/>
    </UsersProvider>
    )
