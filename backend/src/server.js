
import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log("AirVault Backend Server Running");
    console.log(`Environment: ${process.env.NODE_ENV}`);
    console.log(`Server URL: http://localhost:${PORT}`);
    console.log("--------------------------------");
  });
};

startServer();
