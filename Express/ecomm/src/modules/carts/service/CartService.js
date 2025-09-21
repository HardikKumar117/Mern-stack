import {Cart} from '../../../db/schemas/cart'
import { productService } from '../../products/service/ProductSrervice';
import { addToCart } from '../controller/CartController';
import {v4 as uuidv4} from'uuid'
export const cartService={
    async getCardByUserID(id){
        const cart= await Cart.aggregate ({user_id:id,isDeleted:false}.sort({_id:-1}))
        console.log(cart);
        return cart
    },
    async addToCart(id,productId){

        const cart=await this.getCartByUserID(id,productId)
        const product=await productService.getProductsByProductId(productId)
        if(!cart){
            const cartid=uuidv4()
            const newCart=new Cart(
                {  cart_id:cartid,
                    user_id:id,
                    cart_items:[{
                        product_id:productId,
                        quantity:1,
                        price:product.price
                    }],
                    isDeletd:false,
                    total_items:1
                                }
            )
        }
         const productIndex=cart.cart_items.find((product)=>product.product_id==productId)
         if(productIndex>-1){
            cart_items[productIndex].quantity= cart_items[productIndex].quantity+1;
         }
         cart.total_items=cart.cart_items.reduce((total,item)=>total+item.quantity,0);
         cart.cart_price=cart.cart_items.reduce((total,item)=>total+(item.quantity*item.price),0);
    },
   
}