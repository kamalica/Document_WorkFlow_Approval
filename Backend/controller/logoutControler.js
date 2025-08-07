const pool=require("../config/dbConfig")

const logoutHandler=async(req,res)=>{
     const cookies=req.cookies

     if(!cookies?.refreshToken)
     {
        return res.status(204)
     }

     const refreshToken=cookies.refreshToken

     try{
        const result=await pool.query('SELECT * FROM users WHERE refresh_token=$1',[refreshToken])

        if(result.rows.length==0)
        {
            res.clearCookie('jwt ',{
               httpOnly:true,
               samesite:'None',
               secure:true
            })
            return res.sendStatus(204)
        }

        await pool.query('UPDATE users SET refresh_token=NULL WHERE refresh_Token=$1',[refreshToken])

        res.clearCookie('jwt',{
         httpOnly:true,
         samesite:None,
         secure:true
        })

        res.status(200).json({"message":"Logout succesful"})
     }catch(error)
     {
        return res.status(500)
     }
}

module.exports=logoutHandler