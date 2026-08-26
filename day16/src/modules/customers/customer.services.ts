import { CustomerRepository } from "./customer.repository";

const customerRepo = new CustomerRepository();
export class CustomerService {
    async listCustomers() {
        return customerRepo.findMany();
    }
}
