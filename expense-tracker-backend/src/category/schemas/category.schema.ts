import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { User } from 'src/user/schemas/user.schema';
import { CategoryTypesEnum } from '../types/type-category.types';
import { CategoryIconEnum } from '../types/icon-category.types';
import { CategoryColorEnum } from '../types/color-category.types';

export type CategoryDocument = HydratedDocument<Category>;

@Schema()
export class Category {
  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: Types.ObjectId, ref: User.name, required: true })
  user: Types.ObjectId | User;

  @Prop({
    type: String,
    enum: Object.values(CategoryTypesEnum),
    default: CategoryTypesEnum.EXPENSE,
    trim: true,
    lowercase: true,
  })
  type: CategoryTypesEnum;

  @Prop({
    type: String,
    enum: Object.values(CategoryIconEnum),
    default: CategoryIconEnum.FOOD,
  })
  icon: CategoryIconEnum;

  @Prop({
    type: String,
    enum: Object.values(CategoryColorEnum),
    default: CategoryColorEnum.GREEN,
    trim: true,
    lowercase: true,
  })
  color: CategoryColorEnum;

  @Prop({ type: () => Date, default: Date.now })
  createdAt: Date;

  @Prop({ type: () => Date, default: Date.now })
  updatedAt: Date;
}

export const CategorySchema = SchemaFactory.createForClass(Category);
