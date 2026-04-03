
import express from "express";
import mongoose from "mongoose";
import userRouter from "./routes/user.js";
import postRouter from "./routes/posts.js";

const app = express();
const PORT = 8080;


app.use(express.json());

mongoose.connect(
    "mongodb://localhost:27017/mindx-midterm"
);

app.get("/", (req, res) => {
    res.send("Nguyễn Phong Phú - Midterm");
});

app.use("/", userRouter);
app.use("/", postRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});