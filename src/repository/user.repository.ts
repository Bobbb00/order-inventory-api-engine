import { prisma } from "../config/prisma.js";

export class UserRepository {
  async findById(id: number) {
    return await prisma.user.findUnique({ where: { id } });
  }
}
