import User, { type IUser } from "../models/User.js";
import { BaseRepository } from "./base.repository.js";

export class UserRepository extends BaseRepository<IUser> {
  constructor() {
    super(User);
  }

  findByEmail(email: string) {
    return this.findOne({ email });
  }
}

export const userRepository = new UserRepository();
