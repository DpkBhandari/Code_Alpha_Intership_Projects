const router=require("express").Router();
const{protect}=require("../middleware/auth");
const{getTables,createTable,updateTable}=require('../controllers/tableController');
router.use(protect);router.get('/',getTables);router.post('/',createTable);router.patch('/:id',updateTable);
module.exports=router;
