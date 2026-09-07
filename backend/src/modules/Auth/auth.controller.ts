import { Request, response, Response } from "express";
import { AuthService } from "./auth.service";
import { LoginSchema } from "./auth.schema";
import { AuthenticatedRequest } from "../../types/auth";

const authService = new AuthService();

export class AuthController {
    async login(req: Request, res: Response) {
        const input = LoginSchema.parse(req.body);
        const response = await authService.login(input);
        return res.status(200).json({ data: response });
    }
    async me(req: Request, res: Response) {
        const { userId } = (req as AuthenticatedRequest).user;
        const user = await authService.me(userId);
        return res.status(200).json({ data: user });
    }
}
export const authController = new AuthController();
