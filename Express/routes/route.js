import { login } from "../controller/controller.js";
import Router from'express'

export const router=Router()
router.post("/",login)