import { NextFunction, Request, Response } from "express";
import { Task } from "../models/task.model";
import createHttpError from "http-errors";

const getTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tasks = await Task.find();
    res.status(200).json({
      data: tasks,
      message: "Tasks fetched successfully",
    });
  } catch (error) {
    next(createHttpError(500, "Failed to fetch tasks"));
  }
};

const createTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
  } catch (error) {}
};

const updateTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
  } catch (error) {}
};

const deleteTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
  } catch (error) {}
};

export { getTasks, createTask, updateTask, deleteTask };
