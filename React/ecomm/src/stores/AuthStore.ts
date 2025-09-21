import {create} from "zustand"

interface IUser{
    email:string,
    password:string
}


export const AuthStore=create<IUser>((set)=>({
    email:"",
    password:"",
}))