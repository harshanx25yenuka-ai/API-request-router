import mongoose from "mongoose";

const RouteSchema = new mongoose.Schema({
  path: {
    type: String,
    required: true
  },
  method: {
    type: String,
    required: true,
    enum: ["GET", "POST", "PUT", "DELETE"]
  },
  target: {
    type: String,
    required: true
  }
});

export default mongoose.model("Route", RouteSchema);