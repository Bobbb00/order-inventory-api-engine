import AppError from "../errors/app.error.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import type {
  RegisterInput,
  LoginInput,
} from "../validation/auth.validation.js";
import { AuthRepository } from "../repository/auth.repository.js";
export class AuthService {
  constructor(private readonly authRepo: AuthRepository) {}
  async register(data: RegisterInput) {
    const existingUser = await this.authRepo.findByEmail(data.email);

    if (existingUser) {
      throw new AppError("Email sudah terdaftar", 409);
    }
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newUser = await this.authRepo.createUser(
      data.name,
      data.email,
      hashedPassword,
      data.role,
    );
    const { password: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  }

  async login(data: LoginInput) {
    const user = await this.authRepo.findByEmail(data.email);
    if (!user) {
      throw new AppError("Email atau password salah", 401);
    }
    const isPasswordMatch = await bcrypt.compare(data.password, user.password);
    if (!isPasswordMatch) {
      throw new AppError("Email atau password salah", 401);
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "1d" },
    );

    return token;
  }
}
