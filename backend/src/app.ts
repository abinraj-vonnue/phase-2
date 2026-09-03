import express, { type Express } from "express";
import { projectRouter } from "./modules/projects/project.routes";
import cors from "cors";
import { IssueRouter } from "./modules/Issues/issue.routes";
const app: Express = express();

app.use(express.json());
app.set("json spaces", 2);
app.use(cors());
app.use("/api/projects", projectRouter);
app.use("/api/issues", IssueRouter);
export default app;
