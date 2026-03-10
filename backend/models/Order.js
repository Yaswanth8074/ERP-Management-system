


// const mongoose = require("mongoose");

// const orderSchema = new mongoose.Schema({
//   customer: { type: String, required: true },
//   product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
//   quantity: { type: Number, required: true },
//   total: { type: Number, required: true },
//   status: {
//     type: String,
//     default: "Pending"
//   }
// }, { timestamps: true });

// module.exports = mongoose.model("Order", orderSchema);



const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
{
  customer: {
    type: String,
    required: true
  },

  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },

  quantity: {
    type: Number,
    required: true
  },

  total: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    enum: ["Pending", "Completed", "Cancelled"],
    default: "Pending"
  }

},
{ timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);