import {createBrowserRouter} from "react-router-dom";
import MainLayout from "../layouts/MainLayout.tsx";
import EditUsers from "../pages/EditUsers.tsx";
import Users from "../pages/Users.tsx";



export const routes = createBrowserRouter([
    {
        path: '/',element:<MainLayout/>,
        children: [
            {index:true,element:<Users/>},
            {path:'editUsers',element:<EditUsers/>,}
        ]
    }
])