import {Router} from 'express'
import { deleteUser, getAllUsers, getUserById, login, logout, register, updateUser } from '../controller/authController.js'

export const authRouter=Router()

authRouter.get("/",getAllUsers)
authRouter.post("/",register)
authRouter.put("/",updateUser)
authRouter.post("/login",login)
authRouter.post("/logout",logout)
authRouter.get("/:id",getUserById)
authRouter.delete("/",deleteUser)