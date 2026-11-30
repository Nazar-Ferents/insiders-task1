import {useContext} from "react";
import {UsersContext} from "../context/UsersContext.ts";


export const useUsers = () => {
    const context = useContext(UsersContext);
    if (!context) {
        throw new Error('useUsers must be used inside UsersProvider');
    }

    return context
}