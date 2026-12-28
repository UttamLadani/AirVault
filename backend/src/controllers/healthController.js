
import mongoose from "mongoose";

export const getHealth = (req, res) => {
  const connectionStates = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };

  const databaseState = mongoose.connection.readyState;

  const isDatabaseConnected = databaseState === 1;

  return res.status(isDatabaseConnected ? 200 : 503).json({
    success: isDatabaseConnected,

    status: isDatabaseConnected ? "healthy" : "unhealthy",

    message: isDatabaseConnected
      ? "AirVault API is running"
      : "Database connection is unavailable",

    services: {
      server: "running",
      database: connectionStates[databaseState] || "unknown",
    },

    uptime: Math.floor(process.uptime()),

    timestamp: new Date().toISOString(),
  });
};
