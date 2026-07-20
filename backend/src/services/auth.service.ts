import bcrypt from "bcrypt";
import {
  userRepository,
  UserRepository,
} from "../repositories/user.repository.js";
import { HttpError } from "../utils/HttpError.js";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../utils/token.js";

type SignupInput = { name: string; email: string; password: string };
type LoginInput = { email: string; password: string };

export class AuthService {
  constructor(private readonly users: UserRepository = userRepository) {}

  async signup({ name, email, password }: SignupInput): Promise<void> {
    const existingUser = await this.users.findByEmail(email);
    if (existingUser) {
      throw new HttpError(400, "User already exists");
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await this.users.create({ name, email, password: hashedPassword });
  }

  async login({ email, password }: LoginInput) {
    const user = await this.users.findByEmail(email);
    if (!user) {
      throw new HttpError(400, "User not found");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new HttpError(400, "Invalid credentials");
    }

    const id = String(user._id);
    const token = signAccessToken({ id, role: user.role });
    const refreshToken = signRefreshToken({ id });

    return {
      token,
      refreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }

  async refresh(refreshToken: string) {
    const payload = verifyRefreshToken(refreshToken);
    const user = await this.users.findById(payload.id);
    if (!user) {
      throw new HttpError(401, "User not found");
    }
    const token = signAccessToken({ id: String(user._id), role: user.role });
    return { token };
  }
}

export const authService = new AuthService();
