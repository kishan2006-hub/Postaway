import errorHandler from "../../../errorHandler/errorHandler.js"

export default class userModel{
   constructor(id,name,email,password){
     this.id = id,
     this.name = name,
     this.email = email,
     this.password = password
   }
   
   static signUp(name,email,password){
      const newUser = new userModel(users.length+1,name,email,password)
      users.push(newUser)
      return newUser
   }

   static signIn(email,password){
      const user = users.find(u=>u.email===email && u.password===password)
      if(!user){
        throw new errorHandler("Incorrect Credentials",400)
      }
      return user
   }

   static getAllUsers(){
      return users
   }
   
}

var users = [
    new userModel(1,"kishan","kp08877@gmail.com","9090"),
    new userModel(1,"meet","mp08866@gmail.com","8080"),
]

