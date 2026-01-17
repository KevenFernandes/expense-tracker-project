import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { User, UserDocument } from 'src/user/schemas/user.schema';
import {
  CurrencyEnum,
  TypeCardEnum,
  type CurrencyTypes,
  type TypeCardTypes,
} from '../types/account.types';

export type AccountDocument = HydratedDocument<Account>;

@Schema()
export class Account {
  @Prop({ type: Types.ObjectId, ref: User.name })
  user: Types.ObjectId | UserDocument;

  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: String, enum: TypeCardEnum, default: TypeCardEnum.debit })
  type: TypeCardTypes;

  @Prop({
    type: String,
    enum: CurrencyEnum,
    default: CurrencyEnum.BRL,
  })
  currency: CurrencyTypes;

  @Prop({ type: Number, required: true, default: 0 })
  balance: number;

  @Prop({ type: () => Date, default: Date.now })
  createdAt: Date;

  @Prop({ type: () => Date, default: Date.now })
  updatedAt: Date;
}

export const AccountSchema = SchemaFactory.createForClass(Account);
