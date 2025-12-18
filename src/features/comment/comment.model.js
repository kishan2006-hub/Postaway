import postModel from "../post/post.model.js";
import errorHandler from "../../../errorHandler/errorHandler.js";

export default class commentModel {
  constructor(id, userid, postid, content) {
    (this.id = id),
      (this.userid = userid),
      (this.postid = postid),
      (this.content = content);
  }

  static allComment(postid) {
    const post = postModel.getPosts().find((p) => p.id == postid);
    if (!post) {
      throw new errorHandler("Incorrect Credentials", 400);
    }

    if (!post.comments) {
      throw new errorHandler("Comments not available.", 400);
    }

    return post.comments;
  }

  static addComment(postid, userid, content) {
    const post = postModel.getPosts().find((p) => p.id == postid);
    if (!post) {
      throw new errorHandler("Incorrect Credentials", 400);
    }

    if (!post.comments) {
      post.comments = [];
      const newComment = new commentModel(1, userid, postid, content);
      post.comments.push(newComment);
    } else {
      const newComment = new commentModel(
        post.comments.length + 1,
        userid,
        postid,
        content
      );
      post.comments.push(newComment);
    }

    return post;
  }

  static deleteComment(postid, commentid, userid) {
    const personPost = postModel.getPosts().find((p) => p.id == postid);
    if (!personPost) {
      throw new errorHandler("Incorrect Credentials", 400);
    }

    if (!personPost.comments) {
      throw new errorHandler("Incorrect Credentials", 400);
    } else {
      const index = personPost.comments.findIndex(
        (c) =>
          c.id == commentid &&
          (c.userid == userid || personPost.userId == userid)
      );
      if (index < 0) {
        throw new errorHandler("Incorrect Credentials", 400);
      }
      personPost.comments.splice(index, 1);
    }

    return personPost;
  }

  static updateComment(postid, commentid, userid,content) {
    const personPost = postModel.getPosts().find((p) => p.id == postid);
    if (!personPost) {
      throw new errorHandler("Incorrect Credentials", 400);
    }

    if (!personPost.comments) {
      throw new errorHandler("Incorrect Credentials", 400);
    } else {
      const index = personPost.comments.findIndex(
        (c) => c.id == commentid && c.userid == userid
      );
      if (index < 0) {
        throw new errorHandler("Incorrect Credentials", 400);
      }

      personPost.comments[index].content = content
    }

    return personPost;
  }
}

