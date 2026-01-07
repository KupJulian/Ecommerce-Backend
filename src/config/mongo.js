import mongoose from "mongoose";

const MONGO_URL = "mongodb://127.0.0.1:27017/ecommerce";

mongoose.connect(MONGO_URL)
    .then(() => console.log("MongoDB conectado"))
    .catch(err => console.error("Error MongoDB:", err));
