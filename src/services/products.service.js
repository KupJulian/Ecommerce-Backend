import { ProductModel } from "../models/product.model.js";

export const getAllProducts = async (filter, options) => {
    return await ProductModel.paginate(filter, options);
};

export const createProduct = async product => {
    return await ProductModel.create(product);
};

export const deleteProduct = async pid => {
    return await ProductModel.findByIdAndDelete(pid);
};
