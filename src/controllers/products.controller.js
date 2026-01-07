import { getAllProducts, createProduct, deleteProduct } from "../services/products.service.js";

export const getProducts = async (req, res) => {
    try {
        const { limit = 10, page = 1, sort, query } = req.query;

        const filter = query
            ? { $or: [{ category: query }, { status: query === "true" }] }
            : {};

        const options = {
            limit,
            page,
            sort: sort ? { price: sort === "asc" ? 1 : -1 } : undefined,
            lean: true
        };

        const result = await getAllProducts(filter, options);

        res.json({
            status: "success",
            payload: result.docs,
            totalPages: result.totalPages,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            page: result.page,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevLink: result.hasPrevPage ? `/api/products?page=${result.prevPage}` : null,
            nextLink: result.hasNextPage ? `/api/products?page=${result.nextPage}` : null
        });
    } catch (error) {
        res.status(500).json({ status: "error", error: error.message });
    }
};

export const postProduct = async (req, res) => {
    try {
        const product = await createProduct(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ status: "error", error: error.message });
    }
};

export const removeProduct = async (req, res) => {
    try {
        await deleteProduct(req.params.pid);
        res.json({ status: "success" });
    } catch (error) {
        res.status(500).json({ status: "error", error: error.message });
    }
};
