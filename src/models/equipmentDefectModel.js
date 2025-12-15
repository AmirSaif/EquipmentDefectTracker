import mongoose, { mongo } from "mongoose";

const equipmentDefectSchema = new mongoose.Schema({
    defect_id:{type:String,default: new mongoose.Types.ObjectId(),unique:true},
    equipment_id:{type:mongoose.Schema.Types.ObjectId,ref:"Equipment"},
    project_id:{type:mongoose.Schema.Types.ObjectId,ref:"ProjectAssignment"},
    reported_by:{type:String},
    defect_date:{type:Date,required:true},
    defect_category:{type:String,enum:["mechanical","electrical","software","other"],required:true},
    defect_details:{type:String},
    defect_closed:{type:Boolean,default:false}
},{timestamps:true});

const EquipmentDefect = mongoose.model("EquipmentDefect",equipmentDefectSchema);

export default EquipmentDefect;