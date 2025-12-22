import { UserModel, User, UserInput } from '../models/user.model.js';

export class UserService {
  async getAll(): Promise<User[]> {
    return UserModel.find();
  }

  async create(data: UserInput): Promise<User> {
    const user = new UserModel(data);
    await user.save();
    return user;
  }
}
