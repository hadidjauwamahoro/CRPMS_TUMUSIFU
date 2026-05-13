require("dotenv").config()
const express = require('express')
const mysql = require('mysql2')
const cors = require('cors')
const bodyParser = require('body-parser')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const PORT = process.env.PORT || 4000

const app = express()

app.use(cors())
app.use(express.json())
app.use(bodyParser.urlencoded({extended:true}))

const connection = mysql.createConnection({
    host:process.env.HOST_NAME,
    user:process.env.USER_NAME,
    password:process.env.PASSWORD,
    database:process.env.DB_NAME,
})
// INSERTING CAR   
app.post('/car/insert',(req,res) => {
    const {PlateNumber,Type,Model,ManufacturingYear,DriverPhone,MechanicName} = req.body;

    const sql = "INSERT INTO Car(PlateNumber,Type,Model,ManufacturingYear,DriverPhone,MechanicName) VALUES (?, ?, ?, ?,?, ?)"

    connection.query(sql, [PlateNumber,Type,Model,ManufacturingYear,DriverPhone,MechanicName], (err) =>{
        if(err) return res.status(500).json({data:"internal server error",error:err.message})
            res.status(201).json({data:"Inserted Car"})
    });
});



app.get("/car/get", (req, res) =>{
    const sql = "SELECT * FROM Car";
    connection.query(sql, (err, result) =>{
        if(err) return res.status(500).json({data:"internal server error",error:err.message})
            if(result.length < 0){
              return res.status(404).json({data:"Not found"})  
            }
            return res.status(200).json({msg: "data founded", results:result})
    })
})

app.post('/services/insert',(req,res) => {
    const {PlateNumber,Type,Model,ManufacturingYear,DriverPhone,MechanicName} = req.body;

    const sql = "INSERT INTO Services(PlateNumber,Type,Model,ManufacturingYear,DriverPhone,MechanicName) VALUES (?, ?, ?, ?,?, ?)"

    connection.query(sql, [PlateNumber,Type,Model,ManufacturingYear,DriverPhone,MechanicName], (err) =>{
        if(err) return res.status(500).json({data:"internal server error",error:err.message})
            res.status(201).json({data:"Inserted Car"})
    });
});
// serviceRecord
app.post('/record/insert',(req,res) => {
    const {ServiceDate,ServiceCode,PlateNumber} = req.body;

    const sql = "INSERT INTO ServiceRecord(ServiceDate,ServiceCode,PlateNumber) VALUES (?, ?, ?)"

    connection.query(sql, [ServiceDate,ServiceCode,PlateNumber], (err) =>{
        if(err) return res.status(500).json({data:"internal server error",error:err.message})
            res.status(201).json({data:"Car Record Saved"})
    });
});
app.get('/servicesRecord',(req,res) => {
    const sql = "SELECT * FROM ServiceRecord"
    connection.query(sql, (err,result) =>{
        if(err) return res.status(500).json({data:"internal server error",error:err.message})
            res.status(201).json({data:"ServiceRecord Saved",data:result})
    });
})
// services
app.post('/service/insert',(req,res) => {
    const {ServiceName,ServicePrice} = req.body;

    const sql = "INSERT INTO Services(ServiceName,ServicePrice) VALUES (?, ?)"

    connection.query(sql, [ServiceName,ServicePrice], (err) =>{
        if(err) return res.status(500).json({data:"internal server error",error:err.message})
            res.status(201).json({data:"Service Saved"})
    });
});
app.get('/services',(req,res) => {
    const sql = "SELECT * FROM Services"

    connection.query(sql, (err,result) =>{
        if(err) return res.status(500).json({data:"internal server error",error:err.message})
            res.status(201).json({data:"ServiceRecord Saved",data:result})
    });
})
// Payment Section
app.post('/payment',(req,res) => {
    const {AmountPaid,PaymentDate,RecordNumber}  = req.body;
    const query = "INSERT INTO Payment(AmountPaid,PaymentDate,RecordNumber) VALUES(?,?,?)";
    connection.query(query,[AmountPaid,PaymentDate,RecordNumber],(err) => {
        if(err) return res.status(500).json({message:"Internal Server error",error:err.message})
                return res.status(201).json({message:"Payment is Done and Car's Record is Removed"})
    })
})
// report of the service
app.get('/report',(req,res) => {
    const query = "SELECT s.ServiceName,s.ServicePrice,n.PlateNumber,n.ServiceDate FROM Services s JOIN ServiceRecord n ON n.ServiceCode = s.ServiceCode";
    connection.query(query,(err,result) => {
        if(err) return res.status(500).json({message:"Internal Server error",error:err.message})
            return res.status(200).json({message:"Report of the Car",data:result})
    })
})
app.post('/signup',async (req,res) => {
    const {User_Name,Password,Email} = req.body;
    const query = "INSERT INTO User(User_Name,Password,Email) VALUES(?,?,?)";
    const hashedPassword = await bcrypt.hash(Password,10)
    connection.query(query,[User_Name,hashedPassword,Email],(err,result) => {
        if(err) return res.status(500).json({message:"Internal Server error",error:err.message})
            return res.status(200).json({message:"SignUp Done"})
    })
})
app.get('/user',(req,res) => {
    const select = "SELECT * FROM User";
    connection.query(select,(err,result) => {
        if(err) return res.status(500).json({message:"Internal Server error",error:err.message})
            return res.status(200).json({message:"Users",data:result})
    })
})
app.post('/login',(req,res) => {
        const {User_Name,Password,Email} = req.body;
        const loginQuery = "SELECT * FROM User WHERE Email=?";
        connection.query(loginQuery,[Email],async (err,rows) => {
            if(err) return res.status(500).json({message:"Error",error:err.message})
                if(rows.length === 0){
               return res.json({message:"User Not Found"})
                }
            const user = rows[0];
            const token = jwt.sign({User_Name:user.User_Name},process.env.TOKEN,{expiresIn:"24h"})
               const isMatch = await bcrypt.compare(Password,user.Password);
               if (isMatch) {
                return res.json({token:token})
               }else{
               return res.json({message:"Password do not match"})
                }
                
        })
})

app.post('/logout',(req,res) => {
    res.clearCookie("token").json({message:"Logout Successfully"})
})
app.listen(PORT,() => {
    console.log(`Server is running on port ${PORT}`);
    
})