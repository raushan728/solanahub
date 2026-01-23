import express, { type Express, type Request, type Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import messagingRoutes from "./routes/messagingRoutes.js";
import socialRoutes from "./routes/socialRoutes.js";
import reputationRoutes from "./routes/reputationRoutes.js";
import { startSolanaWatcher } from "./services/solanaWatcher.js";

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/users", userRoutes);
app.use("/api/messaging", messagingRoutes);
app.use("/api/social", socialRoutes);
app.use("/api/reputation", reputationRoutes);

// Services
startSolanaWatcher();

// Health Check
app.get("/", (req: Request, res: Response) => {
  res.send("SolanaHub Backend is running");
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
