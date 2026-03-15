const router=require("express").Router();
const{protect}=require("../middleware/auth");
const{register,cancelRegistration,getUserRegistrations,getEventRegistrations}=require("../controllers/registrationController");
router.use(protect);
router.get("/my",getUserRegistrations);
router.post("/:eventId",register);
router.get("/event/:eventId",getEventRegistrations);
router.patch("/:id/cancel",cancelRegistration);
module.exports=router;
