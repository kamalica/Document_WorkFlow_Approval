const pool=require("../../config/dbConfig")

const getPendingDocuments=async(req,res)=>{
    const manager_id=req.user.role_based_id

    console.log(manager_id)

    try{
        const result = await pool.query(`
      SELECT d.document_id, d.employee_id, d.file_path, d.status, d.version, d.uploaded_at
      FROM documents d
      JOIN employee_manager_mapping em ON d.employee_id = em.employee_id
      WHERE em.manager_id = $1 AND d.status = 'pending'`, [manager_id])

      console.log(result.rows)

      return res.status(200).json(result.rows)
    }
    catch(err)
    {
        return res.status(500).json({"message":"Internal Server Error"})
    }
}

module.exports=getPendingDocuments