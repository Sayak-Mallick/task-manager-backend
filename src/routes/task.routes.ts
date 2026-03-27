import express from "express";
import { getTasks, createTask, updateTask, deleteTask } from "../controllers/task.controller";

const taskRouter = express.Router();

taskRouter.get("/", getTasks);
taskRouter.post("/", createTask);
taskRouter.put("/:id", updateTask);
taskRouter.delete("/:id", deleteTask);

export default taskRouter

