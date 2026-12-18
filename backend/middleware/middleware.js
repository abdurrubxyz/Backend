import User from "../model/User.js";
import jwt from "jsonwebtoken";

// Route level  Middleware
export const protect = async (req, res, next) => {
  // const check = true;
  // if (check) {
  //   next();
  // }
  // else{
  //   console.log("user must login")
  // }

  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findById(decoded.id).select("-password");
      console.log("Im rout middleware");

      next();
    } catch (error) {
      console.log(error);
    }
  }

  if (!token) {
    res.status(401).json({ message: "Not authorized, token failed" });
  }
};

export const admin = async (req, res, next) => {

  console.log(req.user);

  if(req.user && req.user.isAdmin) {
    next()
  }
  else(
    res.status(401).json({message:"Not authorized as admin"})
  )

};
