import { ConnectDb } from "./config/db";
import dotenv from "dotenv";
import app from "./app";
dotenv.config();

const startServer = async () => {
  try {
    await ConnectDb();
    app.listen(process.env.PORT, () => {
      console.log(
        `Server is running on port http://localhost:${process.env.PORT}`,
      );
    });
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

startServer();
