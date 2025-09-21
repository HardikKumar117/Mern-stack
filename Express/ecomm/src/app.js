import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { createDbConnection } from './db/connection.js'
import { productRouter } from './modules/products/route/route.js'
import{authRouter} from  './modules/auth/routes/route.js'
import { cartRouter } from './modules/carts/route/route.js'


dotenv.config()
export const app=express()
app.use(express.json())
app.use(cors())
createDbConnection()
app.use("/v1/products",productRouter)
app.use("/v1/auth",authRouter)
app.use("/v1/cart",cartRouter)
 