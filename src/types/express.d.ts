import { Role } from "@prisma/client";
import { JwtPayload } from "jsonwebtoken";

export interface UserPayload extends JwtPayload {
    id: number,
    email: string,
    role: Role
}

declare global {
    namespace Express {
        interface Request { user?: UserPayload}
    }
}