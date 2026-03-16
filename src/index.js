import dotenv from "dotenv";

import express from "express";
import connectDB from "./db/index.js";

connectDB();

const app = express();

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
