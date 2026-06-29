import express from "express";
import { json } from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import formRoutes from "./routes/formRoutes.js";

dotenv.config();

const PORT = process.env.PORT || 3000;
const app = express();

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI is not set");
}

app.use(json());

app.use("/api/users", userRoutes);
app.use("/api/forms", formRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Something went wrong!",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log("App is listening on port", PORT);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
