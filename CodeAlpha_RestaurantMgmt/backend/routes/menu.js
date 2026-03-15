const router=require("express").Router();
const{protect}=require("../middleware/auth");
const{getMenu,createItem,updateItem,deleteItem}=require('../controllers/menuController');
router.get('/',getMenu);router.use(protect);router.post('/',createItem);router.patch('/:id',updateItem);router.delete('/:id',deleteItem);
module.exports=router;
