

// const express = require("express");
// const router = express.Router();
// const { addProduct, getProducts } = require("../controllers/productController");
// const auth = require("../middleware/authMiddleware");

// router.post("/", auth, addProduct);
// router.get("/", auth, getProducts);

// module.exports = router;



const express = require("express");
const router = express.Router();

const {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

const auth = require("../middleware/authMiddleware");

router.post("/", auth, addProduct);
router.get("/", auth, getProducts);
router.put("/:id", auth, updateProduct);      // ✅ NEW
router.delete("/:id", auth, deleteProduct);  // ✅ NEW

module.exports = router;