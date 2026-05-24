import { IsOptional, IsString } from 'class-validator';

export class SaveHistoryDto {
  @IsString()
  keywords: string;

  @IsString()
  platform: string;

  @IsString()
  style: string;

  @IsString()
  titles: string; // JSON string
}
