const router=require("express").Router();
const{protect}=require("../middleware/auth");
const{getInventory,createItem,updateItem,deleteItem}=require('../controllers/inventoryController');
router.use(protect);router.get('/',getInventory);router.post('/',createItem);router.patch('/:id',updateItem);router.delete('/:id',deleteItem);
module.exports=router;
