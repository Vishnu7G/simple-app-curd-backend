const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
//const Product = require("./models/product.models");
const Productss = require('./routes/products.routes')
const app = express();
const port = 3000;
app.use(express.urlencoded({extended:true}))
app.use(express.json());
app.use("/api/products",Productss)


mongoose
  .connect(process.env.Base)
  .then(() => {
    console.log("mongoDb is connected");
  })
  .catch((err) => {
    console.log(err.message);
  });

app.listen(port, () => {
  console.log(`the server is runnin ${port}`);
});