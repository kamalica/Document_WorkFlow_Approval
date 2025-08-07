const express=require("express")
const router=express.Router()
const refresh=require("../controller/refreshController")

router.get('/refresh',refresh)

module.exports=router