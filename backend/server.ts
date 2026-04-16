import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes";
import taskRoutes from "./routes/taskRoutes";

import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swagger";

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);
app.get("/", (req, res) => {
  res.send("Server is working");
});
app.listen(5001, () => {
  console.log("Server running on port 5001");
});