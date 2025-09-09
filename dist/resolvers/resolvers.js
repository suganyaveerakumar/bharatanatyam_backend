"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.root = void 0;
const User_1 = __importDefault(require("../models/User"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
exports.root = {
    users: async () => {
        return await User_1.default.find();
    },
    registerUser: async ({ input }) => {
        const existingUser = await User_1.default.findOne({ email: input.email });
        if (existingUser) {
            throw new Error("User with this email already exists");
        }
        const hashedPassword = await bcryptjs_1.default.hash(input.password, 10);
        const newUser = new User_1.default({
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
