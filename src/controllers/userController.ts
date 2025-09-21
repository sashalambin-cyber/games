import { Request, Response, NextFunction } from "express";
import * as userService from "../services/userService";

export async function getUsers(_req: Request, res: Response, next: NextFunction) {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (err) {
    next(err);
  }
}

export async function createUser(req: Request, res: Response, next: NextFunction) {
  try {
    const payload = req.body;
    const user = await userService.createUser(payload);
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
}
