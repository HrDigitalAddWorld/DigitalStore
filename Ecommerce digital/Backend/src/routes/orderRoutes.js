const express = require("express");
const { 
    
    checkout, 
    updateOrderStatus, 
    trackOrder, 
    getAllOrders, 
    getOrderDetails ,
    getMerchantOrders,
    changeOrderStatus
} = require("../controllers/orderController");
const { roleAuthorization } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/merchant", roleAuthorization(["seller"]), getMerchantOrders);
router.put("/:orderId/status", roleAuthorization(["admin", "seller"]), changeOrderStatus);
router.post("/checkout", roleAuthorization(["customer"]), checkout);
router.put("/update/:orderId", roleAuthorization(["admin"]), updateOrderStatus);
router.get("/track/:orderId", roleAuthorization(["customer"]), trackOrder);
router.get("/all", roleAuthorization(["admin"]), getAllOrders);
router.get("/:orderId", roleAuthorization(["customer", "admin", "seller"]), getOrderDetails);
router.get("/user/:userId/orders", roleAuthorization(["customer"]), getAllOrders);
// routes/orderRoutes.js



module.exports = router;
