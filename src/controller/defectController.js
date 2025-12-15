import EquipmentDefect from "../models/equipmentDefectModel.js";
export const createDefect = (req, res)=>{
    const {equipment_id,project_id,reported_by,defect_date,defect_category,defect_details,defect_closed} = req.body;
    const defect = new EquipmentDefect({equipment_id,project_id,reported_by,defect_date,defect_category,defect_details,defect_closed});
    defect.save();
    res.status(201).send(defect);
}

export const listDefectsByProject = async (req, res)=>{
    const defects = await EquipmentDefect.find({project_id:req.params.project_id});
    if(defects.length === 0){
        return res.status(404).send({message:"No defects found for this project"});
    }
    res.status(200).send(defects);
};

export const listDefectsByEquipment = async (req, res)=>{
    const defects = await EquipmentDefect.find({equipment_id:req.params.equipment_id});
    if(defects.length === 0){
        return res.status(404).send({message:"No defects found for this equipment"});
    }
    res.status(200).send(defects);
};

export const updateDefect = async (req, res)=>{
    
    const defect = await EquipmentDefect.findOne({defect_id:req.params.defect_id});
    if(!defect){
        return res.status(404).send({message:"Defect not found"});
    }
    Object.assign(defect,req.body);
    await defect.save();
    res.status(200).send(defect);
};

export const deleteDefect = async (req, res)=>{
    const defect = await EquipmentDefect.findOne({defect_id:req.params.defect_id});
    if(!defect){
        return res.status(404).send({message:"Defect not found"});
    }
    defect.defect_closed = true;
    await defect.save();
    res.status(200).send(defect);
};