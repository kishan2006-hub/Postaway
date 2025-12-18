import express from "express"
import CommentController from "./comment.controller.js"

const commentRouter = express.Router()

const commentController = new CommentController()

commentRouter.get("/:id",commentController.getAllComment)
commentRouter.post("/:id",commentController.addComment)
commentRouter.delete("/:postid/:commentid",commentController.deleteComment)
commentRouter.put("/:postid/:commentid",commentController.updateComment)

export default commentRouter
