import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema()
export class User {
  @Prop({ required: true, type: String, trim: true })
  username: string;

  @Prop({ required: true, unique: true, type: String, trim: true })
  email: string;

  @Prop({ required: true, type: String, trim: true })
  password: string;

  @Prop({ default: Date.now, type: () => Date })
  createdAt: Date;

  @Prop({ default: Date.now, type: () => Date })
  updatedAt: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
