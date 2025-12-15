import mongoose from "mongoose";

const equipmentSchema = new mongoose.Schema({
    equipment_id:{type:String,default: new mongoose.Types.ObjectId() ,unique:true
    },
    name:{type:String,required:true},
    category:{type:String,required:true},
    serial_number:{type:String,default:new mongoose.Types.ObjectId(),unique:true},
    status:{type:String,required:true,enum:["active","inactive"],default:"active"}
},{timestamps:true});

const Equipment = mongoose.model("Equipment",equipmentSchema);

export default Equipment;