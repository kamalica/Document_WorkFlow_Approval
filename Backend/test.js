const express=require("express")
const router=express.Router()

router.get('/test', (req, res) => {
 console.log('Test endpoint reached');
 res.send('Test endpoint');
});

module.exports=router