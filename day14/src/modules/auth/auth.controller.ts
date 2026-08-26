import type { Request, Response } from "express";
import { AuthService } from "./auth.service";
import { LoginInput, RegisterInput } from "./auth.schemas";
import { AuthenticatedRequest } from "../../types/auth";

const authService = new AuthService();

export class AuthController {
    async registerUser(request: Request, response: Response) {
        const result = await authService.registerUser(
            request.body as RegisterInput
        );
        response.status(201).json({ data: result });
    }
    async UserLogin(request: Request, response: Response) {
        const result = await authService.UserLogin(request.body as LoginInput);
        response.json({ data: result });
    }
    async registerCustomer(request: Request, response: Response) {
        const result = await authService.registerCustomer(
            request.body as RegisterInput
        );
        response.status(201).json({ data: result });
    }
    async CustomerLogin(request: Request, response: Response) {
        const result = await authService.customerLogin(
            request.body as LoginInput
        );

        response.json({ data: result });
    }
    async me(request: Request, response: Response) {
        const authRequest = request as AuthenticatedRequest;
        const user = await authService.getCurrentAccount(
            authRequest.user!.account_id,
            authRequest.user!.account_type
        );
        response.json({ data: user });
    }
}
export const authController = new AuthController();
