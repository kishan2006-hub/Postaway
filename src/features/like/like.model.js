import postModel from "../post/post.model.js";
import errorHandler from "../../../errorHandler/errorHandler.js";

export default class likeModel {
  static getlikes(postid) {
    const post = postModel.getPosts()[postid];
    
    if (!post) {
      throw new errorHandler("Post not found", 404);
    }

    const likes = post.likes;
    if (!likes || likes.length === 0) {
      throw new errorHandler("0 likes", 404);
    }
 
    return likes;
  }

  static toggleLike(postid, userid) {

    const post = postModel.getPosts().find(p=>p.id == postid)

    if(!post){
        throw new errorHandler("Post not available.", 404);
    }

    if(!post.likes){
        post.likes = []
        post.likes.push({id:1,userId:userid,postId:postid})
    }else{
        const index = post.likes.findIndex(u=>u.userId == userid)
        if(index!=-1){
            post.likes.splice(index,1)
        }else{
            post.likes.push({id:post.likes.length+1,userId:userid,postId:postid})
        }
    }
    
    return post.likes
  }
}

