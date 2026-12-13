import { Type } from 'class-transformer';
import { IsObject, IsString, Matches, MaxLength, MinLength, ValidateNested } from 'class-validator';

const HEX = /^#[0-9a-fA-F]{6}$/;
const HEX_MSG = 'Warna harus berformat hex, contoh #aabbcc';

// 5 slot warna di editor template
class ColorsDto {
  @Matches(HEX, { message: HEX_MSG }) bg!: string;
  @Matches(HEX, { message: HEX_MSG }) surface!: string;
  @Matches(HEX, { message: HEX_MSG }) primary!: string;
  @Matches(HEX, { message: HEX_MSG }) accent!: string;
  @Matches(HEX, { message: HEX_MSG }) text!: string;
}

export class CreateFavoriteDto {
  @IsString()
  @MaxLength(100)
  templateId!: string;

  @IsString()
  @MinLength(1)
  @MaxLength(100)
  name!: string;

  @IsObject()
  @ValidateNested()
  @Type(() => ColorsDto)
  colors!: ColorsDto;
}