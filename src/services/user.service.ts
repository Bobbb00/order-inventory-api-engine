import { prisma } from "../config/prisma.js";
import AppError from '../errors/app.error.js';

export class UserService {
    static async getProfile(userId: number) {
        const userProfile = await prisma.user.findUnique({where: {id: userId}});
        if(!userProfile) {
            throw new AppError("User tidak ditemukan", 404);
        }
        const {password: _, ...withoutPassword} = userProfile;
        return withoutPassword;
    }
}