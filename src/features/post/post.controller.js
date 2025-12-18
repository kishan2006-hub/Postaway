import postModel from "./post.model.js";

export default class PostController{

    getAllPosts(req,res){
       const posts = postModel.getPosts()
       return res.status(200).send(posts)
    }
     
    specificPost(req,res){
        const post = postModel.specificPost(req.params.id)
        return res.status(200).send(post)
    }

    userPosts(req,res){
        posts = postModel.userposts(req.params.userid)
        return res.status(200).send(posts)
    }

    createPost(req,res){
        const {caption} = req.body
        const createdPost = postModel.createPost(req.userId,caption,req.file.filename)
        return res.status(200).send(createdPost)
    }

    deletePost(req,res){
        postModel.deletePost(req.userId,req.params.id)
        return res.status(200).send("Post Deleted.")
    }

    updatePost(req,res){
       const updatedPost = postModel.updatePost(req.userId,req.params.id,req.body.caption,req.file.filename)
       return res.status(200).send(updatedPost)
    }
}
