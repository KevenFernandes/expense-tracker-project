import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class UpdatePasswordDto {
  @IsString({ message: 'A senha atual precisa ser uma string.' })
  @IsNotEmpty({ message: 'A senha atual não pode está vazia.' })
  currentPassword: string;

  @IsString({ message: 'A nova senha precisa ser uma string' })
  @IsNotEmpty({ message: 'A nova senha não pode está vazia.' })
  @MinLength(6, { message: 'A nova senha precisa ter no mínimo 6 caracteres' })
  newPassword: string;
}
