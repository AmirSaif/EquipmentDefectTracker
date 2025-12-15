import mongoose, { mongo } from "mongoose";

const projectAssignmentSchema = new mongoose.Schema({
    assignment_id:{type:String,required:true,unique:true},
    project_id:{type:mongoose.Schema.Types.ObjectId,ref:"Project",required:true},
    equipment_id:{type:mongoose.Schema.Types.ObjectId,ref:"Equipment",required:true},
    assigned_at:{type:Date,required:true},
    unassigned_at:{type:Date}
},{timestamps:true});

const ProjectAssignment = mongoose.model("ProjectAssignment",projectAssignmentSchema);

export default ProjectAssignment;