
import "dotenv/config";
import mongoose from "mongoose";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import connectDB from "../src/config/db.js";
import User from "../src/models/User.js";

const testEmail = `test-${randomUUID()}@example.com`;
const testPassword = "AirVaultTest@123";

const testUserModel = async () => {
  try {
    await connectDB();
    await User.init();

    // Test 1: User creation
    const user = await User.create({
      name: "AirVault Test User",
      email: testEmail,
      password: testPassword,
    });

    assert.ok(user._id);
    console.log("PASS: User created successfully");

    // Test 2: Password hashing
    const savedUser = await User.findById(user._id)
      .select("+password");

    assert.notEqual(savedUser.password, testPassword);
    console.log("PASS: Password hashing");

    // Test 3: Correct password
    assert.equal(
      await savedUser.comparePassword(testPassword),
      true
    );
    console.log("PASS: Correct password verification");

    // Test 4: Incorrect password
    assert.equal(
      await savedUser.comparePassword("WrongPassword123"),
      false
    );
    console.log("PASS: Incorrect password rejected");

    // Test 5: Default role
    assert.equal(savedUser.role, "user");
    console.log("PASS: Default user role");

    // Test 6: Account status
    assert.equal(savedUser.isActive, true);
    console.log("PASS: Default account status");

    // Test 7: Email validation
    const invalidUser = new User({
      name: "Invalid User",
      email: "invalid-email",
      password: testPassword,
    });

    await assert.rejects(
      () => invalidUser.validate(),
      { name: "ValidationError" }
    );
    console.log("PASS: Email validation");

    // Test 8: Password visibility
    const publicUser = await User.findById(user._id);

    assert.equal(publicUser.password, undefined);
    assert.equal(savedUser.toJSON().password, undefined);
    console.log("PASS: Password visibility protection");

    // Test 9: Duplicate email prevention
    await assert.rejects(
      () =>
        User.create({
          name: "Duplicate User",
          email: testEmail,
          password: testPassword,
        }),
      { code: 11000 }
    );
    console.log("PASS: Duplicate email prevention");

    console.log("--------------------------------");
    console.log("All 9 User Model Tests Passed");
    console.log("--------------------------------");

  } catch (error) {
    console.error("TEST FAILED:", error.message);
    process.exitCode = 1;

  } finally {
    try {
      if (mongoose.connection.readyState === 1) {
        await User.deleteMany({ email: testEmail });
        console.log("Test data cleaned up");
      }
    } finally {
      await mongoose.disconnect();
      console.log("Database connection closed");
    }
  }
};

testUserModel();
