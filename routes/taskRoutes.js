import express from "express";
import * as taskController from "../controllers/taskController.js";
import checkAuth from '../middlewares/checkAuth.js'
import checkAdmin from "../middlewares/checkAdmin.js";


const router = express.Router();

router.use(checkAuth)

router.post('/task', taskController.createTask);
router.get('/tasks/all', checkAdmin, taskController.getAllTasks);
router.get('/task', taskController.getTaskByUserId);
router.get('/task/:id', taskController.getTask);
router.put('/task/:id', taskController.updateTask);
router.delete('/task/:id', taskController.deleteTask);

export default router;

