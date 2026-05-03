import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./db.js";
import { handleRequest } from "./router.js";
import adminRoutes from "./routes/admin.js";

dotenv.config();

const app = express();
app.use(express.json());

// connect MongoDB Atlas
connectDB();

// admin routes
app.use("/admin", adminRoutes);

// gateway entry
app.use("/api", handleRequest);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 QRouter running on port ${PORT}`);
});