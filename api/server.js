import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();

import connectDB from "./config/connectDB.js";
import todoRoutes from "./routes/todo.route.js";

const app = express();

// Middleware
app.use(express.json()); // to parse JSON request bodies
app.use(express.urlencoded({ extended: true })); //to parse URL-encoded request bodies
app.use(cors());

app.get("/", (req, res) => {
  res.send("Welcome to the Todos API");
});

// Routes
app.use("/api/todos", todoRoutes);

const PORT = process.env.PORT || 4040;

const startServer = async () => {
  try {
    // Connect to the database
    await connectDB(process.env.MONGO_URI);
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error connecting to the database:", error);
  }
};

startServer();
