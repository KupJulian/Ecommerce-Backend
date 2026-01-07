import {
    getCartById,
    createCart,
    addProductToCart,
    removeProductFromCart,
    clearCart
} from "../services/carts.service.js";

export const getCart = async (req, res) => {
    try {
        const cart = await getCartById(req.params.cid);
        res.render("cart", { cart });
    } catch (error) {
        res.status(500).send(error.message);
    }
};

export const postCart = async (req, res) => {
    try {
        const cart = await createCart();
        res.status(201).json(cart);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const addProduct = async (req, res) => {
    try {
        await addProductToCart(req.params.cid, req.params.pid);
        res.json({ status: "success" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        await removeProductFromCart(req.params.cid, req.params.pid);
        res.json({ status: "success" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteCart = async (req, res) => {
    try {
        await clearCart(req.params.cid);
        res.json({ status: "success" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
