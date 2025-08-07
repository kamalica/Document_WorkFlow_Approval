const express=require("express")
const router=express.Router()
const login=require("../controller/loginController")
const jwtVerify=require('../middleware/jwtVerify')

router.post('/login',login.loginHandler)
router.get('/getusers',jwtVerify,login.getUsers)

module.exports=router