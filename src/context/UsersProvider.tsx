import {type FC, type ReactNode, useEffect, useState} from "react";
import type {IUser} from "../interfaces/IUser.ts";
import {getUsers, saveUsers} from "../utils/usersStorage.tsx";
import {UsersContext} from "./UsersContext.ts";

type PropsType = {
    children: ReactNode;
}
const UsersProvider:FC<PropsType> = ({children}) => {
    const [users,setUsers] = useState<IUser[]>(getUsers)
    useEffect(() => {
        saveUsers(users)
    }, [users]);
    return (
        <UsersContext value={{users,setUsers}}>{children}

        </UsersContext>
    );
};

export default UsersProvider;