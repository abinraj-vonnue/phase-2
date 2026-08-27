import express, { type Express, type Request, type Response } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { ticketRoutes } from "./modules/tickets/ticket.routes";
import { prisma } from "./db/prisma";
import { authRoutes } from "./modules/auth/auth.routes";
import { userRoutes } from "./modules/users/user.routes";
import { customerRoutes } from "./modules/customers/customer.routes";
import { requestId } from "./middleware/request-id.middleware";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware";

const app: Express = express();

app.use(requestId);
app.use(cors());
app.use(helmet());
morgan.token(
    "request-id",
    (_req: Request, res: Response) => res.locals.requestId
);
app.use(
    morgan(":method :url :status :response-time ms [request-id=:request-id]")
);
app.use(express.json({ limit: "100kb" }));
app.set("json spaces", 2);

app.get("/health", async (_request, response, next) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        response.json({
            status: "ok",
            database: "connected",
        });
    } catch (error) {
        next(error);
    }
});
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/tickets", ticketRoutes);

app.use(notFoundHandler);
app.use(errorHandler);
export default app;
