import errorHandler from "../../../errorHandler/errorHandler.js";

export default class postModel {
  constructor(id, userId, caption, imageUrl) {
    (this.id = id),
      (this.userId = userId),
      (this.caption = caption),
      (this.imageUrl = imageUrl);
  }

  static getPosts() {
    return posts;
  }

  static specificPost(id) {
    const post = posts.find((p) => p.id == id);
    if (!post) {
      throw new errorHandler("Incorrect Credentials", 400);
    }
    return post;
  }

  static userposts(userid) {
    posts = posts.find((p) => p.userId == userid);
    if (!posts) {
      throw new errorHandler("Incorrect Credentials", 400);
    }
    return posts;
  }

  static createPost(userId,caption,imageUrl){
    const createdPost = new postModel(posts.length+1,userId,caption,`../../../upload/${imageUrl}`)
    posts.push(createdPost)
    return createdPost
  }

  static deletePost(userid,postid){
    const index = posts.findIndex(p=>p.id==postid && p.userId==userid)
    if(index<0){
      throw new errorHandler("Incorrect Credentials", 400);
    }
    posts.splice(index,1)
  }

  static updatePost(userid,postid,caption,imageUrl){
    const index = posts.findIndex(p=>p.id==postid && p.userId==userid)
    if(index<0){
      throw new errorHandler("Incorrect Credentials", 400);
    }

    const updatedPost = new postModel(postid,userid,caption,`../../../upload/${imageUrl}`)
    posts[index] = updatedPost

    return updatedPost
  }
}

var posts = [
  new postModel(
    1,
    1,
    "Be your own reason to smile 🙂✨",
    "https://m.media-amazon.com/images/I/61eT29QENWL._AC_UL320_.jpg"
  ),
  new postModel(
    2,
    2,
    "Don't dream it, build it 🚀",
    "https://m.media-amazon.com/images/I/71Bll2+oqUL._AC_UL320_.jpg"
  ),
];
