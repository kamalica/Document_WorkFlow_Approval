const jwt=require("jsonwebtoken")

const handleRefreshToken=(req,res)=>{
    const cookie=req.cookies.refreshToken   
    console.log(req.headers)

    if(!cookie)
    {
        return res.status(401).json({"message":"No refresh token found"})
    }
    const refreshtoken = cookie;

    try{
        const decoded=jwt.verify(refreshtoken,process.env.REFRESH_TOKEN)
        console.log(decoded)

        const accessToken = jwt.sign( 
        {
            userId: decoded.userId,
            email: decoded.email,
            role: decoded.role,  // ✅ Include role
            role_based_id: decoded.role_based_id // ✅ Include role_based_id
        },
        process.env.ACCESS_TOKEN,
        { expiresIn: '15m' }
        );


        console.log(accessToken.role_based_id)

        res.cookie("refreshToken", refreshtoken, {
        httpOnly: true,
        secure: false, // set to true in production
        sameSite: "Lax",
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });


        return res.status(200).json({"accessToken":accessToken})
    }
    catch(error)
    {
        res.status(403).json({"message":"Invalid or Expired Token"})
    }
}

module.exports=handleRefreshToken