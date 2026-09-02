import "dotenv/config";
import { env } from "prisma/config";
console.log(`server runnning on ${env("PORT")}`);
