import User from "../models/User";
import bcrypt from "bcryptjs";

export const root = {
  users: async () => {
    return await User.find();
  },
  registerUser: async ({ input }: { input: any }) => {
    const existingUser = await User.findOne({ email: input.email });
    if (existingUser) {
      throw new Error("User with this email already exists");
    }
    const hashedPassword = await bcrypt.hash(input.password, 10);
    const newUser = new User({
      name: input.name,
      email: input.email,
      phone: input.phone,
      mode: input.mode,
      password: hashedPassword,
      videoAccess: true,
    });
    return await newUser.save();
  },
};
