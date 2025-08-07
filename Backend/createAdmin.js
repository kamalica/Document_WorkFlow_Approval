const bcrypt=require("bcrypt")
const pool=require('./config/dbConfig')

const admins=[{name:"kamalica raja",email:"kamalica004@gmail.com",password:"kamali004"}]

const createAdmin=async(req,res)=>{
    try{
        for(const admin of admins)
        {
            const result=await pool.query('SELECT * FROM users WHERE email=$1',[admin.email])
            if(result.rows.length===0)
            {
                const hashpassword= await bcrypt.hash(admin.password,10)
                console.log(hashpassword)
                await pool.query('INSERT INTO users (name,email,password_hash,role) VALUES ($1,$2,$3,$4)',[admin.name,admin.email,hashpassword,'admin'])
                console.log("Admin created sucessfully")
            }
            else{
                console.log("Admin already exists")
            }
        }
    }catch(error){
        console.log(error.message)
    }
}

createAdmin()