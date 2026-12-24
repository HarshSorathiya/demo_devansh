require("dotenv").config();

const mongoose = require("mongoose");
const User = require("../models/User");

async function promoteUser() {
  const email = process.argv[2];
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Usage: npm run create-admin -- user@example.com");
  }
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI must be set.");
  }

  await mongoose.connect(process.env.MONGODB_URI);
  const user = await User.findOneAndUpdate(
    { email: email.trim().toLowerCase() },
    { $set: { role: "admin" } },
    { returnDocument: "after", runValidators: true }
  );
  if (!user) {
    throw new Error("No account found for that email. Create the account first.");
  }
  console.log(`${user.email} now has the admin role.`);
}

promoteUser()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState) await mongoose.disconnect();
  });
