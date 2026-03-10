

// // const express = require("express");
// // const router = express.Router();
// // const { createOrder, getOrders } = require("../controllers/orderController");
// // const auth = require("../middleware/authMiddleware");

// // router.post("/", auth, createOrder);
// // router.get("/", auth, getOrders);

// // module.exports = router;



// const express = require("express");
// const router = express.Router();

// const {
//   createOrder,
//   getOrders,
//   updateOrder,
//   deleteOrder
// } = require("../controllers/orderController");

// const auth = require("../middleware/authMiddleware");

// router.post("/", auth, createOrder);
// router.get("/", auth, getOrders);
// router.put("/:id", auth, updateOrder);      // update status
// router.delete("/:id", auth, deleteOrder);  // delete order

// module.exports = router;



const express = require("express");
const router = express.Router();

const {
  createOrder,
  getOrders,
  updateOrder,
  deleteOrder
} = require("../controllers/orderController");

const auth = require("../middleware/authMiddleware");

/* CREATE ORDER */
router.post("/", auth, createOrder);

/* GET ALL ORDERS */
router.get("/", auth, getOrders);

/* UPDATE ORDER STATUS */
router.put("/:id", auth, updateOrder);

/* DELETE ORDER */
router.delete("/:id", auth, deleteOrder);

module.exports = router;