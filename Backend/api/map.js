const express=require("express")
const router=express.Router()
const map=require('../controller/mapController')
const role=require('../middleware/roleVerify')
const jwt=require('../middleware/jwtVerify')

router.post('/map-role',jwt,role('admin'),map)

module.exports=router