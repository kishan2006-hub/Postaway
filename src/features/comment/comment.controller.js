import commentModel from "./comment.model.js"

export default class CommentController{
    getAllComment(req,res){
        const comments = commentModel.allComment(req.params.id)
        return res.status(200).send(comments)
    }

    addComment(req,res){
        const postcomment = commentModel.addComment(req.params.id,req.userId,req.body.content)
        return res.status(200).send(postcomment)
    }

    deleteComment(req,res){
        const {postid,commentid} = req.params
        const postcomment = commentModel.deleteComment(postid,commentid,req.userId)
        return res.status(200).send(postcomment)
    }

    updateComment(req,res){
        const {postid,commentid} = req.params
        const postcomment = commentModel.updateComment(postid,commentid,req.userId,req.body.content)
        return res.status(200).send(postcomment)
    }
    
}