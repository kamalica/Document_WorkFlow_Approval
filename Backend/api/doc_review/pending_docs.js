const express=require("express")
const router=express.Router()
const pending=require("../../controller/manager_Approval/pending_docsController")
const jwt=require("../../middleware/jwtVerify")
const roleVerify=require("../../middleware/roleVerify")

router.get('/docs',jwt,roleVerify('manager'),pending)

module.exports=router