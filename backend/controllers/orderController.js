


// const Order = require("../models/Order");
// const Product = require("../models/Product");

// /* CREATE ORDER */
// exports.createOrder = async (req, res) => {
//   try {
//     const { customer, product, quantity } = req.body;

//     const foundProduct = await Product.findById(product);

//     if (!foundProduct) {
//       return res.status(404).json({ msg: "Product not found" });
//     }

//     if (foundProduct.stock < quantity) {
//       return res.status(400).json({ msg: "Not enough stock" });
//     }



//     const total = foundProduct.price * quantity;

//     foundProduct.stock -= quantity;
//     await foundProduct.save();

//     const order = await Order.create({
//       customer,
//       product,
//       quantity,
//       total,
//       status: "Pending"
//     });

//     res.json(order);
//   } catch (err) {
//     res.status(500).json({ msg: "Server error" });
//   }
// };


// /* GET ORDERS */
// exports.getOrders = async (req, res) => {
//   try {
//     const orders = await Order.find().populate("product");
//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ msg: "Server error" });
//   }
// };


// /* UPDATE ORDER STATUS */
// exports.updateOrder = async (req, res) => {
//   try {
//     const updated = await Order.findByIdAndUpdate(
//       req.params.id,
//       { status: req.body.status },
//       { new: true }
//     );

//     if (!updated) {
//       return res.status(404).json({ msg: "Order not found" });
//     }

//     res.json(updated);
//   } catch (err) {
//     res.status(500).json({ msg: "Server error" });
//   }
// };


// /* DELETE ORDER */
// exports.deleteOrder = async (req, res) => {
//   try {
//     const deleted = await Order.findByIdAndDelete(req.params.id);

//     if (!deleted) {
//       return res.status(404).json({ msg: "Order not found" });
//     }

//     res.json({ msg: "Order deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ msg: "Server error" });
//   }
// };



const Order = require("../models/Order");
const Product = require("../models/Product");


/* CREATE ORDER */
exports.createOrder = async (req, res) => {

  try {

    const { customer, product, quantity } = req.body;

    const foundProduct = await Product.findById(product);

    if (!foundProduct) {
      return res.status(404).json({ msg: "Product not found" });
    }

    if (foundProduct.stock < quantity) {
      return res.status(400).json({ msg: "Not enough stock available" });
    }

    const total = foundProduct.price * quantity;

    // reduce stock
    foundProduct.stock -= quantity;
    await foundProduct.save();

    const order = await Order.create({
      customer,
      product,
      quantity,
      total,
      status: "Pending"
    });

    const populatedOrder = await Order.findById(order._id).populate("product");

    res.status(201).json(populatedOrder);

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error while creating order" });
  }
};



/* GET ALL ORDERS */
exports.getOrders = async (req, res) => {

  try {

    const orders = await Order.find()
      .populate("product")
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (err) {

    console.error(err);
    res.status(500).json({ msg: "Server error while fetching orders" });

  }

};



/* UPDATE ORDER STATUS */
exports.updateOrder = async (req, res) => {

  try {

    const { status } = req.body;

    if (!["Pending", "Completed", "Cancelled"].includes(status)) {
      return res.status(400).json({ msg: "Invalid order status" });
    }

    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate("product");

    if (!updated) {
      return res.status(404).json({ msg: "Order not found" });
    }

    res.json(updated);

  } catch (err) {

    console.error(err);
    res.status(500).json({ msg: "Server error while updating order" });

  }

};



/* DELETE ORDER */
exports.deleteOrder = async (req, res) => {

  try {

    const deleted = await Order.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ msg: "Order not found" });
    }

    res.json({ msg: "Order deleted successfully" });

  } catch (err) {

    console.error(err);
    res.status(500).json({ msg: "Server error while deleting order" });

  }

};