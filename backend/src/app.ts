import express, { type Express } from "express";
import { projectRouter } from "./modules/projects/project.routes";
import cors from "cors";
import { IssueRouter } from "./modules/Issues/issue.routes";
import { AuthRouter } from "./modules/Auth/auth.routes";
import { errorHandler } from "./middleware/error";
import morgan from "morgan";
const app: Express = express();

app.use(express.json());
app.use(morgan("dev"));
app.set("json spaces", 2);
app.use(cors());
app.use("/api/projects", projectRouter);
app.use("/api/issues", IssueRouter);
app.use("/api/auth/", AuthRouter);

app.use(errorHandler);
export default app;
