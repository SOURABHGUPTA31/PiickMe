import express from "express"
import { createProduct, updateProduct } from "../controller/product.controller.js"
import multer from "multer"

const upload = multer({dest: "/uploads"})

const productRoutes = express.Router()

productRoutes.post("/create",protect,admin,upload.single('image'),createProduct)
productRoutes.post("/update/:id",protect,admin,upload.single('image'),updateProduct)

export default productRoutes