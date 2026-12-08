import { Role } from "@prisma/client";
import { prisma } from "../config/prisma.js";

export class AuthRepository {
  // findbyemail
  async findByEmail(email: string) {
    return await prisma.user.findUnique({ where: { email } });
  }
  // createUser
  async createUser(name: string, email: string, password: string, role?: Role) {
    return await prisma.user.create({
      data: {
        name: name,
        email: email,
        password: password,
        role: role,
      },
    });
  }
}
