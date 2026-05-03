import express from "express";
import Route from "../models/Route.js";

const router = express.Router();

// ➕ Add route
router.post("/routes", async (req, res) => {
  try {
    const route = await Route.create(req.body);
    res.json(route);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 📄 Get all routes
router.get("/routes", async (req, res) => {
  const routes = await Route.find();
  res.json(routes);
});

// ❌ Delete route
router.delete("/routes/:id", async (req, res) => {
  await Route.findByIdAndDelete(req.params.id);
  res.json({ message: "Route deleted" });
});

export default router;