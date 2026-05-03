import { Request, Response } from "express";
import axios from "axios";
import { match } from "path-to-regexp";
import Route from "./models/Route.js";

export const handleRequest = async (req: Request, res: Response) => {
  try {
    const incomingPath = req.path;
    const method = req.method;

    // 🔥 fetch from MongoDB Atlas
    const routes = await Route.find({ method });

    let matchedRoute: any = null;

    for (const route of routes) {
      const matcher = match(route.path, { decode: decodeURIComponent });

      const result = matcher(incomingPath);

      if (result) {
        matchedRoute = {
          ...route.toObject(),
          params: result.params
        };
        break;
      }
    }

    if (!matchedRoute) {
      return res.status(404).json({
        error: "Route not found"
      });
    }

    const targetUrl = matchedRoute.target + incomingPath;

    const response = await axios({
      method,
      url: targetUrl,
      data: req.body,
      headers: req.headers
    });

    res.json({
      gateway: "QRouter Phase 2 (Atlas)",
      target: matchedRoute.target,
      data: response.data,
      params: matchedRoute.params
    });

  } catch (err: any) {
    res.status(500).json({
      error: "Gateway error",
      details: err.message
    });
  }
};