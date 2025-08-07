const express=require("express")
const router=express.Router()
const multer = require("multer")  
const upload=require('../middleware/multer')
const jwt=require("../middleware/jwtVerify")
const verifyrole=require("../middleware/roleVerify")
const docControl=require("../controller/empmag_docController")

router.post('/upload',jwt,verifyrole('employee'),upload.single("document"),docControl)

module.exports=router