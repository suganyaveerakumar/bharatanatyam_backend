import { model, Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  phone: string;
  mode: "online" | "offline";
  password: string;
  videoAccess: boolean;
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  mode: { type: String, enum: ["online", "offline"], required: true },
  password: { type: String, required: true },
  videoAccess: { type: Boolean, default: false },
});

export default model<IUser>("User", userSchema);
