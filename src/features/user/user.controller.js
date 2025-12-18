import userModel from "./user.model.js";
import jwt from "jsonwebtoken";

export default class UserController {
  signup(req, res) {
    const { name, email, password } = req.body;
    const user = userModel.signUp(name, email, password);
    return res.status(201).send(user);
  }

  signin(req, res) {
    const { email, password } = req.body;
    const result = userModel.signIn(email, password);

    const token = jwt.sign(
      {
        userId: result.id,
        email: result.email,
      },
      "bWMzxFu+,M=JOaz$$^uTr#v7Z@1D42",
      {
        expiresIn: "1h",
      }
    );

    return res
      .status(200)
      .cookie("webtoken", token, {
        maxAge: 60 * 60 * 1000,
        httpOnly: true,
      })
      .send(token);
  }
}
