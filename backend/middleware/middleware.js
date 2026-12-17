import User from "../model/User.js";
import jwt from "jsonwebtoken";
 
// Route level  Middleware 
export const protect = (req, res, next) => {
  const check = true;
  if (check) {
    next();
  }
  else{
    console.log("user must login")
  }
};
