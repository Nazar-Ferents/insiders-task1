import type {IUser} from "../interfaces/IUser.ts";
import {users as startUsers} from "../data/users.ts";


const KEY = 'users';

export const getUsers = ():IUser[] => {
    const saved = localStorage.getItem(KEY);
    if (saved) return JSON.parse(saved);

    return startUsers

};

export const saveUsers = (users:IUser[]) => {
    localStorage.setItem(KEY, JSON.stringify(users));
}