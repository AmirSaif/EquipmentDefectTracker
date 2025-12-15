import jwt from 'jsonwebtoken';

export const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = {
            user_id: decoded.userId,
            role: decoded.role,
            projectId: decoded.manager_project_ids
        };
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
}   


export const authorize = (roles = []) => (req, res, next) => {
    const user = req.user;
    // || {user_id:"693fbcb144c6d724a32d788e",name:"Manager1",role:"admin",projectId:["693fbf2757cda6a8ec6dec27"]};
    if (!roles.includes(user.role)) {
        return res.status(403).json({ message: 'Forbidden' });
    }
    req.user = user;
    next();
}

export const managerProjectAccess = (req, res, next) => {
    const user = req.user;
    if (user.role === 'manager') {
        const projectId = req.params.project_id || req.body.project_id;
        if(user.projectId.includes(projectId)){
            return next();
        } else {
            return res.status(403).json({ message: 'Forbidden: No access to this project' });
        }   
    }
    next();
}