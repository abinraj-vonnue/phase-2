import type { Request, Response } from "express";
import { UserService } from "./user.service";

const userService = new UserService();

export class UserController {
    async list(_request: Request, response: Response) {
        const users = await userService.listUsers();
        response.json({ data: users });
    }
}
export const userController = new UserController();
