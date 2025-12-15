import mongoose from "mongoose";

const defectActionSchema = new mongoose.Schema({
    action_id:{type:String,required:true,unique:true},
    defect_id:{type:mongoose.Schema.Types.ObjectId,ref:"EquipmentDefect",required:true},
    action_taken:{type:Boolean,required:true},
    action_date:{type:Date,required:true},
    action_category:{type:String,enum:["repair","replace","investigate","other"],required:true},
    action_comments:{type:String},
    updated_by:{type:String,required:true}
},{timestamps:true});

const DefectAction = mongoose.model("DefectAction",defectActionSchema);

export default DefectAction;