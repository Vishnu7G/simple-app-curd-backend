//const express = require(express);
const mongoose = require("mongoose");
const ProduchSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    cost: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
  },
);
const Product = mongoose.model("Product", ProduchSchema);
module.exports = Product;
