import express from "express";
import cookieParser from "cookie-parser";
import userRouter from "./routers/register.router.js";
import foodRouter from "./routers/food.router.js"

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use("/v1/api", userRouter);
app.use("/v1/api", foodRouter);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

export default app;
