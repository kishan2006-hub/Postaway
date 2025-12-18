import jwt from "jsonwebtoken"
import errorHandler from "../../errorHandler/errorHandler.js";

const jwtAuth = (req,res,next)=>{
   const token = req.headers["authorization"]
   if(!token){
     throw new errorHandler("token not present!", 400);
   }

   try{
      const payload = jwt.verify(token,"bWMzxFu+,M=JOaz$$^uTr#v7Z@1D42")
      req.userId = payload.userId
      next()
   }catch(err){
      throw new errorHandler(err.message, 400);
   }
}

export default jwtAuth;
