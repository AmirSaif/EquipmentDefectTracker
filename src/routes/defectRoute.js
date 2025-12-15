import express from 'express';
import { createDefect,listDefectsByProject,listDefectsByEquipment,updateDefect, deleteDefect } from '../controller/defectController.js';
import { authorize,managerProjectAccess } from '../middlewares/auth.js';
import { authenticate } from '../middlewares/auth.js';

const defectRoute = express.Router();

defectRoute.post('/defects',authorize(["admin","manager","supervisor"]),createDefect);
defectRoute.get('/defects/project/:project_id',authenticate,authorize(["manager"]),managerProjectAccess,listDefectsByProject);
defectRoute.get('/defects/equipment/:equipment_id',authorize(["admin","manager","supervisor"]),listDefectsByEquipment);
defectRoute.patch('/defects/:defect_id',authorize(["admin","manager","supervisor"]),updateDefect);
defectRoute.delete('/defects/:defect_id',authorize(["admin","manager","supervisor"]),deleteDefect);

export default defectRoute;

