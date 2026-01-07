import { CartModel } from "../models/cart.model.js";

export const getCartById = async cid => {
    return await CartModel.findById(cid).populate("products.product");
};

export const createCart = async () => {
    return await CartModel.create({ products: [] });
};

export const addProductToCart = async (cid, pid) => {
    const cart = await CartModel.findById(cid);
    const productInCart = cart.products.find(p => p.product.toString() === pid);

    if (productInCart) {
        productInCart.quantity++;
    } else {
        cart.products.push({ product: pid, quantity: 1 });
    }

    return await cart.save();
};

export const removeProductFromCart = async (cid, pid) => {
    return await CartModel.findByIdAndUpdate(
        cid,
        { $pull: { products: { product: pid } } },
        { new: true }
    );
};

export const clearCart = async cid => {
    return await CartModel.findByIdAndUpdate(
        cid,
        { products: [] },
        { new: true }
    );
};
