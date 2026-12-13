import User from "../model/User.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExist = await User.findOne({ name });

    if (userExist) {
      return res.status(404).json({ message: "User is already exist" });
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        password: user.password,
      });
    } else {
      return res.status(404).json({ message: "User is already exist" });
    }
  } catch (error) {
    console.log(error);
  }
};
