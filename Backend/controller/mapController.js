const pool=require("../config/dbConfig")

const mapControl=async(req,res)=>{
    const {manager_id,employee_id}=req.body

    try{

    if(!manager_id || !employee_id)
    {
        return res.status(400).json({"message":"Both the fields are required"})
    }

    const employee_result=await pool.query("SELECT * FROM users WHERE role_based_id=$1",[employee_id])

    console.log(employee_result)

    const manager_result=await pool.query("SELECT * FROM users WHERE role_based_id=$1",[manager_id])

    if(employee_result.rowCount==0 || manager_result.rowCount==0)
    {
        return res.status(404).json({"message":"User not found"})
    }

    const employee=employee_result.rows[0]
    
    const manager=manager_result.rows[0]

    if(employee.role!='employee' || manager.role!='manager')
    {
        return res.status(400).json({"message":"Invalid roles"})
    }

    const assign='admin'

     await pool.query(
      `INSERT INTO employee_manager_mapping (employee_id, manager_id,assigned_by)
       VALUES ($1, $2,$3)
       ON CONFLICT (employee_id)
       DO UPDATE SET manager_id = EXCLUDED.manager_id`,
      [employee.role_based_id, manager.role_based_id,assign]
    );

    res.status(200).json({"message":"Employee mapped to manager successfully"})
}
catch(err){
    return res.status(500).json({"message":err.message})
}
}

module.exports=mapControl