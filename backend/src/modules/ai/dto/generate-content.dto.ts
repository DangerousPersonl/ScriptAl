import { IsString, IsEnum, IsOptional } from 'class-validator';
import { ContentType } from '../../content/entities/content.entity';

export class GenerateContentDto {
  @IsString()
  prompt: string;

  @IsEnum(ContentType)
  @IsOptional()
  type?: ContentType;

  @IsString()
  @IsOptional()
  tone?: string;
}
