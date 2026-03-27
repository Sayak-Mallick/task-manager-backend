import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { globalErrorHandler } from "./middlewares/globalErrorHandler";
import taskRouter from "./routes/task.routes";

const app = express();
app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
  });
});

app.use("/api/tasks", taskRouter);

app.use(globalErrorHandler);

export default app;
