import type {IUser} from "../interfaces/IUser.ts";
import {createContext} from "react";


type UsersContextType = {
    users:IUser[];
    setUsers(users: IUser[]): void;
}

export const UsersContext = createContext<UsersContextType | null>(null);