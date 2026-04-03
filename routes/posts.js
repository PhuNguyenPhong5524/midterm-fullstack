
import { Router } from "express";
import { createPost, updatePost } from "../controllers/posts.js";
import validateApiKey from "../middelwares/posts.js";

const postRouter = Router();

postRouter.post("/posts", validateApiKey, createPost );
postRouter.put("/posts/:id", validateApiKey, updatePost );

export default postRouter;