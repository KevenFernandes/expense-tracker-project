import {
  IsArray,
  IsBoolean,
  IsDate,
  IsEnum,
  IsMongoId,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { ExpenseStatus, ExpenseStatusEnum } from '../types/expense.types';
import { Transform, Type } from 'class-transformer';
import { Types } from 'mongoose';

export class CreateExpenseDto {
  @IsNumber({}, { message: 'O value precisa ser um number' })
  value: number;

  @IsString({ message: 'Description precisa ser string' })
  description: string;

  @IsString({
    message: `Status não reconhecido, tente algum desses: [ ${ExpenseStatus.join(', ')} ]`,
  })
  @IsEnum(ExpenseStatusEnum)
  @IsOptional()
  status: ExpenseStatusEnum;

  @Type(() => Date)
  @IsDate({ message: 'LimitDate precisa ser uma Date' })
  limitDate: Date;

  @IsBoolean({ message: 'Recurring precisa ser um Boolean' })
  @IsOptional()
  recurring: boolean;

  @IsArray({ message: 'Tags precisa ser uma array' })
  @IsString({ each: true, message: 'Cada tag precisa ser uma String' })
  @IsOptional()
  tags: string[];

  @IsMongoId({ message: 'Account precisa ter um id mongo válido' })
  @IsOptional()
  @Transform(({ value }: { value: string }): string | null =>
    value === '' ? null : value,
  )
  account: Types.ObjectId | string;

  @IsMongoId({ message: 'Category precisa ter um id mongo válido' })
  @IsOptional()
  @Transform(({ value }: { value: string }): string | null =>
    value === '' ? null : value,
  )
  category: Types.ObjectId | string;
}
