const express = require('express')
const routes = express.Router();
const {productget,
    productOne,
    Productupdate,
    productDelet,
    ProductsPost} = require('../controllers/controllers')

routes.get("/", productget)


routes.get("/:id",productOne )


routes.put("/:id", Productupdate)


routes.delete("/:id",productDelet )


routes.post("/", ProductsPost);

module.exports = routes;