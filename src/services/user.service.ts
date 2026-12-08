import AppError from "../errors/app.error.js";
import { UserRepository } from "../repository/user.repository.js";

export class UserService {
  constructor(private readonly userRepo: UserRepository) {}
  async getProfile(userId: number) {
    const userProfile = await this.userRepo.findById(userId);
    if (!userProfile) {
      throw new AppError("User tidak ditemukan", 404);
    }
    const { password: _, ...withoutPassword } = userProfile;
    return withoutPassword;
  }
}
