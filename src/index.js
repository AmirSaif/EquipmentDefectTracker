import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import defectRoute from './routes/defectRoute.js';
import User from './models/userModel.js';
import Project from './models/projectModel.js';
import Equipment from './models/equipmentModel.js';
import authRoute from './routes/authRoute.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const connectDB = async ()=>{
    mongoose.connect(process.env.MONGO_URI).then(()=>{
        console.log("MongoDB connected successfully");
    }).catch((err)=>{
        console.log("MongoDB connection failed:", err.message);
    });     
}
connectDB();

app.use(defectRoute);
app.use(authRoute);

app.post('/adduser',(req,res)=>{
    const {name,role,email,isActive} = req.body;
    const user = new User({name,role,email,isActive});
    user.save();
    res.status(201).send(JSON.stringify({message:"User added successfully",user}));
});

app.post('/addproject',(req,res)=>{
    const {name,location,startDate,endDate} = req.body;
    const project = new Project({name,location,startDate,endDate});
    project.save();
    res.status(201).send(project);
});

app.post('/addequipment',(req,res)=>{
    const {name,category,status} = req.body;
    const equipment = new Equipment({name,category,status});
    equipment.save();
    res.status(201).send(equipment);
});

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
})
