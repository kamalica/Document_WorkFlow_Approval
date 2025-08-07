const express=require("express")
const app=express()
const cookieParser = require('cookie-parser');
const cors=require("cors")
const PORT=process.env.PORT ||8000
const path = require('path');

app.use(cookieParser())

app.use(cors({origin: 'http://localhost:5173', credentials: true }))
require('dotenv').config();

app.use(express.json())
//Register
app.use('/user',require('./api/register'))
//Refresh Token
app.use('/token',require('./api/refresh'))
//Login
app.use('/user',require('./api/login'))
//Logout
app.use('/user',require("./controller/logoutControler"))
//Role Assignment
app.use('/test',require('./api/role'))  
//Mapping employee to manager
app.use('/roles',require('./api/map'))
//Deleting users
app.use('/users', require('./controller/deleteController'));
//Employee Uploading Document
app.use('/doc',require('./api/empmag_doc'))
//Pending documents to be uploaded by manager
app.use('/pending',require("./api/doc_review/pending_docs"))
//sending the document by id number ito llmand getting response
app.use('/docs',require('./api/doc_review/review'))
//Get the docs uploadedby employee 
app.use('/emp',require('./api/empDocId'))
//get employees for a specific manager
app.use('/team',require('./api/manageEmp'))
// This serves from 'uploads/document' when user accesses '/uploads'
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
//View Mappings
app.use('/api',require('./api/mapView'))



app.listen(PORT, () => console.log(`Server running on port ${PORT}`));