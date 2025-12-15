import mongoose from "mongoose";

const userAchema = new mongoose.Schema({
    user_id:{type:String,default:new mongoose.Types.ObjectId() ,unique:true},
    name:{type:String,required:true},
    role:{type:String,required:true,enum:["admin","manager","supervisor"],default:"technician"},
    email:{type:String,required:true,unique:true},
    is_active:{type:Boolean,required:true,default:true}
},{timestamps:true});

const User = mongoose.model("User",userAchema);

export default User;