const router=require("express").Router();
const{protect}=require("../middleware/auth");
const{createOrder,getOrders,updateOrderStatus,getDailyReport}=require('../controllers/orderController');
router.use(protect);router.post('/',createOrder);router.get('/',getOrders);router.get('/report/daily',getDailyReport);router.patch('/:id/status',updateOrderStatus);
module.exports=router;
