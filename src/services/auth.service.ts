import AppError from "../errors/app.error.js";
import bcrypt from "bcrypt";
import { prisma } from "../config/prisma.js";
import jwt from "jsonwebtoken";

import type { RegisterInput, LoginInput } from "../validation/auth.validation.js"
export class AuthService {
    static async register(data: RegisterInput) {
    const existingUser = await prisma.user.findUnique({where: {email: data.email}});

    if(existingUser){
        throw new AppError("Email sudah terdaftar", 409);
    }
    const hashedPassword = await bcrypt.hash(data.password,10);

    const newUser = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            password: hashedPassword,
            role: data.role
        },
    });
    const {password: _, ...userWithoutPassword} = newUser;
    return userWithoutPassword;
    }

    static async login(data: LoginInput) {
        const user = await prisma.user.findUnique({where: {email: data.email}});
        if(!user) {
            throw new AppError("Email atau password salah", 401);
        }
        const isPasswordMatch = await bcrypt.compare(data.password, user.password);
        if(!isPasswordMatch) {
            throw new AppError("Email atau password salah", 401);
        }

        const token = jwt.sign({
            id: user.id,
            email: user.email,
            role: user.role
        }, process.env.JWT_SECRET as string, {expiresIn: "1d"});

        return token;
    }
}