import { CustomerService } from "./customer.services";
import type { Request, Response } from "express";

const service = new CustomerService();

export class CustomerController {
    async list(_request: Request, response: Response) {
        const customers = await service.listCustomers();
        return response.json({ data: customers });
    }
}

export const customerController = new CustomerController();
