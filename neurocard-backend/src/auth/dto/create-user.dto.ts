// src/auth/dto/create-user.dto.ts
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsEmail({}, { message: 'Please, insert correct email.' })
  @IsNotEmpty({ message: 'Email can not be empty.' })
  email: string;

  @IsNotEmpty({ message: 'Password can not be empty.' })
  @MinLength(8, { message: 'Password must contain at least 8 symbols.' })
  password: string;
}
