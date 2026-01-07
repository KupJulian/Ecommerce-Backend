import { Router } from "express";
import {
    getProducts,
    postProduct,
    removeProduct
} from "../controllers/products.controller.js";

const router = Router();

router.get("/", getProducts);
router.post("/", postProduct);
router.delete("/:pid", removeProduct);

export default router;
