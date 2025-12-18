import express from "express"
import PostController from "./post.controller.js"
import { upload } from "../../middleware/fileupload.middeleware.js"

const postRouter = express.Router()

const postController = new PostController()

postRouter.get("/all",postController.getAllPosts)
postRouter.get("/:id",postController.specificPost)
postRouter.get("/:userid",postController.userPosts)
postRouter.post("/",upload.single("imageUrl"),postController.createPost)
postRouter.delete("/:id",postController.deletePost)
postRouter.put("/:id",upload.single("imageUrl"),postController.updatePost)

export default postRouter

