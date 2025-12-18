import likeModel from "./like.model.js"

export default class LikeController{
    getAllLikes(req,res){
       const likes = likeModel.getlikes(req.params.postId)
       return res.status(200).send(likes)
    }

    toggleLike(req,res){
        const likes = likeModel.toggleLike(req.params.postId)
        return res.status(200).send(likes)
    }
}