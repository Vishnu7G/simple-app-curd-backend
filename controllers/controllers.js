const Product = require("../models/product.models");

//getallproducts
const productget = async (req, rec) => {
  try {
    const ProdtuctAll = await Product.find({});
    rec.status(200).json(ProdtuctAll);
  } catch (err) {
    rec.status(500).json({ message: err.message });
  }
};

// getting one
const productOne = async (req, rec) => {
  const { id } = req.params;
  const productId = await Product.findById(id);
  rec.status(200).json(productId);
};

//update
const Productupdate = async (req, rec) => {
  try {
    const { id } = req.params;
    const updateId = await Product.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
    });
    if (!updateId) {
      return rec.status(404).json({ message: "not found !! vishnu" });
    }
    rec.status(200).json(updateId);
  } catch (err) {
    rec.status(500).json({ message: err.message });
  }
};
//delete
const productDelet = async (req, res) => {
  try {
    const { id } = req.params;
    const deletee = await Product.findByIdAndDelete(id);
    if (!deletee) {
      res.status(404).json({ meaasge: "not found" });
    }
    res.status(200).json({ message: "Delete sucessufuly" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
//post
const ProductsPost = async (req, rec) => {
  try {
    const productapi = await Product.create(req.body);
    rec.status(200).json(productapi);
  } catch (err) {
    rec.status(500).json({ message: err.message });
  }
};

module.exports = {
  productget,
  productOne,
  Productupdate,
  productDelet,
  ProductsPost,
};
