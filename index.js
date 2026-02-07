import express from "express";
import 'dotenv/config';
import restaurantRouter from "./routes/restaurant/restaurant.router.js";
import mongoose from "mongoose";

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB", err);
  });

const app = express();
app.use(express.json());

app.use("/restaurants", restaurantRouter);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
