import { Router } from "express";
import { CartModel } from "../models/cart.model.js";

const router = Router();

router.post("/", async (req, res) => {
    const cart = await CartModel.create({ products: [] });
    res.json(cart);
});

router.get("/:cid", async (req, res) => {
    const cart = await CartModel.findById(req.params.cid).populate("products.product");
    res.json(cart);
});

router.put("/:cid", async (req, res) => {
    await CartModel.findByIdAndUpdate(req.params.cid, {
        products: req.body
    });
    res.json({ status: "updated" });
});

router.put("/:cid/products/:pid", async (req, res) => {
    const cart = await CartModel.findById(req.params.cid);

    const existingProduct = cart.products.find(
        p => p.product.toString() === req.params.pid
    );

    if (existingProduct) {
        existingProduct.quantity = req.body.quantity;
    } else {
        cart.products.push({
            product: req.params.pid,
            quantity: req.body.quantity
        });
    }

    await cart.save();
    res.json(cart);
});


router.delete("/:cid/products/:pid", async (req, res) => {
    const cart = await CartModel.findById(req.params.cid);
    cart.products = cart.products.filter(p => p.product != req.params.pid);
    await cart.save();
    res.json(cart);
});

router.delete("/:cid", async (req, res) => {
    await CartModel.findByIdAndUpdate(req.params.cid, { products: [] });
    res.json({ status: "cart emptied" });
});

export default router;
