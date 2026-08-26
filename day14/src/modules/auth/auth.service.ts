import { customers, users } from "../../../generated/prisma";
import { ConflictError, UnauthorizedError } from "../../utils/errors";
import { AuthRepository } from "./auth.repository";
import { LoginInput, RegisterInput } from "./auth.schemas";
import bcrypt from "bcrypt";

const repository = new AuthRepository();
function toSafeUser(user: users) {
    const { passwordHash, ...safeUser } = user;
    void passwordHash;
    return safeUser;
}
function toSafeCustomer(customer: customers) {
    const { passwordHash, ...safeCustomer } = customer;
    void passwordHash;
    return safeCustomer;
}
export class AuthService {
    async registerUser(input: RegisterInput) {
        const existingUser = await repository.getUser(input.email);
        if (existingUser) {
            throw new ConflictError(
                "EMAIL_ALREADY_EXISTS",
                "Email already exists"
            );
        }
        const passwordHash = await bcrypt.hash(input.password, 10);
        const user = await repository.createUser(input, passwordHash);
        return toSafeUser(user);
    }
    async UserLogin(input: LoginInput) {
        const user = await repository.getUser(input.email);
        if (!user) {
            throw new UnauthorizedError("Invalid email or password");
        }
        const isPasswordValid = await bcrypt.compare(
            input.password,
            user.passwordHash
        );
        if (!isPasswordValid) {
            throw new UnauthorizedError("Invalid email or password");
        }
        return toSafeUser(user);
    }
    async registerCustomer(input: RegisterInput) {
        const exisitingCustomer = await repository.getCustomer(input.email);
        if (exisitingCustomer) {
            throw new ConflictError(
                "EMAIL_ALREADY_EXISTS",
                "Email already exisits"
            );
        }
        const passwordHash = await bcrypt.hash(input.password, 10);
        const customer = await repository.createCustomer(input, passwordHash);
        return toSafeCustomer(customer);
    }
    async customerLogin(input: LoginInput) {
        const customer = await repository.getCustomer(input.email);
        if (!customer) {
            throw new UnauthorizedError("Invalid email or password");
        }
        const isPasswordValid = await bcrypt.compare(
            input.password,
            customer.passwordHash
        );
        if (!isPasswordValid) {
            throw new UnauthorizedError("Invalid email or password");
        }
        return toSafeCustomer(customer);
    }
}
