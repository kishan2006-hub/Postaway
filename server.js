import express from "express"

import userRouter from "./src/features/user/user.router.js"
import postRouter from "./src/features/post/post.router.js"
import commentRouter from "./src/features/comment/comment.router.js"
import likeRouter from "./src/features/like/like.router.js"
import jwtAuth from "./src/middleware/jwtauth.middleware.js"
import errorHandler from "./errorHandler/errorHandler.js"
import logger from "./src/middleware/logger.middleware.js"

const server = express()

server.use(express.json())
server.use(express.static("/src/images"))

server.use("/api",userRouter)
server.use("/api/posts",jwtAuth,postRouter)
server.use("/api/comments",jwtAuth,commentRouter)
server.use("/api/likes",jwtAuth,likeRouter)

server.get("/",(req,res)=>{
   return res.status(200).send("Welcome to the my new creation.")
})

server.use((err,req,res,next)=>{
    logger.error(err.message)
    if(err instanceof errorHandler){
        return res.status(err.code).send(err.message)
    }

    return res.status(400).send("Something went wrong! please try again.")
})

server.listen(3000,()=>{
    console.log("server is listed on http://localhost:3000")
})