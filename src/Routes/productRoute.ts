import express  from "express";
import { getAllProducts } from "../Services/productServices";


const route = express.Router()

route.get('/', async(req,res)=>{

try {
        const products = await getAllProducts()
    res.send(products)
  } catch (error) {
    res.send("there is an error")
  }


})


export default route