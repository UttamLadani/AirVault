
import app from "../src/app.js";
import mongoose from "mongoose";
import assert from "node:assert/strict";

const PORT = 5001;

const server = app.listen(PORT, "127.0.0.1");

try {
  console.log("--------------------------------");
  console.log("AirVault Health Check Tests");
  console.log("--------------------------------");

  // Verify MongoDB is disconnected
  assert.equal(mongoose.connection.readyState, 0);

  console.log("PASS: MongoDB is disconnected");

  // Send health check request
  const response = await fetch(
    `http://127.0.0.1:${PORT}/api/health`
  );

  const data = await response.json();

  // Test 1: HTTP status
  assert.equal(response.status, 503);
  console.log("PASS: HTTP status is 503");

  // Test 2: Success status
  assert.equal(data.success, false);
  console.log("PASS: Success status is false");

  // Test 3: Health status
  assert.equal(data.status, "unhealthy");
  console.log("PASS: Health status is unhealthy");

  // Test 4: Error message
  assert.equal(
    data.message,
    "Database connection is unavailable"
  );
  console.log("PASS: Error message verified");

  // Test 5: Server status
  assert.equal(data.services.server, "running");
  console.log("PASS: Server is running");

  // Test 6: Database status
  assert.equal(data.services.database, "disconnected");
  console.log("PASS: Database status is disconnected");

  // Test 7: Uptime
  assert.ok(Number.isInteger(data.uptime));
  assert.ok(data.uptime >= 0);
  console.log("PASS: Uptime verified");

  // Test 8: Timestamp
  assert.ok(!Number.isNaN(Date.parse(data.timestamp)));
  console.log("PASS: Timestamp verified");

  console.log("--------------------------------");
  console.log("All 8 unhealthy response tests passed");
  console.log("--------------------------------");

  console.log("API Response:");
  console.log(JSON.stringify(data, null, 2));

} catch (error) {
  console.error("Health Check Test Failed:", error.message);
  process.exitCode = 1;
} finally {
  server.close();
}
