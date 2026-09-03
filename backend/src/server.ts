import "dotenv/config";
import app from "./app";
app.listen(process.env.PORT, () => {
    console.log(`server runnning on  port ${process.env.PORT}`);
});
