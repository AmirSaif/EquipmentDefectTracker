import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
    project_id:{type:String,default: new mongoose.Types.ObjectId(),unique:true},
    name:{type:String,required:true},
    location:{type:String,required:true},
    start_date:{type:Date,required:true},
    end_date:{type:Date}
},{timestamps:true});

const Project = mongoose.model("Project",projectSchema);

export default Project;