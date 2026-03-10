

const Product = require("../models/Product");

/* ADD PRODUCT */
exports.addProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
};

/* GET PRODUCTS */
exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

/* UPDATE PRODUCT */
exports.updateProduct = async (req, res) => {
  const updated = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!updated) {
    return res.status(404).json({ msg: "Product not found" });
  }

  res.json(updated);
};

/* DELETE PRODUCT */
exports.deleteProduct = async (req, res) => {
  const deleted = await Product.findByIdAndDelete(req.params.id);

  if (!deleted) {
    return res.status(404).json({ msg: "Product not found" });
  }

  res.json({ msg: "Product deleted successfully" });
};