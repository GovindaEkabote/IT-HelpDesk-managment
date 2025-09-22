import express from "express";
import cors from "cors";
import "dotenv/config";
import pool from "./config/db.js";
import cookieParser from "cookie-parser";
import { createTables } from "./data/createUser.js";
import routes from "./routes/index.js"; 

const PORT = process.env.PORT || 3000;
const app = express();

app.use(cors()); 
app.use(cookieParser());
app.use(express.json());

app.use("/api-v1", routes);

const startServer = async () => {
  try {
    await createTables();

    // Catch-all 404 after all routes - MUST come before error handler
    app.use((req, res) => {
      res.status(404).json({
        status: "404 Not Found",
        message: "Route Not Found"
      });
    });

    // Error handling middleware - MUST come after all other middleware/routes
    app.use((err, req, res, next) => {
      console.error(err.stack);
      res.status(500).json({
        status: "500 Internal Server Error",
        message: "Something went wrong!"
      });
    });

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
};

startServer();