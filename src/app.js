import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import handlebars from "express-handlebars";
import path from "path";
import { fileURLToPath } from "url";

import { ProductModel } from "./models/product.model.js";
import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/carts.router.js";
import viewsRouter from "./routes/views.router.js";

import "./config/mongo.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 8080;


const httpServer = createServer(app);
const io = new Server(httpServer);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));


app.engine("handlebars", handlebars.engine());
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));


app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);
app.use("/", viewsRouter);


io.on("connection", socket => {
    console.log("Cliente conectado");

    socket.on("addProduct", async data => {
        try {
            await ProductModel.create(data);
            const products = await ProductModel.find();
            io.emit("productsUpdated", products);
        } catch (error) {
            console.error("Error al agregar producto:", error);
        }
    });

    socket.on("deleteProduct", async id => {
        try {
            await ProductModel.findByIdAndDelete(id);
            const products = await ProductModel.find();
            io.emit("productsUpdated", products);
        } catch (error) {
            console.error("Error al eliminar producto:", error);
        }
    });
});


httpServer.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
