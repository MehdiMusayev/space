require("dotenv").config();

const app = require("./app.old");
const db = require("../models");


const PORT = Number(process.env.PORT) || 5000;


async function start() {
  try {
    await db.sequelize.authenticate(); 
    console.log("✅ DB connected");

    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ DB connection error:", err.message);
    process.exit(1);
  }
}

start();