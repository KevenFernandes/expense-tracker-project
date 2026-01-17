import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { CurrencyEnum, TypeCardEnum } from '../types/account.types';
import { type TypeCardTypes, type CurrencyTypes } from '../types/account.types';

export class CreateAccountDto {
  @IsString({ message: 'O name precisa ser uma string.' })
  @IsNotEmpty({ message: 'O nome não pode está vázio.' })
  name: string;

  @IsString({ message: 'O type precisa ser uma string' })
  @IsEnum(TypeCardEnum)
  @IsNotEmpty({ message: 'O type não pode está vázio.' })
  type: TypeCardTypes;

  @IsString({ message: 'O currency precisa ser uma string' })
  @IsNotEmpty({ message: 'O currency não pode está vázio.' })
  @IsEnum(CurrencyEnum)
  currency: CurrencyTypes;

  @IsOptional()
  @IsNumber({}, { message: 'Balance precisa ser um número' })
  balance: number;
}
