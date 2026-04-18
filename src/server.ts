  import dotenv from "dotenv";
  dotenv.config();

  import app from "./app";
  const db = require("../models");

  const PORT = process.env.PORT || 5000;

  async function start() {
    try {
      await db.sequelize.authenticate();
      console.log("✅ DB connected");

      app.listen(PORT, () => {
        console.log(`✅ Server running on http://localhost:${PORT}`);
      });
    } catch (err: any) {
      console.error("❌ DB connection error:", err?.message || err);
      process.exit(1);
    }
  }

  start();
