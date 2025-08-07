const express=require("express")
const router=express.Router()
const reviewById=require("../../controller/manager_Approval/reviewDoc")
const jwt=require("../../middleware/jwtVerify")
const verifyRole = require("../../middleware/roleVerify")

router.post('/response', jwt, verifyRole('manager'), reviewById)


module.exports=router