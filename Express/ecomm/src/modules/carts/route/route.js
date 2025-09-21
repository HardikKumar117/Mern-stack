import {Router }from 'express'
import { addToCart, getCartByUserId } from '../controller/CartController.js'
import { authMiddleware } from '../../auth/controller/middleware/auth-middleware.js'

export const cartRouter=Router()
cartRouter.get("/",authMiddleware,getCartByUserId)
cartRouter.post("/",authMiddleware,addToCart)