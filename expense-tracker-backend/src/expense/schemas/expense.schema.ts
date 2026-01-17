import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Account } from 'src/account/schemas/account.schema';
import { Category } from 'src/category/schemas/category.schema';
import { User } from 'src/user/schemas/user.schema';
import { ExpenseStatusEnum } from '../types/expense.types';

export type ExpenseDocument = HydratedDocument<Expense>;

@Schema()
export class Expense {
  @Prop({ type: Types.ObjectId, ref: 'User' })
  user: User;

  @Prop({ type: Types.ObjectId, ref: 'Account', default: null })
  account: Account | null;

  @Prop({ type: Types.ObjectId, ref: 'Category', default: null })
  category: Category | null;

  @Prop({ type: Number, required: true, min: 0 })
  value: number;

  @Prop({ type: () => Date, required: true })
  limitDate: Date;

  @Prop({ type: String, required: true })
  description: string;

  @Prop({
    type: String,
    enum: Object.values(ExpenseStatusEnum),
    default: ExpenseStatusEnum.PENDING,
  })
  status: ExpenseStatusEnum;

  @Prop({ type: Boolean, default: false })
  recurring: boolean;

  @Prop({ type: [String], default: [], trim: true, lowercase: true })
  tags: string[];

  @Prop({ type: () => Date, default: Date.now })
  createdAt: Date;

  @Prop({ type: () => Date, default: Date.now })
  updatedAt: Date;
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense);
