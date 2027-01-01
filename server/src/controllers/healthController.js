import mongoose from "mongoose";
import { StatusCodes } from "http-status-codes";

export const getLiveness = (_req, res) => {
  res.status(StatusCodes.OK).json({
    status: "ok",
    message: "Application is running",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
};

export const getReadiness = (_req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  if (!databaseConnected) {
    res.status(StatusCodes.SERVICE_UNAVAILABLE).json({
      status: "error",
      message: "Application is not ready",
      timestamp: new Date().toISOString(),
      checks: {
        database: "disconnected",
      },
    });
    return;
  }

  res.status(StatusCodes.OK).json({
    status: "ok",
    message: "Application is ready",
    timestamp: new Date().toISOString(),
    checks: {
      database: "connected",
    },
  });
};
