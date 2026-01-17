import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginAuthDto {
  @IsEmail({}, { message: 'O Email precisa ser um string' })
  @IsNotEmpty({ message: 'O Email não pode está vazia.' })
  email: string;

  @IsString({ message: 'A Senha precisa ser um string.' })
  @IsNotEmpty({ message: 'A Senha não pode está vazia.' })
  password: string;
}
