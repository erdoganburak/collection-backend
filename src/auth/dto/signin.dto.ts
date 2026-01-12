import { IsEmail, IsString, IsNotEmpty } from 'class-validator';

export class SigninDto {
  @IsEmail({}, { message: 'Geçerli bir email adresi giriniz' })
  @IsNotEmpty({ message: 'Email zorunludur' })
  email: string;

  @IsString({ message: 'Şifre string olmalıdır' })
  @IsNotEmpty({ message: 'Şifre zorunludur' })
  password: string;
}
