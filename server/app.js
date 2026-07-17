import express from "express";
import cors from "cors";
import connectDB from "./library/db.js";
import userRouter from "./routes/userRoutes.js";
import messageRouter from "./routes/messageRoutes.js";

const app = express();

// middleware
app.use(cors());
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));

// routes
app.use("/api/user", userRouter);
app.use("/api/messages", messageRouter);

app.get("/", (req, res) => {
  res.send("server is running");
});



export default app;