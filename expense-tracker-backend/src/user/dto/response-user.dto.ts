import { Types } from 'mongoose';
import { UserDocument } from '../schemas/user.schema';

export class UserResponse {
  private readonly _id: string | Types.ObjectId;
  private readonly username: string;
  private readonly email: string;
  private readonly createdAt: Date;
  private readonly updatedAt: Date;
  constructor(user: UserDocument) {
    this._id = user._id;
    this.username = user.username;
    this.email = user.email;
    this.createdAt = user.createdAt;
    this.updatedAt = user.updatedAt;
  }
}
