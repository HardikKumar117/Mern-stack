import {Router} from 'express'
import { addProduct, getAllProducts, updatePrice, updateProduct,filterByPrice, searchProductByTitle } from '../controller/productcontroller.js'

import { authMiddleware } from '../../auth/controller/middleware/auth-middleware.js'
import { checkRole } from '../../auth/controller/middleware/rbac-middlewre.js'


export const productRouter=Router()


// productRouter.get("/", getAllProducts);
// productRouter.post(
//   "/",
//   authMiddleware,
//   checkRole("Admin", "Seller"),
//   addProduct
// );


productRouter.get("/",getAllProducts)
productRouter.post("/",authMiddleware,checkRole("Admin","Seller"),addProduct)
productRouter.patch("/:id",updatePrice)
productRouter.put("/",updateProduct)
productRouter.get("/search",searchProductByTitle)
productRouter.get("/price",filterByPrice)

