
import "dotenv/config";
import jwt from "jsonwebtoken";
import assert from "node:assert/strict";
import generateToken from "../src/utils/generateToken.js";

const testUserId = "6b322a4a14ec284f9258acaf";

try {
  console.log("--------------------------------");
  console.log("AirVault JWT Verification Tests");
  console.log("--------------------------------");

  // Test 1: Generate JWT token
  const token = generateToken(testUserId);

  assert.ok(token);
  assert.equal(token.split(".").length, 3);

  console.log("PASS: JWT token generated");

  // Test 2: Verify JWT signature
  const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET,
    {
      algorithms: ["HS256"],
    }
  );

  console.log("PASS: JWT signature verified");

  // Test 3: Verify user ID
  assert.equal(decoded.id, testUserId);

  console.log("PASS: User ID verified");

  // Test 4: Verify signing algorithm
  const completeToken = jwt.decode(token, {
    complete: true,
  });

  assert.equal(completeToken.header.alg, "HS256");

  console.log("PASS: HS256 algorithm verified");

  // Test 5: Verify issued at
  assert.ok(Number.isInteger(decoded.iat));

  console.log("PASS: Issued at verified");

  // Test 6: Verify expiration
  assert.ok(Number.isInteger(decoded.exp));
  assert.ok(decoded.exp > Math.floor(Date.now() / 1000));

  const validitySeconds = decoded.exp - decoded.iat;
  const expectedSeconds = 7 * 24 * 60 * 60;

  assert.equal(validitySeconds, expectedSeconds);

  console.log("PASS: Token expiration verified (7 days)");

  // Test 7: Reject modified token
  const parts = token.split(".");

  parts[2] =
    (parts[2][0] === "A" ? "B" : "A") +
    parts[2].slice(1);

  const modifiedToken = parts.join(".");

  assert.throws(() => {
    jwt.verify(modifiedToken, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
  }, { name: "JsonWebTokenError" });

  console.log("PASS: Modified token rejected");

  // Test 8: Reject expired token
  const expiredToken = jwt.sign(
    { id: testUserId },
    process.env.JWT_SECRET,
    {
      expiresIn: -1,
      algorithm: "HS256",
    }
  );

  assert.throws(() => {
    jwt.verify(expiredToken, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
  }, { name: "TokenExpiredError" });

  console.log("PASS: Expired token rejected");

  console.log("--------------------------------");
  console.log("All 8 JWT verification tests passed");
  console.log("--------------------------------");

} catch (error) {
  console.error("JWT Test Failed:", error.message);
  process.exitCode = 1;
}
