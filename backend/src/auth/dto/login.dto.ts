import { IsBoolean, IsOptional, IsEmail, IsString, MinLength } from 'class-validator';
import { Transform } from 'class-transformer';

export class LoginDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  @IsEmail({}, { message: 'Format email tidak valid' })
  email!: string;

  @IsString()
  @MinLength(1, { message: 'Password wajib diisi' })
  password!: string;

  @IsOptional()
  @IsBoolean()
  remember?: boolean;
}
