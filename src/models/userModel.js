import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
    user_id:{type:String,default:new mongoose.Types.ObjectId() ,unique:true},
    name:{type:String,required:true},
    role:{type:String,required:true,enum:["admin","manager","supervisor"],default:"technician"},
    email:{type:String,required:true,unique:true},
    is_active:{type:Boolean,required:true,default:true},
    password:{type:String,required:true},
    manager_project_ids:[{type:mongoose.Schema.Types.ObjectId,ref:"Project"}]
},{timestamps:true});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

const User = mongoose.model("User",userSchema);

export default User;