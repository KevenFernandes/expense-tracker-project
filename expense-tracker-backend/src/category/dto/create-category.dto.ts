import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { categoryTypes, CategoryTypesEnum } from '../types/type-category.types';
import { CategoryIconEnum, categoryIcons } from '../types/icon-category.types';
import {
  CategoryColorEnum,
  categoryColors,
} from '../types/color-category.types';

export class CreateCategoryDto {
  @IsString({ message: 'O name precisa ser uma string' })
  @IsNotEmpty({ message: 'O name não pode está vazio' })
  name: string;

  @IsEnum(Object.values(CategoryTypesEnum), {
    message: `Type não reconhecido. Tente algum desses: [ ${categoryTypes.join(', ')} ]`,
  })
  @IsOptional()
  type: CategoryTypesEnum;

  @IsEnum(Object.values(CategoryIconEnum), {
    message: `Icon não reconhecido. Tente algum desses: [ ${categoryIcons.join(', ')} ]`,
  })
  @IsOptional()
  icon: CategoryIconEnum;

  @IsEnum(Object.values(CategoryColorEnum), {
    message: `Color não reconhecida. Tente algum desses: [ ${categoryColors.join(', ')} ]`,
  })
  @IsOptional()
  color: CategoryColorEnum;
}
