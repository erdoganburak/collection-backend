import { IsEmail, IsString, MinLength, IsNotEmpty } from 'class-validator';

export class CreateUserDto {
  @IsEmail({}, { message: 'Geçerli bir email adresi giriniz' })
  @IsNotEmpty({ message: 'Email zorunludur' })
  email: string;

  @IsString({ message: 'İsim string olmalıdır' })
  @IsNotEmpty({ message: 'İsim zorunludur' })
  @MinLength(2, { message: 'İsim en az 2 karakter olmalıdır' })
  name: string;

  @IsString({ message: 'Şifre string olmalıdır' })
  @IsNotEmpty({ message: 'Şifre zorunludur' })
  @MinLength(6, { message: 'Şifre en az 6 karakter olmalıdır' })
  password: string;
}
