import { useState } from 'react'
import Products from "./modules/products/products"
import { CarouselDemo } from './shared/carousel'
import { BrowserRouter ,Route,Routes} from 'react-router-dom'
import {NavigationMenuDemo} from "./shared/Nav"
import { Button } from "@/components/ui/button"
import Cart from "@/modules/carts/productcard/Cart"
import './App.css'

function App() {
  

  return (
    <>
    <BrowserRouter>
    <NavigationMenuDemo/>
    <CarouselDemo/>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/cart" element={<Cart/>} />
      </Routes>
     <div className="flex min-h-svh flex-col items-center justify-center">
      <Button>Click me</Button>
      <Products/>
    </div>
    </BrowserRouter>
     
    </>
  )
}

export default App
