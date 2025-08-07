const express=require("express")
const router=express.Router
const deleteroute=require("../controller/deleteController")
const verifyRole=require("../middleware/roleVerify")

router.delete('/delete',verifyRole('admin'),deleteroute)

module.exports=router